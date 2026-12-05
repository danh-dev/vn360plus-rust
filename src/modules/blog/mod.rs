pub mod gallery;
pub mod api_handlers;
pub mod comments;
pub mod guestbook;
mod handlers;
pub mod import;
pub mod layout;
pub mod models;
pub mod portal_handlers;
pub mod portal_service;
pub mod portal_web;
pub mod rss;
pub mod service;
pub mod studio_web;
pub mod web_vm;
pub mod write_service;

use laravel::auth::Authenticate;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::models::User;
use crate::http::saola::Page;

/// Trang của module cho router client (xem [`Page`]).
pub const PAGES: &[Page] = &[
    Page::new("web.blog.compose", "web.modules.blog.editor").auth(),
    Page::new("web.blog.posts.edit", "web.modules.blog.editor").auth(),
    Page::new("web.blog.settings", "web.modules.profile.blog-settings").auth(),
    Page::new("web.blog.gallery", "web.modules.blog.gallery"),
    Page::new("web.blog.css-guide", "web.modules.blog.css-guide"),
    Page::new("web.blog.portal", "web.modules.profile.show"),
    Page::new("web.blog.profile", "web.modules.blog.profile"),
    Page::new("web.blog.guestbook", "web.modules.blog.guestbook"),
    Page::new("web.blog.index", "web.modules.blog.index"),
    Page::new("web.blog.show", "web.modules.blog.show"),
];

#[derive(Debug, Clone, Default)]
pub struct BlogModule;

