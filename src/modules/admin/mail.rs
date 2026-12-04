//! Cấu hình email trong Admin → Hệ thống (nhóm `mail`, như `MailSettings` của gói admin): chế độ gửi `.env` / SMTP / Log,
//! máy chủ SMTP, người gửi, và thư thử. Mật khẩu SMTP là trường `secret` (mã hoá khi lưu, không trả về trình duyệt).
//! Mailer mặc định là `saola` (saola-kit): mỗi lần gửi hỏi [`mode`] nên đổi cấu hình có hiệu lực ngay ở cả web lẫn queue worker.
use laravel::auth::Authenticated;
use laravel::http::{IntoResponse, Json, StatusCode};
use laravel::mail::{self, Message};
use laravel::prelude::*;
use saola_admin::settings::{FieldKind, SettingsError, SettingsField, SettingsGroup, SettingsRegistry, SettingsStore};
use saola_kit::smtp::{MailMode, SmtpSettings, SmtpTls};
use saola_permission::Operation;
use serde_json::{Value, json};

use super::web::ensure;
use crate::models::User;

pub const GROUP: &str = "mail";

pub fn group() -> Result<SettingsGroup, SettingsError> {
    let text = |max| SettingsField::new(FieldKind::Text { max_length: max }, "");
    let select = |default: &str, options: &[&str]| SettingsField::new(FieldKind::Select { options: options.iter().map(|o| (*o).to_owned()).collect() }, default);
    SettingsGroup::new(
        GROUP,
        1,
        [
            ("driver", select("env", &["env", "smtp", "log"])),
            ("host", text(253)),
            ("port", SettingsField::new(FieldKind::Integer { min: 1, max: 65_535 }, 465)),
            ("encryption", select("ssl", &["ssl", "tls"])),
            ("username", text(255)),
            ("password", SettingsField::new(FieldKind::Secret { max_length: 512 }, "")),
            ("from_address", text(254)),
            ("from_name", text(100)),
        ],
    )
}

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

fn valid_host(host: &str) -> bool {
    host.parse::<std::net::IpAddr>().is_ok()
        || (!host.is_empty()
            && host.len() <= 253
            && host.split('.').all(|label| {
                (1..=63).contains(&label.len())
                    && !label.starts_with('-')
                    && !label.ends_with('-')
                    && label.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'-')
            }))
}

fn valid_email(address: &str) -> bool {
    address.len() <= 254 && address.split_once('@').is_some_and(|(local, domain)| !local.is_empty() && valid_host(domain) && !address.contains(char::is_whitespace))
}

/// Chế độ gửi theo cài đặt đã lưu. Cấu hình SMTP thiếu/sai (host, địa chỉ gửi) thì rơi về log như bản PHP; lỗi đọc DB thì theo `.env`.
pub async fn mode() -> MailMode {
    read_mode().await.unwrap_or_default()
}

async fn read_mode() -> laravel::Result<MailMode> {
    let registry = laravel::resolve::<SettingsRegistry>().await?;
    let store = laravel::resolve::<SettingsStore>().await?;
    let group = registry.get(GROUP).map_err(|e| laravel::Error::msg(e.to_string()))?;
    let v = store.values(group, None, false).await.map_err(|e| laravel::Error::msg(e.to_string()))?;
    let s = |k: &str| v.get(k).and_then(Value::as_str).unwrap_or_default().trim().to_owned();
    Ok(match s("driver").as_str() {
        "log" => MailMode::Log,
        "smtp" => {
            let (host, from) = (s("host"), s("from_address"));
            if !valid_host(&host) || !valid_email(&from) {
                return Ok(MailMode::Log);
            }
            let password = v.get("password").and_then(Value::as_str).unwrap_or_default().to_owned();
            MailMode::Smtp(SmtpSettings {
                host,
                port: v.get("port").and_then(Value::as_i64).and_then(|p| u16::try_from(p).ok()),
                tls: if s("encryption") == "tls" { SmtpTls::StartTls } else { SmtpTls::Implicit },
                username: Some(s("username")).filter(|u| !u.is_empty()),
                password: Some(password).filter(|p| !p.is_empty()),
                from: Some((from, s("from_name"))),
            })
        }
        _ => MailMode::Env,
    })
}

fn notice(status: StatusCode, key: &str) -> Response {
    (status, Json(json!({ "notice": key }))).into_response()
}

/// `POST /admin/settings/mail/test`: gửi một thư thử bằng cấu hình đang lưu; chỉ trả mã thông báo (lý do thật nằm trong log).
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
    let mode = mode().await;
    if matches!(mode, MailMode::Log) || (matches!(mode, MailMode::Env) && saola_kit::smtp::env_mailer(&laravel::config()) != "smtp") {
        return Ok(notice(StatusCode::UNPROCESSABLE_ENTITY, "admin.mail.test_unavailable"));
    }
    match mail::to(recipient.as_str()).send(Message::new().subject("VN360Plus SMTP test").text("This is a test email from the VN360Plus admin.")).await {
        Ok(_) => Ok(notice(StatusCode::OK, "admin.mail.test_sent")),
        Err(error) => {
            tracing::warn!(%error, "mail test failed");
            Ok(notice(StatusCode::BAD_GATEWAY, "admin.mail.test_failed"))
        }
    }
}
