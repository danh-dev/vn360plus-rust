pub mod groups;
pub mod handlers;
pub mod home;
pub mod models;
pub mod reviews;
pub mod web_handlers;

use laravel::auth::Authenticate;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::models::User;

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
                web.get("/cong-dong", web_handlers::community_home)
                    .name("home");
                web.get("/tim-kiem", web_handlers::search).name("search");
                web.get("/nhom", web_handlers::groups_index)
                    .name("groups.index");
                web.get("/nhom/{slug}", web_handlers::groups_show)
                    .name("groups.show");
                web.get("/nhom/{slug}/chu-de/{id}", web_handlers::groups_topic)
                    .name("groups.topic");
                web.get("/danh-gia", web_handlers::reviews_index)
                    .name("reviews.index");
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
