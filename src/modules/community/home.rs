use laravel::str::Uuid;
use std::collections::{HashMap, HashSet};

use laravel::db::{self, col, values};
use laravel::time::{Timestamp, ToSpan};
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::profile::UserProfile;

use super::models::{
    CommunityHomeDto, CommunityPersonCardDto, CommunityPickDto, CommunityPostCardDto, HotTopicDto, SearchResultDto,
};

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

fn escape_like(raw: &str) -> String {
    raw.replace('\\', "\\\\").replace('%', "\\%").replace('_', "\\_")
}

#[derive(Debug, Clone, db::FromRow)]
struct PublicPostRow {
    id: Uuid,
    author_id: Uuid,
    username: String,
    display_name: Option<String>,
    avatar_path: Option<String>,
    tagline: Option<String>,
    title: String,
    slug: String,
    excerpt: String,
    published_at: Option<Timestamp>,
    view_count: i64,
    comment_count: i64,
    distinct_commenters: i64,
}

fn avatar_url_from_path(avatar_path: Option<&str>) -> String {
    let rel = match avatar_path.map(str::trim).filter(|s| !s.is_empty()) {
        Some(path) => format!("/storage/{}", path.trim_start_matches('/')),
        None => UserProfile::DEFAULT_AVATAR.to_owned(),
    };
    if rel.starts_with('/') {
        laravel::url::to(&rel)
    } else {
        rel
    }
}

impl PublicPostRow {
    fn to_card(&self) -> CommunityPostCardDto {
        let author_name = self
            .display_name
            .as_deref()
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or(&self.username)
            .to_owned();

        CommunityPostCardDto {
            id: self.id,
            title: self.title.clone(),
            excerpt: self.excerpt.clone(),
            url: format!("/{}/blog/{}", self.username, self.slug),
            author_name,
            author_url: format!("/{}", self.username),
            avatar_url: avatar_url_from_path(self.avatar_path.as_deref()),
            published_at: self.published_at,
            view_count: self.view_count,
            comment_count: self.comment_count,
        }
    }

    fn score(&self) -> i64 {
        self.view_count.min(100) + 5 * self.distinct_commenters
    }
}

#[derive(Debug, Clone, db::FromRow)]
struct HotTagRow {
    id: Uuid,
    slug: String,
    name: String,
    total_posts: i64,
}

#[derive(Debug, Clone, db::FromRow)]
struct PersonRow {
    user_id: Uuid,
    username: String,
    display_name: Option<String>,
    avatar_path: Option<String>,
    tagline: Option<String>,
    blog_slug: Option<String>,
    blog_title: Option<String>,
    joined_at: Option<Timestamp>,
}

impl PersonRow {
    fn to_card(&self) -> CommunityPersonCardDto {
        let title = self
            .display_name
            .as_deref()
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or(&self.username)
            .to_owned();
        let subtitle = self
            .blog_title
            .as_deref()
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(str::to_owned)
            .unwrap_or_else(|| format!("Blog của {title}"));
        let slug = self.blog_slug.as_deref().unwrap_or(&self.username);

        CommunityPersonCardDto {
            key: format!("user-{}", self.user_id),
            title,
            subtitle,
            tagline: self.tagline.clone().unwrap_or_default(),
            image: avatar_url_from_path(self.avatar_path.as_deref()),
            url: format!("/{slug}"),
            joined_at: self.joined_at,
        }
    }
}

#[derive(Debug, Clone, db::FromRow)]
struct MediaSearchRow {
    id: Uuid,
    caption: Option<String>,
    album_name: Option<String>,
    blog_slug: Option<String>,
    blog_title: Option<String>,
}

