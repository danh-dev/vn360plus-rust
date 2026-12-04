use laravel::auth::{Auth, Authenticated};
use laravel::http::{IntoResponse, Redirect, StatusCode};
use laravel::prelude::*;
use saola_kit::envelope::{Envelope, wants_saola_json};
use serde_json::json;

use crate::http::saola;
use crate::models::User;
use crate::modules::blast;

use super::{comments, guestbook, portal_service, service, write_service};

#[laravel::query]
pub struct Filters {
    pub folder: Option<String>,
    pub tag: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebComposeInput {
    #[validate(required, max_length(200))]
    pub title: String,
    pub content_html: String,
    pub folder_id: Option<String>,
    pub visibility: Option<String>,
    #[validate(max_length(40))]
    pub mood: Option<String>,
    pub tags: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebBlogSettingsInput {
    #[validate(required, max_length(120))]
    pub title: String,
    #[validate(max_length(255))]
    pub subtitle: Option<String>,
    pub posts_per_page: Option<String>,
    #[validate(max_length(64))]
    pub slug: Option<String>,
    #[validate(max_length(50))]
    pub base_preset_id: Option<String>,
    pub raw_custom_css: Option<String>,
}

pub async fn compose(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let blog = write_service::ensure_blog_for_user(&user).await?;
    let folders = write_service::list_folders(blog.id).await?;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.blog.compose",
        "Viết bài mới",
        json!({
            "blog": { "slug": blog.slug, "title": blog.title },
            "folders": folders,
            "csrf_token": session.token(),
        }),
        Some(&user),
    )
    .await
}

pub async fn store_post(
    Authenticated(user): Authenticated<User>,
    request: Request,
) -> laravel::Result<Response> {
    let wants_json = wants_saola_json(&request);
    let input = request.validate::<WebComposeInput>().await?;
    let folder_id = input
        .folder_id
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .and_then(|s| s.parse::<i64>().ok())
        .filter(|id| *id > 0);

    let (_blog, post, tags) = write_service::create_post(
        &user,
        write_service::CreatePostData {
            title: input.title,
            content_html: input.content_html,
            content_blocks: None,
            folder_id,
            quoted_post_id: None,
            visibility: input.visibility.unwrap_or_else(|| "public".to_owned()),
            mood: input.mood,
            allow_comments: true,
            is_highlighted: false,
            published_at: None,
            tags: input.tags,
        },
    )
    .await?;

    let post_url = service::post_url(&user, post.id, &post.slug);
    if wants_json {
        return Ok(Envelope::new(json!({
            "id": post.id,
            "slug": post.slug,
            "url": post_url,
            "tags": tags,
        }))
        .status(StatusCode::CREATED)
        .auth(saola::auth_projection(Some(&user)))
        .into_response());
    }

    Ok(Redirect::to(&post_url).into_response())
}

pub async fn blog_settings(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let snapshot = portal_service::my_portal(&user, &request.origin()).await?;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.profile.blog-settings",
        "Cài đặt Blog 360° Plus",
        json!({
            "portal": snapshot,
            "presets": portal_service::built_in_presets(),
            "csrf_token": session.token(),
            "status": session.get::<String>("status"),
        }),
        Some(&user),
    )
    .await
}

pub async fn update_blog_settings(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let wants_json = wants_saola_json(&request);
    let input = request.validate::<WebBlogSettingsInput>().await?;
    let posts_per_page = input
        .posts_per_page
        .as_deref()
        .and_then(|s| s.trim().parse::<i32>().ok());

    let blog = write_service::update_blog(
        &user,
        &input.title,
        input.subtitle.as_deref(),
        posts_per_page,
        input.slug.as_deref(),
    )
    .await?;

    let theme_res = if input.base_preset_id.is_some() || input.raw_custom_css.is_some() {
        let (theme, sanitized) = portal_service::update_theme(
            &user,
            input.base_preset_id.as_deref(),
            None,
            input.raw_custom_css.as_deref(),
        )
        .await?;
        Some((theme, sanitized.warnings))
    } else {
        None
    };

    if wants_json {
        return Ok(Envelope::ok(json!({
            "blog": blog,
            "theme": theme_res.as_ref().map(|(t, _)| t),
            "warnings": theme_res.as_ref().map(|(_, w)| w).cloned().unwrap_or_default(),
        }))
        .auth(saola::auth_projection(Some(&user)))
        .into_response());
    }

    session.flash("status", "Đã lưu cài đặt Blog.");
    Ok(Redirect::to("/cai-dat-blog").into_response())
}

pub async fn portal(
    Params(username): Params<String>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let origin = request.origin();

    let snapshot = portal_service::public_portal(&username, viewer, &origin).await?;
    let posts = service::index(&snapshot.blog, &User::find_or_fail(snapshot.blog.user_id).await?, viewer, None, None).await?;
    let latest_blast = blast::service::latest_for_user(snapshot.blog.user_id, &origin).await?;
    let title = snapshot.blog.title.clone();

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.blog-portal.profile",
        &title,
        json!({
            "portal": snapshot,
            "posts": posts,
            "latest_blast": latest_blast,
        }),
        user.as_ref(),
    )
    .await
}

pub async fn guestbook(
    Params(username): Params<String>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let (blog, _owner) = service::resolve_blog(&username).await?;
    let entries = guestbook::list_entries(&username, viewer, &request.origin()).await?;
    let title = format!("Lưu bút - {}", blog.title);

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.blog-portal.guestbook",
        &title,
        json!({
            "blog": {
                "slug": blog.slug,
                "title": blog.title,
            },
            "entries": entries,
        }),
        user.as_ref(),
    )
    .await
}

pub async fn index(
    Params(username): Params<String>,
    Query(filters): Query<Filters>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let (blog, owner) = service::resolve_blog(&username).await?;
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let posts = service::index(
        &blog,
        &owner,
        viewer,
        filters.folder.as_deref(),
        filters.tag.as_deref(),
    )
    .await?;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.blog.index",
        &blog.title,
        json!({
            "blog": { "slug": blog.slug, "title": blog.title, "subtitle": blog.subtitle },
            "posts": posts,
        }),
        user.as_ref(),
    )
    .await
}

pub async fn show(
    Params((username, post)): Params<(String, String)>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let (blog, owner) = service::resolve_blog(&username).await?;
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let post = service::show(&blog, viewer, &post).await?;
    let tags = service::load_post_tags(post.id).await?;
    let post_comments = comments::list_comments(post.id, viewer, &request.origin()).await?;
    let title = format!("{} - {}", post.title, blog.title);

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.blog.show",
        &title,
        json!({
            "blog": { "slug": blog.slug, "title": blog.title },
            "id": post.id,
            "author_id": post.author_id,
            "folder_id": post.folder_id,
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
            "comments": post_comments,
            "url": service::post_url(&owner, post.id, &post.slug),
        }),
        user.as_ref(),
    )
    .await
}
