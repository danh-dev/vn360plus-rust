use laravel::db::AnyTransaction;
use saola_admin::settings::create_settings_table;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    create_settings_table(tx).await
}