pub async fn community_home() -> laravel::Result<CommunityHomeDto> {
    let now_zdt = laravel::now();
    let now = now_zdt.timestamp();
    let thirty_days_ago = (now_zdt.clone() - 30.days()).timestamp();
    let sixty_days_ago = (now_zdt - 60.days()).timestamp();

    let ranked_posts = db::query!(
        "SELECT p.id,
                p.author_id,
                u.username,
                up.display_name,
                up.avatar_path,
                up.tagline,
                p.title,
                p.slug,
                p.excerpt,
                p.published_at,
                p.view_count,
                (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id AND c.deleted_at IS NULL)::bigint AS comment_count,
                (SELECT COUNT(DISTINCT c.author_id) FROM comments c WHERE c.post_id = p.id AND c.deleted_at IS NULL AND c.author_id <> p.author_id)::bigint AS distinct_commenters
         FROM posts p
         JOIN blogs b ON b.id = p.blog_id
         JOIN users u ON u.id = p.author_id
         LEFT JOIN user_profiles up ON up.user_id = u.id
         WHERE p.deleted_at IS NULL
           AND p.visibility = 'public'
           AND p.published_at IS NOT NULL
           AND p.published_at <= {now}
           AND p.published_at >= {thirty_days_ago}
         ORDER BY p.published_at DESC, p.id DESC
         LIMIT 200"
    )
    .select_as::<PublicPostRow>()
    .await?;

    // Daily blogs: top 5 ranked distinct-author posts
    let mut by_score = ranked_posts.clone();
    by_score.sort_by(|a, b| b.score().cmp(&a.score()).then_with(|| b.id.cmp(&a.id)));

    let mut daily_blogs = Vec::new();
    let mut seen_authors = HashSet::new();
    for post in &by_score {
        if daily_blogs.len() >= 5 {
            break;
        }
        if seen_authors.insert(post.author_id) {
            daily_blogs.push(post.to_card());
        }
    }

    // Notices
    let notices = list_picks(Some("notice")).await?.into_iter().take(4).collect();

    // Hot topics: top 2 tags used by public posts in the last 60 days
    let hot_tags = db::query!(
        "SELECT t.id, t.slug, t.name, COUNT(DISTINCT pt.post_id)::bigint AS total_posts
         FROM tags t
         JOIN post_tag pt ON pt.tag_id = t.id
         JOIN posts p ON p.id = pt.post_id
         WHERE p.deleted_at IS NULL
           AND p.visibility = 'public'
           AND p.published_at IS NOT NULL
           AND p.published_at <= {now}
           AND p.published_at >= {sixty_days_ago}
         GROUP BY t.id, t.slug, t.name
         ORDER BY total_posts DESC, t.name ASC
         LIMIT 2"
    )
    .select_as::<HotTagRow>()
    .await?;

    let mut hot_topics = Vec::with_capacity(hot_tags.len());
    for tag in hot_tags {
        let tag_id = tag.id;
        let posts_for_tag = db::query!(
            "SELECT p.id,
                    p.author_id,
                    u.username,
                    up.display_name,
                    up.avatar_path,
                    up.tagline,
                    p.title,
                    p.slug,
                    p.excerpt,
                    p.published_at,
                    p.view_count,
                    (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id AND c.deleted_at IS NULL)::bigint AS comment_count,
                    0::bigint AS distinct_commenters
             FROM posts p
             JOIN post_tag pt ON pt.post_id = p.id AND pt.tag_id = {tag_id}
             JOIN blogs b ON b.id = p.blog_id
             JOIN users u ON u.id = p.author_id
             LEFT JOIN user_profiles up ON up.user_id = u.id
             WHERE p.deleted_at IS NULL
               AND p.visibility = 'public'
               AND p.published_at IS NOT NULL
               AND p.published_at <= {now}
             ORDER BY p.published_at DESC, p.id DESC
             LIMIT 20"
        )
        .select_as::<PublicPostRow>()
        .await?;

        let mut author_seen = HashSet::new();
        let mut topic_posts = Vec::new();
        for p in posts_for_tag {
            if topic_posts.len() >= 6 {
                break;
            }
            if author_seen.insert(p.author_id) {
                topic_posts.push(p.to_card());
            }
        }

        hot_topics.push(HotTopicDto {
            slug: tag.slug,
            name: tag.name,
            count: tag.total_posts,
            posts: topic_posts,
        });
    }

    // Featured bloggers: editorial picks first, then qualified active bloggers
    let featured_picks = list_picks(Some("featured")).await?;
    let mut featured_ids: Vec<Uuid> = Vec::new();
    let mut picked_set = HashSet::new();
    for pick in featured_picks {
        if let Some(uid) = pick.user_id
            && picked_set.insert(uid)
        {
            featured_ids.push(uid);
        }
    }

    let mut by_author: HashMap<Uuid, Vec<&PublicPostRow>> = HashMap::new();
    for post in &ranked_posts {
        by_author.entry(post.author_id).or_default().push(post);
    }

    let mut qualified: Vec<(Uuid, i64)> = by_author
        .into_iter()
        .filter_map(|(author_id, posts)| {
            let enough_posts = posts.len() >= 2;
            let total_commenters: i64 = posts.iter().map(|p| p.distinct_commenters).sum();
            let total_views: i64 = posts.iter().map(|p| p.view_count.min(100)).sum();
            let profile_complete = posts[0].avatar_path.as_deref().is_some_and(|s| !s.trim().is_empty())
                && posts[0].tagline.as_deref().is_some_and(|s| !s.trim().is_empty());

            if enough_posts && total_commenters >= 3 && total_views >= 100 && profile_complete {
                let total_score: i64 = posts.iter().map(|p| p.score()).sum();
                Some((author_id, total_score))
            } else {
                None
            }
        })
        .collect();

    qualified.sort_by_key(|q| std::cmp::Reverse(q.1));
    for (uid, _) in qualified {
        if picked_set.insert(uid) {
            featured_ids.push(uid);
        }
    }
    featured_ids.truncate(8);

    let featured_bloggers = load_person_cards(&featured_ids).await?;

    // Latest 8 public posts overall
    let latest_rows = db::query!(
        "SELECT p.id,
                p.author_id,
                u.username,
                up.display_name,
                up.avatar_path,
                up.tagline,
                p.title,
                p.slug,
                p.excerpt,
                p.published_at,
                p.view_count,
                (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id AND c.deleted_at IS NULL)::bigint AS comment_count,
                0::bigint AS distinct_commenters
         FROM posts p
         JOIN blogs b ON b.id = p.blog_id
         JOIN users u ON u.id = p.author_id
         LEFT JOIN user_profiles up ON up.user_id = u.id
         WHERE p.deleted_at IS NULL
           AND p.visibility = 'public'
           AND p.published_at IS NOT NULL
           AND p.published_at <= {now}
         ORDER BY p.published_at DESC, p.id DESC
         LIMIT 8"
    )
    .select_as::<PublicPostRow>()
    .await?;

    let latest_posts = latest_rows.into_iter().map(|p| p.to_card()).collect();

    Ok(CommunityHomeDto {
        daily_blogs,
        notices,
        hot_topics,
        featured_bloggers,
        latest_posts,
    })
}

