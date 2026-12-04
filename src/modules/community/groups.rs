use laravel::str::Uuid;
use std::collections::{HashMap, HashSet};

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;
use saola_permission::{Operation, PermissionManager, PermissionRequirement};

use crate::models::User;
use crate::modules::friends::BlockService;
use crate::modules::profile::ProfileService;
use crate::support::html;

use super::models::{
    GroupCardDto, GroupDetailDto, GroupReplyDto, GroupReplyRecord, GroupTopic, GroupTopicDetailDto,
    GroupTopicDto, InterestGroup,
};

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

pub async fn can_moderate_community(user: &User) -> laravel::Result<bool> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let req = PermissionRequirement::new("admin", ["community"], Operation::Delete)?;
    mgr.allows(Some(user), &req).await
}

fn escape_like(raw: &str) -> String {
    raw.replace('\\', "\\\\")
        .replace('%', "\\%")
        .replace('_', "\\_")
}

#[derive(Debug, Clone, db::FromRow)]
struct GroupRow {
    id: Uuid,
    owner_id: Uuid,
    slug: String,
    name: String,
    description: String,
    member_count: i64,
    topic_count: i64,
    created_at: laravel::time::Timestamp,
}

impl GroupRow {
    fn into_card(self) -> GroupCardDto {
        GroupCardDto {
            id: self.id,
            owner_id: self.owner_id,
            url: format!("/nhom/{}", self.slug),
            slug: self.slug,
            name: self.name,
            description: self.description,
            member_count: self.member_count,
            topic_count: self.topic_count,
            created_at: self.created_at,
        }
    }
}

async fn load_group_card(slug: &str) -> laravel::Result<(InterestGroup, GroupCardDto)> {
    let clean_slug = slug.trim().to_ascii_lowercase();
    let group = InterestGroup::query()
        .filter(InterestGroup::slug.eq(&clean_slug))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let member_count = db::table("group_members")
        .filter(col("group_id").eq(group.id))
        .count()
        .await? as i64;
    let topic_count = db::table("group_topics")
        .filter(col("group_id").eq(group.id))
        .count()
        .await? as i64;

    let card = GroupCardDto {
        id: group.id,
        owner_id: group.owner_id,
        url: format!("/nhom/{}", group.slug),
        slug: group.slug.clone(),
        name: group.name.clone(),
        description: group.description.clone(),
        member_count,
        topic_count,
        created_at: group.created_at,
    };

    Ok((group, card))
}

pub async fn list_groups(
    query: Option<&str>,
    viewer: Option<Uuid>,
) -> laravel::Result<(Vec<GroupCardDto>, Vec<GroupCardDto>)> {
    let search = query
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| {
            let truncated: String = s.chars().take(80).collect();
            format!("%{}%", escape_like(&truncated))
        });

    let all_rows = match search.as_deref() {
        Some(pattern) => {
            db::query!(
                "SELECT g.id,
                        g.owner_id,
                        g.slug,
                        g.name,
                        g.description,
                        (SELECT COUNT(*) FROM group_members m WHERE m.group_id = g.id)::bigint AS member_count,
                        (SELECT COUNT(*) FROM group_topics t WHERE t.group_id = g.id)::bigint AS topic_count,
                        g.created_at
                 FROM interest_groups g
                 WHERE g.name ILIKE {pattern}
                 ORDER BY member_count DESC, g.id DESC
                 LIMIT 40"
            )
            .select_as::<GroupRow>()
            .await?
        }
        None => {
            db::query!(
                "SELECT g.id,
                        g.owner_id,
                        g.slug,
                        g.name,
                        g.description,
                        (SELECT COUNT(*) FROM group_members m WHERE m.group_id = g.id)::bigint AS member_count,
                        (SELECT COUNT(*) FROM group_topics t WHERE t.group_id = g.id)::bigint AS topic_count,
                        g.created_at
                 FROM interest_groups g
                 ORDER BY member_count DESC, g.id DESC
                 LIMIT 40"
            )
            .select_as::<GroupRow>()
            .await?
        }
    };

    let my_groups = match viewer {
        Some(uid) => {
            db::query!(
                "SELECT g.id,
                        g.owner_id,
                        g.slug,
                        g.name,
                        g.description,
                        (SELECT COUNT(*) FROM group_members m2 WHERE m2.group_id = g.id)::bigint AS member_count,
                        (SELECT COUNT(*) FROM group_topics t WHERE t.group_id = g.id)::bigint AS topic_count,
                        g.created_at
                 FROM interest_groups g
                 JOIN group_members gm ON gm.group_id = g.id AND gm.user_id = {uid}
                 ORDER BY g.name ASC"
            )
            .select_as::<GroupRow>()
            .await?
            .into_iter()
            .map(GroupRow::into_card)
            .collect()
        }
        None => Vec::new(),
    };

    Ok((
        all_rows.into_iter().map(GroupRow::into_card).collect(),
        my_groups,
    ))
}

