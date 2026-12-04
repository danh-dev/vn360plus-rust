//! Cấu hình email trong Admin → Hệ thống (nhóm `mail`, như `MailSettings` của gói admin): chế độ gửi `.env` / SMTP / Log,
//! máy chủ SMTP, người gửi, và thư thử. Mật khẩu SMTP là trường `secret` (mã hoá khi lưu, không trả về trình duyệt).
//! Mailer mặc định là `saola` (saola-kit): mỗi lần gửi hỏi [`mode`] nên đổi cấu hình có hiệu lực ngay ở cả web lẫn queue worker.
use laravel::mail::{self, Message};
use saola_admin::settings::{FieldKind, SettingsError, SettingsField, SettingsGroup, SettingsRegistry, SettingsStore};
use saola_kit::smtp::{MailMode, SmtpSettings, SmtpTls};
use serde_json::Value;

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

pub fn valid_email(address: &str) -> bool {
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

/// Kết quả gửi thư thử.
pub enum TestOutcome {
    Sent,
    /// Chế độ hiện tại chỉ ghi log hoặc `.env` không phải SMTP: không có gì để thử.
    Unavailable,
    Failed,
}

/// Gửi một thư thử bằng cấu hình đang lưu. Lý do lỗi thật chỉ ghi log, không trả ra ngoài.
pub async fn send_test(recipient: &str) -> TestOutcome {
    let mode = mode().await;
    if matches!(mode, MailMode::Log) || (matches!(mode, MailMode::Env) && saola_kit::smtp::env_mailer(&laravel::config()) != "smtp") {
        return TestOutcome::Unavailable;
    }
    match mail::to(recipient).send(Message::new().subject("VN360Plus SMTP test").text("This is a test email from the VN360Plus admin.")).await {
        Ok(_) => TestOutcome::Sent,
        Err(error) => {
            tracing::warn!(%error, "mail test failed");
            TestOutcome::Failed
        }
    }
}
