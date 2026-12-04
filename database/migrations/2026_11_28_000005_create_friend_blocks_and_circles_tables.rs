use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("user_blocks", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("blocker_id")
                .references("users")
                .cascade_on_delete();
            table
                .foreign_uuid("blocked_id")
                .references("users")
                .cascade_on_delete();
            table.timestamps();

            table.unique(["blocker_id", "blocked_id"]);
            table.index("blocked_id");
        })
        .await?;

    tx.schema()
        .create("friend_circles", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("user_id")
                .references("users")
                .cascade_on_delete();
            table
                .foreign_uuid("friend_id")
                .references("users")
                .cascade_on_delete();
            table.string("circle").length(16);
            table.timestamps();

            table.unique(["user_id", "friend_id"]);
        })
        .await
}
