use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.query("ALTER TABLE user_profiles ADD COLUMN header_image_path VARCHAR(255) NULL")
        .statement()
        .await?;
    Ok(())
}
