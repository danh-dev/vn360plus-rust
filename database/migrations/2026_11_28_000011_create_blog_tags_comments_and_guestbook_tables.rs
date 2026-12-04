use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("tags", |table| {
            table.uuid("id").primary();
            table.string("name").length(50);
            table.string("slug").length(60).unique();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("post_tag", |table| {
            table.foreign_uuid("post_id").references("posts").cascade_on_delete();
            table.foreign_uuid("tag_id").references("tags").cascade_on_delete();
            table.primary(["post_id", "tag_id"]);
            table.index("tag_id");
        })
        .await?;

    tx.schema()
        .create("comments", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("post_id").references("posts").cascade_on_delete();
            table.uuid("parent_id").nullable();
            table.foreign_uuid("author_id").references("users").cascade_on_delete();
            table.text("body");
            table.timestamps();
            table.soft_deletes();
            table.index(["post_id", "created_at"]);
            table.index("author_id");
        })
        .await?;

    tx.query(
        "ALTER TABLE comments
         ADD CONSTRAINT comments_parent_fk
            FOREIGN KEY (parent_id) REFERENCES comments (id) ON DELETE CASCADE",
    )
    .statement()
    .await?;

    tx.schema()
        .create("guestbook_entries", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("blog_id").references("blogs").cascade_on_delete();
            table.foreign_uuid("author_id").references("users").cascade_on_delete();
            table.text("body");
            table.boolean("is_private").default(false);
            table.timestamps();
            table.index(["blog_id", "id"]);
            table.index("author_id");
        })
        .await?;

    Ok(())
}
