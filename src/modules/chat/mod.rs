pub mod events;
pub mod handlers;
pub mod models;
pub mod service;
pub mod web_page;

use laravel::auth::Authenticate;
use laravel::broadcast::Channels;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::http::saola::Page;
use crate::models::User;

/// Trang của module cho router client (xem [`Page`]).
pub const PAGES: &[Page] = &[
    Page::new("web.chat.index", "web.modules.chat.index").auth(),
    Page::new("web.chat.conversation", "web.modules.chat.index").auth(),
];

pub use events::{ChatMessageSent, ChatMessagesRead};
pub use models::ChatMessage;
pub use service::ChatService;

/// Chat module handling `/api/chat/*` (Buzz! Messenger) and `/tin-nhan/du-lieu/*` (web session).
#[derive(Debug, Clone, Default)]
pub struct ChatModule;

impl SaolaModule for ChatModule {
    fn name(&self) -> &'static str {
        "chat"
    }

    fn priority(&self) -> i32 {
        2
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if ctx.is("api") {
            ctx.module("chat", "/chat", |m| {
                m.post("/token", handlers::login)
                    .middleware(Throttle::per_minute(20).bucket("chat-token-login"))
                    .name("login");

                m.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                    auth.delete("/token", handlers::logout).name("logout");
                    auth.get("/me", handlers::me).name("me");
                    register_shared_chat_endpoints(auth);
                });
            });
        } else if ctx.is("web") {
            // Trang cửa sổ chat (nội dung do services/ChatPage.ts dựng từ các đường dữ liệu bên dưới)
            ctx.module("chat", "/", |m| {
                m.group(Authenticate, |auth| {
                    auth.get("/tin-nhan", web_page::index).name("index");
                    auth.get("/tin-nhan/{id}", web_page::index).name("conversation");
                });
            });
            ctx.module("chat-data", "/tin-nhan/du-lieu", |m| {
                m.group(Authenticate, |auth| {
                    auth.get("/unread", handlers::unread)
                        .middleware(Throttle::per_minute(120).bucket("chat-unread"))
                        .name("unread");
                    // Echo của phiên web ký kênh `private-chat.{id}` ở đây (`/broadcasting/auth` chỉ nhận token Buzz!).
                    let mut channels = Channels::default();
                    crate::routes::channels::routes(&mut channels);
                    auth.post("/socket", channels)
                        .middleware(Throttle::per_minute(60).bucket("chat-socket"))
                        .name("socket");
                    register_shared_chat_endpoints(auth);
                });
            });
        }
    }
}

fn register_shared_chat_endpoints(route: &mut ContextRoutes<'_>) {
    route
        .get("/friends", handlers::friends)
        .middleware(Throttle::per_minute(120).bucket("chat-friends"))
        .name("friends");

    route
        .get("/friends/{username}/messages", handlers::messages)
        .middleware(Throttle::per_minute(240).bucket("chat-messages"))
        .name("messages");

    route
        .post("/friends/{username}/messages", handlers::send)
        .middleware(Throttle::per_minute(60).bucket("chat-send"))
        .name("send");

    route
        .post("/friends/{username}/read", handlers::read)
        .middleware(Throttle::per_minute(120).bucket("chat-read"))
        .name("read");

    route
        .get("/images/{id}", handlers::image)
        .middleware(Throttle::per_minute(240).bucket("chat-images"))
        .name("image");
}
