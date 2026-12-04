use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("chat_messages", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("sender_id").references("users").cascade_on_delete();
            table.foreign_uuid("recipient_id").references("users").cascade_on_delete();
            table.string("type").length(8).default("text");
            table.string("body").length(2000).default("");
            table.string("client_id").length(64).nullable();
            table.timestamp("read_at").nullable();
            table.timestamps();

            table.unique(["sender_id", "client_id"]);
            table.index(["sender_id", "recipient_id", "id"]);
            table.index(["recipient_id", "read_at"]);
        })
        .await
}
