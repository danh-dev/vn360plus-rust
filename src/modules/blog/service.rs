use laravel::str::Uuid;
use laravel::db::{self, Builder, col};
use laravel::pagination::Paginator;
use laravel::{Result, abort};

use crate::models::User;
use crate::modules::friends::{BlockService, FriendService};

use super::models::{Blog, FolderCount, LinkedPost, PostDetail, PostSummary, Tag};

pub(super) const POST_SUMMARY: [&str; 11] = [
    "id", "author_id", "folder_id", "title", "slug", "excerpt",
    "visibility", "mood", "view_count", "is_highlighted", "published_at",
];

/// Bộ lọc danh sách bài của một blog (cùng các tham số mà trang `/{username}/blog` nhận trên query string).
#[derive(Debug, Default, Clone, Copy)]
pub struct PostFilter<'a> {
    pub folder: Option<&'a str>,
    pub tag: Option<&'a str>,
    /// `YYYY-MM`
    pub month: Option<&'a str>,
    /// Tìm trong tiêu đề và đoạn trích.
    pub q: Option<&'a str>,
}

/// `2026-11` → khoảng `[đầu tháng, đầu tháng sau)` theo UTC; chuỗi sai dạng thì `None`.
fn month_range(month: &str) -> Option<(laravel::time::Timestamp, laravel::time::Timestamp)> {
    let (year, mon) = month.split_once('-')?;
    let (year, mon): (i32, u32) = (year.parse().ok()?, mon.parse().ok()?);
    if !(1..=12).contains(&mon) || !(1970..=9999).contains(&year) {
        return None;
    }
    let (ny, nm) = if mon == 12 { (year + 1, 1) } else { (year, mon + 1) };
    let start = format!("{year:04}-{mon:02}-01T00:00:00Z").parse::<laravel::time::Timestamp>().ok()?;
    let end = format!("{ny:04}-{nm:02}-01T00:00:00Z").parse::<laravel::time::Timestamp>().ok()?;
    Some((start, end))
}

fn like_pattern(raw: &str) -> String {
    let truncated: String = raw.trim().chars().take(80).collect();
    let escaped = truncated.replace('\\', "\\\\").replace('%', "\\%").replace('_', "\\_");
    format!("%{escaped}%")
}

/// Blog mẫu để xem thử giao diện: `demo` nếu có, không thì blog tạo sớm nhất.
pub async fn sample_blog() -> Result<Option<Blog>> {
    match Blog::query().filter(Blog::slug.eq("demo")).first().await? {
        Some(blog) => Ok(Some(blog)),
        None => Ok(Blog::query().order_by(Blog::id.asc()).first().await?),
    }
}

pub async fn resolve_blog(slug_or_username: &str) -> Result<(Blog, User)> {
    let slug = slug_or_username.trim().to_ascii_lowercase();
    if let Some(blog) = Blog::query().filter(Blog::slug.eq(&slug)).first().await? {
        let owner = User::find_or_fail(blog.user_id).await?;
        return Ok((blog, owner));
    }

    let owner = User::query()
        .filter(User::username.eq(&slug))
        .first()
        .await?
        .ok_or_else(|| abort(404))?;
    let blog = match Blog::query().filter(Blog::user_id.eq(owner.id)).first().await? {
        Some(blog) => blog,
        None => super::write_service::ensure_blog_for_user(&owner).await?,
    };
    Ok((blog, owner))
}

