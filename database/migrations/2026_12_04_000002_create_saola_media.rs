use laravel::db::AnyTransaction;

/// Thư viện media của khu quản trị (bảng `saola_media` của gói admin): danh tính + metadata ở DB, byte ở disk `local`.
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("saola_media", |table| {
            table.string("id").length(36).primary();
            table.string("scope_key").length(128).index();
            table.string("disk").length(40);
            table.string("path").length(255);
            table.string("original_name").length(200);
            table.string("title").length(200);
            table.string("alt").length(200).default("");
            table.text("caption");
            table.string("mime").length(100);
            table.string("kind").length(20);
            table.big_integer("size");
            table.integer("width").nullable();
            table.integer("height").nullable();
            table.integer("revision").default(1);
            table.timestamps();
            table.timestamp("deleted_at").nullable();
        })
        .await?;
    Ok(())
}
