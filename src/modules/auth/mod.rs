pub mod handlers;
pub mod service;

use laravel::auth::Authenticate;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::models::User;

pub use service::{AuthService, RESERVED_USERNAMES, TOKENABLE_TYPE};

/// Identity & authentication module handling `/api/auth/*`.
#[derive(Debug, Clone, Default)]
pub struct AuthModule;

impl SaolaModule for AuthModule {
    fn name(&self) -> &'static str {
        "auth"
    }

    fn priority(&self) -> i32 {
        1
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if !ctx.is("api") {
            return;
        }

        ctx.module("auth", "/auth", |m| {
            m.post("/register", handlers::register)
                .middleware(Throttle::per_minute(10).bucket("auth-register"))
                .name("register");

            m.post("/login", handlers::login)
                .middleware(Throttle::per_minute(20).bucket("auth-login"))
                .name("login");

            m.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                auth.get("/me", handlers::me)
                    .middleware(Throttle::per_minute(120).bucket("auth-me"))
                    .name("me");

                auth.delete("/logout", handlers::logout).name("logout");

                auth.put("/password", handlers::change_password)
                    .middleware(Throttle::per_minute(10).bucket("auth-password"))
                    .name("password");
            });
        });
    }
}
