use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("media_albums", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("blog_id")
                .references("blogs")
                .cascade_on_delete();
            table.string("name").length(80);
            table.string("slug").length(96);
            table.string("category").length(60).nullable();
            table.string("description").length(255).nullable();
            table.string("visibility").length(20).default("public");
            table.integer("sort_order").default(0);
            table.timestamps();
            table.unique(["blog_id", "slug"]);
            table.unique(["blog_id", "id"]);
        })
        .await?;

    tx.query(
        "ALTER TABLE media_albums
         ADD CONSTRAINT media_albums_visibility_check
            CHECK (visibility IN ('public', 'friends', 'family', 'close', 'private'))",
    )
    .statement()
    .await?;

    tx.schema()
        .create("media_assets", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("user_id")
                .references("users")
                .cascade_on_delete();
            table.uuid("blog_id").nullable();
            table.uuid("album_id").nullable();
            table.string("kind").length(24).default("photo");
            table.string("disk").length(32).default("local");
            table.string("path").length(255);
            table.string("original_name").length(255);
            table.string("mime_type").length(100);
            table.big_integer("size_bytes");
            table.integer("width").nullable();
            table.integer("height").nullable();
            table.string("sha256").length(64).nullable();
            table.string("caption").length(255).nullable();
            table.timestamps();
            table.index(["blog_id", "album_id", "id"]);
            table.index(["user_id", "kind", "id"]);
        })
        .await?;

    tx.query(
        "ALTER TABLE media_assets
         ADD CONSTRAINT media_assets_blog_fk
            FOREIGN KEY (blog_id) REFERENCES blogs (id) ON DELETE CASCADE,
         ADD CONSTRAINT media_assets_album_in_blog_fk
            FOREIGN KEY (blog_id, album_id) REFERENCES media_albums (blog_id, id)
            ON DELETE SET NULL (album_id),
         ADD CONSTRAINT media_assets_album_requires_blog_check
            CHECK (album_id IS NULL OR blog_id IS NOT NULL),
         ADD CONSTRAINT media_assets_kind_check
            CHECK (kind IN ('photo', 'image', 'audio', 'cursor'))",
    )
    .statement()
    .await?;

    tx.schema()
        .create("media_comments", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("media_asset_id")
                .references("media_assets")
                .cascade_on_delete();
            table
                .foreign_uuid("author_id")
                .references("users")
                .cascade_on_delete();
            table.text("body");
            table.timestamps();
            table.index(["media_asset_id", "id"]);
            table.index("author_id");
        })
        .await?;

    Ok(())
}
