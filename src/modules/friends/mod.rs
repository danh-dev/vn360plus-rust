pub mod block_service;
pub mod handlers;
pub mod models;
pub mod service;
pub mod web_handlers;

use laravel::str::Uuid;
use laravel::auth::Authenticate;
use laravel::db::AnyTransaction;
use laravel::http::middleware::Throttle;
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;

use crate::models::User;
use crate::http::saola::Page;

/// Trang của module cho router client (xem [`Page`]).
pub const PAGES: &[Page] = &[
    Page::new("web.friends.index", "web.modules.friends.index").auth(),
];

pub use block_service::BlockService;
pub use models::{
    FriendCircle, FriendItemDto, FriendsOverviewDto, Friendship, MemberSummaryDto,
    PendingRequestDto, RelationshipStatusDto, UserBlock,
};
pub use service::FriendService;

/// Social graph module handling `/api/friends/*` (friendships, blocks, friend circles).
#[derive(Debug, Clone, Default)]
pub struct FriendsModule;

impl SaolaModule for FriendsModule {
    fn name(&self) -> &'static str {
        "friends"
    }

    fn priority(&self) -> i32 {
        3
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if ctx.is("web") {
            ctx.module("friends", "/", |web| {
                web.group(Authenticate, |auth| {
                    auth.get("/ban-be", web_handlers::index).name("index");
                    // cùng đường dẫn với DELETE `/ban-be/{id}` nên phải trùng tên tham số; ở đây giá trị là username
                    auth.post("/ban-be/{id}", web_handlers::store)
                        .middleware(Throttle::per_minute(30).bucket("web-friends-request"))
                        .name("store");
                    auth.post("/ban-be/{id}/chap-nhan", web_handlers::accept).name("accept");
                    auth.delete("/ban-be/{id}", web_handlers::remove).name("remove");
                    auth.put("/ban-be/{username}/nhom", web_handlers::circle).name("circle");
                    auth.post("/ban-be/{username}/chan", web_handlers::block).name("block");
                    auth.delete("/ban-be/{username}/chan", web_handlers::unblock).name("unblock");
                });
            });
            return;
        }

        if !ctx.is("api") {
            return;
        }

        ctx.module("friends", "/friends", |m| {
            m.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                auth.get("/", handlers::index)
                    .middleware(Throttle::per_minute(120).bucket("friends-index"))
                    .name("index");

                auth.post("/requests/{id}/accept", handlers::accept)
                    .middleware(Throttle::per_minute(60).bucket("friends-accept"))
                    .name("accept");

                auth.delete("/{id}", handlers::remove)
                    .middleware(Throttle::per_minute(60).bucket("friends-remove"))
                    .name("remove");

                auth.get("/{username}/status", handlers::status)
                    .middleware(Throttle::per_minute(120).bucket("friends-status"))
                    .name("status");

                auth.post("/{username}/request", handlers::request_friend)
                    .middleware(Throttle::per_minute(60).bucket("friends-request"))
                    .name("request");

                auth.post("/{username}/block", handlers::block)
                    .middleware(Throttle::per_minute(60).bucket("friends-block"))
                    .name("block");

                auth.delete("/{username}/block", handlers::unblock)
                    .middleware(Throttle::per_minute(60).bucket("friends-unblock"))
                    .name("unblock");

                auth.put("/{username}/circle", handlers::circle)
                    .middleware(Throttle::per_minute(60).bucket("friends-circle"))
                    .name("circle");
            });
        });
    }
}

async fn lock_pair(tx: &mut AnyTransaction<'_>, a: Uuid, b: Uuid) -> laravel::Result<()> {
    // A pair can have no rows yet. All relationship writers take the same transaction lock.
    tx.query(
        "SELECT pg_advisory_xact_lock(
             hashtextextended('vn360plus:friends:' || $1::uuid::text || ':' || $2::uuid::text, 0)
         )",
    )
    .bind(a.min(b))
    .bind(a.max(b))
    .statement()
    .await?;
    Ok(())
}
