pub mod google;
pub mod handlers;
pub mod service;
pub mod password_reset;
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
    Page::new("web.auth.login", "web.modules.auth.login").guest(),
    Page::new("web.auth.register", "web.modules.auth.register").guest(),
    Page::new("web.auth.forgot", "web.modules.auth.forgot").guest(),
    Page::new("web.auth.reset", "web.modules.auth.reset").guest(),
    Page::new("web.auth.google", "web.modules.auth.google").guest(),
];

pub use google::{GoogleOAuthService, GooglePendingSignup, GoogleProfile, PROVIDER_GOOGLE};
pub use service::{AuthService, RESERVED_USERNAMES, TOKENABLE_TYPE};

/// Identity & authentication module handling `/api/auth/*` and web session / Google OAuth routes.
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
        if ctx.is("web") {
            ctx.module("auth", "/", |m| {
                m.get("/dang-nhap", web_handlers::show_login).name("login");
                m.post("/dang-nhap", web_handlers::login)
                    .middleware(Throttle::per_minute(20).bucket("web-auth-login"))
                    .name("login.store");

                m.get("/quen-mat-khau", password_reset::show_forgot).name("forgot");
                m.post("/quen-mat-khau", password_reset::send_link)
                    .middleware(Throttle::per_minute(5).bucket("web-auth-forgot"))
                    .name("forgot.send");
                m.get("/dat-lai-mat-khau", password_reset::show_reset).name("reset");
                m.post("/dat-lai-mat-khau", password_reset::reset)
                    .middleware(Throttle::per_minute(10).bucket("web-auth-reset"))
                    .name("reset.store");

                m.get("/dang-ky", web_handlers::show_register)
                    .name("register");
                m.post("/dang-ky", web_handlers::register)
                    .middleware(Throttle::per_minute(20).bucket("web-auth-register"))
                    .name("register.store");

                m.get("/dang-ky-google", web_handlers::show_google_signup)
                    .name("google");
                m.post("/dang-ky-google", web_handlers::google_signup)
                    .middleware(Throttle::per_minute(10).bucket("web-auth-google-register"))
                    .name("google.store");

                m.get("/auth/google", web_handlers::google_redirect)
                    .name("google.redirect");
                m.get("/auth/google/callback", web_handlers::google_callback)
                    .name("google.callback");

                m.group(Authenticate, |auth| {
                    auth.post("/dang-xuat", web_handlers::logout).name("logout");
                    auth.put("/cai-dat/mat-khau", web_handlers::change_password)
                        .middleware(Throttle::per_minute(10).bucket("web-auth-password"))
                        .name("password.update");
                });
            });
            return;
        }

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
