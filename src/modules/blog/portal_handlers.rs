use laravel::str::Uuid;
use laravel::auth::{Authenticated, RequestGuard};
use laravel::http::{Created, IntoResponse, Json, Query, Response, StatusCode};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::validation::Valid;
use saola_kit::tokens::{SanctumGuard, current_access_token, token_can};
use serde_json::{Value, json};

use crate::models::User;

use super::portal_service;
use super::service as blog_service;

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UpdateThemeInput {
    #[validate(max_length(50))]
    pub base_preset_id: Option<String>,
    pub design_tokens: Option<Value>,
    pub raw_custom_css: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct SaveLayoutInput {
    #[validate(max_length(40))]
    pub layout_preset: Option<String>,
    pub zones: Option<Value>,
    pub modules: Option<Value>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct CreateModuleInput {
    #[validate(required, max_length(80))]
    pub title: String,
    pub content_html: String,
    pub hide_title: Option<bool>,
    #[validate(max_length(24))]
    pub zone: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UpdateModuleInput {
    #[validate(max_length(80))]
    pub title: Option<String>,
    pub content_html: Option<String>,
    pub hide_title: Option<bool>,
    pub is_visible: Option<bool>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct AddFavoriteInput {
    #[validate(required, max_length(100))]
    pub target: String,
    #[validate(max_length(160))]
    pub note: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct SubmitReportInput {
    #[validate(required, max_length(60))]
    pub reason: String,
    #[validate(max_length(2000))]
    pub details: Option<String>,
}

#[laravel::query]
#[derive(Default)]
pub struct ReportFilterQuery {
    pub status: Option<String>,
}

#[laravel::query]
#[derive(Default)]
pub struct ThemeCssQuery {
    pub v: Option<String>,
    pub mode: Option<String>,
    pub theme: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UpdateReportStatusInput {
    #[validate(required, max_length(24))]
    pub status: String,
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

// ---------------------------------------------------------------------------
// Public CSS + Portal Snapshot
// ---------------------------------------------------------------------------

pub async fn theme_css(
    Params(username): Params<String>,
    Query(query): Query<ThemeCssQuery>,
    request: Request,
) -> laravel::Result<Response> {
    let (resolved_blog, _owner) = blog_service::resolve_blog(&username).await?;
    if let Some(preview) = super::gallery::previewing(query.mode.as_deref(), query.theme.as_deref(), request.session().ok()) {
        return Ok((StatusCode::OK, super::gallery::preview_theme_css(&preview, &resolved_blog))
            .into_response()
            .with_header("content-type", "text/css; charset=utf-8")
            .with_header("cache-control", "private, no-store")
            .with_header("x-content-type-options", "nosniff"));
    }
    let (blog, theme, _modules) = portal_service::ensure_portal_for_blog(&resolved_blog).await?;
    let css = portal_service::build_theme_css(&blog, Some(&theme));
    let etag = format!("\"{}\"", portal_service::theme_css_hash(&blog, Some(&theme)));
    let cache_control = if query.v.as_deref().is_some_and(|v| !v.is_empty()) {
        "public, max-age=31536000, immutable"
    } else {
        "public, max-age=300"
    };

    Ok((StatusCode::OK, css)
        .into_response()
        .with_header("content-type", "text/css; charset=utf-8")
        .with_header("etag", &etag)
        .with_header("cache-control", cache_control)
        .with_header("x-content-type-options", "nosniff"))
}

pub async fn public_portal(
    Params(username): Params<String>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_viewer(&request).await?;
    let snapshot = portal_service::public_portal(&username, viewer, &request.origin()).await?;
    Ok(Json(json!({ "data": snapshot })))
}

// ---------------------------------------------------------------------------
// Authenticated Portal Management
// ---------------------------------------------------------------------------

pub async fn my_portal(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let snapshot = portal_service::my_portal(&user, &request.origin()).await?;
    Ok(Json(json!({
        "data": {
            "portal": snapshot,
            "presets": portal_service::built_in_presets(),
        }
    })))
}

pub async fn update_theme(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<UpdateThemeInput>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let (theme, sanitized) = portal_service::update_theme(
        &user,
        input.base_preset_id.as_deref(),
        input.design_tokens,
        input.raw_custom_css.as_deref(),
    )
    .await?;

    Ok(Json(json!({
        "data": {
            "theme": theme,
            "warnings": sanitized.warnings,
            "rule_count": sanitized.rule_count,
        }
    })))
}

pub async fn save_layout(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<SaveLayoutInput>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let (blog, layout_schema, modules) = portal_service::save_layout(
        &user,
        input.layout_preset.as_deref(),
        input.zones,
        input.modules,
    )
    .await?;

    Ok(Json(json!({
        "data": {
            "layout_preset": blog.layout_preset,
            "layout_schema": layout_schema,
            "modules": modules,
        }
    })))
}

pub async fn undo_layout(Authenticated(user): Authenticated<User>) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let (blog, layout_schema) = portal_service::undo_layout(&user).await?;
    Ok(Json(json!({
        "data": {
            "ok": true,
            "layout_preset": blog.layout_preset,
            "layout_schema": layout_schema,
        }
    })))
}

pub async fn create_module(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<CreateModuleInput>,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let (module, layout_schema) = portal_service::create_custom_module(
        &user,
        &input.title,
        &input.content_html,
        input.hide_title.unwrap_or(false),
        input.zone.as_deref(),
    )
    .await?;

    Ok(Created(json!({
        "data": {
            "module": module,
            "layout_schema": layout_schema,
        }
    })))
}

pub async fn update_module(
    Authenticated(user): Authenticated<User>,
    Params(key): Params<String>,
    Valid(input): Valid<UpdateModuleInput>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let updated = portal_service::update_module(
        &user,
        &key,
        input.title.as_deref(),
        input.content_html.as_deref(),
        input.hide_title,
        input.is_visible,
    )
    .await?;
    Ok(Json(json!({ "data": updated })))
}

pub async fn delete_module(
    Authenticated(user): Authenticated<User>,
    Params(key): Params<String>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let layout_schema = portal_service::delete_custom_module(&user, &key).await?;
    Ok(Json(json!({
        "data": {
            "deleted": true,
            "layout_schema": layout_schema,
        }
    })))
}

// ---------------------------------------------------------------------------
// Favorite Blogs
// ---------------------------------------------------------------------------

pub async fn list_my_favorites(
    Authenticated(user): Authenticated<User>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let (blog, _, _) = portal_service::ensure_portal_for_user(&user).await?;
    let list = portal_service::list_favorites(blog.id, Some(user.id)).await?;
    Ok(Json(json!({ "data": list })))
}

pub async fn add_favorite(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<AddFavoriteInput>,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let item =
        portal_service::add_favorite(&user, &input.target, input.note.as_deref()).await?;
    Ok(Created(json!({ "data": item })))
}

pub async fn remove_favorite(
    Authenticated(user): Authenticated<User>,
    Params(target_blog_id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    portal_service::remove_favorite(&user, target_blog_id).await?;
    Ok(Json(json!({ "data": true })))
}

// ---------------------------------------------------------------------------
// Reports (Member submit + Admin moderation)
// ---------------------------------------------------------------------------

pub async fn submit_report(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    Valid(input): Valid<SubmitReportInput>,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let report =
        portal_service::submit_report(&user, &username, &input.reason, input.details.as_deref())
            .await?;
    Ok(Created(json!({ "data": report })))
}

pub async fn admin_list_reports(
    Query(query): Query<ReportFilterQuery>,
) -> laravel::Result<Json<Value>> {
    let rows = portal_service::list_reports(query.status.as_deref()).await?;
    Ok(Json(json!({ "data": rows })))
}

pub async fn admin_update_report(
    Params(id): Params<Uuid>,
    Valid(input): Valid<UpdateReportStatusInput>,
) -> laravel::Result<Json<Value>> {
    let report = portal_service::update_report_status(id, &input.status).await?;
    Ok(Json(json!({ "data": report })))
}
