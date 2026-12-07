//! Quên / đặt lại mật khẩu bằng view .sao gốc (`auth/forgot`, `auth/reset`).
//! Token do framework quản lý (`Passwords<User>`: lưu trong cache, dùng một lần, hạn 60 phút, gắn với email); phần của ứng dụng là
//! trang, thư tiếng Việt, thông điệp không lộ email nào có tài khoản, và thu hồi token API sau khi đổi mật khẩu.
use laravel::auth::{Auth, Passwords};
use laravel::http::{IntoResponse, Query, Redirect};
use laravel::mail::{self, Mailable, Message};
use laravel::prelude::*;
use serde_json::json;

use crate::http::saola;
use crate::models::User;

use super::service::AuthService;

const LIFETIME_MINUTES: u32 = 60;
const SENT: &str = "Nếu email này có tài khoản, thư đặt lại mật khẩu đã được gửi. Liên kết dùng được trong 60 phút.";

fn fail(field: &str, message: &str) -> laravel::Error {
    laravel::validation::InvalidInput::new().with(field, message).into()
}

/// Thư chứa liên kết đặt lại mật khẩu.
pub struct ResetYourPassword {
    pub name: String,
    pub url: String,
}

fn esc(raw: &str) -> String {
    raw.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
}

impl Mailable for ResetYourPassword {
    fn build(&self) -> laravel::Result<Message> {
        let (name, url) = (esc(&self.name), esc(&self.url));
        let html = format!(
            "<p>Chào {name},</p><p>Bạn (hoặc ai đó) vừa yêu cầu đặt lại mật khẩu ở VN 360plus. Bấm vào liên kết dưới đây để đặt mật khẩu mới; \
             liên kết dùng được một lần, trong {LIFETIME_MINUTES} phút.</p><p><a href=\"{url}\">Đặt mật khẩu mới</a></p>\
             <p>Nếu không phải bạn yêu cầu, cứ bỏ qua thư này: mật khẩu hiện tại vẫn giữ nguyên.</p>"
        );
        let text = format!(
            "Chào {},\n\nBạn vừa yêu cầu đặt lại mật khẩu ở VN 360plus. Mở liên kết sau để đặt mật khẩu mới (dùng một lần, trong {LIFETIME_MINUTES} phút):\n{}\n\nNếu không phải bạn yêu cầu, cứ bỏ qua thư này.",
            self.name, self.url
        );
        Ok(Message::new()
            .subject("Đặt lại mật khẩu VN 360plus")
            .html(html)
            .text(text))
    }
}

async fn guest_only(auth: &Auth<User>) -> laravel::Result<Option<Response>> {
    Ok(auth.user().await?.map(|_| Redirect::to("/").into_response()))
}

pub async fn show_forgot(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    if let Some(redirect) = guest_only(&auth).await? {
        return Ok(redirect);
    }
    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.auth.forgot",
        "Quên mật khẩu",
        json!({}),
        None,
    )
    .await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct ForgotInput {
    #[validate(max_length(255))]
    pub email: String,
}

/// Luôn trả cùng một câu, dù email có tài khoản hay không.
pub async fn send_link(passwords: Passwords<User>, request: Request) -> laravel::Result<Response> {
    let input = request.validate::<ForgotInput>().await?;
    let email = input.email.trim().to_lowercase();
    if !email.contains('@') {
        return Err(fail("email", "Vui lòng nhập email hợp lệ."));
    }
    passwords
        .send_reset_link_with(&email, async |user: User, token: String| {
            let url = laravel::url::to(&format!("/dat-lai-mat-khau?token={token}&email={}", encode(&email)));
            mail::to(&user)
                .queue(ResetYourPassword {
                    name: user.username.clone(),
                    url,
                })
                .await
        })
        .await?;
    Ok(Redirect::to("/quen-mat-khau").with("status", SENT).into_response())
}

fn encode(raw: &str) -> String {
    raw.bytes()
        .map(|b| {
            if b.is_ascii_alphanumeric() || b"-_.~".contains(&b) {
                (b as char).to_string()
            } else {
                format!("%{b:02X}")
            }
        })
        .collect()
}

#[laravel::query]
#[derive(Default)]
pub struct ResetLink {
    pub token: Option<String>,
    pub email: Option<String>,
}

pub async fn show_reset(
    auth: Auth<User>,
    Query(link): Query<ResetLink>,
    request: Request,
) -> laravel::Result<Response> {
    if let Some(redirect) = guest_only(&auth).await? {
        return Ok(redirect);
    }
    let data = json!({ "token": link.token.unwrap_or_default(), "email": link.email.unwrap_or_default() });
    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.auth.reset",
        "Đặt mật khẩu mới",
        data,
        None,
    )
    .await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct ResetInput {
    pub token: String,
    pub email: String,
    pub password: String,
    pub password_confirmation: String,
}

pub async fn reset(passwords: Passwords<User>, Valid(input): Valid<ResetInput>) -> laravel::Result<Response> {
    let email = input.email.trim().to_lowercase();
    if input.token.is_empty() || !email.contains('@') {
        return Err(fail(
            "email",
            "Liên kết đặt lại mật khẩu không đúng hoặc đã hết hạn. Hãy yêu cầu thư mới.",
        ));
    }
    let len = input.password.chars().count();
    if !(8..=72).contains(&len) {
        return Err(fail("password", "Mật khẩu mới phải từ 8 đến 72 ký tự."));
    }
    if input.password != input.password_confirmation {
        return Err(fail("password_confirmation", "Nhập lại mật khẩu mới không khớp."));
    }
    if passwords.validate(&email, &input.token).await?.is_none() {
        return Err(fail(
            "email",
            "Liên kết đặt lại mật khẩu không đúng hoặc đã hết hạn. Hãy yêu cầu thư mới.",
        ));
    }
    let password = laravel::hash::Password::from(input.password.as_str());
    let user = passwords.reset(&email, &input.token, &password).await?;
    // đổi mật khẩu thì mọi token API (Buzz!, ứng dụng) cũng hết hiệu lực, như đổi mật khẩu trong Cài đặt
    let auth = AuthService::new();
    auth.revoke_tokens(user.id).await?;
    auth.mark_email_verified(user.id).await?;
    Ok(Redirect::to("/dang-nhap")
        .with("status", "Đã đặt mật khẩu mới. Mời bạn đăng nhập.")
        .into_response())
}
