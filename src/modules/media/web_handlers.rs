use laravel::auth::Auth;
use laravel::prelude::*;
use laravel::routing::Params;
use serde_json::json;

use crate::http::saola;
use crate::models::User;

use super::album_service;

pub async fn albums_index(
    Params(username): Params<String>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let (blog, _owner, albums) = album_service::list_public_albums(&username, viewer).await?;
    let title = format!("Album ảnh - {}", blog.title);

    saola::render_hybrid_ssr_page(
        &request,
        "web",
        "web.pages.media.albums",
        &title,
        json!({
            "blog": {
                "slug": blog.slug,
                "title": blog.title,
            },
            "albums": albums,
        }),
        user.as_ref(),
        "media-albums",
    )
    .await
}

pub async fn album_show(
    Params((username, slug)): Params<(String, String)>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let (album, assets) =
        album_service::show_public_album(&username, &slug, viewer, &request.origin()).await?;
    let title = format!("{} - Album ảnh", album.name);

    saola::render_hybrid_page(
        &request,
        "web",
        "web.pages.media.album",
        &title,
        json!({
            "username": username.trim().to_ascii_lowercase(),
            "album": album,
            "assets": assets,
        }),
        user.as_ref(),
    )
    .await
}
