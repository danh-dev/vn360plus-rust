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

// Thao tác ghi từ form web của view gốc (`/ban-be/...`, cả nút trên blog và trang chủ): gọi cùng service với API, quay lại trang gửi form kèm flash `status`.
fn done(session: &Session, message: &str) -> laravel::Result<Response> {
    session.flash("status", message);
    Ok(Redirect::back().into_response())
}

/// Gửi lời mời kết bạn; nếu người kia đã mời mình trước thì thành bạn bè luôn.
pub async fn store(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    session: Session,
) -> laravel::Result<Response> {
    let service = FriendService::new();
    let target = service.find_user_by_username(&username).await?;
    let friendship = service.send_request(user.id, target.id).await?;
    let message = if friendship.status == super::Friendship::STATUS_ACCEPTED {
        format!("Đã trở thành bạn bè với {}!", target.username)
    } else {
        format!("Đã gửi lời mời kết bạn tới {}!", target.username)
    };
    done(&session, &message)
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
    Valid(input): Valid<SetCircleInput>,
) -> laravel::Result<Response> {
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
