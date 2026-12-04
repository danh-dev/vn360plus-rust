use laravel::str::Uuid;
use laravel::auth::{Authenticated, RequestGuard};
use laravel::http::{Created, Json, Query};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::validation::Valid;
use saola_kit::tokens::{SanctumGuard, current_access_token, token_can};
use serde_json::{Value, json};

use crate::models::User;

use super::{groups, home, reviews};

#[laravel::query]
#[derive(Default)]
pub struct GroupListQuery {
    pub q: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct CreateGroupInput {
    #[validate(required, max_length(80))]
    pub name: String,
    #[validate(max_length(500))]
    pub description: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct CreateTopicInput {
    #[validate(required, max_length(160))]
    pub title: String,
    #[validate(required, max_length(5000))]
    pub body: String,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct GroupReplyInput {
    #[validate(required, max_length(2000))]
    pub body: String,
}

#[laravel::query]
#[derive(Default)]
pub struct ReviewListQuery {
    pub kind: Option<String>,
    pub author: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct CreateReviewInput {
    #[validate(required, max_length(16))]
    pub kind: String,
    #[validate(required, max_length(160))]
    pub title: String,
    pub rating: i16,
    #[validate(required, max_length(2000))]
    pub body: String,
}

#[laravel::query]
#[derive(Default)]
pub struct SearchQuery {
    pub q: Option<String>,
    #[serde(rename = "type")]
    pub search_type: Option<String>,
}

#[laravel::query]
#[derive(Default)]
pub struct PickFilterQuery {
    pub kind: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct CreatePickInput {
    #[validate(required, max_length(16))]
    pub kind: String,
    #[validate(max_length(64))]
    pub username: Option<String>,
    #[validate(max_length(160))]
    pub title: Option<String>,
    #[validate(max_length(600))]
    pub body: Option<String>,
    #[validate(max_length(500))]
    pub url: Option<String>,
}

fn ensure_api_actor() -> laravel::Result<()> {
    if current_access_token().is_some() && !token_can("api") {
        return Err(laravel::abort(403));
    }
    Ok(())
}

async fn optional_user(request: &Request) -> laravel::Result<Option<User>> {
    if request.bearer_token().is_some() {
        let guard = laravel::resolve::<SanctumGuard<User>>().await?;
        let user = guard.user(request).await?;
        if user.is_some() {
            ensure_api_actor()?;
        }
        return Ok(user);
    }
    Ok(None)
}

// ---------------------------------------------------------------------------
// Community Home & Search
// ---------------------------------------------------------------------------

pub async fn community_home(request: Request) -> laravel::Result<Json<Value>> {
    let data = home::community_home(&request.origin()).await?;
    Ok(Json(json!({ "data": data })))
}

pub async fn search(
    Query(query): Query<SearchQuery>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let rows = home::search(
        query.q.as_deref().unwrap_or(""),
        query.search_type.as_deref().unwrap_or("post"),
        &request.origin(),
    )
    .await?;
    Ok(Json(json!({ "data": rows })))
}

// ---------------------------------------------------------------------------
// Interest Groups
// ---------------------------------------------------------------------------

pub async fn list_groups(
    Query(query): Query<GroupListQuery>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_user(&request).await?;
    let (all, mine) = groups::list_groups(query.q.as_deref(), viewer.map(|u| u.id)).await?;
    Ok(Json(json!({
        "data": {
            "groups": all,
            "my_groups": mine,
        }
    })))
}

pub async fn create_group(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<CreateGroupInput>,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let card = groups::create_group(&user, &input.name, input.description.as_deref()).await?;
    Ok(Created(json!({ "data": card })))
}

pub async fn show_group(
    Params(slug): Params<String>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_user(&request).await?;
    let detail = groups::show_group(&slug, viewer.as_ref(), &request.origin()).await?;
    Ok(Json(json!({ "data": detail })))
}

pub async fn join_group(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    groups::join_group(&slug, &user).await?;
    Ok(Json(json!({ "data": { "joined": true } })))
}

pub async fn leave_group(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    groups::leave_group(&slug, &user).await?;
    Ok(Json(json!({ "data": { "left": true } })))
}

pub async fn delete_group(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    groups::delete_group(&slug, &user).await?;
    Ok(Json(json!({ "data": true })))
}

pub async fn create_topic(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<CreateTopicInput>().await?;
    let topic = groups::create_topic(&slug, &user, &input.title, &input.body, &origin).await?;
    Ok(Created(json!({ "data": topic })))
}

pub async fn show_topic(
    Params((slug, id)): Params<(String, Uuid)>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_user(&request).await?;
    let detail = groups::show_topic(&slug, id, viewer.as_ref(), &request.origin()).await?;
    Ok(Json(json!({ "data": detail })))
}

pub async fn reply_topic(
    Authenticated(user): Authenticated<User>,
    Params((slug, id)): Params<(String, Uuid)>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<GroupReplyInput>().await?;
    let reply = groups::reply_topic(&slug, id, &user, &input.body, &origin).await?;
    Ok(Created(json!({ "data": reply })))
}

pub async fn delete_topic(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    groups::delete_topic(id, &user).await?;
    Ok(Json(json!({ "data": true })))
}

pub async fn delete_reply(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    groups::delete_reply(id, &user).await?;
    Ok(Json(json!({ "data": true })))
}

// ---------------------------------------------------------------------------
// Reviews
// ---------------------------------------------------------------------------

pub async fn list_reviews(
    Query(query): Query<ReviewListQuery>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_user(&request).await?;
    let (kinds, rows) = reviews::list_reviews(
        query.kind.as_deref(),
        query.author.as_deref(),
        viewer.as_ref(),
        &request.origin(),
    )
    .await?;
    Ok(Json(json!({
        "data": {
            "kinds": kinds,
            "reviews": rows,
        }
    })))
}

pub async fn create_review(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<CreateReviewInput>().await?;
    let dto =
        reviews::create_review(&user, &input.kind, &input.title, input.rating, &input.body, &origin)
            .await?;
    Ok(Created(json!({ "data": dto })))
}

pub async fn delete_review(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    reviews::delete_review(id, &user).await?;
    Ok(Json(json!({ "data": true })))
}

// ---------------------------------------------------------------------------
// Admin Editorial Picks
// ---------------------------------------------------------------------------

pub async fn admin_list_picks(Query(query): Query<PickFilterQuery>) -> laravel::Result<Json<Value>> {
    let rows = home::list_picks(query.kind.as_deref()).await?;
    Ok(Json(json!({ "data": rows })))
}

pub async fn admin_create_pick(
    Valid(input): Valid<CreatePickInput>,
) -> laravel::Result<Created<Value>> {
    let pick = home::create_pick(
        &input.kind,
        input.username.as_deref(),
        input.title.as_deref(),
        input.body.as_deref(),
        input.url.as_deref(),
    )
    .await?;
    Ok(Created(json!({ "data": pick })))
}

pub async fn admin_delete_pick(Params(id): Params<Uuid>) -> laravel::Result<Json<Value>> {
    home::delete_pick(id).await?;
    Ok(Json(json!({ "data": true })))
}
