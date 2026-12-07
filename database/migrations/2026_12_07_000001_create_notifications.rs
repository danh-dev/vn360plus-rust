use laravel::db::AnyTransaction;

/// Thông báo trong hộp `/thong-bao`, ghi lúc sự việc xảy ra (kết bạn, bình luận…). `url` là đường dẫn tương đối tới nơi xảy ra.
/// `chat_messages.mailed_at`: tin chưa đọc đã được báo qua thư — mỗi đợt tin chưa đọc chỉ một thư.
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("notifications", |table| {
            table.uuid("id").primary();
            table.uuid("user_id");
            table.uuid("actor_id").nullable();
            table.string("kind").length(32);
            table.string("url").length(500);
            table.string("subject").length(200).default("");
            table.string("excerpt").length(300).default("");
            table.timestamp("read_at").nullable();
            table.timestamps();
            table.index(["user_id", "created_at"]);
        })
        .await?;
    tx.query(
        "ALTER TABLE notifications
         ADD CONSTRAINT notifications_user_fk FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
         ADD CONSTRAINT notifications_actor_fk FOREIGN KEY (actor_id) REFERENCES users (id) ON DELETE CASCADE",
    )
    .statement()
    .await?;
    tx.query("CREATE INDEX notifications_unread ON notifications (user_id) WHERE read_at IS NULL").statement().await?;
    tx.schema().alter("chat_messages", |table| { table.timestamp("mailed_at").nullable(); }).await?;
    Ok(())
}
