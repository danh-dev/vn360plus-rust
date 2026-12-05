//! Wrapper của project quanh `saola_admin::panel` (khung, menu, trang): giữ chữ ký cũ cho các trang media/ngôn ngữ/resource.
use laravel::prelude::*;
use serde_json::Value;

use super::host::VnAdmin;
use crate::models::User;

/// Ngôn ngữ giao diện admin người dùng đã chọn (lưu ở phiên khi đổi), mặc định `vi`.
pub fn ui_locale(request: &Request) -> String {
    saola_admin::panel::ui_locale(&VnAdmin, request, &["vi", "en"], "vi")
}

/// Dựng một trang quản trị: khung + dữ liệu riêng của trang, view `admin.pages.<page_view>`.
pub async fn page(request: &Request, user: &User, current: &str, page_view: &str, title_key: &str, data: Value) -> laravel::Result<Response> {
    saola_admin::panel::page(&VnAdmin, request, user, current, page_view, title_key, data).await
}
