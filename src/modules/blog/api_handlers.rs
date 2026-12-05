use laravel::str::Uuid;
use laravel::auth::{Authenticated, RequestGuard};
use laravel::http::{Created, Json};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::time::Timestamp;
use laravel::validation::Valid;
use saola_kit::tokens::{SanctumGuard, current_access_token, token_can};
use serde_json::{Value, json};

use crate::models::User;

use super::comments;
use super::guestbook;
use super::service;
use super::write_service::{self, CreatePostData, UpdatePostData};

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UpdateBlogInput {
    #[validate(required, max_length(120))]
    pub title: String,
    #[validate(max_length(255))]
    pub subtitle: Option<String>,
    pub posts_per_page: Option<i32>,
    #[validate(max_length(64))]
    pub slug: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct FolderInput {
    #[validate(required, max_length(80))]
    pub name: String,
    #[validate(max_length(255))]
    pub description: Option<String>,
    pub sort_order: Option<i32>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct CreatePostInput {
    #[validate(required, max_length(200))]
    pub title: String,
    pub content_html: String,
    pub content_blocks: Option<Value>,
    pub folder_id: Option<Uuid>,
    pub quoted_post_id: Option<Uuid>,
    pub visibility: Option<String>,
    #[validate(max_length(40))]
    pub mood: Option<String>,
    pub allow_comments: Option<bool>,
    pub is_highlighted: Option<bool>,
    pub published_at: Option<Timestamp>,
    pub tags: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UpdatePostInput {
    #[validate(required, max_length(200))]
    pub title: String,
    pub content_html: String,
    pub content_blocks: Option<Value>,
    pub folder_id: Option<Uuid>,
    pub visibility: Option<String>,
    #[validate(max_length(40))]
    pub mood: Option<String>,
    pub allow_comments: Option<bool>,
    pub is_highlighted: Option<bool>,
    pub published_at: Option<Timestamp>,
    pub tags: Option<String>,
    /// Đường dẫn mới; bỏ trống thì giữ slug cũ.
    #[validate(max_length(200))]
    pub slug: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct AddCommentInput {
    #[validate(required, max_length(2000))]
    pub body: String,
    pub parent_id: Option<Uuid>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct AddGuestbookInput {
    #[validate(required, max_length(1000))]
    pub body: String,
    #[serde(default)]
    pub is_private: bool,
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
// Blog Settings & Folders
// ---------------------------------------------------------------------------

pub async fn my_blog(Authenticated(user): Authenticated<User>) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let blog = write_service::ensure_blog_for_user(&user).await?;
    let folders = write_service::list_folders(blog.id).await?;
    Ok(Json(json!({
        "data": {
            "blog": blog,
            "folders": folders,
        }
    })))
}

pub async fn update_my_blog(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<UpdateBlogInput>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let blog = write_service::update_blog(
        &user,
        &input.title,
        input.subtitle.as_deref(),
        input.posts_per_page,
        input.slug.as_deref(),
    )
    .await?;
    Ok(Json(json!({ "data": blog })))
}

pub async fn list_folders(Authenticated(user): Authenticated<User>) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let blog = write_service::ensure_blog_for_user(&user).await?;
    let folders = write_service::list_folders(blog.id).await?;
    Ok(Json(json!({ "data": folders })))
}

pub async fn create_folder(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<FolderInput>,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let blog = write_service::ensure_blog_for_user(&user).await?;
    let folder = write_service::create_folder(
        blog.id,
        &input.name,
        input.description.as_deref(),
        input.sort_order,
    )
    .await?;
    Ok(Created(json!({ "data": folder })))
}

pub async fn update_folder(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    Valid(input): Valid<FolderInput>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let blog = write_service::ensure_blog_for_user(&user).await?;
    let folder = write_service::update_folder(
        blog.id,
        id,
        &input.name,
        input.description.as_deref(),
        input.sort_order,
    )
    .await?;
    Ok(Json(json!({ "data": folder })))
}

pub async fn delete_folder(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let blog = write_service::ensure_blog_for_user(&user).await?;
    write_service::delete_folder(blog.id, id).await?;
    Ok(Json(json!({ "data": true })))
}

// ---------------------------------------------------------------------------
// Posts CRUD
// ---------------------------------------------------------------------------

pub async fn create_post(
    Authenticated(user): Authenticated<User>,
    Valid(input): Valid<CreatePostInput>,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let (_blog, post, tags) = write_service::create_post(
        &user,
        CreatePostData {
            title: input.title,
            content_html: input.content_html,
            content_blocks: input.content_blocks,
            folder_id: input.folder_id,
            quoted_post_id: input.quoted_post_id,
            visibility: input.visibility.unwrap_or_else(|| "public".to_owned()),
            mood: input.mood,
            allow_comments: input.allow_comments.unwrap_or(true),
            is_highlighted: input.is_highlighted.unwrap_or(false),
            published_at: input.published_at,
            tags: input.tags,
        },
    )
    .await?;

    Ok(Created(json!({
        "data": {
            "id": post.id,
            "blog_id": post.blog_id,
            "author_id": post.author_id,
            "folder_id": post.folder_id,
            "quoted_post_id": post.quoted_post_id,
            "title": post.title,
            "slug": post.slug,
            "excerpt": post.excerpt,
            "visibility": post.visibility,
            "mood": post.mood,
            "allow_comments": post.allow_comments,
            "is_highlighted": post.is_highlighted,
            "published_at": post.published_at,
            "content_html": post.content_html,
            "content_blocks": post.content_blocks,
            "tags": tags,
            "url": service::post_url(&user, &post.slug),
        }
    })))
}

pub async fn update_post(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    let has_folder_key = request
        .content()
        .and_then(|bytes| serde_json::from_slice::<Value>(bytes).ok())
        .is_some_and(|val| val.get("folder_id").is_some());
    let input = request.validate::<UpdatePostInput>().await?;
    let folder_id = if input.folder_id.is_some() {
        Some(input.folder_id)
    } else if has_folder_key {
        Some(None)
    } else {
        None
    };

    let (_blog, post, tags) = write_service::update_post(
        &user,
        id,
        UpdatePostData {
            title: input.title,
            content_html: input.content_html,
            content_blocks: input.content_blocks,
            folder_id,
            visibility: input.visibility.unwrap_or_else(|| "public".to_owned()),
            mood: input.mood,
            allow_comments: input.allow_comments.unwrap_or(true),
            is_highlighted: input.is_highlighted,
            published_at: input.published_at,
            tags: input.tags,
            slug: input.slug,
        },
    )
    .await?;

    Ok(Json(json!({
        "data": {
            "id": post.id,
            "blog_id": post.blog_id,
            "author_id": post.author_id,
            "folder_id": post.folder_id,
            "quoted_post_id": post.quoted_post_id,
            "title": post.title,
            "slug": post.slug,
            "excerpt": post.excerpt,
            "visibility": post.visibility,
            "mood": post.mood,
            "allow_comments": post.allow_comments,
            "is_highlighted": post.is_highlighted,
            "published_at": post.published_at,
            "content_html": post.content_html,
            "content_blocks": post.content_blocks,
            "tags": tags,
            "url": service::post_url(&user, &post.slug),
        }
    })))
}

pub async fn delete_post(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    write_service::delete_post(&user, id).await?;
    Ok(Json(json!({ "data": true })))
}

// ---------------------------------------------------------------------------
// Comments
// ---------------------------------------------------------------------------

pub async fn list_comments(
    Params(post_id): Params<Uuid>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_viewer(&request).await?;
    let list = comments::list_comments(post_id, viewer, &request.origin()).await?;
    Ok(Json(json!({ "data": list })))
}

pub async fn add_comment(
    Authenticated(user): Authenticated<User>,
    Params(post_id): Params<Uuid>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<AddCommentInput>().await?;
    let item = comments::add_comment(
        post_id,
        &user,
        &input.body,
        input.parent_id,
        &origin,
    )
    .await?;
    Ok(Created(json!({ "data": item })))
}

pub async fn delete_comment(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    comments::delete_comment(id, &user).await?;
    Ok(Json(json!({ "data": true })))
}

// ---------------------------------------------------------------------------
// Guestbook
// ---------------------------------------------------------------------------

pub async fn list_guestbook(
    Params(username): Params<String>,
    request: Request,
) -> laravel::Result<Json<Value>> {
    let viewer = optional_viewer(&request).await?;
    let entries = guestbook::list_entries(&username, viewer, &request.origin()).await?;
    Ok(Json(json!({ "data": entries })))
}

pub async fn add_guestbook(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    request: Request,
) -> laravel::Result<Created<Value>> {
    ensure_api_actor()?;
    let origin = request.origin();
    let input = request.validate::<AddGuestbookInput>().await?;
    let entry = guestbook::add_entry(
        &username,
        &user,
        &input.body,
        input.is_private,
        &origin,
    )
    .await?;
    Ok(Created(json!({ "data": entry })))
}

pub async fn delete_guestbook(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
) -> laravel::Result<Json<Value>> {
    ensure_api_actor()?;
    guestbook::delete_entry(id, &user).await?;
    Ok(Json(json!({ "data": true })))
}
