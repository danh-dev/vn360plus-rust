//! Thông báo: ghi vào hộp `/thong-bao` lúc sự việc xảy ra, đẩy số chưa đọc qua kênh riêng `chat.{id}`, và gửi thư khi người nhận bật nhóm đó.
//! Module khác chỉ gọi [`notify`]; lỗi ở đây không làm hỏng việc chính (bình luận vẫn đăng dù thư không gửi được).
use laravel::cache;
use laravel::db::{self, col, values};
use laravel::event::Event;
use laravel::mail;
use laravel::str::Uuid;
use laravel::time::ToSpan;
use serde_json::{Value, json};

use crate::models::User;
use crate::modules::profile::ProfileService;

use super::mail::NoticeMail;
use super::models::{Kind, MailTopic, Notification};

/// Một sự việc cần báo cho `to`. `url` là đường dẫn tương đối tới nơi xảy ra; `subject` là tên bài (nếu có).
pub struct Notice<'a> {
    pub to: Uuid,
    pub actor: &'a User,
    pub kind: Kind,
    pub url: String,
    pub subject: &'a str,
    pub excerpt: &'a str,
}

/// Số thông báo chưa xem thay đổi (có thông báo mới, hoặc đã xem ở tab khác): client cập nhật badge.
#[derive(Event)]
#[event(broadcast(name = "notifications.changed", private = "chat.{user_id}", immediately))]
pub struct NotificationsChanged {
    pub unread: i64,
    pub(crate) user_id: Uuid,
}

pub async fn notify(notice: Notice<'_>) {
    if notice.to == notice.actor.id {
        return;
    }
    if let Err(err) = deliver(notice).await {
        tracing::warn!(error = %err, "Không ghi/gửi được thông báo");
    }
}

fn clip(text: &str, max: usize) -> String {
    let flat = text.split_whitespace().collect::<Vec<_>>().join(" ");
    if flat.chars().count() <= max {
        return flat;
    }
    flat.chars().take(max - 1).collect::<String>() + "…"
}

async fn deliver(n: Notice<'_>) -> laravel::Result<()> {
    let (subject, excerpt) = (clip(n.subject, 190), clip(n.excerpt, 290));
    let now = laravel::now();
    db::table("notifications")
        .insert(values! {
            id: laravel::str::uuid7(),
            user_id: n.to,
            actor_id: n.actor.id,
            kind: n.kind.key(),
            url: n.url.as_str(),
            subject: subject.as_str(),
            excerpt: excerpt.as_str(),
            created_at: &now,
            updated_at: &now,
        })
        .await?;
    announce(n.to).await?;

    if !mail_enabled(n.to, n.kind.topic()).await? {
        return Ok(());
    }
    // Nhiều bình luận dồn dập vào cùng một chỗ: một thư mỗi 15 phút là đủ, phần còn lại xem trong hộp thông báo.
    if !cache::add(
        &format!("notice-mail:{}:{}:{}", n.to, n.kind.key(), n.url),
        1,
        15.minutes(),
    )
    .await?
    {
        return Ok(());
    }
    let Some(recipient) = User::find(n.to).await? else {
        return Ok(());
    };
    let mail = NoticeMail {
        recipient_name: display_name(&recipient).await?,
        actor_name: display_name(n.actor).await?,
        action: n.kind.action(&subject),
        excerpt,
        url: laravel::url::to(&n.url),
        opt_out_url: opt_out_url(recipient.id, n.kind.topic())?,
        topic: n.kind.topic(),
    };
    mail::to(&recipient).queue(mail).await?;
    Ok(())
}

pub async fn display_name(user: &User) -> laravel::Result<String> {
    let profile = ProfileService::new().find_profile(user.id).await?;
    Ok(ProfileService::display_name(profile.as_ref(), &user.username))
}

/// Liên kết tắt một nhóm thư, có chữ ký nên không cần đăng nhập.
pub fn opt_out_url(user_id: Uuid, topic: MailTopic) -> laravel::Result<String> {
    laravel::url::signed_route(super::web::opt_out_show, (user_id.to_string(), topic.key()))
}

async fn announce(user_id: Uuid) -> laravel::Result<()> {
    let changed = NotificationsChanged {
        unread: unread_count(user_id).await?,
        user_id,
    };
    if let Err(err) = changed.dispatch().await {
        tracing::warn!(error = %err, "Failed to broadcast NotificationsChanged");
    }
    Ok(())
}

pub async fn unread_count(user_id: Uuid) -> laravel::Result<i64> {
    Notification::query()
        .filter(col("user_id").eq(user_id) & col("read_at").is_null())
        .count()
        .await
        .map(|n| n as i64)
}

/// Thông báo mới nhất trước.
pub async fn latest(user_id: Uuid, limit: u64) -> laravel::Result<Vec<Notification>> {
    Notification::query()
        .filter(col("user_id").eq(user_id))
        .order_by(col("created_at").desc())
        .limit(limit)
        .get()
        .await
}

pub async fn mark_all_read(user_id: Uuid) -> laravel::Result<()> {
    let now = laravel::now();
    let updated = db::table("notifications")
        .filter(col("user_id").eq(user_id) & col("read_at").is_null())
        .update(values! { read_at: &now, updated_at: &now })
        .await?;
    if updated > 0 {
        announce(user_id).await?;
    }
    Ok(())
}

// ---------------------------------------------------------------------------
// Cài đặt thư: `user_preferences.settings.notify_mail = { friends, comments, messages }`; thiếu khoá = bật.
// ---------------------------------------------------------------------------

fn topic_on(settings: Option<&Value>, topic: MailTopic) -> bool {
    settings
        .and_then(|s| s.get("notify_mail"))
        .and_then(|m| m.get(topic.key()))
        .and_then(Value::as_bool)
        .unwrap_or(true)
}

pub async fn mail_enabled(user_id: Uuid, topic: MailTopic) -> laravel::Result<bool> {
    let prefs = ProfileService::new().find_preferences(user_id).await?;
    Ok(topic_on(prefs.as_ref().and_then(|p| p.settings.as_ref()), topic))
}

/// Trạng thái từng nhóm, theo thứ tự [`MailTopic::ALL`].
pub async fn mail_settings(user_id: Uuid) -> laravel::Result<Vec<(MailTopic, bool)>> {
    let prefs = ProfileService::new().find_preferences(user_id).await?;
    let settings = prefs.as_ref().and_then(|p| p.settings.as_ref());
    Ok(MailTopic::ALL.into_iter().map(|t| (t, topic_on(settings, t))).collect())
}

/// Đặt bật/tắt cho các nhóm có trong `changes`; nhóm khác giữ nguyên.
pub async fn set_mail_topics(user_id: Uuid, changes: &[(MailTopic, bool)]) -> laravel::Result<()> {
    let service = ProfileService::new();
    let prefs = service.find_preferences(user_id).await?;
    let mut settings = prefs
        .and_then(|p| p.settings)
        .filter(Value::is_object)
        .unwrap_or_else(|| json!({}));
    if !settings["notify_mail"].is_object() {
        settings["notify_mail"] = json!({});
    }
    for (topic, on) in changes {
        settings["notify_mail"][topic.key()] = json!(on);
    }
    service.update_preferences(user_id, None, None, Some(settings)).await?;
    Ok(())
}
