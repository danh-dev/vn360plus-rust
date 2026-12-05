//! Quyền của khu quản trị (`saola-permission`: `admin` + mô-đun + thao tác) và trang cài đặt. Khung, danh sách/biểu mẫu và thao tác ghi
//! nằm ở `panel` và `resource` (theme `classic` của gói admin).
use laravel::auth::Authenticated;
use laravel::http::Query;
use laravel::prelude::*;
use laravel::routing::Params;
use saola_admin::panel::SettingsQuery as SaolaSettingsQuery;
use saola_permission::{Operation, PermissionManager, PermissionRequirement};

use crate::models::User;

fn req(module: &[&str], op: Operation) -> laravel::Result<PermissionRequirement> {
    PermissionRequirement::new("admin", module.iter().copied(), op).map_err(|e| laravel::Error::msg(e.to_string()))
}

/// Có quyền `op` trên mô-đun không.
pub(super) async fn can(user: &User, module: &[&str], op: Operation) -> laravel::Result<bool> {
    laravel::resolve::<PermissionManager>().await?.allows(Some(user), &req(module, op)?).await
}

/// `/admin`: mở trang chủ của khu quản trị (mục đầu tiên người dùng được vào).
pub async fn home(Authenticated(user): Authenticated<User>) -> laravel::Result<Response> {
    saola_admin::panel::home(&super::host::VnAdmin, &user).await
}

/// Vào được trang quản trị (quyền `access`) và có quyền `op` trên mô-đun; không thì 403.
pub(super) async fn ensure(user: &User, module: &[&str], op: Operation) -> laravel::Result<()> {
    if can(user, &[], Operation::Access).await? && (module.is_empty() || can(user, module, op).await?) {
        Ok(())
    } else {
        Err(laravel::abort(403))
    }
}

// Trang Cài đặt do gói `saola-admin` dựng (`saola_admin::panel::settings_show`); nhóm và quyền khai ở `host.rs`.
pub async fn settings_show(Authenticated(user): Authenticated<User>, Params(group): Params<String>, Query(query): Query<SaolaSettingsQuery>, request: Request) -> laravel::Result<Response> {
    saola_admin::panel::settings_show(&super::host::VnAdmin, &user, &group, &query, &request).await
}