async fn load_person_cards(ids: &[Uuid]) -> laravel::Result<Vec<CommunityPersonCardDto>> {
    if ids.is_empty() {
        return Ok(Vec::new());
    }
    let rows = db::query!(
        "SELECT u.id AS user_id,
                u.username,
                up.display_name,
                up.avatar_path,
                up.tagline,
                b.slug AS blog_slug,
                b.title AS blog_title,
                u.created_at AS joined_at
         FROM users u
         LEFT JOIN user_profiles up ON up.user_id = u.id
         LEFT JOIN blogs b ON b.user_id = u.id"
    )
    .select_as::<PersonRow>()
    .await?;

    let by_id: HashMap<Uuid, CommunityPersonCardDto> = rows
        .into_iter()
        .filter(|r| ids.contains(&r.user_id))
        .map(|r| (r.user_id, r.to_card()))
        .collect();

    Ok(ids.iter().filter_map(|id| by_id.get(id).cloned()).collect())
}

/// Người đăng ký gần nhất, mới nhất trước.
pub async fn new_members(limit: i64) -> laravel::Result<Vec<CommunityPersonCardDto>> {
    let rows = db::query!(
        "SELECT u.id AS user_id,
                u.username,
                up.display_name,
                up.avatar_path,
                up.tagline,
                b.slug AS blog_slug,
                b.title AS blog_title,
                u.created_at AS joined_at
         FROM users u
         LEFT JOIN user_profiles up ON up.user_id = u.id
         LEFT JOIN blogs b ON b.user_id = u.id
         ORDER BY u.created_at DESC, u.id DESC
         LIMIT {limit}"
    )
    .select_as::<PersonRow>()
    .await?;
    Ok(rows.iter().map(PersonRow::to_card).collect())
}

