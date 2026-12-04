//! Trang `/tin-nhan` (và `/tin-nhan/{id}` mở sẵn cuộc trò chuyện) bằng view .sao gốc `chat/index`.
//! View chỉ giữ các khung rỗng; `services/ChatPage.ts` dựng nội dung từ `/tin-nhan/du-lieu/*`.
use laravel::auth::Authenticated;
use laravel::prelude::*;
use serde_json::json;

use crate::http::saola;
use crate::models::User;

pub async fn index(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    let title = format!("Tin nhắn — {}", laravel::config().app.name);
    saola::render_hybrid_page(&request, "web", "web.modules.chat.index", &title, json!({}), Some(&user)).await
}