pub async fn index(
    blog: &Blog,
    owner: &User,
    viewer: Option<Uuid>,
    filter: &PostFilter<'_>,
) -> Result<Paginator<LinkedPost>> {
    let mut posts = visible_posts(blog, viewer).await?;
    if let Some((from, to)) = filter.month.and_then(month_range) {
        posts = posts.filter(col("published_at").ge(from) & col("published_at").lt(to));
    }
    if let Some(q) = filter.q.map(str::trim).filter(|q| !q.is_empty()) {
        let pattern = like_pattern(q);
        posts = posts.filter(col("title").like(&pattern) | col("excerpt").like(&pattern));
    }
    if let Some(slug) = filter.folder.map(str::trim).filter(|slug| !slug.is_empty()) {
        let folders = db::table("folders")
            .select(["id"])
            .filter(col("blog_id").eq(blog.id) & col("slug").eq(slug));
        posts = posts.filter(col("folder_id").is_in(folders));
    }

    if let Some(tag_slug) = filter.tag.map(str::trim).filter(|s| !s.is_empty()) {
        let normalized_tag = tag_slug.to_ascii_lowercase();
        let matching_tags = db::table("tags")
            .select(["id"])
            .filter(col("slug").eq(normalized_tag));
        let post_ids = db::table("post_tag")
            .select(["post_id"])
            .filter(col("tag_id").is_in(matching_tags));
        posts = posts.filter(col("id").is_in(post_ids));
    }

    let per_page = blog.posts_per_page.clamp(1, 100) as u64;
    let page = posts
        .select(POST_SUMMARY)
        .order_by(col("is_highlighted").desc())
        .order_by(col("published_at").desc())
        .order_by(col("id").desc())
        .paginate::<PostSummary>(per_page)
        .await?
        .with_query_string();

    Ok(page.map(|post| LinkedPost {
        url: post_url(owner, &post.slug),
        post,
    }))
}

/// Id trong URL kiểu cũ: `{uuid}-{slug}` (bản Rust trước 05/12) hoặc `{số}-{slug}` / `{số}` (bản PHP, id số = giá trị cuối của uuid).
fn post_id_from_param(param: &str) -> Option<Uuid> {
    if let Some(uuid) = param.get(..36).and_then(|head| head.parse::<Uuid>().ok()) {
        return Some(uuid);
    }
    let digits = param.split('-').next()?;
    (!digits.is_empty() && digits.bytes().all(|b| b.is_ascii_digit()))
        .then(|| digits.parse::<u64>().ok().map(|n| Uuid::from_u128(n as u128)))
        .flatten()
}

/// Bài ứng với tham số URL: đúng slug thì hiện; slug cũ (đã đổi) hay URL kiểu cũ có id thì trả bài để handler chuyển 301 về URL chuẩn.
pub enum PostLookup {
    Found(PostDetail),
    Moved(PostDetail),
}

pub async fn show(blog: &Blog, viewer: Option<Uuid>, post_param: &str) -> Result<PostLookup> {
    if let Some(post) = visible_posts(blog, viewer).await?.filter(col("slug").eq(post_param)).first::<PostDetail>().await? {
        return Ok(PostLookup::Found(post));
    }
    let old_slug: Option<Uuid> = db::table("post_slug_redirects")
        .filter(col("blog_id").eq(blog.id) & col("slug").eq(post_param))
        .value("post_id")
        .await?;
    let id = old_slug.or_else(|| post_id_from_param(post_param)).ok_or_else(|| abort(404))?;
    visible_posts(blog, viewer)
        .await?
        .filter(col("id").eq(id))
        .first::<PostDetail>()
        .await?
        .map(PostLookup::Moved)
        .ok_or_else(|| abort(404))
}

pub async fn visible_post_by_id(post_id: Uuid, viewer: Option<Uuid>) -> Result<(Blog, PostDetail)> {
    let blog_id: Option<Uuid> = db::table("posts")
        .filter(col("id").eq(post_id) & col("deleted_at").is_null())
        .value("blog_id")
        .await?;
    let Some(blog_id) = blog_id else {
        return Err(abort(404));
    };

    let blog = Blog::find(blog_id).await?.ok_or_else(|| abort(404))?;
    let post = visible_posts(&blog, viewer)
        .await?
        .filter(col("id").eq(post_id))
        .first::<PostDetail>()
        .await?
        .ok_or_else(|| abort(404))?;

    Ok((blog, post))
}

pub async fn load_post_tags(post_id: Uuid) -> Result<Vec<Tag>> {
    db::table("tags")
        .select(["tags.id", "tags.name", "tags.slug"])
        .join("post_tag", col("tags.id").eq(col("post_tag.tag_id")))
        .filter(col("post_tag.post_id").eq(post_id))
        .order_by(col("tags.name").asc())
        .get::<Tag>()
        .await
}

