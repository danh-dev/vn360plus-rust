pub mod handlers;
pub mod lists;
pub mod models;
pub mod service;
pub mod testimonials;
pub mod visitors;
pub mod web_account;
pub mod web_handlers;

use laravel::auth::Authenticate;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::models::User;
use crate::http::saola::Page;

/// Trang của module cho router client (xem [`Page`]).
pub const PAGES: &[Page] = &[
    Page::new("web.profile.settings", "web.modules.profile.settings").auth(),
    Page::new("web.profile.account", "web.modules.profile.account").auth(),
];

pub use lists::{LIST_TYPES, ListService};
pub use models::{
    MemberSummaryDto, MyProfileDto, PreferencesDto, ProfileVisit, PublicProfileDto, Testimonial,
    TestimonialDto, UserList, UserListDto, UserPreference, UserProfile, VisitorDto,
};
pub use service::{ProfileService, ProfileUpdateData};
pub use testimonials::TestimonialService;
pub use visitors::VisitorService;

/// Profile module handling `/api/profile/*`: profile & preferences, favourite lists,
/// testimonials and recent visitors.
///
/// Usernames are at least 3 characters, so the static `/me/...` paths never collide
/// with `/{username}/...`.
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
        if ctx.is("web") {
            ctx.module("profile", "/", |web| {
                web.group(Authenticate, |auth| {
                    auth.get("/users/profile", web_account::show).name("account");
                    auth.put("/users/profile", web_account::update)
                        .middleware(Throttle::per_minute(30).bucket("web-account-update"))
                        .name("account.update");
                    auth.put("/users/password", web_account::update_password)
                        .middleware(Throttle::per_minute(10).bucket("web-account-password"))
                        .name("account.password");
                    auth.get("/cai-dat", web_handlers::settings_page)
                        .name("settings");
                    auth.put("/cai-dat", web_handlers::update_settings)
                        .middleware(Throttle::per_minute(30).bucket("web-profile-update"))
                        .name("settings.update");
                });
            });
            return;
        }

        if !ctx.is("api") {
            return;
        }

        ctx.module("profile", "/profile", |m| {
            m.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                // Own profile & preferences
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

                // Own favourite lists
                auth.get("/me/lists", handlers::my_lists)
                    .middleware(Throttle::per_minute(120).bucket("profile-lists"))
                    .name("lists.mine");

                auth.put("/me/lists", handlers::save_lists)
                    .middleware(Throttle::per_minute(30).bucket("profile-lists-save"))
                    .name("lists.save");

                // Testimonials about me (moderation)
                auth.get("/me/testimonials", handlers::my_testimonials)
                    .middleware(Throttle::per_minute(120).bucket("profile-testimonials"))
                    .name("testimonials.mine");

                auth.post("/me/testimonials/{id}/approve", handlers::approve_testimonial)
                    .middleware(Throttle::per_minute(60).bucket("profile-testimonials-approve"))
                    .name("testimonials.approve");

                auth.delete("/me/testimonials/{id}", handlers::delete_testimonial)
                    .middleware(Throttle::per_minute(60).bucket("profile-testimonials-delete"))
                    .name("testimonials.delete");

                // Recent visitors
                auth.get("/me/visitors", handlers::my_visitors)
                    .middleware(Throttle::per_minute(120).bucket("profile-visitors"))
                    .name("visitors.mine");

                // Acting on another member's profile
                auth.post("/{username}/testimonials", handlers::write_testimonial)
                    .middleware(Throttle::per_minute(20).bucket("profile-testimonials-write"))
                    .name("testimonials.write");

                auth.post("/{username}/visit", handlers::visit)
                    .middleware(Throttle::per_minute(120).bucket("profile-visit"))
                    .name("visit");
            });

            // Public reads
            m.get("/{username}", handlers::show)
                .middleware(Throttle::per_minute(120).bucket("profile-show"))
                .name("show");

            m.get("/{username}/lists", handlers::lists)
                .middleware(Throttle::per_minute(120).bucket("profile-lists-public"))
                .name("lists");

            m.get("/{username}/testimonials", handlers::testimonials)
                .middleware(Throttle::per_minute(120).bucket("profile-testimonials-public"))
                .name("testimonials");
        });
    }
}
