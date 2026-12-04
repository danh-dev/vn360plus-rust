use laravel::str::Uuid;
use std::collections::{HashMap, HashSet};

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::friends::{BlockService, FriendService};
use crate::modules::profile::{MemberSummaryDto, ProfileService};

use super::models::{
    Blast, BlastDetailDto, BlastDto, BlastOptionDto, BlastReplyDto, BlastReplyRecord,
};

pub const EMOTICONS: [(&str, &str, &str); 10] = [
    ("smile", "Vui vẻ", "😊"),
    ("happy", "Cười lớn", "😄"),
    ("love", "Đang yêu", "😍"),
    ("cool", "Ngầu", "😎"),
    ("music", "Nghe nhạc", "🎵"),
    ("coffee", "Cà phê", "☕"),
    ("sad", "Tâm trạng", "😔"),
    ("sleepy", "Buồn ngủ", "😴"),
    ("star", "Tỏa sáng", "🌟"),
    ("fire", "Nhiệt huyết", "🔥"),
];

pub const MOOD_TYPES: [(&str, &str, &str); 6] = [
    ("spoken", "Nói", "💬"),
    ("yell", "Hét lớn", "📢"),
    ("whisper", "Thì thầm", "🤫"),
    ("thought", "Suy nghĩ", "💭"),
    ("for_sale", "Rao vặt", "🏷️"),
    ("quote", "Trích dẫn", "❝"),
];

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

pub fn emoticon_options() -> Vec<BlastOptionDto> {
    EMOTICONS
        .into_iter()
        .map(|(key, label, symbol)| BlastOptionDto { key, label, symbol })
        .collect()
}

pub fn mood_options() -> Vec<BlastOptionDto> {
    MOOD_TYPES
        .into_iter()
        .map(|(key, label, symbol)| BlastOptionDto { key, label, symbol })
        .collect()
}

fn emoticon_symbol(key: &str) -> &'static str {
    EMOTICONS
        .into_iter()
        .find(|(k, _, _)| *k == key)
        .map_or("😊", |(_, _, sym)| sym)
}

fn mood_symbol(key: &str) -> &'static str {
    MOOD_TYPES
        .into_iter()
        .find(|(k, _, _)| *k == key)
        .map_or("💬", |(_, _, sym)| sym)
}

pub fn validate_link(raw: Option<&str>) -> laravel::Result<Option<String>> {
    let Some(trimmed) = raw.map(str::trim).filter(|s| !s.is_empty()) else {
        return Ok(None);
    };
    if trimmed.chars().count() > 500 || trimmed.bytes().any(|b| b <= 0x20) {
        return Err(fail("link", "Liên kết Blast không hợp lệ (tối đa 500 ký tự)."));
    }

    let lower = trimmed.to_ascii_lowercase();
    let rest = if let Some(after) = lower.strip_prefix("https://") {
        after
    } else if let Some(after) = lower.strip_prefix("http://") {
        after
    } else {
        return Err(fail("link", "Liên kết Blast chỉ hỗ trợ http:// hoặc https://."));
    };

    let authority = rest.split(['/', '?', '#']).next().unwrap_or("");
    let host = authority.split(':').next().unwrap_or("");
    if host.is_empty() {
        return Err(fail("link", "Liên kết Blast thiếu tên miền hợp lệ."));
    }

    Ok(Some(trimmed.to_owned()))
}

fn to_dto(
    blast: &Blast,
    reply_count: i64,
    author: Option<MemberSummaryDto>,
) -> BlastDto {
    BlastDto {
        id: blast.id,
        user_id: blast.user_id,
        content: blast.content.clone(),
        icon_symbol: emoticon_symbol(&blast.icon),
        icon: blast.icon.clone(),
        mood_symbol: mood_symbol(&blast.mood_type),
        mood_type: blast.mood_type.clone(),
        link: blast.link.clone(),
        reply_count,
        author,
        created_at: blast.created_at,
        updated_at: blast.updated_at,
    }
}

