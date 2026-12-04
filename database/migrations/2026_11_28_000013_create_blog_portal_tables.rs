use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.query(
        "ALTER TABLE blogs
         ADD COLUMN layout_preset VARCHAR(40) NOT NULL DEFAULT '3col_narrow_wide_narrow',
         ADD COLUMN layout_schema JSONB,
         ADD COLUMN active_theme_id UUID,
         ADD COLUMN audio_config JSONB,
         ADD COLUMN signature VARCHAR(300),
         ADD COLUMN default_visibility VARCHAR(20) NOT NULL DEFAULT 'public',
         ADD COLUMN default_allow_comments BOOLEAN NOT NULL DEFAULT true,
         ADD CONSTRAINT blogs_default_visibility_check
            CHECK (default_visibility IN ('public', 'friends', 'family', 'close', 'private'))",
    )
    .statement()
    .await?;

    tx.schema()
        .create("blog_themes", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("blog_id")
                .references("blogs")
                .cascade_on_delete();
            table.string("base_preset_id").length(50).default("classic");
            table.jsonb("design_tokens").nullable();
            table.text("raw_custom_css").nullable();
            table.text("sanitized_css").nullable();
            table.string("css_hash").length(64).nullable();
            table.timestamps();
            table.index("blog_id");
        })
        .await?;

    tx.query(
        "ALTER TABLE blogs
         ADD CONSTRAINT blogs_active_theme_fk
            FOREIGN KEY (active_theme_id) REFERENCES blog_themes (id) ON DELETE SET NULL",
    )
    .statement()
    .await?;

    tx.schema()
        .create("blog_modules", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("blog_id")
                .references("blogs")
                .cascade_on_delete();
            table.string("module_key").length(64);
            table.string("module_type").length(40);
            table.string("title").length(80);
            table.boolean("hide_title").default(false);
            table.jsonb("config").nullable();
            table.boolean("is_visible").default(true);
            table.timestamps();
            table.unique(["blog_id", "module_key"]);
            table.index(["blog_id", "module_type"]);
        })
        .await?;

    tx.schema()
        .create("layout_revisions", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("blog_id")
                .references("blogs")
                .cascade_on_delete();
            table.string("layout_preset").length(40);
            table.jsonb("layout_schema");
            table.timestamp("created_at").nullable();
            table.index(["blog_id", "id"]);
        })
        .await?;

    tx.schema()
        .create("favorite_blogs", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("blog_id")
                .references("blogs")
                .cascade_on_delete();
            table
                .foreign_uuid("target_blog_id")
                .references("blogs")
                .cascade_on_delete();
            table.string("note").length(160).nullable();
            table.timestamps();
            table.unique(["blog_id", "target_blog_id"]);
        })
        .await?;

    tx.query(
        "ALTER TABLE favorite_blogs
         ADD CONSTRAINT favorite_blogs_not_self_check
            CHECK (blog_id <> target_blog_id)",
    )
    .statement()
    .await?;

    tx.schema()
        .create("blog_daily_stats", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("blog_id")
                .references("blogs")
                .cascade_on_delete();
            table.date("day");
            table.integer("views").default(0);
            table.unique(["blog_id", "day"]);
        })
        .await?;

    tx.schema()
        .create("blog_reports", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("blog_id")
                .references("blogs")
                .cascade_on_delete();
            table.uuid("reporter_id").nullable();
            table.string("reason").length(60);
            table.text("details").nullable();
            table.string("status").length(24).default("open");
            table.timestamps();
            table.index(["status", "id"]);
            table.index("blog_id");
        })
        .await?;

    tx.query(
        "ALTER TABLE blog_reports
         ADD CONSTRAINT blog_reports_reporter_fk
            FOREIGN KEY (reporter_id) REFERENCES users (id) ON DELETE SET NULL,
         ADD CONSTRAINT blog_reports_status_check
            CHECK (status IN ('open', 'resolved', 'dismissed'))",
    )
    .statement()
    .await?;

    Ok(())
}
