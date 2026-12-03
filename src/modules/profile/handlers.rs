use laravel::auth::Authenticated;
use laravel::db::col;
use laravel::http::{Created, Json, UploadedFile};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::validation::{InvalidInput, Valid};
use saola_kit::tokens::{current_access_token, token_can};
use serde_json::{Value, json};

use crate::models::User;
use crate::modules::presence::PresenceService;

use super::lists::ListService;
use super::service::{ProfileService, ProfileUpdateData};
use super::testimonials::TestimonialService;
use super::visitors::VisitorService;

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

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct SaveListsInput {
    pub lists: Option<Value>,
}

#[laravel::input]
#[validate(anyone)]
pub struct WriteTestimonialInput {
    #[validate(required, max_length(600))]
    pub content: String,
}

async fn find_by_username(username: &str) -> laravel::Result<User> {
    let normalized = username.trim().to_ascii_lowercase();
    User::query()
        .filter(col("username").eq(&normalized))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))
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
    let user = find_by_username(&username).await?;
    let dto = ProfileService::new()
        .public_profile(&user, &request.origin())
        .await?;
    Ok(Json(json!({ "data": dto })))
}

// ---------------------------------------------------------------------------
// Lists
// ---------------------------------------------------------------------------

pub async fn my_lists(Authenticated(user): Authenticated<User>) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let lists = ListService::new().editable_lists(user.id).await?;
    Ok(Json(json!({ "data": lists })))
}

pub async fn save_lists(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<SaveListsInput>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let Some(raw) = input.lists else {
        return Err(InvalidInput::new()
            .with("lists", "Vui lòng gửi danh sách cần lưu.")
            .into());
    };
    let lists = ListService::new().save(user.id, &raw).await?;
    Ok(Json(json!({ "data": lists })))
}

pub async fn lists(Params(username): Params<String>) -> laravel::Result<Json<Value>> {
    let user = find_by_username(&username).await?;
    let lists = ListService::new().public_lists(user.id).await?;
    Ok(Json(json!({ "data": lists })))
}

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------

pub async fn my_testimonials(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let items = TestimonialService::new()
        .for_owner(user.id, &request.origin())
        .await?;
    Ok(Json(json!({ "data": items })))
}

pub async fn testimonials(
    Params(username): Params<String>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let user = find_by_username(&username).await?;
    let items = TestimonialService::new()
        .public_for(user.id, &request.origin())
        .await?;
    Ok(Json(json!({ "data": items })))
}

pub async fn write_testimonial(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    Valid(input): Valid<WriteTestimonialInput>,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let subject = find_by_username(&username).await?;
    let item = TestimonialService::new()
        .write(user.id, subject.id, &input.content)
        .await?;
    Ok(Created(json!({
        "data": {
            "id": item.id,
            "content": item.content,
            "approved": item.approved_at.is_some(),
        }
    })))
}

pub async fn approve_testimonial(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let item = TestimonialService::new().approve(user.id, id).await?;
    Ok(Json(json!({
        "data": {
            "id": item.id,
            "approved": item.approved_at.is_some(),
        }
    })))
}

pub async fn delete_testimonial(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    TestimonialService::new().delete(user.id, id).await?;
    Ok(Json(json!({ "data": true })))
}

// ---------------------------------------------------------------------------
// Visitors
// ---------------------------------------------------------------------------

pub async fn my_visitors(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let items = VisitorService::new()
        .recent_for(user.id, &request.origin())
        .await?;
    Ok(Json(json!({ "data": items })))
}

pub async fn visit(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let owner = find_by_username(&username).await?;
    let recorded = VisitorService::new().record(user.id, owner.id).await?;
    Ok(Json(json!({ "data": { "recorded": recorded } })))
}
