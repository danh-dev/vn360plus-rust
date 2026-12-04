use laravel::str::Uuid;
use laravel::model::model;
use laravel::time::Timestamp;
use serde::{Deserialize, Serialize};

use crate::models::User;
use crate::modules::profile::{ProfileService, UserProfile};
use crate::support::audibles::{self, AudibleSound};

#[model(table = "chat_messages")]
pub struct ChatMessage {
    pub id: Uuid,
    pub sender_id: Uuid,
    pub recipient_id: Uuid,
    #[column("type")]
    #[serde(rename = "type")]
    #[default]
    pub kind: String,
    #[default]
    pub body: String,
    pub client_id: Option<String>,
    pub read_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, Deserialize, Serialize)]
pub struct ChatMessageImageMeta {
    pub path: String,
    pub width: u32,
    pub height: u32,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct ChatImageDto {
    pub url: String,
    pub width: u32,
    pub height: u32,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct ChatPersonDto {
    pub username: String,
    pub name: String,
    pub avatar_url: String,
    pub status: String,
    pub blog_url: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct ChatMessageDto {
    pub id: Uuid,
    pub from: String,
    pub to: String,
    #[serde(rename = "type")]
    pub kind: String,
    pub body: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub sound: Option<AudibleSound>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub image: Option<ChatImageDto>,
    pub client_id: Option<String>,
    pub sent_at: Option<String>,
    pub read_at: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct ChatFriendDto {
    pub id: Uuid,
    #[serde(flatten)]
    pub person: ChatPersonDto,
    pub online: bool,
    pub unread: i64,
    pub last_message: Option<ChatMessageDto>,
}

impl ChatMessage {
    pub const TEXT: &'static str = "text";
    pub const BUZZ: &'static str = "buzz";
    pub const AUDIBLE: &'static str = "audible";
    pub const IMAGE: &'static str = "image";
    pub const IMAGE_DISK: &'static str = "local";

    pub fn image_meta(&self) -> Option<ChatMessageImageMeta> {
        if self.kind != Self::IMAGE {
            return None;
        }
        serde_json::from_str::<ChatMessageImageMeta>(&self.body).ok()
    }

    pub fn to_chat_dto(&self, sender_username: &str, recipient_username: &str, origin: &str) -> ChatMessageDto {
        let base = origin.trim_end_matches('/');
        let sound = (self.kind == Self::AUDIBLE).then(|| audibles::find(&self.body, base));
        let image = self.image_meta().map(|meta| ChatImageDto {
            url: format!("{base}/api/chat/images/{}", self.id),
            width: meta.width,
            height: meta.height,
        });

        let body = match self.kind.as_str() {
            Self::AUDIBLE => format!("♪ {}", sound.as_ref().map_or("", |s| s.name.as_str())),
            Self::IMAGE => "[Hình ảnh]".to_owned(),
            _ => self.body.clone(),
        };

        ChatMessageDto {
            id: self.id,
            from: sender_username.to_owned(),
            to: recipient_username.to_owned(),
            kind: self.kind.clone(),
            body,
            sound,
            image,
            client_id: self.client_id.clone(),
            sent_at: Some(self.created_at.to_string()),
            read_at: self.read_at.map(|ts| ts.to_string()),
        }
    }
}

pub fn person_dto(user: &User, profile: Option<&UserProfile>, origin: &str) -> ChatPersonDto {
    let base = origin.trim_end_matches('/');
    let avatar_path = ProfileService::avatar_url(profile);
    ChatPersonDto {
        username: user.username.clone(),
        name: ProfileService::display_name(profile, &user.username),
        avatar_url: format!("{base}/{}", avatar_path.trim_start_matches('/')),
        status: ProfileService::tagline(profile),
        blog_url: format!("{base}/{}", user.username),
    }
}