pub fn post_url(owner: &User, slug: &str) -> String {
    post_url_of(&owner.username, slug)
}

pub fn post_url_of(username: &str, slug: &str) -> String {
    format!("/{username}/blog/{slug}")
}

pub(super) async fn visible_posts(blog: &Blog, viewer: Option<Uuid>) -> Result<Builder> {
    let posts = db::table("posts")
        .filter(col("blog_id").eq(blog.id) & col("deleted_at").is_null());

    if viewer == Some(blog.user_id) {
        return Ok(posts);
    }

    let mut audience = vec!["public"];
    if let Some(viewer_id) = viewer {
        let blocks = BlockService::new();
        if blocks.is_blocked_between(blog.user_id, viewer_id).await? {
            return Err(abort(404));
        }
        if FriendService::new().are_friends(blog.user_id, viewer_id).await? {
            audience.push("friends");
            match blocks.circle_of(blog.user_id, viewer_id).await?.as_deref() {
                Some("family") => audience.push("family"),
                Some("close") => audience.push("close"),
                _ => {}
            }
        }
    }

    Ok(posts.filter(
        col("visibility").is_in(audience)
            & col("published_at").le(laravel::now().timestamp()),
    ))
}

/// Thư mục của blog kèm số bài người xem thấy được (thư mục rỗng vẫn có mặt với 0 bài).
pub async fn folder_counts(blog: &Blog, viewer: Option<Uuid>) -> Result<Vec<FolderCount>> {
    let folders = super::write_service::list_folders(blog.id).await?;
    let mut out = Vec::with_capacity(folders.len());
    for folder in folders {
        let count = visible_posts(blog, viewer).await?.filter(col("folder_id").eq(folder.id)).count().await?;
        out.push(FolderCount { id: folder.id, name: folder.name, slug: folder.slug, count });
    }
    Ok(out)
}

/// Thẻ đang dùng trong các bài người xem thấy được của blog.
pub async fn blog_tags(blog: &Blog, viewer: Option<Uuid>) -> Result<Vec<Tag>> {
    let post_ids = visible_posts(blog, viewer).await?.select(["id"]);
    db::table("tags")
        .select(["tags.id", "tags.name", "tags.slug"])
        .join("post_tag", col("tags.id").eq(col("post_tag.tag_id")))
        .filter(col("post_tag.post_id").is_in(post_ids))
        .group_by(["tags.id", "tags.name", "tags.slug"])
        .order_by(col("tags.name").asc())
        .get::<Tag>()
        .await
}

/// Thẻ của nhiều bài một lượt (`post_id` → thẻ).
pub async fn tags_for_posts(ids: &[Uuid]) -> Result<std::collections::HashMap<Uuid, Vec<Tag>>> {
    #[derive(db::FromRow)]
    struct Row {
        post_id: Uuid,
        id: Uuid,
        name: String,
        slug: String,
    }
    let mut map: std::collections::HashMap<Uuid, Vec<Tag>> = std::collections::HashMap::new();
    if ids.is_empty() {
        return Ok(map);
    }
    let rows = db::table("tags")
        .select(["post_tag.post_id", "tags.id", "tags.name", "tags.slug"])
        .join("post_tag", col("tags.id").eq(col("post_tag.tag_id")))
        .filter(col("post_tag.post_id").is_in(ids.to_vec()))
        .order_by(col("tags.name").asc())
        .get::<Row>()
        .await?;
    for row in rows {
        map.entry(row.post_id).or_default().push(Tag { id: row.id, name: row.name, slug: row.slug });
    }
    Ok(map)
}

