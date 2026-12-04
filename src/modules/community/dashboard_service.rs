//! Dữ liệu bảng tin của thành viên: dòng bài của tôi và bạn bè, số liệu cá nhân, hoạt động mới trên blog.
//! Chỉ truy vấn; việc trình bày (nhãn, URL, HTML) ở lớp handler của từng context.
use laravel::str::Uuid;
use laravel::db;
use laravel::time::Timestamp;

#[derive(Debug, Clone, laravel::db::FromRow)]
pub struct FeedPostRow {
    pub id: Uuid,
    pub author_id: Uuid,
    pub slug: String,
    pub title: String,
    pub excerpt: String,
    pub username: String,
    pub display_name: Option<String>,
    pub published_at: Option<Timestamp>,
}

#[derive(Debug, Clone, laravel::db::FromRow)]
pub struct CountRow {
    pub total: i64,
}

#[derive(Debug, Clone, laravel::db::FromRow)]
pub struct MyPostRow {
    pub id: Uuid,
    pub slug: String,
    pub title: String,
    pub visibility: String,
    pub view_count: i64,
    pub comments: i64,
}

#[derive(Debug, Clone, laravel::db::FromRow)]
pub struct ActivityRow {
    pub kind: String,
    pub ref_id: Uuid,
    pub at: Timestamp,
    pub who_id: Uuid,
    pub text: String,
    pub extra: String,
}

#[derive(Debug, Clone, laravel::db::FromRow)]
pub struct BlogRow {
    pub id: Uuid,
    pub slug: String,
}


/// Bài của tôi (mọi mức) và của bạn bè (công khai/bạn bè), đã xuất bản, mới nhất trước.
pub async fn feed_posts(uid: Uuid, now: Timestamp) -> laravel::Result<Vec<FeedPostRow>> {
    let posts = db::query!(
        "SELECT p.id, p.author_id, p.slug, p.title, p.excerpt, u.username, up.display_name, p.published_at
         FROM posts p JOIN users u ON u.id = p.author_id LEFT JOIN user_profiles up ON up.user_id = u.id
         WHERE p.deleted_at IS NULL AND p.published_at IS NOT NULL AND p.published_at <= {now}
           AND (p.author_id = {uid} OR (p.visibility IN ('public', 'friends') AND p.author_id IN (
                 SELECT CASE WHEN f.requester_id = {uid} THEN f.addressee_id ELSE f.requester_id END FROM friendships f
                  WHERE f.status = 'accepted' AND (f.requester_id = {uid} OR f.addressee_id = {uid}))))
         ORDER BY p.published_at DESC, p.id DESC LIMIT 30"
    )
    .select_as::<FeedPostRow>()
    .await?;
    Ok(posts)
}

/// Số liệu cá nhân cho khung quanh dòng tin.
pub struct MyOverview {
    pub blog: Option<BlogRow>,
    pub posts: i64,
    pub views: i64,
    pub guestbook: i64,
    pub recent: Vec<MyPostRow>,
}

pub async fn my_overview(uid: Uuid) -> laravel::Result<MyOverview> {
    let blog = db::query!("SELECT id, slug FROM blogs WHERE user_id = {uid} LIMIT 1").select_as::<BlogRow>().await?.pop();
    let post_stats = db::query!("SELECT COUNT(*)::bigint AS total FROM posts WHERE author_id = {uid} AND deleted_at IS NULL").select_one_as::<CountRow>().await?.map(|r| r.total).unwrap_or(0);
    let views = db::query!("SELECT COALESCE(SUM(view_count), 0)::bigint AS total FROM posts WHERE author_id = {uid} AND deleted_at IS NULL").select_one_as::<CountRow>().await?.map(|r| r.total).unwrap_or(0);
    let guestbook = match &blog {
        Some(b) => {
            let bid = b.id;
            db::query!("SELECT COUNT(*)::bigint AS total FROM guestbook_entries WHERE blog_id = {bid}").select_one_as::<CountRow>().await?.map(|r| r.total).unwrap_or(0)
        }
        None => 0,
    };
    let my_posts = db::query!(
        "SELECT p.id, p.slug, p.title, p.visibility, p.view_count,
                (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id AND c.deleted_at IS NULL)::bigint AS comments
         FROM posts p WHERE p.author_id = {uid} AND p.deleted_at IS NULL ORDER BY p.published_at DESC NULLS LAST, p.id DESC LIMIT 4"
    )
    .select_as::<MyPostRow>()
    .await?;
    Ok(MyOverview { blog, posts: post_stats, views, guestbook, recent: my_posts })
}

/// Hoạt động mới trên blog của tôi (bình luận bài, trả lời Blast, bình luận ảnh, lưu bút, kết bạn).
pub async fn activity_rows(uid: Uuid, blog_id: Option<Uuid>, blog_only: bool, limit: i64) -> laravel::Result<Vec<ActivityRow>> {
    let rows = db::query!(
        "SELECT * FROM (
            SELECT 'comment' AS kind, c.id AS ref_id, c.created_at AS at, c.author_id AS who_id, c.body AS text,
                   p.title || '|' || u.username || '/blog/' || p.id || '-' || p.slug AS extra
              FROM comments c JOIN posts p ON p.id = c.post_id JOIN users u ON u.id = p.author_id
             WHERE p.author_id = {uid} AND c.author_id <> {uid} AND c.deleted_at IS NULL
            UNION ALL
            SELECT 'blast', r.id, r.created_at, r.author_id, r.body, r.blast_id::text
              FROM blast_replies r JOIN blasts b ON b.id = r.blast_id WHERE b.user_id = {uid} AND r.author_id <> {uid}
            UNION ALL
            SELECT 'photo', m.id, m.created_at, m.author_id, m.body, m.media_asset_id::text
              FROM media_comments m JOIN media_assets a ON a.id = m.media_asset_id WHERE a.blog_id = {blog_id} AND m.author_id <> {uid}
            UNION ALL
            SELECT 'guestbook', g.id, g.created_at, g.author_id, g.body, ''
              FROM guestbook_entries g WHERE g.blog_id = {blog_id} AND g.author_id <> {uid} AND g.is_private = false
            UNION ALL
            SELECT 'friend_req', f.id, f.created_at, f.requester_id, '', ''
              FROM friendships f WHERE f.addressee_id = {uid} AND f.status = 'pending'
            UNION ALL
            SELECT 'friend_ok', f.id, f.updated_at, f.addressee_id, '', ''
              FROM friendships f WHERE f.requester_id = {uid} AND f.status = 'accepted'
         ) t WHERE (NOT {blog_only} OR t.kind NOT LIKE 'friend%') ORDER BY at DESC LIMIT {limit}"
    )
    .select_as::<ActivityRow>()
    .await?;
    Ok(rows)
}
