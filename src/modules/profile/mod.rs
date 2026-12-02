pub mod handlers;
pub mod models;
pub mod service;

use laravel::auth::Authenticate;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::models::User;

pub use models::{MyProfileDto, PreferencesDto, PublicProfileDto, UserPreference, UserProfile};
pub use service::{ProfileService, ProfileUpdateData};

/// Profile & preferences module handling `/api/profile/*`.
#[derive(Debug, Clone, Default)]
pub struct ProfileModule;

impl SaolaModule for ProfileModule {
    fn name(&self) -> &'static str {
        "profile"
    }

    fn priority(&self) -> i32 {
        4
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if !ctx.is("api") {
            return;
        }

        ctx.module("profile", "/profile", |m| {
            m.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                auth.get("/me", handlers::me)
                    .middleware(Throttle::per_minute(120).bucket("profile-me"))
                    .name("me");

                auth.put("/me", handlers::update)
                    .middleware(Throttle::per_minute(30).bucket("profile-update"))
                    .name("update");

                auth.put("/preferences", handlers::preferences)
                    .middleware(Throttle::per_minute(30).bucket("profile-preferences"))
                    .name("preferences");

                auth.post("/avatar", handlers::avatar)
                    .middleware(Throttle::per_minute(20).bucket("profile-avatar"))
                    .name("avatar");
            });

            m.get("/{username}", handlers::show)
                .middleware(Throttle::per_minute(120).bucket("profile-show"))
                .name("show");
        });
    }
}
