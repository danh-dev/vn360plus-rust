use laravel::auth::Authenticated;
use laravel::db::col;
use laravel::http::{Json, UploadedFile};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::validation::InvalidInput;
use saola_kit::tokens::{current_access_token, token_can};
use serde_json::{Value, json};

use crate::models::User;
use crate::modules::presence::PresenceService;

use super::service::{ProfileService, ProfileUpdateData};

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UpdateProfileInput {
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
    pub interests: Option<Vec<String>>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UpdatePreferencesInput {
    pub show_online: Option<bool>,
    #[validate(max_length(16))]
    pub locale: Option<String>,
    pub settings: Option<Value>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UploadAvatarInput {
    pub avatar: Option<UploadedFile>,
}

fn ensure_api_actor() -> laravel::Result<()> {
    if current_access_token().is_some() && !token_can("api") {
        return Err(laravel::abort(403));
    }
    Ok(())
}

pub async fn me(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    PresenceService::new().touch(user.id).await?;
    let dto = ProfileService::new()
        .my_profile(&user, &request.origin())
        .await?;
    Ok(Json(json!({ "data": dto })))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<UpdateProfileInput>().await?;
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
                interests: input.interests,
            },
        )
        .await?;

    let dto = service.my_profile(&user, &origin).await?;
    Ok(Json(json!({ "data": dto })))
}

pub async fn preferences(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<UpdatePreferencesInput>().await?;
    let service = ProfileService::new();
    service
        .update_preferences(
            user.id,
            input.show_online,
            input.locale.as_deref(),
            input.settings,
        )
        .await?;

    let dto = service.my_profile(&user, &origin).await?;
    Ok(Json(json!({ "data": dto })))
}

pub async fn avatar(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<UploadAvatarInput>().await?;
    let Some(file) = input.avatar else {
        return Err(InvalidInput::new()
            .with("avatar", "Vui lòng chọn tệp ảnh đại diện.")
            .into());
    };

    let raw_bytes = tokio::fs::read(file.path()).await?;
    let service = ProfileService::new();
    service.update_avatar(user.id, &raw_bytes).await?;
    let dto = service.my_profile(&user, &origin).await?;
    Ok(Json(json!({ "data": dto })))
}

pub async fn show(Params(username): Params<String>, request: Request) -> laravel::Result<Json<Value>> {
    let normalized = username.trim().to_ascii_lowercase();
    let Some(user) = User::query()
        .filter(col("username").eq(&normalized))
        .first()
        .await?
    else {
        return Err(laravel::abort(404));
    };

    let dto = ProfileService::new()
        .public_profile(&user, &request.origin())
        .await?;
    Ok(Json(json!({ "data": dto })))
}
