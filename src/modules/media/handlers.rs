use laravel::auth::{Authenticated, RequestGuard};
use laravel::http::{Created, IntoResponse, Json, Query, Response, StatusCode, UploadedFile};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::validation::{InvalidInput, Valid};
use saola_kit::tokens::{SanctumGuard, current_access_token, token_can};
use serde_json::{Value, json};

use crate::models::User;

use super::album_service;
use super::asset_service;
use super::comments;

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct AlbumInput {
    #[validate(required, max_length(80))]
    pub name: String,
    #[validate(max_length(60))]
    pub category: Option<String>,
    #[validate(max_length(255))]
    pub description: Option<String>,
    pub visibility: Option<String>,
    pub sort_order: Option<i32>,
}

#[laravel::query]
#[derive(Default)]
pub struct AssetListQuery {
    #[validate(min_value(1))]
    pub album_id: Option<i64>,
    pub kind: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UploadAssetInput {
    pub file: Option<UploadedFile>,
    pub kind: Option<String>,
    pub album_id: Option<String>,
    #[validate(max_length(255))]
    pub caption: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UpdateAssetInput {
    pub album_id: Option<i64>,
    #[validate(max_length(255))]
    pub caption: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct AddMediaCommentInput {
    #[validate(required, max_length(2000))]
    pub body: String,
}

fn ensure_api_actor() -> laravel::Result<()> {
    if current_access_token().is_some() && !token_can("api") {
        return Err(laravel::abort(403));
    }
    Ok(())
}

async fn optional_viewer(request: &Request) -> laravel::Result<Option<i64>> {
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

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

// ---------------------------------------------------------------------------
// Albums
// ---------------------------------------------------------------------------

pub async fn list_my_albums(Authenticated(user): Authenticated<User>) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let albums = album_service::list_owner_albums(&user).await?;
    Ok(Json(json!({ "data": albums })))
}

pub async fn create_album(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<AlbumInput>,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let album = album_service::create_album(
        &user,
        &input.name,
        input.category.as_deref(),
        input.description.as_deref(),
        input.visibility.as_deref(),
        input.sort_order,
    )
    .await?;
    Ok(Created(json!({ "data": album })))
}

pub async fn update_album(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    Valid(input): Valid<AlbumInput>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let album = album_service::update_album(
        &user,
        id,
        &input.name,
        input.category.as_deref(),
        input.description.as_deref(),
        input.visibility.as_deref(),
        input.sort_order,
    )
    .await?;
    Ok(Json(json!({ "data": album })))
}

pub async fn delete_album(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    album_service::delete_album(&user, id).await?;
    Ok(Json(json!({ "data": true })))
}

pub async fn public_albums(
    Params(username): Params<String>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_viewer(&request).await?;
    let (blog, _owner, albums) = album_service::list_public_albums(&username, viewer).await?;
    Ok(Json(json!({
        "data": {
            "blog_id": blog.id,
            "albums": albums,
        }
    })))
}

pub async fn show_public_album(
    Params((username, slug)): Params<(String, String)>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_viewer(&request).await?;
    let (album, assets) =
        album_service::show_public_album(&username, &slug, viewer, &request.origin()).await?;
    Ok(Json(json!({
        "data": {
            "album": album,
            "assets": assets,
        }
    })))
}

// ---------------------------------------------------------------------------
// Assets
// ---------------------------------------------------------------------------

pub async fn list_my_assets(
    Authenticated(user): Authenticated<User>,
    Query(query): Query<AssetListQuery>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let assets = asset_service::list_owner_assets(
        &user,
        query.album_id,
        query.kind.as_deref(),
        &request.origin(),
    )
    .await?;
    Ok(Json(json!({ "data": assets })))
}

pub async fn upload_asset(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<UploadAssetInput>().await?;

    let Some(file) = input.file else {
        return Err(fail("file", "Vui lòng chọn tệp tải lên."));
    };

    let album_id = match input
        .album_id
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
    {
        Some(raw) => {
            let parsed = raw
                .parse::<i64>()
                .ok()
                .filter(|id| *id > 0)
                .ok_or_else(|| fail("album_id", "ID album không hợp lệ."))?;
            Some(parsed)
        }
        None => None,
    };

    let raw_bytes = file.bytes().await?;
    let dto = asset_service::upload_asset(
        &user,
        &raw_bytes,
        file.client_name(),
        input.kind.as_deref(),
        album_id,
        input.caption.as_deref(),
        &origin,
    )
    .await?;

    Ok(Created(json!({ "data": dto })))
}

pub async fn update_asset(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let raw_json = request
        .content()
        .and_then(|bytes| serde_json::from_slice::<Value>(bytes).ok());
    let has_album_key = raw_json
        .as_ref()
        .is_some_and(|val| val.get("album_id").is_some());
    let has_caption_key = raw_json
        .as_ref()
        .is_some_and(|val| val.get("caption").is_some());

    let input = request.validate::<UpdateAssetInput>().await?;
    let album_id = if input.album_id.is_some() {
        Some(input.album_id)
    } else if has_album_key {
        Some(None)
    } else {
        None
    };

    let caption = if input.caption.is_some() {
        Some(input.caption)
    } else if has_caption_key {
        Some(None)
    } else {
        None
    };

    let dto = asset_service::update_asset(&user, id, caption, album_id, &origin).await?;
    Ok(Json(json!({ "data": dto })))
}

pub async fn delete_asset(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    asset_service::delete_asset(&user, id).await?;
    Ok(Json(json!({ "data": true })))
}

pub async fn show_asset(Params(id): Params<i64>, request: Request) -> laravel::Result<Json<Value>> {
    let viewer = optional_viewer(&request).await?;
    let (asset, _is_public) = asset_service::visible_asset(id, viewer).await?;
    Ok(Json(json!({ "data": asset.to_dto(&request.origin()) })))
}

pub async fn serve_asset_file(Params(id): Params<i64>, request: Request) -> laravel::Result<Response> {
    let viewer = optional_viewer(&request).await?;
    let (asset, is_public, bytes) = asset_service::read_asset_bytes(id, viewer).await?;

    let cache_control = if is_public {
        "public, max-age=86400"
    } else {
        "private, no-store"
    };

    Ok((StatusCode::OK, bytes)
        .into_response()
        .with_header("content-type", &asset.mime_type)
        .with_header("cache-control", cache_control)
        .with_header("x-content-type-options", "nosniff"))
}

// ---------------------------------------------------------------------------
// Media comments
// ---------------------------------------------------------------------------

pub async fn list_comments(
    Params(asset_id): Params<i64>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_viewer(&request).await?;
    let rows = comments::list_comments(asset_id, viewer, &request.origin()).await?;
    Ok(Json(json!({ "data": rows })))
}

pub async fn add_comment(
    Authenticated(user): Authenticated<User>,
    Params(asset_id): Params<i64>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<AddMediaCommentInput>().await?;
    let item = comments::add_comment(asset_id, &user, &input.body, &origin).await?;
    Ok(Created(json!({ "data": item })))
}

pub async fn delete_comment(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    comments::delete_comment(id, &user).await?;
    Ok(Json(json!({ "data": true })))
}
