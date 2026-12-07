//! Thư viện media của khu quản trị: logic, bảng `saola_media` và hợp đồng JSON thuộc gói `saola_admin::media`; ở đây chỉ còn
//! lớp bọc HTTP (xác thực + trích tham số) nối vào [`super::host::VnAdmin`].
use laravel::auth::Authenticated;
use laravel::http::Query;
use laravel::prelude::*;
use laravel::routing::Params;
use saola_admin::media::{self as pkg, MediaQuery, UploadInput};

use super::host::VnAdmin;
use crate::models::User;

pub async fn page(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    pkg::page(&VnAdmin, &request, &user).await
}

pub async fn index(Authenticated(user): Authenticated<User>, Query(q): Query<MediaQuery>) -> laravel::Result<Response> {
    pkg::index(&VnAdmin, &user, &q).await
}

pub async fn upload(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<UploadInput>,
) -> laravel::Result<Response> {
    pkg::upload(&VnAdmin, &user, input).await
}

pub async fn item(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<String>,
    request: Request,
) -> laravel::Result<Response> {
    pkg::item(&VnAdmin, &user, &id, &request).await
}

pub async fn state(
    Authenticated(user): Authenticated<User>,
    Params((id, operation)): Params<(String, String)>,
    request: Request,
) -> laravel::Result<Response> {
    pkg::state(&VnAdmin, &user, &id, &operation, &request).await
}

/// Tệp công khai của website (không cần đăng nhập).
pub async fn content(Params(id): Params<String>) -> laravel::Result<Response> {
    pkg::content(&id).await
}
