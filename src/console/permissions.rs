use laravel::Result;
use laravel::console::{Console, command};
use laravel::db::{self, col};
use saola_permission::{Operation, PermissionManager, PermissionRequirement};

/// Vai trò đang xoá được bài viết ở Admin thì cũng sửa được (trường "Bài nổi bật"): dữ liệu vai trò nhập từ bản PHP chưa có quyền này. Chạy lại không đổi gì thêm.
#[command("admin:grant-post-update")]
async fn grant_post_update(console: &mut Console) -> Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let roles = db::table("permission_role as pr")
        .join("permissions as p", col("p.id").eq(col("pr.permission_id")))
        .select(("pr.role_id",))
        .filter(col("p.context").eq("admin") & col("p.module_path").eq("[\"posts\"]") & col("p.operation").eq("delete"))
        .get::<(i64,)>()
        .await?;
    mgr.register_permission(&PermissionRequirement::new("admin", ["posts"], Operation::Update).expect("valid"), None).await?;
    for (role,) in &roles {
        mgr.grant_permissions(*role, "admin", &["posts"], &[Operation::Update]).await?;
    }
    console.success(format!("Đã cấp posts:update cho {} vai trò.", roles.len()));
    Ok(())
}
