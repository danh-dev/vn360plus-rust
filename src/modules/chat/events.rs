use laravel::str::Uuid;
use laravel::event::Event;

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