pub async fn search(query: &str, search_type: &str) -> laravel::Result<Vec<SearchResultDto>> {
    let trimmed = query.trim();
    if trimmed.is_empty() {
        return Ok(Vec::new());
    }

    let truncated: String = trimmed.chars().take(80).collect();
    let like = format!("%{}%", escape_like(&truncated));

    match search_type.trim() {
        "blog" => {
            let rows = db::query!(
                "SELECT u.id AS user_id,
                        u.username,
                        up.display_name,
                        up.avatar_path,
                        up.tagline,
                        b.slug AS blog_slug,
                        b.title AS blog_title,
                        u.created_at AS joined_at
                 FROM blogs b
                 JOIN users u ON u.id = b.user_id
                 LEFT JOIN user_profiles up ON up.user_id = u.id
                 WHERE b.title ILIKE {like} OR b.slug ILIKE {like}
                 ORDER BY b.id DESC
                 LIMIT 20"
            )
            .select_as::<PersonRow>()
            .await?;

            Ok(rows
                .into_iter()
                .map(|r| {
                    let card = r.to_card();
                    SearchResultDto {
                        key: format!("blog-{}", r.user_id),
                        title: card.subtitle,
                        subtitle: card.title,
                        image: card.image,
                        url: card.url,
                    }
                })
                .collect())
        }
        "nickname" => {
            let rows = db::query!(
                "SELECT u.id AS user_id,
                        u.username,
                        up.display_name,
                        up.avatar_path,
                        up.tagline,
                        b.slug AS blog_slug,
                        b.title AS blog_title,
                        u.created_at AS joined_at
                 FROM users u
                 LEFT JOIN user_profiles up ON up.user_id = u.id
                 LEFT JOIN blogs b ON b.user_id = u.id
                 WHERE u.username ILIKE {like} OR COALESCE(up.display_name, '') ILIKE {like}
                 ORDER BY u.id DESC
                 LIMIT 20"
            )
            .select_as::<PersonRow>()
            .await?;

            Ok(rows
                .into_iter()
                .map(|r| {
                    let card = r.to_card();
                    SearchResultDto {
                        key: card.key,
                        title: card.title,
                        subtitle: card.subtitle,
                        image: card.image,
                        url: card.url,
                    }
                })
                .collect())
        }
        "image" => {
            let rows = db::query!(
                "SELECT a.id,
                        a.caption,
                        al.name AS album_name,
                        b.slug AS blog_slug,
                        b.title AS blog_title
                 FROM media_assets a
                 LEFT JOIN media_albums al ON al.id = a.album_id
                 LEFT JOIN blogs b ON b.id = a.blog_id
                 WHERE a.kind IN ('photo', 'image')
                   AND a.blog_id IS NOT NULL
                   AND (a.album_id IS NULL OR al.visibility = 'public')
                   AND (COALESCE(a.caption, '') ILIKE {like} OR COALESCE(al.name, '') ILIKE {like})
                 ORDER BY a.id DESC
                 LIMIT 24"
            )
            .select_as::<MediaSearchRow>()
            .await?;

            Ok(rows
                .into_iter()
                .map(|m| SearchResultDto {
                    key: format!("img-{}", m.id),
                    title: m.caption.or(m.album_name).unwrap_or_else(|| "Hình ảnh".to_owned()),
                    subtitle: m.blog_title.unwrap_or_default(),
                    image: laravel::url::to(&format!("/api/media/assets/{}/file", m.id)),
                    url: format!("/{}", m.blog_slug.unwrap_or_default()),
                })
                .collect())
        }
        _ => {
            let now = laravel::now().timestamp();
            let rows = db::query!(
                "SELECT p.id,
                        p.author_id,
                        u.username,
                        up.display_name,
                        up.avatar_path,
                        up.tagline,
                        p.title,
                        p.slug,
                        p.excerpt,
                        p.published_at,
                        p.view_count,
                        0::bigint AS comment_count,
                        0::bigint AS distinct_commenters
                 FROM posts p
                 JOIN blogs b ON b.id = p.blog_id
                 JOIN users u ON u.id = p.author_id
                 LEFT JOIN user_profiles up ON up.user_id = u.id
                 WHERE p.deleted_at IS NULL
                   AND p.visibility = 'public'
                   AND p.published_at IS NOT NULL
                   AND p.published_at <= {now}
                   AND (p.title ILIKE {like} OR p.excerpt ILIKE {like})
                 ORDER BY p.published_at DESC, p.id DESC
                 LIMIT 20"
            )
            .select_as::<PublicPostRow>()
            .await?;

            Ok(rows
                .into_iter()
                .map(|p| {
                    let card = p.to_card();
                    SearchResultDto {
                        key: format!("post-{}", card.id),
                        title: card.title,
                        subtitle: format!("{} · {}", card.author_name, card.excerpt),
                        image: String::new(),
                        url: card.url,
                    }
                })
                .collect())
        }
    }
}

