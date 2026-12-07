use laravel::event::Event;
use laravel::str::Uuid;

use super::models::ChatMessageDto;

/// Broadcasts new messages to both the recipient's and sender's private chat channels.
#[derive(Event)]
#[event(broadcast(
    name = "message.sent",
    private = "chat.{recipient_id}",
    private = "chat.{sender_id}",
    immediately
))]
pub struct ChatMessageSent {
    pub message: ChatMessageDto,
    pub(crate) recipient_id: Uuid,
    pub(crate) sender_id: Uuid,
}

/// Người nhận đã xem tin tới `up_to`: báo người gửi (cập nhật «Đã xem») và các tab khác của người xem (số chưa đọc).
#[derive(Event)]
#[event(broadcast(
    name = "messages.read",
    private = "chat.{reader_id}",
    private = "chat.{sender_id}",
    immediately
))]
pub struct ChatMessagesRead {
    /// tên đăng nhập người đã xem
    pub by: String,
    /// tên đăng nhập người gửi các tin đó
    pub from: String,
    pub up_to: Uuid,
    pub read_at: String,
    pub(crate) reader_id: Uuid,
    pub(crate) sender_id: Uuid,
}
