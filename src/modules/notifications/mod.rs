pub mod jobs;
pub mod mail;
pub mod models;
pub mod service;
pub mod web;

use laravel::auth::Authenticate;
use laravel::http::middleware::{Throttle, ValidateSignature};
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;

use crate::http::saola::Page;

pub use jobs::MailUnreadMessages;
pub use models::{Kind, MailTopic};
pub use service::{Notice, notify};

pub const PAGES: &[Page] = &[Page::new("web.notifications.index", "web.modules.notifications.index").auth()];

/// Hộp thông báo, thư thông báo và cài đặt thư.
#[derive(Debug, Clone, Default)]
pub struct NotificationsModule;

impl SaolaModule for NotificationsModule {
    fn name(&self) -> &'static str {
        "notifications"
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if !ctx.is("web") {
            return;
        }
        ctx.module("notifications", "/", |m| {
            m.group(Authenticate, |auth| {
                auth.get("/thong-bao", web::index).name("index");
                auth.put("/cai-dat/thong-bao", web::update_mail).name("mail-settings");
            });
            m.get("/thong-bao/tat-email/{user}/{topic}", web::opt_out_show)
                .middleware(ValidateSignature::ignore(["utm_source", "utm_medium", "utm_campaign"]))
                .name("mail-optout");
            m.post("/thong-bao/tat-email/{user}/{topic}", web::opt_out_store)
                .middleware(ValidateSignature::ignore(["utm_source", "utm_medium", "utm_campaign"]))
                .middleware(Throttle::per_minute(10).bucket("mail-optout"))
                .name("mail-optout-store");
        });
    }
}
