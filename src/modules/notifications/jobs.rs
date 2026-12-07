use laravel::db::{self, col, values};
use laravel::mail;
use laravel::queue::{Attempt, Queueable, job};
use laravel::str::Uuid;
use laravel::time::ToSpan;

use crate::models::User;
use crate::modules::presence::PresenceService;

use super::mail::UnreadMessagesMail;
use super::models::MailTopic;
use super::service;

/// Báo qua thư khi `sender` nhắn mà `recipient` chưa đọc sau 3 phút và không trực tuyến.
/// Mỗi tin đều dispatch; debounce gộp cả đợt về lần cuối. Người nhận còn trực tuyến thì hẹn kiểm lại (có thể họ rời đi mà chưa đọc).
/// Mỗi đợt chưa đọc chỉ một thư (`chat_messages.mailed_at`); đọc xong thì đợt sau được báo lại.
#[derive(Queueable)]
pub struct MailUnreadMessages {
    pub recipient_id: Uuid,
    pub sender_id: Uuid,
}

#[derive(db::FromRow)]
struct UnreadRow {
    r#type: String,
    body: String,
    mailed_at: Option<laravel::time::Timestamp>,
}

pub const WAIT_MINUTES: i64 = 3;

fn preview(kind: &str, body: &str) -> String {
    match kind {
        "buzz" => "BUZZ!!!".into(),
        "image" => "[Ảnh]".into(),
        "audible" => "[Âm thanh vui]".into(),
        _ => body.chars().take(200).collect(),
    }
}

#[job(debounce_for = 3.minutes(), max_wait = 10.minutes(), retry_for = 12.hours(), max_errors = 3)]
impl MailUnreadMessages {
    fn debounce_id(&self) -> String {
        format!("{}:{}", self.recipient_id, self.sender_id)
    }

    async fn handle(self, attempt: &Attempt) -> laravel::Result<()> {
        let unread = db::table("chat_messages")
            .filter(
                col("recipient_id").eq(self.recipient_id)
                    & col("sender_id").eq(self.sender_id)
                    & col("read_at").is_null(),
            )
            .order_by(col("id").desc())
            .get::<UnreadRow>()
            .await?;
        if unread.is_empty() || unread.iter().any(|m| m.mailed_at.is_some()) {
            return Ok(());
        }
        if PresenceService::new().is_active(self.recipient_id).await? {
            attempt.release(WAIT_MINUTES.minutes());
            return Ok(());
        }
        if !service::mail_enabled(self.recipient_id, MailTopic::Messages).await? {
            return Ok(());
        }
        let (Some(recipient), Some(sender)) = (User::find(self.recipient_id).await?, User::find(self.sender_id).await?)
        else {
            return Ok(());
        };
        let message = UnreadMessagesMail {
            recipient_name: service::display_name(&recipient).await?,
            sender_name: service::display_name(&sender).await?,
            count: unread.len() as i64,
            preview: preview(&unread[0].r#type, &unread[0].body),
            url: laravel::url::to(&format!("/tin-nhan/{}", sender.id)),
            opt_out_url: service::opt_out_url(recipient.id, MailTopic::Messages)?,
        };
        mail::to(&recipient).send(message).await?;
        let now = laravel::now();
        db::table("chat_messages")
            .filter(
                col("recipient_id").eq(self.recipient_id)
                    & col("sender_id").eq(self.sender_id)
                    & col("read_at").is_null(),
            )
            .update(values! { mailed_at: &now })
            .await?;
        Ok(())
    }
}
