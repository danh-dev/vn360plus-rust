//! Vai trò và quyền của khu quản trị: danh mục quyền theo mô-đun, tạo/sửa/xoá vai trò, gán quyền.
//! Dùng chung cho mọi context; màn quản lý ở Admin → Vai trò & quyền chỉ là lớp trình bày.
use laravel::str::Uuid;
use laravel::validation::InvalidInput;
use saola_permission::{Operation, PermissionManager, PermissionRequirement, Role};

use laravel::db::{self, col};

/// Danh mục quyền của context `admin`: `(mô-đun, thao tác)`. Thêm mô-đun admin mới thì thêm vào đây để vai trò gán được.
pub const CATALOG: [(&str, &[Operation]); 11] = [
    ("users", &[Operation::Read, Operation::Create, Operation::Update, Operation::Delete]),
    ("posts", &[Operation::Read, Operation::Create, Operation::Update, Operation::Delete, Operation::Restore]),
    ("comments", &[Operation::Read, Operation::Create, Operation::Update, Operation::Delete, Operation::Restore]),
    ("reports", &[Operation::Read, Operation::Create, Operation::Update]),
    ("community", &[Operation::Read, Operation::Create, Operation::Update, Operation::Delete, Operation::Restore]),
    ("feedback", &[Operation::Read, Operation::Update]),
    ("media", &[Operation::Read, Operation::Create, Operation::Update, Operation::Delete]),
    ("languages", &[Operation::Read, Operation::Update]),
    ("settings", &[Operation::Read, Operation::Update]),
    ("system", &[Operation::Read, Operation::Update]),
    ("roles", &[Operation::Read, Operation::Create, Operation::Update, Operation::Delete]),
];

fn fail(field: &str, message: &str) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

async fn manager() -> laravel::Result<laravel::container::Inject<PermissionManager>> {
    laravel::resolve::<PermissionManager>().await
}

/// Một ô của ma trận quyền.
pub struct Cell {
    pub module: &'static str,
    /// Mô-đun rỗng (`""`) là quyền vào khu quản trị (`admin:access`).
    pub op: Operation,
    pub id: Uuid,
}

/// Đăng ký (nếu chưa có) mọi quyền trong [`CATALOG`] cùng quyền vào admin, trả mã từng ô. Chạy lại không đổi gì thêm.
pub async fn catalog() -> laravel::Result<Vec<Cell>> {
    let mgr = manager().await?;
    let mut cells = Vec::new();
    let access = PermissionRequirement::new("admin", Vec::<&str>::new(), Operation::Access).map_err(|e| laravel::Error::msg(e.to_string()))?;
    cells.push(Cell { module: "", op: Operation::Access, id: mgr.register_permission(&access, None).await?.0.id });
    for (module, ops) in CATALOG {
        for op in ops {
            let req = PermissionRequirement::new("admin", [module], *op).map_err(|e| laravel::Error::msg(e.to_string()))?;
            cells.push(Cell { module, op: *op, id: mgr.register_permission(&req, None).await?.0.id });
        }
    }
    Ok(cells)
}

/// Mã các quyền đang gán cho vai trò (mọi context).
pub async fn permission_ids(role_id: Uuid) -> laravel::Result<Vec<Uuid>> {
    manager().await?.role_permission_ids(role_id).await
}

pub async fn find(role_id: Uuid) -> laravel::Result<Option<Role>> {
    manager().await?.find_role(role_id).await
}

pub async fn user_count(role_id: Uuid) -> laravel::Result<i64> {
    Ok(db::table("role_assignments").filter(col("role_id").eq(role_id)).count().await? as i64)
}

/// Tạo (`id = None`) hoặc sửa vai trò. `selected` là các ô ma trận được tích; quyền ngoài danh mục admin của vai trò được giữ nguyên.
pub async fn save(id: Option<Uuid>, name: &str, description: Option<&str>, selected: &[Uuid]) -> laravel::Result<Uuid> {
    let mgr = manager().await?;
    let name = name.trim();
    if name.is_empty() || name.chars().count() > 100 {
        return Err(fail("name", "Tên vai trò cần từ 1 đến 100 ký tự."));
    }
    let description = description.map(str::trim).filter(|d| !d.is_empty());
    if description.is_some_and(|d| d.chars().count() > 255) {
        return Err(fail("description", "Mô tả tối đa 255 ký tự."));
    }
    let catalog_ids: Vec<Uuid> = catalog().await?.iter().map(|c| c.id).collect();
    if selected.iter().any(|s| !catalog_ids.contains(s)) {
        return Err(fail("permissions", "Có quyền không hợp lệ."));
    }
    let named = |e: laravel::Error| if e.to_string().contains("already exists") { fail("name", "Tên vai trò đã tồn tại.") } else { e };
    match id {
        None => {
            let role = mgr.create_role_with_permissions(name, description, selected).await.map_err(named)?;
            Ok(role.id)
        }
        Some(id) => {
            if mgr.find_role(id).await?.is_none() {
                return Err(laravel::abort(404));
            }
            mgr.update_role(id, name, description).await.map_err(named)?;
            let mut ids: Vec<Uuid> = mgr.role_permission_ids(id).await?.into_iter().filter(|p| !catalog_ids.contains(p)).collect();
            ids.extend_from_slice(selected);
            mgr.sync_role_permission_ids(id, &ids).await?;
            Ok(id)
        }
    }
}

/// Xoá vai trò chưa gán cho ai (đang có người dùng thì từ chối để không ai mất quyền ngoài ý muốn).
pub async fn remove(role_id: Uuid) -> laravel::Result<()> {
    if find(role_id).await?.is_none() {
        return Err(laravel::abort(404));
    }
    if user_count(role_id).await? > 0 {
        return Err(fail("roles", "Vai trò đang được gán cho người dùng, hãy gỡ khỏi họ trước khi xoá."));
    }
    manager().await?.delete_role(role_id).await
}