pub async fn create_group(
    owner: &User,
    name: &str,
    description: Option<&str>,
) -> laravel::Result<GroupCardDto> {
    let clean_name = name.trim();
    let name_len = clean_name.chars().count();
    if name_len < 3 || name_len > 80 {
        return Err(fail("name", "Tên nhóm phải từ 3 đến 80 ký tự."));
    }

    let clean_desc = description.map(str::trim).unwrap_or("");
    if clean_desc.chars().count() > 500 {
        return Err(fail("description", "Mô tả nhóm tối đa 500 ký tự."));
    }

    let base_slug = html::slugify(clean_name, 80, "nhom");
    let mut slug = base_slug.clone();
    let mut suffix = 2usize;
    while InterestGroup::query()
        .filter(InterestGroup::slug.eq(&slug))
        .exists()
        .await?
    {
        slug = format!("{base_slug}-{suffix}");
        suffix += 1;
    }

    let now = laravel::now();
    let group_id = laravel::str::uuid7();
    db::table("interest_groups")
        .insert(
            values! {
            id: group_id,
                owner_id: owner.id,
                slug: &slug,
                name: clean_name,
                description: clean_desc,
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    db::table("group_members")
        .insert(values! {
            group_id: group_id,
            user_id: owner.id,
            created_at: &now,
            updated_at: &now,
        })
        .await?;

    let (_group, card) = load_group_card(&slug).await?;
    Ok(card)
}

pub async fn show_group(
    slug: &str,
    viewer: Option<&User>,
    origin: &str,
) -> laravel::Result<GroupDetailDto> {
    let (group, card) = load_group_card(slug).await?;
    let viewer_id = viewer.map(|u| u.id);

    let hidden: HashSet<Uuid> = match viewer_id {
        Some(vid) => BlockService::new()
            .hidden_ids(vid)
            .await?
            .into_iter()
            .collect(),
        None => HashSet::new(),
    };

    let raw_topics = GroupTopic::query()
        .filter(GroupTopic::group_id.eq(group.id))
        .order_by(GroupTopic::last_activity_at.desc())
        .order_by(GroupTopic::id.desc())
        .limit(100)
        .get()
        .await?;

    let visible_topics: Vec<GroupTopic> = raw_topics
        .into_iter()
        .filter(|t| !hidden.contains(&t.author_id))
        .collect();

    let topic_ids: Vec<Uuid> = visible_topics.iter().map(|t| t.id).collect();
    let reply_counts: HashMap<Uuid, i64> = if topic_ids.is_empty() {
        HashMap::new()
    } else {
        db::table("group_replies")
            .select(("topic_id", col("*").count().alias("total")))
            .filter(col("topic_id").is_in(topic_ids))
            .group_by(["topic_id"])
            .get::<(Uuid, i64)>()
            .await?
            .into_iter()
            .collect()
    };

    let mut user_ids: Vec<Uuid> = visible_topics.iter().map(|t| t.author_id).collect();
    user_ids.push(group.owner_id);
    let members_map = ProfileService::new().members_map(&user_ids, origin).await?;

    let topics = visible_topics
        .into_iter()
        .map(|t| {
            let reply_count = reply_counts.get(&t.id).copied().unwrap_or(0);
            GroupTopicDto {
                id: t.id,
                group_id: t.group_id,
                author_id: t.author_id,
                title: t.title,
                url: format!("/nhom/{}/chu-de/{}", group.slug, t.id),
                reply_count,
                author: members_map.get(&t.author_id).cloned(),
                last_activity_at: t.last_activity_at,
                created_at: t.created_at,
            }
        })
        .collect();

    let is_member = match viewer_id {
        Some(uid) => db::table("group_members")
            .filter(col("group_id").eq(group.id) & col("user_id").eq(uid))
            .exists()
            .await?,
        None => false,
    };

    let is_owner = viewer_id == Some(group.owner_id);
    let can_delete = match viewer {
        Some(u) => is_owner || can_moderate_community(u).await?,
        None => false,
    };

    Ok(GroupDetailDto {
        owner: members_map.get(&group.owner_id).cloned(),
        group: card,
        topics,
        is_member,
        is_owner,
        can_delete,
    })
}

pub async fn join_group(slug: &str, user: &User) -> laravel::Result<()> {
    let (group, _card) = load_group_card(slug).await?;
    if user.id != group.owner_id
        && BlockService::new()
            .is_blocked_between(group.owner_id, user.id)
            .await?
    {
        return Err(laravel::abort(403));
    }

    let now = laravel::now();
    let group_id = group.id;
    let user_id = user.id;
    db::query!(
        "INSERT INTO group_members (group_id, user_id, created_at, updated_at)
         VALUES ({group_id}, {user_id}, {now}, {now})
         ON CONFLICT (group_id, user_id) DO NOTHING"
    )
    .update()
    .await?;

    Ok(())
}

pub async fn leave_group(slug: &str, user: &User) -> laravel::Result<()> {
    let (group, _card) = load_group_card(slug).await?;
    if group.owner_id == user.id {
        return Err(fail(
            "group",
            "Chủ nhóm không rời nhóm được; hãy giải tán nhóm.",
        ));
    }

    db::table("group_members")
        .filter(col("group_id").eq(group.id) & col("user_id").eq(user.id))
        .delete()
        .await?;

    Ok(())
}

pub async fn delete_group(slug: &str, actor: &User) -> laravel::Result<()> {
    let (group, _card) = load_group_card(slug).await?;
    if group.owner_id != actor.id && !can_moderate_community(actor).await? {
        return Err(laravel::abort(403));
    }

    db::table("interest_groups")
        .filter(col("id").eq(group.id))
        .delete()
        .await?;
    Ok(())
}

pub async fn create_topic(
    slug: &str,
    author: &User,
    title: &str,
    body: &str,
    origin: &str,
) -> laravel::Result<GroupTopicDto> {
    let (group, _card) = load_group_card(slug).await?;
    if author.id != group.owner_id
        && BlockService::new()
            .is_blocked_between(group.owner_id, author.id)
            .await?
    {
        return Err(laravel::abort(403));
    }

    let is_member = db::table("group_members")
        .filter(col("group_id").eq(group.id) & col("user_id").eq(author.id))
        .exists()
        .await?;
    if !is_member {
        return Err(laravel::abort_with(403, "Hãy vào nhóm trước khi đăng."));
    }

    let clean_title = title.trim();
    if clean_title.is_empty() || clean_title.chars().count() > 160 {
        return Err(fail("title", "Tiêu đề chủ đề phải từ 1 đến 160 ký tự."));
    }
    let clean_body = body.trim();
    if clean_body.is_empty() || clean_body.chars().count() > 5000 {
        return Err(fail("body", "Nội dung chủ đề phải từ 1 đến 5000 ký tự."));
    }

    let now = laravel::now();
    let topic_id = laravel::str::uuid7();
    db::table("group_topics")
        .insert(
            values! {
            id: topic_id,
                group_id: group.id,
                author_id: author.id,
                title: clean_title,
                body: clean_body,
                last_activity_at: &now,
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    let topic = GroupTopic::find_or_fail(topic_id).await?;
    let members = ProfileService::new().members_map(&[author.id], origin).await?;

    Ok(GroupTopicDto {
        id: topic.id,
        group_id: topic.group_id,
        author_id: topic.author_id,
        title: topic.title,
        url: format!("/nhom/{}/chu-de/{}", group.slug, topic.id),
        reply_count: 0,
        author: members.get(&author.id).cloned(),
        last_activity_at: topic.last_activity_at,
        created_at: topic.created_at,
    })
}

pub async fn show_topic(
    slug: &str,
    topic_id: Uuid,
    viewer: Option<&User>,
    origin: &str,
) -> laravel::Result<GroupTopicDetailDto> {
    let (group, card) = load_group_card(slug).await?;
    let topic = GroupTopic::query()
        .filter(GroupTopic::id.eq(topic_id) & GroupTopic::group_id.eq(group.id))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let viewer_id = viewer.map(|u| u.id);
    let hidden: HashSet<Uuid> = match viewer_id {
        Some(vid) => BlockService::new()
            .hidden_ids(vid)
            .await?
            .into_iter()
            .collect(),
        None => HashSet::new(),
    };

    if hidden.contains(&topic.author_id) {
        return Err(laravel::abort(404));
    }

    let raw_replies = db::table("group_replies")
        .filter(col("topic_id").eq(topic.id))
        .order_by(col("id").asc())
        .get::<GroupReplyRecord>()
        .await?;

    let visible_replies: Vec<GroupReplyRecord> = raw_replies
        .into_iter()
        .filter(|r| !hidden.contains(&r.author_id))
        .collect();

    let mut user_ids: Vec<Uuid> = visible_replies.iter().map(|r| r.author_id).collect();
    user_ids.push(topic.author_id);
    let members = ProfileService::new().members_map(&user_ids, origin).await?;

    let moderates = match viewer {
        Some(u) => u.id == group.owner_id || can_moderate_community(u).await?,
        None => false,
    };
    let is_member = match viewer_id {
        Some(uid) => db::table("group_members")
            .filter(col("group_id").eq(group.id) & col("user_id").eq(uid))
            .exists()
            .await?,
        None => false,
    };

    let topic_can_delete = moderates || viewer_id == Some(topic.author_id);
    let reply_count = visible_replies.len() as i64;
    let topic_dto = GroupTopicDto {
        id: topic.id,
        group_id: topic.group_id,
        author_id: topic.author_id,
        title: topic.title,
        url: format!("/nhom/{}/chu-de/{}", group.slug, topic.id),
        reply_count,
        author: members.get(&topic.author_id).cloned(),
        last_activity_at: topic.last_activity_at,
        created_at: topic.created_at,
    };

    let replies = visible_replies
        .into_iter()
        .map(|r| GroupReplyDto {
            id: r.id,
            topic_id: r.topic_id,
            author_id: r.author_id,
            body: r.body,
            author: members.get(&r.author_id).cloned(),
            can_delete: moderates || viewer_id == Some(r.author_id),
            created_at: r.created_at,
        })
        .collect();

    Ok(GroupTopicDetailDto {
        group: card,
        topic: topic_dto,
        body: topic.body,
        can_delete: topic_can_delete,
        replies,
        is_member,
    })
}

pub async fn reply_topic(
    slug: &str,
    topic_id: Uuid,
    author: &User,
    body: &str,
    origin: &str,
) -> laravel::Result<GroupReplyDto> {
    let (group, _card) = load_group_card(slug).await?;
    let topic = GroupTopic::query()
        .filter(GroupTopic::id.eq(topic_id) & GroupTopic::group_id.eq(group.id))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let blocks = BlockService::new();
    if (author.id != group.owner_id && blocks.is_blocked_between(group.owner_id, author.id).await?)
        || (author.id != topic.author_id
            && blocks.is_blocked_between(topic.author_id, author.id).await?)
    {
        return Err(laravel::abort(403));
    }

    let is_member = db::table("group_members")
        .filter(col("group_id").eq(group.id) & col("user_id").eq(author.id))
        .exists()
        .await?;
    if !is_member {
        return Err(laravel::abort_with(403, "Hãy vào nhóm trước khi đăng."));
    }

    let clean_body = body.trim();
    if clean_body.is_empty() || clean_body.chars().count() > 2000 {
        return Err(fail("body", "Nội dung trả lời phải từ 1 đến 2000 ký tự."));
    }

    let now = laravel::now();
    let reply_id = laravel::str::uuid7();
    db::table("group_replies")
        .insert(
            values! {
            id: reply_id,
                topic_id: topic.id,
                author_id: author.id,
                body: clean_body,
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    db::table("group_topics")
        .filter(col("id").eq(topic.id))
        .update(values! {
            last_activity_at: &now,
            updated_at: &now,
        })
        .await?;

    let row = db::table("group_replies")
        .filter(col("id").eq(reply_id))
        .first::<GroupReplyRecord>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted group reply could not be loaded"))?;

    let members = ProfileService::new().members_map(&[author.id], origin).await?;
    Ok(GroupReplyDto {
        id: row.id,
        topic_id: row.topic_id,
        author_id: row.author_id,
        body: row.body,
        author: members.get(&author.id).cloned(),
        can_delete: true,
        created_at: row.created_at,
    })
}

pub async fn delete_topic(topic_id: Uuid, actor: &User) -> laravel::Result<()> {
    let topic = GroupTopic::find(topic_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    let group = InterestGroup::find(topic.group_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    if topic.author_id != actor.id
        && group.owner_id != actor.id
        && !can_moderate_community(actor).await?
    {
        return Err(laravel::abort(403));
    }

    db::table("group_topics")
        .filter(col("id").eq(topic_id))
        .delete()
        .await?;
    Ok(())
}

pub async fn delete_reply(reply_id: Uuid, actor: &User) -> laravel::Result<()> {
    let reply = db::table("group_replies")
        .filter(col("id").eq(reply_id))
        .first::<GroupReplyRecord>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    let topic = GroupTopic::find(reply.topic_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    let group = InterestGroup::find(topic.group_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    if reply.author_id != actor.id
        && group.owner_id != actor.id
        && !can_moderate_community(actor).await?
    {
        return Err(laravel::abort(403));
    }

    db::table("group_replies")
        .filter(col("id").eq(reply_id))
        .delete()
        .await?;
    Ok(())
}
