//! Trang một Blast bằng view .sao gốc `blast/show`: nội dung, các câu trả lời, ô trả lời, xóa câu trả lời.
use laravel::str::Uuid;
use laravel::auth::{Auth, Authenticated};
use laravel::http::{IntoResponse, Redirect};
use laravel::prelude::*;
use laravel::routing::Params;
use serde_json::json;

use crate::http::saola;
use crate::http::viewmodel::{text_html, time_label};
use crate::models::User;

use super::service::{self, MOOD_TYPES};

pub async fn show(Params(id): Params<Uuid>, auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let origin = request.origin();
    let detail = service::show_blast(id, user.as_ref().map(|u| u.id), &origin).await?;
    let b = &detail.blast;
    let owner = b.author.as_ref();
    let mood_label = MOOD_TYPES.iter().find(|(k, _, _)| *k == b.mood_type).map(|(_, l, _)| *l).unwrap_or_default();

    let data = json!({
        "blast": {
            "id": b.id, "symbol": b.icon_symbol, "mood_symbol": b.mood_symbol, "mood_label": mood_label,
            "content_html": text_html(&b.content), "link": b.link.clone().unwrap_or_default(), "created_label": time_label(&json!(b.created_at)),
        },
        "owner": {
            "name": owner.map(|o| o.display_name.clone()).unwrap_or_default(),
            "url": owner.map(|o| o.profile_url.clone()).unwrap_or_default(),
            "avatar": owner.map(|o| o.avatar_url.clone()).unwrap_or_default(),
        },
        "replies": detail.replies.iter().map(|r| json!({
            "id": r.id, "content_html": text_html(&r.body), "time_label": time_label(&json!(r.created_at)), "can_delete": r.can_delete,
            "name": r.author.as_ref().map(|a| a.display_name.clone()).unwrap_or_default(),
            "url": r.author.as_ref().map(|a| a.profile_url.clone()).unwrap_or_default(),
            "avatar": r.author.as_ref().map(|a| a.avatar_url.clone()).unwrap_or_default(),
        })).collect::<Vec<_>>(),
        "canReply": detail.can_reply,
    });
    saola::render_hybrid_page(&request, "web", "web.modules.blast.show", "Blast", data, user.as_ref()).await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct ReplyInput {
    #[validate(required, max_length(300))]
    pub content: String,
}

pub async fn reply(Authenticated(user): Authenticated<User>, Params(id): Params<Uuid>, session: Session, request: Request) -> laravel::Result<Response> {
    let origin = request.origin();
    let input = request.validate::<ReplyInput>().await?;
    service::add_reply(id, &user, &input.content, &origin).await?;
    session.flash("status", "Đã trả lời Blast.");
    Ok(Redirect::to(format!("/blast/{id}")).into_response())
}

pub async fn delete_reply(Authenticated(user): Authenticated<User>, Params(id): Params<Uuid>, session: Session) -> laravel::Result<Response> {
    service::delete_reply(id, &user).await?;
    session.flash("status", "Đã xóa câu trả lời.");
    Ok(Redirect::back().into_response())
}
