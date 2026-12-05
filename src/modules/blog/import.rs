use laravel::db;
use laravel::{Error, Result};
use serde::Deserialize;
use serde_json::Value;

#[derive(Deserialize)]
#[serde(deny_unknown_fields)]
pub struct Snapshot {
    blogs: Vec<Value>,
    folders: Vec<Value>,
    posts: Vec<Value>,
}

/// Id số của bản PHP cũ → uuid cùng giá trị số (`…-0000000003e9` cho 1001): quyết định, giữ thứ tự và đảo ngược được,
/// nên URL cũ `/blog/1001-slug` vẫn tìm ra đúng bài. Id uuid mới (v7) luôn lớn hơn mọi id cũ.
pub fn legacy_uuid(n: u64) -> laravel::str::Uuid {
    laravel::str::Uuid::from_u128(n as u128)
}

fn uuidize(rows: &mut [Value]) {
    for row in rows {
        let Some(map) = row.as_object_mut() else { continue };
        for (key, value) in map.iter_mut() {
            if (key == "id" || key.ends_with("_id"))
                && let Some(n) = value.as_u64() {
                    *value = Value::String(legacy_uuid(n).to_string());
                }
        }
    }
}

pub async fn insert(mut snapshot: Snapshot) -> Result<(usize, usize, usize)> {
    uuidize(&mut snapshot.blogs);
    uuidize(&mut snapshot.folders);
    uuidize(&mut snapshot.posts);
    let counts = (snapshot.blogs.len(), snapshot.folders.len(), snapshot.posts.len());
    if counts.0 == 0 {
        return Err(Error::msg("Blog snapshot must contain at least one blog."));
    }

    db::transaction(async move |tx| {
        tx.query("LOCK TABLE blogs, folders, posts IN SHARE ROW EXCLUSIVE MODE")
            .statement()
            .await?;

        tx.query(
            "INSERT INTO blogs
                 (id, user_id, slug, title, subtitle, posts_per_page, pageview_count,
                  created_at, updated_at)
             SELECT id, user_id, slug, title, subtitle, posts_per_page, pageview_count,
                    created_at, updated_at
             FROM jsonb_populate_recordset(NULL::blogs, $1)",
        )
        .bind(Value::Array(snapshot.blogs))
        .statement()
        .await?;

        tx.query(
            "INSERT INTO folders
                 (id, blog_id, name, slug, description, sort_order, created_at, updated_at)
             SELECT id, blog_id, name, slug, description, sort_order, created_at, updated_at
             FROM jsonb_populate_recordset(NULL::folders, $1)",
        )
        .bind(Value::Array(snapshot.folders))
        .statement()
        .await?;

        tx.query(
            "INSERT INTO posts
                 (id, blog_id, author_id, folder_id, quoted_post_id, title, slug, content_html,
                  content_blocks, excerpt, visibility, mood, allow_comments, is_highlighted,
                  view_count, published_at, created_at, updated_at, deleted_at)
             SELECT id, blog_id, author_id, folder_id, quoted_post_id, title,
                    CASE WHEN rn = 1 THEN slug ELSE left(slug, 210) || '-' || rn END, content_html,
                    content_blocks, excerpt, visibility, mood, allow_comments, is_highlighted,
                    view_count, published_at, created_at, updated_at, deleted_at
             FROM (SELECT *, row_number() OVER (PARTITION BY blog_id, slug ORDER BY id) AS rn
                   FROM jsonb_populate_recordset(NULL::posts, $1)) p",
        )
        .bind(Value::Array(snapshot.posts))
        .statement()
        .await?;

        tx.query("SET CONSTRAINTS posts_quoted_post_fk IMMEDIATE")
            .statement()
            .await?;

        Ok(counts)
    })
    .await
}
