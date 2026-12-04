use laravel::db::AnyTransaction;

/// Khoá chính uuid v7 (theo thời gian) do DB tự sinh khi câu INSERT không đặt `id`.
/// Postgres 16 chưa có `uuidv7()` nên định nghĩa sẵn; mọi bảng có cột `id uuid` chưa có giá trị mặc định được gán ở đây.
pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.query(
        "CREATE OR REPLACE FUNCTION uuid_v7() RETURNS uuid AS $$
         SELECT encode(
             set_bit(set_bit(
                 overlay(uuid_send(gen_random_uuid())
                         PLACING substring(int8send(floor(extract(epoch FROM clock_timestamp()) * 1000)::bigint) FROM 3)
                         FROM 1 FOR 6),
                 52, 1), 53, 1),
             'hex')::uuid
         $$ LANGUAGE sql VOLATILE",
    )
    .statement()
    .await?;

    tx.query(
        "DO $$
         DECLARE r record;
         BEGIN
             FOR r IN
                 SELECT table_name FROM information_schema.columns
                  WHERE table_schema = current_schema() AND column_name = 'id'
                    AND data_type = 'uuid' AND column_default IS NULL
             LOOP
                 EXECUTE format('ALTER TABLE %I ALTER COLUMN id SET DEFAULT uuid_v7()', r.table_name);
             END LOOP;
         END $$",
    )
    .statement()
    .await?;

    Ok(())
}