async fn reply_counts_map(blast_ids: &[Uuid]) -> laravel::Result<HashMap<Uuid, i64>> {
    if blast_ids.is_empty() {
        return Ok(HashMap::new());
    }
    let rows = db::table("blast_replies")
        .select(("blast_id", col("*").count().alias("total")))
        .filter(col("blast_id").is_in(blast_ids.to_vec()))
        .group_by(["blast_id"])
        .get::<(Uuid, i64)>()
        .await?;

    Ok(rows.into_iter().collect())
}

async fn enrich_blasts(blasts: Vec<Blast>, origin: &str) -> laravel::Result<Vec<BlastDto>> {
    if blasts.is_empty() {
        return Ok(Vec::new());
    }
    let blast_ids: Vec<Uuid> = blasts.iter().map(|b| b.id).collect();
    let user_ids: Vec<Uuid> = blasts.iter().map(|b| b.user_id).collect();
    let counts = reply_counts_map(&blast_ids).await?;
    let members = ProfileService::new().members_map(&user_ids, origin).await?;

    Ok(blasts
        .iter()
        .map(|b| {
            let count = counts.get(&b.id).copied().unwrap_or(0);
            to_dto(b, count, members.get(&b.user_id).cloned())
        })
        .collect())
}

pub async fn post_blast(
    user: &User,
    content: &str,
    icon: Option<&str>,
    mood_type: Option<&str>,
    link: Option<&str>,
    origin: &str,
) -> laravel::Result<BlastDto> {
    let clean_content = content.trim();
    if clean_content.is_empty() || clean_content.chars().count() > 150 {
        return Err(fail("content", "Nội dung Blast phải từ 1 đến 150 ký tự."));
    }

    let clean_icon = icon
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("smile")
        .to_ascii_lowercase();
    if !EMOTICONS.iter().any(|(k, _, _)| *k == clean_icon) {
        return Err(fail("icon", "Biểu tượng cảm xúc không hợp lệ."));
    }

    let clean_mood = mood_type
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("spoken")
        .to_ascii_lowercase();
    if !MOOD_TYPES.iter().any(|(k, _, _)| *k == clean_mood) {
        return Err(fail("mood_type", "Kiểu trạng thái Blast không hợp lệ."));
    }

    let clean_link = validate_link(link)?;
    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("blasts")
        .insert(
            values! {
            id: id,
                user_id: user.id,
                content: clean_content,
                icon: &clean_icon,
                mood_type: &clean_mood,
                link: clean_link.as_deref(),
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    let blast = Blast::find_or_fail(id).await?;
    let members = ProfileService::new().members_map(&[user.id], origin).await?;
    Ok(to_dto(&blast, 0, members.get(&user.id).cloned()))
}

pub async fn delete_blast(blast_id: Uuid, actor: &User) -> laravel::Result<()> {
    let blast = Blast::find(blast_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    if blast.user_id != actor.id {
        return Err(laravel::abort(403));
    }

    db::table("blasts")
        .filter(col("id").eq(blast_id))
        .delete()
        .await?;
    Ok(())
}

pub async fn feed(viewer: &User, limit: u64, origin: &str) -> laravel::Result<Vec<BlastDto>> {
    let mut ids = FriendService::new().friend_ids(viewer.id).await?;
    ids.push(viewer.id);

    let blasts = Blast::query()
        .filter(Blast::user_id.is_in(ids))
        .order_by(Blast::id.desc())
        .limit(limit.clamp(1, 50))
        .get()
        .await?;

    enrich_blasts(blasts, origin).await
}

pub async fn user_blasts(
    username: &str,
    viewer: Option<Uuid>,
    limit: u64,
    origin: &str,
) -> laravel::Result<Vec<BlastDto>> {
    let normalized = username.trim().to_ascii_lowercase();
    let owner = User::query()
        .filter(User::username.eq(&normalized))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    if let Some(viewer_id) = viewer
        && viewer_id != owner.id
        && BlockService::new()
            .is_blocked_between(owner.id, viewer_id)
            .await?
    {
        return Err(laravel::abort(404));
    }

    let blasts = Blast::query()
        .filter(Blast::user_id.eq(owner.id))
        .order_by(Blast::id.desc())
        .limit(limit.clamp(1, 50))
        .get()
        .await?;

    enrich_blasts(blasts, origin).await
}

pub async fn latest_for_user(user_id: Uuid, origin: &str) -> laravel::Result<Option<BlastDto>> {
    let Some(blast) = Blast::query()
        .filter(Blast::user_id.eq(user_id))
        .order_by(Blast::id.desc())
        .first()
        .await?
    else {
        return Ok(None);
    };

    let mut list = enrich_blasts(vec![blast], origin).await?;
    Ok(list.pop())
}

pub async fn show_blast(
    blast_id: Uuid,
    viewer: Option<Uuid>,
    origin: &str,
) -> laravel::Result<BlastDetailDto> {
    let blast = Blast::find(blast_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    if let Some(viewer_id) = viewer
        && viewer_id != blast.user_id
        && BlockService::new()
            .is_blocked_between(blast.user_id, viewer_id)
            .await?
    {
        return Err(laravel::abort(404));
    }

    let raw_replies = db::table("blast_replies")
        .filter(col("blast_id").eq(blast.id))
        .order_by(col("id").asc())
        .get::<BlastReplyRecord>()
        .await?;

    let hidden: HashSet<Uuid> = match viewer {
        Some(vid) => BlockService::new()
            .hidden_ids(vid)
            .await?
            .into_iter()
            .collect(),
        None => HashSet::new(),
    };

    let visible_replies: Vec<BlastReplyRecord> = raw_replies
        .into_iter()
        .filter(|r| !hidden.contains(&r.author_id))
        .collect();

    let mut user_ids: Vec<Uuid> = visible_replies.iter().map(|r| r.author_id).collect();
    user_ids.push(blast.user_id);
    let members = ProfileService::new().members_map(&user_ids, origin).await?;

    let reply_count = visible_replies.len() as i64;
    let blast_dto = to_dto(&blast, reply_count, members.get(&blast.user_id).cloned());

    let replies = visible_replies
        .into_iter()
        .map(|r| {
            let can_delete =
                viewer.is_some_and(|vid| vid == r.author_id || vid == blast.user_id);
            BlastReplyDto {
                id: r.id,
                blast_id: r.blast_id,
                author_id: r.author_id,
                body: r.body,
                author: members.get(&r.author_id).cloned(),
                can_delete,
                created_at: r.created_at,
                updated_at: r.updated_at,
            }
        })
        .collect();

    Ok(BlastDetailDto {
        blast: blast_dto,
        replies,
        can_reply: viewer.is_some(),
    })
}

pub async fn add_reply(
    blast_id: Uuid,
    author: &User,
    body: &str,
    origin: &str,
) -> laravel::Result<BlastReplyDto> {
    let blast = Blast::find(blast_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    if author.id != blast.user_id
        && BlockService::new()
            .is_blocked_between(blast.user_id, author.id)
            .await?
    {
        return Err(laravel::abort(404));
    }

    let clean_body = body.trim();
    if clean_body.is_empty() || clean_body.chars().count() > 300 {
        return Err(fail("body", "Nội dung trả lời Blast phải từ 1 đến 300 ký tự."));
    }

    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("blast_replies")
        .insert(
            values! {
            id: id,
                blast_id: blast.id,
                author_id: author.id,
                body: clean_body,
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    let row = db::table("blast_replies")
        .filter(col("id").eq(id))
        .first::<BlastReplyRecord>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted blast reply could not be loaded"))?;

    let members = ProfileService::new().members_map(&[author.id], origin).await?;
    Ok(BlastReplyDto {
        id: row.id,
        blast_id: row.blast_id,
        author_id: row.author_id,
        body: row.body,
        author: members.get(&author.id).cloned(),
        can_delete: true,
        created_at: row.created_at,
        updated_at: row.updated_at,
    })
}

pub async fn delete_reply(reply_id: Uuid, actor: &User) -> laravel::Result<()> {
    let reply = db::table("blast_replies")
        .filter(col("id").eq(reply_id))
        .first::<BlastReplyRecord>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let blast = Blast::find(reply.blast_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    if reply.author_id != actor.id && blast.user_id != actor.id {
        return Err(laravel::abort(403));
    }

    db::table("blast_replies")
        .filter(col("id").eq(reply_id))
        .delete()
        .await?;
    Ok(())
}
