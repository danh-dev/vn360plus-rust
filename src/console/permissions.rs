use laravel::str::Uuid;
use laravel::Result;
use laravel::console::{Console, command};
use laravel::db::{self, col};
use saola_permission::{Operation, PermissionManager, PermissionRequirement};

/// Vai trò đang xử lý báo cáo blog thì cũng xem và xử lý được Góp ý (mô-đun `feedback` mới). Chạy lại không đổi gì thêm.
#[command("admin:grant-feedback")]
async fn grant_feedback(console: &mut Console) -> Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let roles = db::table("permission_role as pr")
        .join("permissions as p", col("p.id").eq(col("pr.permission_id")))
        .select(("pr.role_id",))
        .filter(col("p.context").eq("admin") & col("p.module_path").eq("[\"reports\"]") & col("p.operation").eq("update"))
        .get::<(Uuid,)>()
        .await?;
    let ops = [Operation::Read, Operation::Update];
    for op in &ops {
        mgr.register_permission(&PermissionRequirement::new("admin", ["feedback"], *op).expect("valid"), None).await?;
    }
    for (role,) in &roles {
        mgr.grant_permissions(*role, "admin", &["feedback"], &ops).await?;
    }
    console.success(format!("Đã cấp feedback cho {} vai trò.", roles.len()));
    Ok(())
}

/// Vai trò đang xoá được bài viết ở Admin thì cũng sửa được (trường "Bài nổi bật"): dữ liệu vai trò nhập từ bản PHP chưa có quyền này. Chạy lại không đổi gì thêm.
#[command("admin:grant-post-update")]
async fn grant_post_update(console: &mut Console) -> Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let roles = db::table("permission_role as pr")
        .join("permissions as p", col("p.id").eq(col("pr.permission_id")))
        .select(("pr.role_id",))
        .filter(col("p.context").eq("admin") & col("p.module_path").eq("[\"posts\"]") & col("p.operation").eq("delete"))
        .get::<(Uuid,)>()
        .await?;
    mgr.register_permission(&PermissionRequirement::new("admin", ["posts"], Operation::Update).expect("valid"), None).await?;
    for (role,) in &roles {
        mgr.grant_permissions(*role, "admin", &["posts"], &[Operation::Update]).await?;
    }
    console.success(format!("Đã cấp posts:update cho {} vai trò.", roles.len()));
    Ok(())
}

/// Vai trò đang sửa được người dùng thì cũng quản lý được Vai trò & quyền (mô-đun `roles` mới). Chạy lại không đổi gì thêm.
#[command("admin:grant-roles")]
async fn grant_roles(console: &mut Console) -> Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    crate::modules::system::access::catalog().await?;
    let roles = db::table("permission_role as pr")
        .join("permissions as p", col("p.id").eq(col("pr.permission_id")))
        .select(("pr.role_id",))
        .filter(col("p.context").eq("admin") & col("p.module_path").eq("[\"users\"]") & col("p.operation").eq("delete"))
        .get::<(Uuid,)>()
        .await?;
    let ops = [Operation::Read, Operation::Create, Operation::Update, Operation::Delete];
    for (role,) in &roles {
        mgr.grant_permissions(*role, "admin", &["roles"], &ops).await?;
    }
    console.success(format!("Đã cấp roles cho {} vai trò.", roles.len()));
    Ok(())
}
