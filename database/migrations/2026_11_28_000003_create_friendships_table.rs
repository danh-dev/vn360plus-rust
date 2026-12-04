use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("friendships", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("requester_id").references("users").cascade_on_delete();
            table.foreign_uuid("addressee_id").references("users").cascade_on_delete();
            table.string("status").length(20).default("pending");
            table.timestamps();

            table.unique(["requester_id", "addressee_id"]);
            table.index(["addressee_id", "status"]);
        })
        .await
}
