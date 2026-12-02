use laravel::auth::Authenticated;
use laravel::config::broadcasting::ConnectionConfig;
use laravel::db::col;
use laravel::hash::{self, Password};
use laravel::http::{Created, IntoResponse, Json, Response, StatusCode, UploadedFile};
use laravel::prelude::*;
use laravel::rate_limit::{self, Limit};
use laravel::routing::Params;
use laravel::time::ToSpan;
use laravel::validation::{InvalidInput, Valid};
use saola_kit::tokens::{TokenStore, current_access_token, token_can};
use serde_json::{Value, json};
use sha2::{Digest, Sha256};

use crate::models::User;
use crate::modules::presence::PresenceService;
use crate::support::audibles;

use super::models::ChatMessage;
use super::service::ChatService;

pub const ABILITY: &str = "chat";

#[laravel::input]
#[validate(anyone)]
pub struct ChatLoginInput {
    #[validate(required, max_length(200))]
    pub login: String,
    #[validate(required, max_length(255))]
    pub password: Password,
    #[validate(required, max_length(100))]
    pub device: String,
}

#[laravel::query]
#[derive(Default)]
pub struct HistoryQuery {
    #[validate(min_value(1))]
    pub before: Option<i64>,
    #[validate(min_value(0))]
    pub after: Option<i64>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct SendMessageInput {
    #[serde(rename = "type")]
    pub kind: Option<String>,
    #[validate(max_length(2000))]
    pub body: Option<String>,
    #[validate(max_length(64))]
    pub client_id: Option<String>,
    pub image: Option<UploadedFile>,
}

#[laravel::input]
#[validate(anyone)]
pub struct MarkReadInput {
    #[validate(required, min_value(1))]
    pub up_to: i64,
}

fn ensure_chat_actor() -> laravel::Result<()> {
    if current_access_token().is_some() && !token_can(ABILITY) {
        return Err(laravel::abort(403));
    }
    Ok(())
}

fn fail_input(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

fn parse_reverb_socket(endpoint: &str, key: &str, origin: &str) -> Value {
    let (scheme, rest) = endpoint
        .split_once("://")
        .unwrap_or(("http", endpoint));
    let host_port = rest.split('/').next().unwrap_or("localhost");

    let (host, port) = if host_port.starts_with('[') {
        if let Some((h, after_bracket)) = host_port.split_once(']') {
            let p = after_bracket
                .strip_prefix(':')
                .and_then(|s| s.parse::<u16>().ok())
                .unwrap_or(if scheme == "https" { 443 } else { 80 });
            (format!("{h}]"), p)
        } else {
            (host_port.to_owned(), if scheme == "https" { 443 } else { 80 })
        }
    } else if let Some((h, p_str)) = host_port.rsplit_once(':') {
        let p = p_str
            .parse::<u16>()
            .unwrap_or(if scheme == "https" { 443 } else { 80 });
        (h.to_owned(), p)
    } else {
        (host_port.to_owned(), if scheme == "https" { 443 } else { 80 })
    };

    let base = origin.trim_end_matches('/');
    json!({
        "key": key,
        "host": host,
        "port": port,
        "scheme": scheme,
        "auth_endpoint": format!("{base}/broadcasting/auth"),
    })
}

fn content_type_for_path(path: &str) -> &'static str {
    match path.rsplit('.').next().map(|ext| ext.to_ascii_lowercase()).as_deref() {
        Some("webp") => "image/webp",
        Some("png") => "image/png",
        Some("gif") => "image/gif",
        Some("jpg") | Some("jpeg") => "image/jpeg",
        _ => "application/octet-stream",
    }
}

pub async fn login(request: Request) -> laravel::Result<Created<Value>> {
    let origin = request.origin();
    let ip = request.ip();
    let input = request.validate::<ChatLoginInput>().await?;

    let normalized = input.login.trim().to_ascii_lowercase();
    let throttle_hash = hex::encode(Sha256::digest(format!("{normalized}|{ip}").as_bytes()));
    let key = format!("chat-login:{throttle_hash}");
    let limit = Limit::per_minute(5);

    if rate_limit::check(&key, limit).await?.is_err() {
        return Err(fail_input(
            "login",
            "Bạn thử đăng nhập quá nhiều lần, vui lòng thử lại sau.",
        ));
    }

    let lookup_col = if normalized.contains('@') { "email" } else { "username" };
    let user = User::query()
        .filter(col(lookup_col).eq(&normalized))
        .first()
        .await?;

    let valid_pw = match &user {
        Some(u) => hash::check(input.password.as_str(), &u.password).await,
        None => false,
    };

    let Some(user) = user.filter(|_| valid_pw) else {
        rate_limit::hit(&key, limit).await?;
        return Err(fail_input("login", "Sai tài khoản hoặc mật khẩu."));
    };

    rate_limit::clear(&key).await?;

    TokenStore::revoke_by_name("App\\Modules\\User\\Models\\User", user.id, &input.device).await?;

    let expires_at = laravel::now().plus(90.days()).timestamp();
    let issued = TokenStore::create_token(
        "App\\Modules\\User\\Models\\User",
        user.id,
        &input.device,
        &[ABILITY],
        Some(expires_at),
    )
    .await?;

    PresenceService::new().touch(user.id).await?;
    let mut me_json = serde_json::to_value(ChatService::new().person(&user, &origin).await?)?;
    if let Value::Object(map) = &mut me_json {
        map.insert("id".to_owned(), json!(user.id));
    }

    Ok(Created(json!({
        "data": {
            "token": issued.plain_text_token,
            "expires_at": issued.access_token.expires_at.map(|ts| ts.to_string()),
            "me": me_json,
        }
    })))
}

pub async fn logout(Authenticated(user): Authenticated<User>) -> laravel::Result<Json<Value>> {
    if let Some(token) = current_access_token() {
        TokenStore::revoke_by_id(token.id).await?;
    }
    PresenceService::new().clear(user.id).await?;
    Ok(Json(json!({ "data": true })))
}

pub async fn me(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_chat_actor()?;
    PresenceService::new().touch(user.id).await?;

    let broadcasting = &laravel::config().broadcasting;
    let origin = request.origin();
    let socket = if broadcasting.default == "reverb" {
        match broadcasting.connections.get("reverb") {
            Some(ConnectionConfig::Reverb(reverb)) => {
                Some(parse_reverb_socket(&reverb.endpoint, &reverb.key, &origin))
            }
            _ => None,
        }
    } else {
        None
    };

    let mut me_json = serde_json::to_value(ChatService::new().person(&user, &origin).await?)?;
    if let Value::Object(map) = &mut me_json {
        map.insert("id".to_owned(), json!(user.id));
        map.insert("channel".to_owned(), json!(format!("private-chat.{}", user.id)));
        map.insert("socket".to_owned(), socket.unwrap_or(Value::Null));
    }

    Ok(Json(json!({ "data": me_json })))
}

pub async fn friends(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_chat_actor()?;
    PresenceService::new().touch(user.id).await?;
    let rows = ChatService::new().friend_list(&user, &request.origin()).await?;
    Ok(Json(json!({ "data": rows })))
}

pub async fn unread(Authenticated(user): Authenticated<User>) -> laravel::Result<Json<Value>> {
    ensure_chat_actor()?;
    let count = ChatService::new().unread_count(&user).await?;
    Ok(Json(json!({ "data": { "unread": count } })))
}

pub async fn messages(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    Query(query): Query<HistoryQuery>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_chat_actor()?;
    let service = ChatService::new();
    let friend = service.friend(&user, &username).await?;
    let rows = service
        .history(&user, &friend, query.before, query.after, 50, &request.origin())
        .await?;
    Ok(Json(json!({ "data": rows })))
}

pub async fn send(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_chat_actor()?;
    PresenceService::new().touch(user.id).await?;
    let origin = request.origin();
    let input = request.validate::<SendMessageInput>().await?;

    let msg_type = input
        .kind
        .as_deref()
        .unwrap_or(ChatMessage::TEXT);

    if !matches!(
        msg_type,
        ChatMessage::TEXT | ChatMessage::BUZZ | ChatMessage::AUDIBLE | ChatMessage::IMAGE
    ) {
        return Err(fail_input("type", "Loại tin nhắn không hợp lệ."));
    }

    if msg_type == ChatMessage::IMAGE && input.image.is_none() {
        return Err(fail_input("image", "Vui lòng chọn tệp ảnh hợp lệ."));
    }

    if msg_type == ChatMessage::AUDIBLE {
        let code = input.body.as_deref().unwrap_or("");
        if !audibles::is_valid(code) {
            return Err(fail_input("body", "Mã âm thanh không hợp lệ."));
        }
    } else if msg_type == ChatMessage::TEXT {
        let body = input.body.as_deref().unwrap_or("");
        if body.is_empty() {
            return Err(fail_input("body", "Nội dung tin nhắn không được để trống."));
        }
    }

    let service = ChatService::new();
    let friend = service.friend(&user, &username).await?;
    let client_id = input.client_id.as_deref().filter(|s| !s.is_empty());

    let dto = if msg_type == ChatMessage::IMAGE {
        let file = input.image.expect("checked image upload exists above");
        let raw_bytes = tokio::fs::read(file.path()).await?;
        service
            .send_image(&user, &friend, &raw_bytes, client_id, &origin)
            .await?
    } else {
        let body = input.body.as_deref().unwrap_or("");
        service
            .send(&user, &friend, msg_type, body, client_id, &origin)
            .await?
            .0
    };

    Ok(Created(json!({ "data": dto })))
}

pub async fn image(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Response> {
    ensure_chat_actor()?;
    let path = ChatService::new().image_path(&user, id).await?;
    let bytes = laravel::storage::disk(ChatMessage::IMAGE_DISK)?
        .get(&path)
        .await?;

    Ok((StatusCode::OK, bytes.to_vec())
        .into_response()
        .with_header("content-type", content_type_for_path(&path))
        .with_header("cache-control", "private, max-age=31536000, immutable")
        .with_header("x-content-type-options", "nosniff"))
}

pub async fn read(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    Valid(input): Valid<MarkReadInput>,
) -> laravel::Result<Json<Value>> {
    ensure_chat_actor()?;
    let service = ChatService::new();
    let friend = service.friend(&user, &username).await?;
    let updated = service.mark_read(&user, &friend, input.up_to).await?;
    Ok(Json(json!({ "data": { "updated": updated } })))
}