impl SaolaModule for BlogModule {
    fn name(&self) -> &'static str {
        "blog"
    }

    fn priority(&self) -> i32 {
        -10
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if ctx.is("web") {
            ctx.module("blog", "/", |blog| {
                blog.group(Authenticate, |auth| {
                    auth.get("/viet-bai", handlers::compose).name("compose");
                    auth.post("/viet-bai", handlers::store_post)
                        .middleware(Throttle::per_minute(30).bucket("web-blog-compose"))
                        .name("compose.store");
                    auth.get("/cai-dat-blog", studio_web::page).name("settings");
                    auth.put("/cai-dat-blog", studio_web::update_identity)
                        .middleware(Throttle::per_minute(30).bucket("web-blog-settings"))
                        .name("settings.update");
                    auth.put("/cai-dat-blog/theme", studio_web::update_theme).name("theme.update");
                    auth.put("/cai-dat-blog/layout", studio_web::save_layout).name("layout.save");
                    auth.put("/cai-dat-blog/modules/{key}", studio_web::update_module).name("modules.update");
                    auth.put("/cai-dat-blog/audio", studio_web::update_audio).name("audio.update");
                    auth.post("/cai-dat-blog/folders", studio_web::folder_create).name("folders.create");
                    auth.delete("/cai-dat-blog/folders/{id}", studio_web::folder_delete).name("folders.delete");
                    auth.get("/cai-dat-blog/export", studio_web::export).name("export");
                });
                blog.get("/kho-giao-dien", gallery::show).name("gallery");
                blog.get("/huong-dan-css", gallery::css_guide).name("css-guide");
                blog.get("/huong-dan-css/tai-ve", gallery::css_guide_download).name("css-guide.download");
                blog.group(Authenticate, |auth| {
                    auth.post("/kho-giao-dien/xem-thu", gallery::preview_draft)
                        .middleware(Throttle::per_minute(30).bucket("web-gallery-preview"))
                        .name("gallery.preview");
                });
                blog.get("/{username}/theme.css", portal_handlers::theme_css)
                    .name("theme.css");
                blog.get("/{username}/rss", rss::feed).name("rss");
                blog.get("/{username}/blog", handlers::index).name("index");
                // tham số route được client trộn đè lên dữ liệu view lúc hydrate: đặt tên `post` sẽ thay bài viết bằng chuỗi slug
                blog.get("/{username}/blog/{slug}", handlers::show).name("show");
                blog.get("/{username}/guestbook", handlers::guestbook)
                    .name("guestbook");
                // Thao tác ghi từ form của view gốc (cần đăng nhập)
                blog.group(Authenticate, |auth| {
                    auth.post("/cai-dat-blog/modules", portal_web::module_create).name("modules.create");
                    auth.delete("/cai-dat-blog/modules/{key}", portal_web::module_delete).name("modules.delete");
                    auth.post("/cai-dat-blog/layout/undo", portal_web::layout_undo).name("layout.undo");
                    auth.post("/{slug}/loi-gioi-thieu", portal_web::testimonial_create).name("testimonials.create");
                    auth.put("/loi-gioi-thieu/{id}", portal_web::testimonial_approve).name("testimonials.approve");
                    auth.delete("/loi-gioi-thieu/{id}", portal_web::testimonial_delete).name("testimonials.delete");
                    auth.post("/{slug}/yeu-thich", portal_web::favorite_add).name("favorites.add");
                    auth.delete("/{slug}/yeu-thich", portal_web::favorite_remove).name("favorites.remove");
                    auth.post("/{slug}/bao-cao", portal_web::report).name("report");
                    auth.get("/blog/{id}/sua", handlers::edit_post).name("posts.edit");
                    auth.put("/blog/{id}", handlers::update_post_web).name("posts.update");
                    auth.post("/blog/{id}/binh-luan", handlers::comment_create).name("comments.create");
                    auth.delete("/binh-luan/{id}", handlers::comment_delete).name("comments.delete");
                    auth.post("/{username}/guestbook", handlers::guestbook_create).name("guestbook.create");
                    auth.delete("/guestbook/{id}", handlers::guestbook_delete).name("guestbook.delete");
                    auth.delete("/blog/{id}", handlers::post_delete).name("posts.delete");
                });
                blog.get("/{username}", portal_web::home).name("portal");
                blog.get("/{username}/profile", portal_web::profile_page).name("profile");
            });
            return;
        }

        if ctx.is("api") {
            ctx.module("blog", "/blog", |m| {
                m.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                    auth.get("/me", api_handlers::my_blog)
                        .middleware(Throttle::per_minute(120).bucket("blog-me"))
                        .name("me");
                    auth.put("/me", api_handlers::update_my_blog)
                        .middleware(Throttle::per_minute(30).bucket("blog-update"))
                        .name("me.update");

                    auth.get("/portal", portal_handlers::my_portal)
                        .middleware(Throttle::per_minute(120).bucket("blog-portal"))
                        .name("portal.me");
                    auth.put("/theme", portal_handlers::update_theme)
                        .middleware(Throttle::per_minute(30).bucket("blog-theme-write"))
                        .name("theme.update");
                    auth.put("/layout", portal_handlers::save_layout)
                        .middleware(Throttle::per_minute(30).bucket("blog-layout-write"))
                        .name("layout.update");
                    auth.post("/layout/undo", portal_handlers::undo_layout)
                        .middleware(Throttle::per_minute(30).bucket("blog-layout-write"))
                        .name("layout.undo");

                    auth.post("/modules", portal_handlers::create_module)
                        .middleware(Throttle::per_minute(30).bucket("blog-modules-write"))
                        .name("modules.create");
                    auth.put("/modules/{key}", portal_handlers::update_module)
                        .middleware(Throttle::per_minute(30).bucket("blog-modules-write"))
                        .name("modules.update");
                    auth.delete("/modules/{key}", portal_handlers::delete_module)
                        .middleware(Throttle::per_minute(30).bucket("blog-modules-write"))
                        .name("modules.delete");

                    auth.get("/favorites", portal_handlers::list_my_favorites)
                        .middleware(Throttle::per_minute(120).bucket("blog-favorites"))
                        .name("favorites.index");
                    auth.post("/favorites", portal_handlers::add_favorite)
                        .middleware(Throttle::per_minute(30).bucket("blog-favorites-write"))
                        .name("favorites.create");
                    auth.delete("/favorites/{target_blog_id}", portal_handlers::remove_favorite)
                        .middleware(Throttle::per_minute(30).bucket("blog-favorites-write"))
                        .name("favorites.delete");

                    auth.get("/folders", api_handlers::list_folders)
                        .middleware(Throttle::per_minute(120).bucket("blog-folders"))
                        .name("folders.index");
                    auth.post("/folders", api_handlers::create_folder)
                        .middleware(Throttle::per_minute(30).bucket("blog-folders-write"))
                        .name("folders.create");
                    auth.put("/folders/{id}", api_handlers::update_folder)
                        .middleware(Throttle::per_minute(30).bucket("blog-folders-write"))
                        .name("folders.update");
                    auth.delete("/folders/{id}", api_handlers::delete_folder)
                        .middleware(Throttle::per_minute(30).bucket("blog-folders-write"))
                        .name("folders.delete");

                    auth.post("/posts", api_handlers::create_post)
                        .middleware(Throttle::per_minute(30).bucket("blog-posts-write"))
                        .name("posts.create");
                    auth.put("/posts/{id}", api_handlers::update_post)
                        .middleware(Throttle::per_minute(30).bucket("blog-posts-write"))
                        .name("posts.update");
                    auth.delete("/posts/{id}", api_handlers::delete_post)
                        .middleware(Throttle::per_minute(30).bucket("blog-posts-write"))
                        .name("posts.delete");

                    auth.post("/posts/{id}/comments", api_handlers::add_comment)
                        .middleware(Throttle::per_minute(30).bucket("blog-comments-write"))
                        .name("comments.create");
                    auth.delete("/comments/{id}", api_handlers::delete_comment)
                        .middleware(Throttle::per_minute(60).bucket("blog-comments-delete"))
                        .name("comments.delete");

                    auth.delete("/guestbook/{id}", api_handlers::delete_guestbook)
                        .middleware(Throttle::per_minute(60).bucket("blog-guestbook-delete"))
                        .name("guestbook.delete");

                    auth.post("/{username}/guestbook", api_handlers::add_guestbook)
                        .middleware(Throttle::per_minute(30).bucket("blog-guestbook-write"))
                        .name("guestbook.create");

                    auth.post("/{username}/report", portal_handlers::submit_report)
                        .middleware(Throttle::per_minute(15).bucket("blog-reports-write"))
                        .name("reports.create");
                });

                // Public/optional-auth reads (registered after static `/me`, `/portal`, `/theme`, `/layout`, `/modules`, `/favorites`, `/folders`, `/posts`, `/comments`, `/guestbook`)
                m.get("/posts/{id}/comments", api_handlers::list_comments)
                    .middleware(Throttle::per_minute(120).bucket("blog-comments-read"))
                    .name("comments.index");

                m.get("/{username}/portal", portal_handlers::public_portal)
                    .middleware(Throttle::per_minute(120).bucket("blog-portal-read"))
                    .name("portal.show");

                m.get("/{username}/guestbook", api_handlers::list_guestbook)
                    .middleware(Throttle::per_minute(120).bucket("blog-guestbook-read"))
                    .name("guestbook.index");
            });
        }
    }
}
