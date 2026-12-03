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

pub async fn insert(snapshot: Snapshot) -> Result<(usize, usize, usize)> {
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
             SELECT id, blog_id, author_id, folder_id, quoted_post_id, title, slug, content_html,
                    content_blocks, excerpt, visibility, mood, allow_comments, is_highlighted,
                    view_count, published_at, created_at, updated_at, deleted_at
             FROM jsonb_populate_recordset(NULL::posts, $1)",
        )
        .bind(Value::Array(snapshot.posts))
        .statement()
        .await?;

        tx.query("SET CONSTRAINTS posts_quoted_post_fk IMMEDIATE")
            .statement()
            .await?;

        // Explicit IDs do not advance PostgreSQL sequences.
        for (table, max_id) in [
            ("blogs", "SELECT max(id) FROM blogs"),
            ("folders", "SELECT max(id) FROM folders"),
            ("posts", "SELECT max(id) FROM posts"),
        ] {
            let max_id = tx.query(max_id).scalar::<Option<i64>>().await?.flatten();
            if let Some(max_id) = max_id {
                tx.query(
                    "SELECT setval(seq, GREATEST($2, COALESCE(pg_sequence_last_value(seq), 1)))
                     FROM (SELECT pg_get_serial_sequence($1, 'id')::regclass AS seq) AS target_sequence",
                )
                .bind(table)
                .bind(max_id)
                .statement()
                .await?;
            }
        }

        Ok(counts)
    })
    .await
}
