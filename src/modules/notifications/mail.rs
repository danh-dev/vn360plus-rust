//! Thư thông báo: một khung chung (lời chào, nội dung, nút mở, dòng tắt nhóm thư này) cho mọi loại.
use laravel::mail::{Mailable, Message};

use super::models::MailTopic;

fn esc(raw: &str) -> String {
    raw.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
}

/// `lead` và `quote` là chữ thường (được thoát ở đây).
fn letter(
    subject: &str,
    name: &str,
    lead: &str,
    quote: &str,
    (button, url): (&str, &str),
    opt_out_url: &str,
    topic: MailTopic,
) -> Message {
    let quote_html = if quote.is_empty() {
        String::new()
    } else {
        format!(
            "<blockquote style=\"margin:12px 0;padding:8px 12px;border-left:3px solid #7b4bb7;background:#f6f2fb;color:#333\">{}</blockquote>",
            esc(quote)
        )
    };
    let html = format!(
        "<div style=\"font:14px/1.5 Arial,sans-serif;color:#222;max-width:560px\">\
         <p style=\"margin:0 0 12px;font-weight:bold;color:#5b2d91\">VN 360plus</p>\
         <p>Chào {name},</p><p>{lead}</p>{quote_html}\
         <p><a href=\"{url}\" style=\"display:inline-block;padding:8px 16px;background:#7b4bb7;color:#fff;text-decoration:none;border-radius:4px\">{button}</a></p>\
         <hr style=\"border:0;border-top:1px solid #ddd;margin:20px 0 8px\">\
         <p style=\"font-size:12px;color:#777\">Bạn nhận thư này vì đang bật thư thông báo «{topic}». \
         <a href=\"{opt_out}\" style=\"color:#777\">Tắt loại thư này</a> hoặc đổi trong Cài đặt tài khoản.</p></div>",
        name = esc(name),
        lead = esc(lead),
        url = esc(url),
        button = esc(button),
        topic = esc(topic.label()),
        opt_out = esc(opt_out_url),
    );
    let quote_text = if quote.is_empty() {
        String::new()
    } else {
        format!("\n\n“{quote}”")
    };
    let text = format!(
        "Chào {name},\n\n{lead}{quote_text}\n\n{button}: {url}\n\n--\nTắt thư «{}»: {opt_out_url}",
        topic.label()
    );
    Message::new().subject(subject).html(html).text(text)
}

/// Thư cho một mục trong hộp thông báo (kết bạn, bình luận…).
pub struct NoticeMail {
    pub recipient_name: String,
    pub actor_name: String,
    pub action: String,
    pub excerpt: String,
    pub url: String,
    pub opt_out_url: String,
    pub topic: MailTopic,
}

impl Mailable for NoticeMail {
    fn build(&self) -> laravel::Result<Message> {
        let lead = format!("{} {}.", self.actor_name, self.action);
        Ok(letter(
            &format!("{} {}", self.actor_name, self.action),
            &self.recipient_name,
            &lead,
            &self.excerpt,
            ("Xem trên VN 360plus", &self.url),
            &self.opt_out_url,
            self.topic,
        ))
    }
}

/// Tin nhắn chưa đọc khi người nhận không trực tuyến.
pub struct UnreadMessagesMail {
    pub recipient_name: String,
    pub sender_name: String,
    pub count: i64,
    pub preview: String,
    pub url: String,
    pub opt_out_url: String,
}

impl Mailable for UnreadMessagesMail {
    fn build(&self) -> laravel::Result<Message> {
        let lead = if self.count > 1 {
            format!(
                "{} đã gửi bạn {} tin nhắn chưa đọc. Tin mới nhất:",
                self.sender_name, self.count
            )
        } else {
            format!("{} đã gửi bạn một tin nhắn:", self.sender_name)
        };
        let subject = format!("{} nhắn tin cho bạn trên VN 360plus", self.sender_name);
        Ok(letter(
            &subject,
            &self.recipient_name,
            &lead,
            &self.preview,
            ("Trả lời", &self.url),
            &self.opt_out_url,
            MailTopic::Messages,
        ))
    }
}