pub async fn list_picks(kind: Option<&str>) -> laravel::Result<Vec<CommunityPickDto>> {
    match kind.map(str::trim).filter(|s| !s.is_empty()) {
        Some(k) => {
            if !matches!(k, "featured" | "notice") {
                return Err(fail("kind", "Loại chọn lọc cộng đồng không hợp lệ."));
            }
            db::query!(
                "SELECT c.id, c.kind, c.user_id, u.username, c.title, c.body, c.url, c.created_at
                 FROM community_picks c
                 LEFT JOIN users u ON u.id = c.user_id
                 WHERE c.deleted_at IS NULL AND c.kind = {k}
                 ORDER BY c.id DESC"
            )
            .select_as::<CommunityPickDto>()
            .await
        }
        None => {
            db::query!(
                "SELECT c.id, c.kind, c.user_id, u.username, c.title, c.body, c.url, c.created_at
                 FROM community_picks c
                 LEFT JOIN users u ON u.id = c.user_id
                 WHERE c.deleted_at IS NULL
                 ORDER BY c.id DESC"
            )
            .select_as::<CommunityPickDto>()
            .await
        }
    }
}

fn validate_pick_url(raw: Option<&str>) -> laravel::Result<Option<String>> {
    let Some(trimmed) = raw.map(str::trim).filter(|s| !s.is_empty()) else {
        return Ok(None);
    };
    if trimmed.chars().count() > 500 || trimmed.bytes().any(|b| b <= 0x20) || trimmed.starts_with("//") {
        return Err(fail("url", "Liên kết không hợp lệ."));
    }
    let lower = trimmed.to_ascii_lowercase();
    if trimmed.starts_with('/') || lower.starts_with("http://") || lower.starts_with("https://") {
        Ok(Some(trimmed.to_owned()))
    } else {
        Err(fail("url", "Liên kết phải là đường dẫn nội bộ hoặc http(s)://."))
    }
}

