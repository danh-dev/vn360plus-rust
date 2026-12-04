use laravel::str::Uuid;
use laravel::model::model;
use laravel::time::Timestamp;
use serde::Serialize;

pub use crate::modules::profile::MemberSummaryDto;

#[model(table = "friendships")]
pub struct Friendship {
    pub id: Uuid,
    pub requester_id: Uuid,
    pub addressee_id: Uuid,
    #[default]
    pub status: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl Friendship {
    pub const STATUS_PENDING: &'static str = "pending";
    pub const STATUS_ACCEPTED: &'static str = "accepted";
}

#[model(table = "user_blocks")]
pub struct UserBlock {
    pub id: Uuid,
    pub blocker_id: Uuid,
    pub blocked_id: Uuid,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model(table = "friend_circles")]
pub struct FriendCircle {
    pub id: Uuid,
    pub user_id: Uuid,
    pub friend_id: Uuid,
    pub circle: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct FriendItemDto {
    pub friendship_id: Uuid,
    pub circle: Option<String>,
    pub online: bool,
    #[serde(flatten)]
    pub member: MemberSummaryDto,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct PendingRequestDto {
    pub id: Uuid,
    /// Id của lời mời (bản ghi kết bạn). `id` ở trên bị `member.id` (cùng khoá sau khi dẹt) ghi đè trong JSON, nên client cần trường này
    /// để chấp nhận/từ chối/rút lại lời mời.
    pub friendship_id: Uuid,
    #[serde(flatten)]
    pub member: MemberSummaryDto,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct FriendsOverviewDto {
    pub friends: Vec<FriendItemDto>,
    pub incoming: Vec<PendingRequestDto>,
    pub outgoing: Vec<PendingRequestDto>,
    pub blocked: Vec<MemberSummaryDto>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct RelationshipStatusDto {
    pub status: String,
    pub friendship_id: Option<Uuid>,
    pub circle: Option<String>,
}
