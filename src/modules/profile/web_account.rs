//! Trang tài khoản `/users/profile` (view .sao gốc `profile/account`): tên hiển thị, email, đổi mật khẩu.
//! Form gửi bằng `fetch` (Accept: application/json, `_method` PUT trong FormData) rồi chuyển về trang; lỗi trả 422 `{errors}`
//! cho `UserForms.ts` hiển thị. Gửi form thường (không JS) thì chuyển hướng về trang kèm thông báo/lỗi.
use laravel::auth::Authenticated;
use laravel::http::{IntoResponse, Json, Redirect};
use laravel::prelude::*;
use laravel::validation::InvalidInput;
use serde_json::json;

use crate::http::saola;
use crate::models::User;
use crate::modules::auth::service::AuthService;

use super::service::ProfileService;

const PAGE: &str = "/users/profile";

fn wants_json(request: &Request) -> bool {
    request.header("accept").is_some_and(|a| a.contains("application/json"))
}

fn done(request: &Request, session: &Session, message: &str) -> Response {
    // cả đường JSON (form tự gửi rồi tải lại trang) cũng flash, để trang sau hiện toast
    session.flash("status", message);
    if wants_json(request) {
        return Json(json!({ "message": message })).into_response();
    }
    Redirect::to(PAGE).into_response()
}

pub async fn show(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    let member = ProfileService::new().members_map(&[user.id]).await?.remove(&user.id);
    let session = request.session().ok();
    let old = |key: &str| session.and_then(|s| s.old::<String>(key));
    let data = json!({
        "user": {
            "id": user.id,
            "name": old("name").or_else(|| member.map(|m| m.display_name)).unwrap_or_else(|| user.username.clone()),
            "email": old("email").unwrap_or_else(|| user.email.clone()),
        },
        "profileUrl": PAGE,
        "passwordUrl": "/users/password",
        "csrf": session.map(|s| s.token()).unwrap_or_default(),
        "notice": session.and_then(|s| s.get::<String>("status")).unwrap_or_default(),
    });
    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.profile.account",
        "Tài khoản",
        data,
        Some(&user),
    )
    .await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct AccountInput {
    #[validate(max_length(255))]
    pub name: Option<String>,
    #[validate(max_length(255))]
    pub email: Option<String>,
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let input = request.validate::<AccountInput>().await?;
    // chuỗi rỗng được framework đổi thành None: không có trường nào có giá trị thì báo thiếu thay vì lặng lẽ không làm gì
    if input.name.is_none() && input.email.is_none() {
        return Err(InvalidInput::new().with("name", "Vui lòng nhập tên hoặc email.").into());
    }
    ProfileService::new()
        .update_account(&user, input.name.as_deref(), input.email.as_deref())
        .await?;
    Ok(done(&request, &session, "Đã cập nhật tài khoản."))
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct PasswordInput {
    #[validate(required, max_length(255))]
    pub current_password: String,
    #[validate(required, max_length(255))]
    pub password: String,
    pub password_confirmation: String,
}

pub async fn update_password(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let input = request.validate::<PasswordInput>().await?;
    if input.password.chars().count() < 12 {
        return Err(InvalidInput::new()
            .with("password", "Mật khẩu mới phải có ít nhất 12 ký tự.")
            .into());
    }
    if input.password != input.password_confirmation {
        return Err(InvalidInput::new()
            .with("password", "Nhập lại mật khẩu mới không khớp.")
            .into());
    }
    if input.password == input.current_password {
        return Err(InvalidInput::new()
            .with("password", "Mật khẩu mới phải khác mật khẩu hiện tại.")
            .into());
    }
    AuthService::new()
        .change_password(&user, &input.current_password, &input.password, None)
        .await?;
    session.regenerate()?;
    Ok(done(&request, &session, "Đã đổi mật khẩu."))
}
