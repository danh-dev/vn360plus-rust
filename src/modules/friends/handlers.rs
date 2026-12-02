use laravel::auth::Authenticated;
use laravel::http::{Created, Json};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::validation::Valid;
use saola_kit::tokens::{current_access_token, token_can};
use serde_json::{Value, json};

use crate::models::User;

use super::block_service::BlockService;
use super::service::FriendService;

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct SetCircleInput {
    #[validate(max_length(16))]
    pub circle: Option<String>,
}

fn ensure_api_actor() -> laravel::Result<()> {
    if current_access_token().is_some() && !token_can("api") {
        return Err(laravel::abort(403));
    }
    Ok(())
}

pub async fn index(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let overview = FriendService::new().overview(&user, &request.origin()).await?;
    Ok(Json(json!({ "data": overview })))
}

pub async fn status(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let service = FriendService::new();
    let target = service.find_user_by_username(&username).await?;
    let dto = service.relationship_status(Some(user.id), target.id).await?;
    Ok(Json(json!({ "data": dto })))
}

pub async fn request_friend(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let service = FriendService::new();
    let target = service.find_user_by_username(&username).await?;
    let friendship = service.send_request(user.id, target.id).await?;
    Ok(Created(json!({
        "data": {
            "id": friendship.id,
            "status": friendship.status,
            "requester_id": friendship.requester_id,
            "addressee_id": friendship.addressee_id,
        }
    })))
}

pub async fn accept(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let friendship = FriendService::new().accept_request(user.id, id).await?;
    Ok(Json(json!({
        "data": {
            "id": friendship.id,
            "status": friendship.status,
            "requester_id": friendship.requester_id,
            "addressee_id": friendship.addressee_id,
        }
    })))
}

pub async fn remove(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    FriendService::new().remove_friendship(user.id, id).await?;
    Ok(Json(json!({ "data": true })))
}

pub async fn block(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let target = FriendService::new().find_user_by_username(&username).await?;
    BlockService::new().block(user.id, target.id).await?;
    Ok(Json(json!({ "data": { "blocked": true, "username": target.username } })))
}

pub async fn unblock(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let target = FriendService::new().find_user_by_username(&username).await?;
    BlockService::new().unblock(user.id, target.id).await?;
    Ok(Json(json!({ "data": { "blocked": false, "username": target.username } })))
}

pub async fn circle(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    Valid(input): Valid<SetCircleInput>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let service = FriendService::new();
    let target = service.find_user_by_username(&username).await?;
    if !service.are_friends(user.id, target.id).await? {
        return Err(laravel::abort(404));
    }

    let circle = BlockService::new()
        .set_circle(user.id, target.id, input.circle.as_deref())
        .await?;

    Ok(Json(json!({
        "data": {
            "username": target.username,
            "circle": circle,
        }
    })))
}
