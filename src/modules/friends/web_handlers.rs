use laravel::str::Uuid;
use laravel::auth::Authenticated;
use laravel::http::Redirect;
use laravel::prelude::*;
use laravel::routing::Params;
use serde_json::json;

use crate::http::{saola, viewmodel};
use crate::models::User;

use super::block_service::BlockService;
use super::handlers::SetCircleInput;
use super::service::FriendService;

pub async fn index(
    Authenticated(user): Authenticated<User>,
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
        viewmodel::friends_index(&json!(overview)),
        Some(&user),
    )
    .await
}

// Thao tác ghi từ form web của view gốc (`/ban-be/...`): gọi cùng service với API, xong quay lại trang bạn bè kèm flash `status`.
fn done(session: &Session, message: &str) -> laravel::Result<Response> {
    session.flash("status", message);
    Ok(Redirect::to("/ban-be").into_response())
}

pub async fn accept(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    FriendService::new().accept_request(user.id, id).await?;
    done(&session, "Đã chấp nhận lời mời kết bạn.")
}

/// Hủy kết bạn, từ chối lời mời đến hoặc rút lại lời mời đi: cùng một thao tác `remove_friendship`.
pub async fn remove(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    FriendService::new().remove_friendship(user.id, id).await?;
    done(&session, "Đã cập nhật danh sách bạn bè.")
}

pub async fn circle(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let input = request.validate::<SetCircleInput>().await?;
    let service = FriendService::new();
    let target = service.find_user_by_username(&username).await?;
    // chuỗi rỗng = "Bạn bè" thường (bỏ nhóm)
    let circle = input.circle.as_deref().filter(|c| !c.is_empty());
    service.set_circle(user.id, target.id, circle).await?;
    done(&session, "Đã lưu nhóm bạn bè.")
}

pub async fn block(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    session: Session,
) -> laravel::Result<Response> {
    let target = FriendService::new().find_user_by_username(&username).await?;
    BlockService::new().block(user.id, target.id).await?;
    done(&session, "Đã chặn.")
}

pub async fn unblock(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    session: Session,
) -> laravel::Result<Response> {
    let target = FriendService::new().find_user_by_username(&username).await?;
    BlockService::new().unblock(user.id, target.id).await?;
    done(&session, "Đã bỏ chặn.")
}