/// Số bình luận chưa xóa của từng bài (`post_id` → số).
pub async fn comment_counts(ids: &[Uuid]) -> Result<std::collections::HashMap<Uuid, i64>> {
    #[derive(db::FromRow)]
    struct Row {
        post_id: Uuid,
        total: i64,
    }
    if ids.is_empty() {
        return Ok(Default::default());
    }
    let rows = db::table("comments")
        .select(("post_id", col("*").count().alias("total")))
        .filter(col("post_id").is_in(ids.to_vec()) & col("deleted_at").is_null())
        .group_by(["post_id"])
        .get::<Row>()
        .await?;
    Ok(rows.into_iter().map(|r| (r.post_id, r.total)).collect())
}

/// Thời điểm đăng của các bài người xem thấy được trong `[from, to)` (để dựng lịch).
pub async fn published_between(
    blog: &Blog,
    viewer: Option<Uuid>,
    from: laravel::time::Timestamp,
    to: laravel::time::Timestamp,
) -> Result<Vec<laravel::time::Timestamp>> {
    #[derive(db::FromRow)]
    struct Row {
        published_at: Option<laravel::time::Timestamp>,
    }
    let rows = visible_posts(blog, viewer)
        .await?
        .select(["published_at"])
        .filter(col("published_at").ge(from) & col("published_at").lt(to))
        .get::<Row>()
        .await?;
    Ok(rows.into_iter().filter_map(|r| r.published_at).collect())
}

/// Bài có tâm trạng, mới nhất trước (dải "Tâm trạng"); `offset` để lùi về các bài cũ hơn.
pub async fn mood_posts(blog: &Blog, viewer: Option<Uuid>, limit: u64, offset: u64) -> Result<Vec<PostSummary>> {
    visible_posts(blog, viewer)
        .await?
        .filter(col("mood").is_not_null())
        .select(POST_SUMMARY)
        .order_by(col("published_at").desc())
        .order_by(col("id").desc())
        .limit(limit)
        .offset(offset)
        .get::<PostSummary>()
        .await
}

/// Bình luận mới nhất trên các bài (công khai, hoặc mọi bài nếu người xem là chủ blog).
#[derive(Debug, Clone, db::FromRow, serde::Serialize)]
pub struct RecentComment {
    pub id: Uuid,
    pub post_id: Uuid,
    pub author_id: Uuid,
    pub body: String,
    pub created_at: laravel::time::Timestamp,
    pub title: String,
    pub slug: String,
}

pub async fn recent_comments(blog: &Blog, viewer: Option<Uuid>, limit: u64) -> Result<Vec<RecentComment>> {
    let mut query = db::table("comments")
        .select(["comments.id", "comments.post_id", "comments.author_id", "comments.body", "comments.created_at", "posts.title", "posts.slug"])
        .join("posts", col("posts.id").eq(col("comments.post_id")))
        .filter(col("posts.blog_id").eq(blog.id) & col("comments.deleted_at").is_null() & col("posts.deleted_at").is_null());
    if viewer != Some(blog.user_id) {
        query = query.filter(col("posts.visibility").eq("public") & col("posts.published_at").le(laravel::now().timestamp()));
    }
    query.order_by(col("comments.id").desc()).limit(limit).get::<RecentComment>().await
}

/// Mọi bài chưa xóa của blog (kể cả riêng tư, hẹn giờ) cho chức năng xuất dữ liệu của chính chủ.
pub async fn all_posts_for_export(blog: &Blog) -> Result<Vec<PostDetail>> {
    db::table("posts")
        .filter(col("blog_id").eq(blog.id) & col("deleted_at").is_null())
        .order_by(col("id").asc())
        .get::<PostDetail>()
        .await
}

/// Bài nổi bật (do quản trị đánh dấu).
pub async fn is_highlighted(post_id: Uuid) -> laravel::Result<bool> {
    Ok(laravel::db::table("posts").select(("is_highlighted",)).filter(laravel::db::col("id").eq(post_id)).first::<(bool,)>().await?.map(|r| r.0).unwrap_or(false))
}

pub async fn set_highlighted(post_id: Uuid, highlighted: bool) -> laravel::Result<()> {
    let now = laravel::now();
    laravel::db::table("posts").filter(laravel::db::col("id").eq(post_id)).update(laravel::db::values! { is_highlighted: highlighted, updated_at: &now }).await?;
    Ok(())
}
