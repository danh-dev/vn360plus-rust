//! Góp ý / liên hệ — lớp trình bày của hai context: web (`/lien-he`, form HTML) và API (`/api/community/feedback`, JSON).
//! Luật và lưu trữ nằm ở [`super::feedback_service`]; quản trị xử lý ở Admin → Góp ý.
use laravel::str::Uuid;
use laravel::auth::Auth;
use laravel::http::{Created, IntoResponse, Redirect};
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::http::saola;
use crate::models::User;

use super::feedback_service::{self as service, CATEGORIES, NewFeedback};

const SENT: &str = "Cảm ơn bạn! Chúng tôi đã nhận được ý kiến và sẽ xem sớm nhất có thể.";

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct FeedbackInput {
    #[validate(max_length(100))]
    pub name: Option<String>,
    #[validate(max_length(254))]
    pub email: Option<String>,
    #[validate(max_length(24))]
    pub category: Option<String>,
    #[validate(required, max_length(160))]
    pub subject: String,
    #[validate(required, max_length(4000))]
    pub message: String,
    /// Ô bẫy cho bot: người thật không thấy nên không điền.
    #[validate(max_length(200))]
    pub website: Option<String>,
}

impl FeedbackInput {
    fn is_bot(&self) -> bool {
        self.website.as_deref().is_some_and(|w| !w.trim().is_empty())
    }

    async fn save(&self, user: Option<&User>) -> laravel::Result<Uuid> {
        service::submit(NewFeedback { user, name: self.name.as_deref(), email: self.email.as_deref(), category: self.category.as_deref(), subject: &self.subject, message: &self.message }).await
    }
}

pub async fn show(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let old = |key: &str| request.session().ok().and_then(|s| s.old::<String>(key)).unwrap_or_default();
    let data = json!({
        "categories": CATEGORIES.iter().map(|(v, l)| json!({ "value": v, "label": l })).collect::<Vec<_>>(),
        "oldSubject": old("subject"), "oldMessage": old("message"), "oldCategory": old("category"),
    });
    let name = saola::site_name().await;
    saola::render_hybrid_page(&request, "web", "web.modules.home.contact", &format!("Góp ý & liên hệ — {name}"), data, user.as_ref()).await
}

pub async fn store(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let input = request.validate::<FeedbackInput>().await?;
    if !input.is_bot() {
        input.save(auth.user().await?.as_ref()).await?;
    }
    Ok(Redirect::to("/lien-he").with("status", SENT).into_response())
}

/// API (app di động): công khai, người gửi luôn điền tên và email.
pub async fn api_store(request: Request) -> laravel::Result<Created<Value>> {
    let input = request.validate::<FeedbackInput>().await?;
    if !input.is_bot() {
        input.save(None).await?;
    }
    Ok(Created(json!({ "data": { "message": SENT } })))
}
