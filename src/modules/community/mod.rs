pub mod dashboard_service;
pub mod feedback;
pub mod feedback_service;
pub mod groups;
pub mod handlers;
pub mod home;
pub mod models;
pub mod reviews;
pub mod web_handlers;
pub mod web_home;
pub mod web_static;

use laravel::auth::Authenticate;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::http::saola::Page;
use crate::models::User;

/// Trang của module cho router client (xem [`Page`]).
pub const PAGES: &[Page] = &[
    Page::new("web.community.index", "web.modules.community.index"),
    Page::new("web.community.home", "web.modules.community.index"),
    Page::new("web.community.about", "web.modules.community.about"),
    Page::new("web.community.contact", "web.modules.community.contact"),
    Page::new("web.community.terms", "web.modules.community.terms"),
    Page::new("web.community.privacy", "web.modules.community.privacy"),
    Page::new("web.community.downloads", "web.modules.community.downloads"),
    Page::new("web.community.downloads.app", "web.modules.community.download-app"),
    Page::new("web.community.groups.index", "web.modules.community.groups"),
    Page::new("web.community.groups.show", "web.modules.community.group"),
    Page::new("web.community.groups.topic", "web.modules.community.topic"),
    Page::new("web.community.reviews.index", "web.modules.community.reviews"),
];

#[derive(Debug, Clone, Default)]
pub struct CommunityModule;

impl SaolaModule for CommunityModule {
    fn name(&self) -> &'static str {
        "community"
    }

    fn priority(&self) -> i32 {
        10
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if ctx.is("web") {
            ctx.module("community", "/", |web| {
                web.get("/", web_home::home).name("index");
                web.get("/cong-dong", web_home::community).name("home");
                web.get("/tim-kiem", web_home::search_redirect).name("search");
                web.get("/gioi-thieu", web_static::about).name("about");
                web.get("/lien-he", feedback::show).name("contact");
                web.post("/lien-he", feedback::store)
                    .middleware(Throttle::per_minute(5).bucket("web-feedback"))
                    .name("contact.send");
                web.get("/dieu-khoan", web_static::terms).name("terms");
                web.get("/chinh-sach-bao-mat", web_static::privacy).name("privacy");
                web.get("/tai-ve", web_static::downloads).name("downloads");
                web.get("/tai-ve/{slug}", web_static::download_app)
                    .name("downloads.app");
                web.group(Authenticate, |auth| {
                    auth.post("/blast", web_home::blast_store).name("blast.store");
                });
                web.get("/nhom", web_handlers::groups_index).name("groups.index");
                web.get("/nhom/{slug}", web_handlers::groups_show).name("groups.show");
                web.get("/nhom/{slug}/chu-de/{id}", web_handlers::groups_topic)
                    .name("groups.topic");
                web.get("/danh-gia", web_handlers::reviews_index).name("reviews.index");

                // Thao tác ghi từ form của view gốc (form HTML chỉ có GET/POST: `_method` biến thành PUT/DELETE)
                web.post("/nhom", web_handlers::group_create).name("groups.create");
                web.post("/nhom/{slug}/tham-gia", web_handlers::group_join)
                    .name("groups.join");
                web.delete("/nhom/{slug}/tham-gia", web_handlers::group_leave)
                    .name("groups.leave");
                web.delete("/nhom/{slug}", web_handlers::group_delete)
                    .name("groups.delete");
                web.post("/nhom/{slug}/chu-de", web_handlers::topic_create)
                    .name("topics.create");
                web.post("/nhom/{slug}/chu-de/{id}/tra-loi", web_handlers::topic_reply)
                    .name("topics.reply");
                web.delete("/nhom-chu-de/{id}", web_handlers::topic_delete)
                    .name("topics.delete");
                web.delete("/nhom-tra-loi/{id}", web_handlers::reply_delete)
                    .name("replies.delete");
                web.post("/danh-gia", web_handlers::review_create)
                    .name("reviews.create");
                web.delete("/danh-gia/{id}", web_handlers::review_delete)
                    .name("reviews.delete");
            });
            return;
        }

        if !ctx.is("api") {
            return;
        }

        ctx.module("community", "/community", |m| {
            m.get("/home", handlers::community_home)
                .middleware(Throttle::per_minute(120).bucket("community-home"))
                .name("home");
            m.post("/feedback", feedback::api_store)
                .middleware(Throttle::per_minute(5).bucket("community-feedback"))
                .name("feedback.create");
            m.get("/search", handlers::search)
                .middleware(Throttle::per_minute(60).bucket("community-search"))
                .name("search");

            m.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                auth.post("/groups", handlers::create_group)
                    .middleware(Throttle::per_minute(20).bucket("community-groups-write"))
                    .name("groups.create");
                auth.post("/groups/{slug}/join", handlers::join_group)
                    .middleware(Throttle::per_minute(60).bucket("community-groups-join"))
                    .name("groups.join");
                auth.delete("/groups/{slug}/join", handlers::leave_group)
                    .middleware(Throttle::per_minute(60).bucket("community-groups-join"))
                    .name("groups.leave");
                auth.delete("/groups/{slug}", handlers::delete_group)
                    .middleware(Throttle::per_minute(30).bucket("community-groups-write"))
                    .name("groups.delete");
                auth.post("/groups/{slug}/topics", handlers::create_topic)
                    .middleware(Throttle::per_minute(30).bucket("community-topics-write"))
                    .name("topics.create");
                auth.post("/groups/{slug}/topics/{id}/replies", handlers::reply_topic)
                    .middleware(Throttle::per_minute(60).bucket("community-replies-write"))
                    .name("replies.create");

                auth.delete("/topics/{id}", handlers::delete_topic)
                    .middleware(Throttle::per_minute(60).bucket("community-topics-delete"))
                    .name("topics.delete");
                auth.delete("/replies/{id}", handlers::delete_reply)
                    .middleware(Throttle::per_minute(60).bucket("community-replies-delete"))
                    .name("replies.delete");

                auth.post("/reviews", handlers::create_review)
                    .middleware(Throttle::per_minute(30).bucket("community-reviews-write"))
                    .name("reviews.create");
                auth.delete("/reviews/{id}", handlers::delete_review)
                    .middleware(Throttle::per_minute(60).bucket("community-reviews-delete"))
                    .name("reviews.delete");
            });

            m.get("/groups", handlers::list_groups)
                .middleware(Throttle::per_minute(120).bucket("community-groups-read"))
                .name("groups.index");
            m.get("/groups/{slug}", handlers::show_group)
                .middleware(Throttle::per_minute(120).bucket("community-groups-read"))
                .name("groups.show");
            m.get("/groups/{slug}/topics/{id}", handlers::show_topic)
                .middleware(Throttle::per_minute(120).bucket("community-topics-read"))
                .name("topics.show");
            m.get("/reviews", handlers::list_reviews)
                .middleware(Throttle::per_minute(120).bucket("community-reviews-read"))
                .name("reviews.index");
        });
    }
}
