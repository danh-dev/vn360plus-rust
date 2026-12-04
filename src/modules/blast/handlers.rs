use laravel::str::Uuid;
use laravel::auth::{Authenticated, RequestGuard};
use laravel::http::{Created, Json, Query};
use laravel::prelude::*;
use laravel::routing::Params;
use saola_kit::tokens::{SanctumGuard, current_access_token, token_can};
use serde_json::{Value, json};

use crate::models::User;

use super::service;

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct CreateBlastInput {
    #[validate(required, max_length(150))]
    pub content: String,
    #[validate(max_length(32))]
    pub icon: Option<String>,
    #[validate(max_length(24))]
    pub mood_type: Option<String>,
    #[validate(max_length(500))]
    pub link: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct ReplyBlastInput {
    #[validate(required, max_length(300))]
    pub body: String,
}

#[laravel::query]
#[derive(Default)]
pub struct FeedQuery {
    #[validate(min_value(1))]
    pub limit: Option<u64>,
}

fn ensure_api_actor() -> laravel::Result<()> {
    if current_access_token().is_some() && !token_can("api") {
        return Err(laravel::abort(403));
    }
    Ok(())
}

async fn optional_viewer(request: &Request) -> laravel::Result<Option<Uuid>> {
    if request.bearer_token().is_some() {
        let guard = laravel::resolve::<SanctumGuard<User>>().await?;
        let user = guard.user(request).await?;
        if user.is_some() {
            ensure_api_actor()?;
        }
        return Ok(user.map(|u| u.id));
    }
    Ok(None)
}

pub async fn options() -> Json<Value> {
    Json(json!({
        "data": {
            "emoticons": service::emoticon_options(),
            "mood_types": service::mood_options(),
        }
    }))
}

pub async fn feed(
    Authenticated(user): Authenticated<User>,
    Query(query): Query<FeedQuery>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let rows = service::feed(&user, query.limit.unwrap_or(30), &request.origin()).await?;
    Ok(Json(json!({ "data": rows })))
}

pub async fn user_blasts(
    Params(username): Params<String>,
    Query(query): Query<FeedQuery>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_viewer(&request).await?;
    let rows = service::user_blasts(&username, viewer, query.limit.unwrap_or(20), &request.origin())
        .await?;
    Ok(Json(json!({ "data": rows })))
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<CreateBlastInput>().await?;
    let dto = service::post_blast(
        &user,
        &input.content,
        input.icon.as_deref(),
        input.mood_type.as_deref(),
        input.link.as_deref(),
        &origin,
    )
    .await?;
    Ok(Created(json!({ "data": dto })))
}

pub async fn show(
    Params(id): Params<Uuid>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_viewer(&request).await?;
    let detail = service::show_blast(id, viewer, &request.origin()).await?;
    Ok(Json(json!({ "data": detail })))
}

pub async fn destroy(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    service::delete_blast(id, &user).await?;
    Ok(Json(json!({ "data": true })))
}

pub async fn reply(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<ReplyBlastInput>().await?;
    let dto = service::add_reply(id, &user, &input.body, &origin).await?;
    Ok(Created(json!({ "data": dto })))
}

pub async fn destroy_reply(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    service::delete_reply(id, &user).await?;
    Ok(Json(json!({ "data": true })))
}
