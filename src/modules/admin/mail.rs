//! Cấu hình email trong Admin → Hệ thống — lớp trình bày của context admin. Luật, nhóm cài đặt và chế độ gửi ở
//! [`crate::modules::system::mail`]; ở đây chỉ còn nhãn lựa chọn của form và `POST /admin/settings/mail/test`.
use laravel::auth::Authenticated;
use laravel::http::{IntoResponse, Json, StatusCode};
use laravel::prelude::*;
use saola_permission::Operation;
use serde_json::{Value, json};

use super::web::ensure;
use crate::models::User;
use crate::modules::system::mail::{TestOutcome, send_test, valid_email};

/// Nhãn của lựa chọn trong form (như `MailSettings::group()` bên PHP).
pub fn option_label(field: &str, value: &str) -> Option<&'static str> {
    match (field, value) {
        ("driver", "env") => Some(".env"),
        ("driver", "smtp") => Some("SMTP"),
        ("driver", "log") => Some("Log"),
        ("encryption", "ssl") => Some("TLS"),
        ("encryption", "tls") => Some("STARTTLS"),
        _ => None,
    }
}

fn notice(status: StatusCode, key: &str) -> Response {
    (status, Json(json!({ "notice": key }))).into_response()
}

/// `POST /admin/settings/mail/test`: gửi một thư thử bằng cấu hình đang lưu; chỉ trả mã thông báo.
pub async fn test(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["system"], Operation::Read).await?;
    ensure(&user, &["system"], Operation::Update).await?;
    let recipient = request
        .content()
        .filter(|b| b.len() <= 1024)
        .and_then(|b| serde_json::from_slice::<Value>(b).ok())
        .and_then(|v| v.get("recipient").and_then(Value::as_str).map(|r| r.trim().to_owned()))
        .filter(|r| valid_email(r));
    let Some(recipient) = recipient else { return Ok(notice(StatusCode::UNPROCESSABLE_ENTITY, "admin.mail.test_invalid")) };
    Ok(match send_test(&recipient).await {
        TestOutcome::Sent => notice(StatusCode::OK, "admin.mail.test_sent"),
        TestOutcome::Unavailable => notice(StatusCode::UNPROCESSABLE_ENTITY, "admin.mail.test_unavailable"),
        TestOutcome::Failed => notice(StatusCode::BAD_GATEWAY, "admin.mail.test_failed"),
    })
}
