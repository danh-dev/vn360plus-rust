use laravel::db::AnyTransaction;
use saola_permission::{PermissionTables, SubjectKeyType, create_permission_tables};

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    create_permission_tables(tx, &PermissionTables::default(), SubjectKeyType::Uuid).await
}
