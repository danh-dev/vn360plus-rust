use laravel::db::AnyTransaction;

/// Từ điển ngôn ngữ trong DB (bảng `saola_*` của gói admin): ngôn ngữ, khoá + văn bản gốc, giá trị đã xuất bản, lô nhập/xuất, chính sách.
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("saola_locales", |table| {
            table.string("code").length(40).primary();
            table.big_integer("published_revision").default(0);
            table.string("name").length(100).nullable();
            table.string("country").length(2).nullable();
            table.string("currency").length(3).nullable();
        })
        .await?;
    tx.schema()
        .create("saola_translation_keys", |table| {
            table.id();
            table.string("path").length(512).unique();
            table.string("owner");
            table.string("source_file");
            table.string("source_locale").length(40);
            table.text("source_text");
            table.string("source_hash").length(64);
        })
        .await?;
    tx.schema()
        .create("saola_translation_values", |table| {
            table.id();
            table.foreign_id("key_id").references("saola_translation_keys").cascade_on_delete();
            table.string("locale").length(40);
            table.text("published_value").nullable();
            table.string("origin").length(20).default("seed");
            table.string("seed_hash").length(64).nullable();
            table.boolean("needs_review").default(false);
            table.unique(["key_id", "locale"]);
        })
        .await?;
    tx.schema()
        .create("saola_language_batches", |table| {
            table.string("id").length(36).primary();
            table.string("kind").length(20);
            table.string("locale").length(40);
            table.string("actor");
            table.string("status").length(20);
            table.big_integer("base_revision");
            table.big_integer("result_revision").nullable();
            table.string("identity_hash").length(64).unique();
            table.text("payload");
            table.big_integer("expires_at");
            table.timestamp("created_at");
            table.timestamp("published_at").nullable();
        })
        .await?;
    tx.schema()
        .create("saola_language_settings", |table| {
            table.integer("id").primary();
            table.big_integer("revision");
            table.text("document");
        })
        .await?;
    Ok(())
}
