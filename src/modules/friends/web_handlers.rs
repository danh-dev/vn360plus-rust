use laravel::auth::Authenticated;
use laravel::prelude::*;
use serde_json::json;

use crate::http::saola;
use crate::models::User;

use super::service::FriendService;

pub async fn index(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let overview = FriendService::new()
        .overview(&user, &request.origin())
        .await?;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.friends.index",
        "Bạn bè",
        json!({
            "overview": overview,
            "csrf_token": session.token(),
        }),
        Some(&user),
    )
    .await
}
