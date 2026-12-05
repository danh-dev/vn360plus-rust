use laravel::db::AnyTransaction;

/// URL bài viết chỉ còn slug (`/{username}/blog/{slug}`): slug duy nhất trong một blog, kể cả bài đã xoá mềm (URL cũ không bị bài khác chiếm).
/// Bài trùng slug có sẵn (cùng tiêu đề) nhận hậu tố `-2`, `-3`… theo thứ tự tạo. Slug cũ của bài đã đổi slug giữ ở `post_slug_redirects` để chuyển 301.
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.query(
        "DO $$
         DECLARE r record; n int; candidate text;
         BEGIN
             FOR r IN
                 SELECT id, blog_id, slug FROM (
                     SELECT id, blog_id, slug, row_number() OVER (PARTITION BY blog_id, slug ORDER BY created_at, id) AS rn FROM posts
                 ) t WHERE rn > 1
             LOOP
                 n := 2;
                 LOOP
                     candidate := left(r.slug, 210) || '-' || n;
                     EXIT WHEN NOT EXISTS (SELECT 1 FROM posts WHERE blog_id = r.blog_id AND slug = candidate);
                     n := n + 1;
                 END LOOP;
                 UPDATE posts SET slug = candidate WHERE id = r.id;
             END LOOP;
         END $$",
    )
    .statement()
    .await?;
    tx.query("CREATE UNIQUE INDEX posts_blog_id_slug_unique ON posts (blog_id, slug)").statement().await?;

    tx.schema()
        .create("post_slug_redirects", |table| {
            table.uuid("id").primary();
            table.uuid("blog_id");
            table.string("slug").length(220);
            table.uuid("post_id");
            table.timestamps();
            table.unique(["blog_id", "slug"]);
            table.index("post_id");
        })
        .await?;
    tx.query(
        "ALTER TABLE post_slug_redirects
         ALTER COLUMN id SET DEFAULT uuid_v7(),
         ADD CONSTRAINT post_slug_redirects_post_fk FOREIGN KEY (post_id) REFERENCES posts (id) ON DELETE CASCADE,
         ADD CONSTRAINT post_slug_redirects_blog_fk FOREIGN KEY (blog_id) REFERENCES blogs (id) ON DELETE CASCADE",
    )
    .statement()
    .await?;
    Ok(())
}
