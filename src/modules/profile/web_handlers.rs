use laravel::auth::Authenticated;
use laravel::http::{IntoResponse, Redirect};
use laravel::prelude::*;
use saola_kit::envelope::{Envelope, wants_saola_json};
use serde_json::json;

use crate::http::saola;
use crate::models::User;

use super::service::{ProfileService, ProfileUpdateData};

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebUpdateProfileInput {
    #[validate(max_length(80))]
    pub display_name: Option<String>,
    #[validate(max_length(160))]
    pub tagline: Option<String>,
    #[validate(max_length(3000))]
    pub about: Option<String>,
    #[validate(max_length(100))]
    pub location: Option<String>,
    #[validate(max_length(20))]
    pub birthday: Option<String>,
    #[validate(max_length(20))]
    pub gender: Option<String>,
    #[validate(max_length(200))]
    pub intro_video: Option<String>,
}

pub async fn settings_page(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let profile = ProfileService::new()
        .my_profile(&user, &request.origin())
        .await?;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.profile.settings",
        "Cài đặt tài khoản",
        json!({
            "profile": profile,
            "csrf_token": session.token(),
            "status": session.get::<String>("status"),
        }),
        Some(&user),
    )
    .await
}

pub async fn update_settings(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let origin = request.origin();
    let wants_json = wants_saola_json(&request);
    let input = request.validate::<WebUpdateProfileInput>().await?;

    let service = ProfileService::new();
    service
        .update_profile(
            user.id,
            ProfileUpdateData {
                display_name: input.display_name,
                tagline: input.tagline,
                about: input.about,
                location: input.location,
                birthday: input.birthday,
                gender: input.gender,
                intro_video: input.intro_video,
                interests: None,
            },
        )
        .await?;

    if wants_json {
        let dto = service.my_profile(&user, &origin).await?;
        return Ok(Envelope::ok(json!({
            "profile": dto,
            "message": "Đã cập nhật hồ sơ.",
        }))
        .auth(saola::auth_projection(Some(&user)))
        .into_response());
    }

    session.flash("status", "Đã cập nhật hồ sơ cá nhân.");
    Ok(Redirect::to("/cai-dat").into_response())
}
