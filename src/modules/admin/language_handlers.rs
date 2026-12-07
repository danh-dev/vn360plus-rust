//! Quản lý ngôn ngữ: bọc HTTP quanh `saola_admin::language` (xác thực + trích tham số); kho từ điển ở [`super::language`].
use laravel::auth::Authenticated;
use laravel::prelude::*;
use laravel::routing::Params;

use super::host::VnAdmin;
use crate::models::User;

pub async fn page(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    saola_admin::language::page(&VnAdmin, &request, &user).await
}

pub async fn index(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    saola_admin::language::index(&VnAdmin, &user, &request).await
}

pub async fn exchange(
    Authenticated(user): Authenticated<User>,
    Params((locale, operation)): Params<(String, String)>,
    request: Request,
) -> laravel::Result<Response> {
    saola_admin::language::exchange(&VnAdmin, &user, &locale, &operation, &request).await
}

pub async fn batch(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<String>,
    request: Request,
) -> laravel::Result<Response> {
    saola_admin::language::batch(&VnAdmin, &user, &id, &request).await
}

pub async fn dictionary(
    Authenticated(user): Authenticated<User>,
    Params(locale): Params<String>,
    request: Request,
) -> laravel::Result<Response> {
    saola_admin::language::dictionary(&VnAdmin, &user, &locale, &request).await
}
