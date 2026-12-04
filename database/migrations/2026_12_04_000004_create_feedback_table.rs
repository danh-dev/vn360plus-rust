use laravel::db::AnyTransaction;

/// Góp ý / liên hệ từ khách và thành viên (`/lien-he`); quản trị xử lý ở Admin → Góp ý.
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("feedback", |table| {
            table.uuid("id").primary();
            table.uuid("user_id").nullable();
            table.string("name").length(100);
            table.string("email").length(254);
            table.string("category").length(24).default("feedback");
            table.string("subject").length(160);
            table.text("message");
            table.string("status").length(24).default("new");
            table.timestamps();
            table.index(["status", "id"]);
        })
        .await?;
    tx.query(
        "ALTER TABLE feedback
         ADD CONSTRAINT feedback_user_fk FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE SET NULL,
         ADD CONSTRAINT feedback_status_check CHECK (status IN ('new', 'read', 'resolved', 'spam')),
         ADD CONSTRAINT feedback_category_check CHECK (category IN ('feedback', 'idea', 'bug', 'contact'))",
    )
    .statement()
    .await?;
    Ok(())
}
