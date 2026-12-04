//! Trang tài khoản `/users/profile` (view .sao gốc `users/profile`): tên hiển thị, email, đổi mật khẩu.
//! Form gửi bằng `fetch` (Accept: application/json, `_method` PUT trong FormData) rồi chuyển về trang; lỗi trả 422 `{errors}`
//! cho `UserForms.ts` hiển thị. Gửi form thường (không JS) thì chuyển hướng về trang kèm thông báo/lỗi.
use laravel::auth::Authenticated;
use laravel::db::{self, col, values};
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
    if wants_json(request) {
        return Json(json!({ "message": message })).into_response();
    }
    session.flash("status", message);
    Redirect::to(PAGE).into_response()
}

pub async fn show(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    let member = ProfileService::new().members_map(&[user.id], &request.origin()).await?.remove(&user.id);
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
    saola::render_hybrid_page(&request, "web", "web.modules.users.profile", "Tài khoản", data, Some(&user)).await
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

pub async fn update(Authenticated(user): Authenticated<User>, session: Session, request: Request) -> laravel::Result<Response> {
    let input = request.validate::<AccountInput>().await?;
    // chuỗi rỗng được framework đổi thành None: không có trường nào có giá trị thì báo thiếu thay vì lặng lẽ không làm gì
    if input.name.is_none() && input.email.is_none() {
        return Err(InvalidInput::new().with("name", "Vui lòng nhập tên hoặc email.").into());
    }
    let now = laravel::now();

    if let Some(email) = input.email.as_deref() {
        let clean = AuthService::validate_email(email)?;
        if clean != user.email {
            let taken = db::table("users").filter(col("email").eq(&clean) & col("id").ne(user.id)).exists().await?;
            if taken {
                return Err(InvalidInput::new().with("email", "Email đã được sử dụng.").into());
            }
            db::table("users").filter(col("id").eq(user.id)).update(values! { email: clean.as_str(), updated_at: &now }).await?;
        }
    }
    if let Some(name) = input.name.as_deref() {
        let name = name.trim();
        if name.is_empty() {
            return Err(InvalidInput::new().with("name", "Tên hiển thị không được để trống.").into());
        }
        // chỉ đổi tên hiển thị, giữ nguyên phần còn lại của hồ sơ
        let exists = db::table("user_profiles").filter(col("user_id").eq(user.id)).exists().await?;
        if exists {
            db::table("user_profiles").filter(col("user_id").eq(user.id)).update(values! { display_name: name, updated_at: &now }).await?;
        } else {
            db::table("user_profiles").insert(values! { user_id: user.id, display_name: name, created_at: &now, updated_at: &now }).await?;
        }
    }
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

pub async fn update_password(Authenticated(user): Authenticated<User>, session: Session, request: Request) -> laravel::Result<Response> {
    let input = request.validate::<PasswordInput>().await?;
    if input.password.chars().count() < 12 {
        return Err(InvalidInput::new().with("password", "Mật khẩu mới phải có ít nhất 12 ký tự.").into());
    }
    if input.password != input.password_confirmation {
        return Err(InvalidInput::new().with("password", "Nhập lại mật khẩu mới không khớp.").into());
    }
    if input.password == input.current_password {
        return Err(InvalidInput::new().with("password", "Mật khẩu mới phải khác mật khẩu hiện tại.").into());
    }
    AuthService::new().change_password(&user, &input.current_password, &input.password, None).await?;
    session.regenerate()?;
    Ok(done(&request, &session, "Đã đổi mật khẩu."))
}
