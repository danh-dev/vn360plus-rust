mod handlers;
pub mod models;
pub mod service;
pub mod web_page;

use laravel::auth::Authenticate;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::models::User;
use crate::http::saola::Page;

/// Trang của module cho router client (xem [`Page`]).
pub const PAGES: &[Page] = &[
    Page::new("web.blast.show", "web.modules.blast.show"),
];

#[derive(Debug, Clone, Default)]
pub struct BlastModule;

impl SaolaModule for BlastModule {
    fn name(&self) -> &'static str {
        "blast"
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if ctx.is("web") {
            ctx.module("blast", "/", |web| {
                web.get("/blast/{id}", web_page::show).name("show");
                web.group(Authenticate, |auth| {
                    auth.post("/blast/{id}/tra-loi", web_page::reply)
                        .middleware(Throttle::per_minute(10).bucket("web-blast-reply"))
                        .name("reply");
                    auth.delete("/blast-tra-loi/{id}", web_page::delete_reply).name("reply.destroy");
                });
            });
            return;
        }
        if !ctx.is("api") {
            return;
        }

        ctx.module("blast", "/blasts", |m| {
            m.get("/options", handlers::options)
                .middleware(Throttle::per_minute(120).bucket("blast-options"))
                .name("options");

            m.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                auth.get("/feed", handlers::feed)
                    .middleware(Throttle::per_minute(120).bucket("blast-feed"))
                    .name("feed");
                auth.post("/", handlers::store)
                    .middleware(Throttle::per_minute(30).bucket("blast-write"))
                    .name("create");
                auth.delete("/replies/{id}", handlers::destroy_reply)
                    .middleware(Throttle::per_minute(60).bucket("blast-replies-delete"))
                    .name("replies.delete");
                auth.delete("/{id}", handlers::destroy)
                    .middleware(Throttle::per_minute(60).bucket("blast-delete"))
                    .name("delete");
                auth.post("/{id}/replies", handlers::reply)
                    .middleware(Throttle::per_minute(30).bucket("blast-replies-write"))
                    .name("replies.create");
            });

            // Registered after `/options`, `/feed`, `/replies/{id}` so `/{id}` never shadows them.
            m.get("/user/{username}", handlers::user_blasts)
                .middleware(Throttle::per_minute(120).bucket("blast-user"))
                .name("user");
            m.get("/{id}", handlers::show)
                .middleware(Throttle::per_minute(120).bucket("blast-show"))
                .name("show");
        });
    }
}
