use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.query(
        "ALTER TABLE friendships
         ADD CONSTRAINT friendships_distinct_users CHECK (requester_id <> addressee_id),
         ADD CONSTRAINT friendships_valid_status CHECK (status IN ('pending', 'accepted'))",
    )
    .statement()
    .await?;

    tx.query(
        "CREATE UNIQUE INDEX friendships_unordered_pair_unique
         ON friendships (LEAST(requester_id, addressee_id), GREATEST(requester_id, addressee_id))",
    )
    .statement()
    .await?;

    Ok(())
}
