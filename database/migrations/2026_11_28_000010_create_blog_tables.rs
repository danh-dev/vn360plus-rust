use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("blogs", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("user_id").unique().references("users").cascade_on_delete();
            table.string("slug").length(64).unique();
            table.string("title").length(120);
            table.string("subtitle").length(255).nullable();
            table.integer("posts_per_page").default(10);
            table.big_integer("pageview_count").default(0);
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("folders", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("blog_id").references("blogs").cascade_on_delete();
            table.string("name").length(80);
            table.string("slug").length(96);
            table.string("description").length(255).nullable();
            table.integer("sort_order").default(0);
            table.timestamps();
            table.unique(["blog_id", "slug"]);
            table.unique(["blog_id", "id"]);
        })
        .await?;

    tx.schema()
        .create("posts", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("blog_id").references("blogs").cascade_on_delete();
            table.foreign_uuid("author_id").references("users");
            table.uuid("folder_id").nullable();
            table.uuid("quoted_post_id").nullable();
            table.string("title").length(200);
            table.string("slug").length(220);
            table.text("content_html");
            table.jsonb("content_blocks").nullable();
            table.string("excerpt").length(320);
            table.string("visibility").length(20).default("public");
            table.string("mood").length(40).nullable();
            table.boolean("allow_comments").default(true);
            table.boolean("is_highlighted").default(false);
            table.big_integer("view_count").default(0);
            table.timestamp("published_at").nullable();
            table.timestamps();
            table.soft_deletes();
            table.index(["blog_id", "is_highlighted", "published_at", "id"]);
            table.index("author_id");
        })
        .await?;

    tx.query(
        "ALTER TABLE posts
         ADD CONSTRAINT posts_folder_in_blog_fk
            FOREIGN KEY (blog_id, folder_id) REFERENCES folders (blog_id, id)
            ON DELETE SET NULL (folder_id),
         ADD CONSTRAINT posts_quoted_post_fk
            FOREIGN KEY (quoted_post_id) REFERENCES posts (id) ON DELETE SET NULL
            DEFERRABLE INITIALLY DEFERRED,
         ADD CONSTRAINT posts_visibility_check
            CHECK (visibility IN ('public', 'friends', 'family', 'close', 'private'))",
    )
    .statement()
    .await?;

    Ok(())
}
