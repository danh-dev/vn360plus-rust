//! Màn danh sách/biểu mẫu quản trị: bọc HTTP quanh `saola_admin::manager` (xác thực + trích tham số); khai báo tài nguyên ở [`super::resource`].
use laravel::auth::Authenticated;
use laravel::http::Query;
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::str::Uuid;
use saola_admin::manager::{self as pkg, ListParams};

use super::host::VnAdmin;
use crate::models::User;

pub async fn list_page(
    Authenticated(user): Authenticated<User>,
    Params(key): Params<String>,
    Query(p): Query<ListParams>,
    request: Request,
) -> laravel::Result<Response> {
    pkg::list_page(&VnAdmin, &request, &user, &key, &p).await
}

pub async fn create_page(
    Authenticated(user): Authenticated<User>,
    Params(key): Params<String>,
    request: Request,
) -> laravel::Result<Response> {
    pkg::create_page(&VnAdmin, &request, &user, &key).await
}

pub async fn edit_page(
    Authenticated(user): Authenticated<User>,
    Params((key, id)): Params<(String, Uuid)>,
    request: Request,
) -> laravel::Result<Response> {
    pkg::edit_page(&VnAdmin, &request, &user, &key, id).await
}

pub async fn api_create(
    Authenticated(user): Authenticated<User>,
    Params(key): Params<String>,
    request: Request,
) -> laravel::Result<Response> {
    pkg::api_create(&VnAdmin, &user, &key, &request).await
}

pub async fn api_update(
    Authenticated(user): Authenticated<User>,
    Params((key, id)): Params<(String, Uuid)>,
    request: Request,
) -> laravel::Result<Response> {
    pkg::api_update(&VnAdmin, &user, &key, id, &request).await
}

pub async fn api_bulk(
    Authenticated(user): Authenticated<User>,
    Params(key): Params<String>,
    request: Request,
) -> laravel::Result<Response> {
    pkg::api_bulk(&VnAdmin, &user, &key, &request).await
}

pub async fn api_state(
    Authenticated(user): Authenticated<User>,
    Params((key, id, operation)): Params<(String, String, String)>,
    request: Request,
) -> laravel::Result<Response> {
    pkg::api_state(&VnAdmin, &user, &key, id, &operation, &request).await
}