pub async fn create_pick(
    kind: &str,
    username: Option<&str>,
    title: Option<&str>,
    body: Option<&str>,
    url: Option<&str>,
) -> laravel::Result<CommunityPickDto> {
    let clean_kind = kind.trim().to_ascii_lowercase();
    if !matches!(clean_kind.as_str(), "featured" | "notice") {
        return Err(fail("kind", "Loại chọn lọc phải là featured hoặc notice."));
    }

    let user_id = match clean_kind.as_str() {
        "featured" => {
            let uname = username
                .map(str::trim)
                .filter(|s| !s.is_empty())
                .map(str::to_ascii_lowercase)
                .ok_or_else(|| fail("username", "Cần chọn thành viên cho Blogger nổi bật."))?;
            let user = User::query()
                .filter(User::username.eq(&uname))
                .first()
                .await?
                .ok_or_else(|| fail("username", "Không tìm thấy thành viên này."))?;
            Some(user.id)
        }
        _ => None,
    };

    let clean_title = match title.map(str::trim).filter(|s| !s.is_empty()) {
        Some(t) => {
            if t.chars().count() > 160 {
                return Err(fail("title", "Tiêu đề tối đa 160 ký tự."));
            }
            Some(t.to_owned())
        }
        None if clean_kind == "notice" => {
            return Err(fail("title", "Thông báo cộng đồng cần có tiêu đề."));
        }
        None => None,
    };

    let clean_body = match body.map(str::trim).filter(|s| !s.is_empty()) {
        Some(b) => {
            if b.chars().count() > 600 {
                return Err(fail("body", "Nội dung tối đa 600 ký tự."));
            }
            Some(b.to_owned())
        }
        None => None,
    };

    let clean_url = validate_pick_url(url)?;
    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("community_picks")
        .insert(values! {
        id: id,
            kind: clean_kind.as_str(),
            user_id: user_id,
            title: clean_title.as_deref(),
            body: clean_body.as_deref(),
            url: clean_url.as_deref(),
            created_at: &now,
            updated_at: &now,
        })
        .await?;

    find_pick(id)
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted community pick could not be loaded"))
}

/// Một mục chưa xoá, kèm tên đăng nhập của thành viên được nêu (nếu có).
pub async fn find_pick(id: Uuid) -> laravel::Result<Option<CommunityPickDto>> {
    db::query!("SELECT c.id, c.kind, c.user_id, u.username, c.title, c.body, c.url, c.created_at FROM community_picks c LEFT JOIN users u ON u.id = c.user_id WHERE c.id = {id} AND c.deleted_at IS NULL")
        .select_one_as::<CommunityPickDto>()
        .await
}

pub async fn delete_pick(id: Uuid) -> laravel::Result<()> {
    let now = laravel::now();
    let affected = db::table("community_picks")
        .filter(col("id").eq(id) & col("deleted_at").is_null())
        .update(values! {
            deleted_at: &now,
            updated_at: &now,
        })
        .await?;

    if affected == 0 {
        return Err(laravel::abort(404));
    }
    Ok(())
}

/// Sửa tiêu đề/nội dung/liên kết của một mục (loại và thành viên nổi bật giữ nguyên).
pub async fn update_pick(id: Uuid, title: Option<&str>, body: Option<&str>, url: Option<&str>) -> laravel::Result<()> {
    let pick = find_pick(id).await?.ok_or_else(|| laravel::abort(404))?;
    let clean_title = match title.map(str::trim).filter(|s| !s.is_empty()) {
        Some(t) if t.chars().count() > 160 => return Err(fail("title", "Tiêu đề tối đa 160 ký tự.")),
        Some(t) => Some(t.to_owned()),
        None if pick.kind == "notice" => return Err(fail("title", "Thông báo cộng đồng cần có tiêu đề.")),
        None => None,
    };
    let clean_body = match body.map(str::trim).filter(|s| !s.is_empty()) {
        Some(b) if b.chars().count() > 600 => return Err(fail("body", "Nội dung tối đa 600 ký tự.")),
        Some(b) => Some(b.to_owned()),
        None => None,
    };
    let clean_url = validate_pick_url(url)?;
    let now = laravel::now();
    db::table("community_picks")
        .filter(col("id").eq(id))
        .update(values! { title: clean_title.as_deref(), body: clean_body.as_deref(), url: clean_url.as_deref(), updated_at: &now })
        .await?;
    Ok(())
}
