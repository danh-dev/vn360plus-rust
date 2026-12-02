use laravel::auth::Authenticated;
use laravel::hash::Password;
use laravel::http::{Created, Json};
use laravel::prelude::*;
use laravel::validation::Valid;
use saola_kit::tokens::{current_access_token, token_can};
use serde_json::{Value, json};

use crate::models::User;
use crate::modules::presence::PresenceService;

use super::service::AuthService;

#[laravel::input]
#[validate(anyone)]
pub struct RegisterInput {
    #[validate(required, min_length(3), max_length(30))]
    pub username: String,
    #[validate(required, max_length(255))]
    pub email: String,
    #[validate(required, min_length(6), max_length(72))]
    pub password: Password,
    #[validate(max_length(80))]
    pub display_name: Option<String>,
    #[validate(max_length(100))]
    pub device: Option<String>,
}

#[laravel::input]
#[validate(anyone)]
pub struct LoginInput {
    #[validate(required, max_length(200))]
    pub login: String,
    #[validate(required, max_length(255))]
    pub password: Password,
    #[validate(max_length(100))]
    pub device: Option<String>,
}

#[laravel::input]
#[validate(anyone)]
pub struct ChangePasswordInput {
    #[validate(required, max_length(255))]
    pub current_password: Password,
    #[validate(required, min_length(6), max_length(72))]
    pub password: Password,
}

fn ensure_api_actor() -> laravel::Result<()> {
    if current_access_token().is_some() && !token_can("api") {
        return Err(laravel::abort(403));
    }
    Ok(())
}

pub async fn register(request: Request) -> laravel::Result<Created<Value>> {
    let origin = request.origin();
    let input = request.validate::<RegisterInput>().await?;
    let device = input
        .device
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("web");

    let (issued, user) = AuthService::new()
        .register(
            &input.username,
            &input.email,
            input.password.as_str(),
            input.display_name.as_deref(),
            device,
            &origin,
        )
        .await?;

    Ok(Created(json!({
        "data": {
            "token": issued.plain_text_token,
            "expires_at": issued.access_token.expires_at.map(|ts| ts.to_string()),
            "user": user,
        }
    })))
}

pub async fn login(request: Request) -> laravel::Result<Created<Value>> {
    let origin = request.origin();
    let ip = request.ip();
    let input = request.validate::<LoginInput>().await?;
    let device = input
        .device
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("web");

    let (issued, user) = AuthService::new()
        .login(
            &input.login,
            input.password.as_str(),
            device,
            &ip.to_string(),
            &origin,
        )
        .await?;

    Ok(Created(json!({
        "data": {
            "token": issued.plain_text_token,
            "expires_at": issued.access_token.expires_at.map(|ts| ts.to_string()),
            "user": user,
        }
    })))
}

pub async fn me(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    PresenceService::new().touch(user.id).await?;
    let payload = AuthService::new().me_payload(&user, &request.origin()).await?;
    Ok(Json(json!({ "data": payload })))
}

pub async fn logout(Authenticated(user): Authenticated<User>) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let token_id = current_access_token().map(|t| t.id);
    AuthService::new().logout(user.id, token_id).await?;
    Ok(Json(json!({ "data": true })))
}

pub async fn change_password(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<ChangePasswordInput>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let keep_token_id = current_access_token().map(|t| t.id);
    AuthService::new()
        .change_password(
            &user,
            input.current_password.as_str(),
            input.password.as_str(),
            keep_token_id,
        )
        .await?;
    Ok(Json(json!({ "data": true })))
}
