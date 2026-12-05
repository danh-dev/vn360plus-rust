pub mod album_service;
pub mod asset_service;
pub mod comments;
mod handlers;
pub mod models;
pub mod web_album;

use laravel::auth::Authenticate;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::models::User;
use crate::http::saola::Page;

/// Trang của module cho router client (xem [`Page`]).
pub const PAGES: &[Page] = &[
    Page::new("web.media.albums.index", "web.modules.media.album"),
    Page::new("web.media.albums.show", "web.modules.media.photo"),
    Page::new("web.media.albums.manage", "web.modules.media.album-manage").auth(),
];

#[derive(Debug, Clone, Default)]
pub struct MediaModule;

impl SaolaModule for MediaModule {
    fn name(&self) -> &'static str {
        "media"
    }

    fn priority(&self) -> i32 {
        2
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if ctx.is("web") {
            ctx.module("media", "/", |web| {
                web.get("/{username}/album", web_album::album_page).name("albums.index");
                web.get("/{username}/album/{key}", web_album::album_or_photo).name("albums.show");
                web.group(Authenticate, |auth| {
                    auth.post("/cai-dat-blog/album", web_album::upload).name("albums.upload");
                    auth.post("/cai-dat-blog/media", web_album::media_store)
                        .middleware(Throttle::per_minute(30).bucket("web-media-upload"))
                        .name("media.store");
                    auth.put("/cai-dat-blog/album-quyen", web_album::access).name("albums.access");
                    auth.delete("/cai-dat-blog/album/{id}", web_album::delete_photo).name("photos.delete");
                    auth.get("/cai-dat-blog/quan-ly-album", web_album::manage_page).name("albums.manage");
                    auth.post("/cai-dat-blog/quan-ly-album", web_album::manage_create).name("albums.manage.create");
                    auth.put("/cai-dat-blog/quan-ly-album", web_album::manage_update).name("albums.manage.update");
                    auth.delete("/cai-dat-blog/quan-ly-album", web_album::manage_delete).name("albums.manage.delete");
                    auth.post("/{username}/album/{id}/binh-luan", web_album::comment_create).name("photos.comments.create");
                    auth.delete("/anh-binh-luan/{id}", web_album::comment_delete).name("photos.comments.delete");
                });
            });
            return;
        }

        if !ctx.is("api") {
            return;
        }

        ctx.module("media", "/media", |m| {
            m.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                auth.get("/albums", handlers::list_my_albums)
                    .middleware(Throttle::per_minute(120).bucket("media-albums"))
                    .name("albums.index");
                auth.post("/albums", handlers::create_album)
                    .middleware(Throttle::per_minute(30).bucket("media-albums-write"))
                    .name("albums.create");
                auth.put("/albums/{id}", handlers::update_album)
                    .middleware(Throttle::per_minute(30).bucket("media-albums-write"))
                    .name("albums.update");
                auth.delete("/albums/{id}", handlers::delete_album)
                    .middleware(Throttle::per_minute(30).bucket("media-albums-write"))
                    .name("albums.delete");

                auth.get("/assets", handlers::list_my_assets)
                    .middleware(Throttle::per_minute(120).bucket("media-assets"))
                    .name("assets.index");
                auth.post("/assets", handlers::upload_asset)
                    .middleware(Throttle::per_minute(30).bucket("media-assets-write"))
                    .name("assets.upload");
                auth.put("/assets/{id}", handlers::update_asset)
                    .middleware(Throttle::per_minute(30).bucket("media-assets-write"))
                    .name("assets.update");
                auth.delete("/assets/{id}", handlers::delete_asset)
                    .middleware(Throttle::per_minute(30).bucket("media-assets-write"))
                    .name("assets.delete");

                auth.post("/assets/{id}/comments", handlers::add_comment)
                    .middleware(Throttle::per_minute(30).bucket("media-comments-write"))
                    .name("comments.create");
                auth.delete("/comments/{id}", handlers::delete_comment)
                    .middleware(Throttle::per_minute(60).bucket("media-comments-delete"))
                    .name("comments.delete");
            });

            // Registered after static `/albums`, `/assets`, `/comments` so `/{username}/...` never shadows them.
            m.get("/assets/{id}", handlers::show_asset)
                .middleware(Throttle::per_minute(120).bucket("media-assets-read"))
                .name("assets.show");
            m.get("/assets/{id}/file", handlers::serve_asset_file)
                .middleware(Throttle::per_minute(240).bucket("media-assets-file"))
                .name("assets.file");
            m.get("/assets/{id}/comments", handlers::list_comments)
                .middleware(Throttle::per_minute(120).bucket("media-comments-read"))
                .name("comments.index");

            m.get("/{username}/albums", handlers::public_albums)
                .middleware(Throttle::per_minute(120).bucket("media-public-albums"))
                .name("public.albums");
            m.get("/{username}/albums/{slug}", handlers::show_public_album)
                .middleware(Throttle::per_minute(120).bucket("media-public-album"))
                .name("public.album");
        });
    }
}
