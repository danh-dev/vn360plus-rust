//! Trang `/thong-bao`, cài đặt thư thông báo (`/cai-dat/thong-bao`) và trang tắt thư từ liên kết trong thư (có chữ ký, không cần đăng nhập).
use laravel::auth::{Auth, Authenticated};
use laravel::http::{IntoResponse, Redirect};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::session::Session;
use laravel::str::Uuid;
use laravel::validation::Valid;
use serde_json::json;

use crate::http::saola;
use crate::http::viewmodel::{text_html, time_label};
use crate::models::User;
use crate::modules::profile::ProfileService;

use super::models::{Kind, MailTopic};
use super::service;

pub async fn index(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    let rows = service::latest(user.id, 50).await?;
    let actors: Vec<Uuid> = rows.iter().filter_map(|n| n.actor_id).collect();
    let members = ProfileService::new().members_map(&actors).await?;
    let notices: Vec<_> = rows
        .iter()
        .filter_map(|n| {
            let kind = Kind::from_key(&n.kind)?;
            let who = n.actor_id.and_then(|id| members.get(&id));
            Some(json!({
                "key": n.id, "new": n.read_at.is_none(), "url": n.url, "time_label": time_label(&json!(n.created_at)),
                "who": who.map(|m| m.display_name.clone()).unwrap_or_default(), "avatar": who.map(|m| m.avatar_url.clone()).unwrap_or_default(),
                "action": kind.action(&n.subject), "text_html": text_html(&n.excerpt),
            }))
        })
        .collect();
    service::mark_all_read(user.id).await?;
    let title = format!("Thông báo — {}", saola::site_name().await);
    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.notifications.index",
        &title,
        json!({ "notices": notices }),
        Some(&user),
    )
    .await
}

/// Ô đánh dấu của form: ô ẩn `0` đứng trước ô `1`, nên bỏ chọn vẫn gửi giá trị.
#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct MailSettingsInput {
    pub friends: Option<String>,
    pub comments: Option<String>,
    pub messages: Option<String>,
}

fn on(v: &Option<String>) -> Option<bool> {
    v.as_deref().map(|v| !v.is_empty() && v != "0" && v != "false")
}

pub async fn update_mail(
    Authenticated(user): Authenticated<User>,
    session: Session,
    Valid(input): Valid<MailSettingsInput>,
) -> laravel::Result<Response> {
    let changes: Vec<(MailTopic, bool)> = [
        (MailTopic::Friends, &input.friends),
        (MailTopic::Comments, &input.comments),
        (MailTopic::Messages, &input.messages),
    ]
    .into_iter()
    .filter_map(|(topic, value)| on(value).map(|v| (topic, v)))
    .collect();
    service::set_mail_topics(user.id, &changes).await?;
    session.flash("status", "Đã lưu cài đặt thư thông báo.");
    Ok(Redirect::to("/cai-dat#thong-bao").into_response())
}

async fn opt_out_page(
    request: &Request,
    auth: &Auth<User>,
    user_id: Uuid,
    topic_key: &str,
    done: bool,
) -> laravel::Result<Response> {
    let topic = MailTopic::from_key(topic_key).ok_or_else(|| laravel::abort(404))?;
    let owner = User::find(user_id).await?.ok_or_else(|| laravel::abort(404))?;
    let data = json!({
        "topicLabel": topic.label(), "done": done, "email": owner.email,
        // form gửi lại đúng URL có chữ ký (chữ ký nằm trong query)
        "action": request.uri().to_string(),
    });
    let title = format!("Tắt thư thông báo — {}", saola::site_name().await);
    saola::render_hybrid_page(
        request,
        "web",
        "web.modules.notifications.mail-optout",
        &title,
        data,
        auth.user().await?.as_ref(),
    )
    .await
}

/// Mở từ thư: chỉ hỏi lại, chưa tắt — trình quét liên kết của dịch vụ thư cũng mở GET.
pub async fn opt_out_show(
    Params((user, topic)): Params<(Uuid, String)>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    opt_out_page(&request, &auth, user, &topic, false).await
}

pub async fn opt_out_store(
    Params((user, topic)): Params<(Uuid, String)>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let t = MailTopic::from_key(&topic).ok_or_else(|| laravel::abort(404))?;
    service::set_mail_topics(user, &[(t, false)]).await?;
    opt_out_page(&request, &auth, user, &topic, true).await
}
