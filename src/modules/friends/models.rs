use laravel::model::model;
use laravel::time::Timestamp;
use serde::Serialize;

pub use crate::modules::profile::MemberSummaryDto;

#[model(table = "friendships")]
pub struct Friendship {
    pub id: i64,
    pub requester_id: i64,
    pub addressee_id: i64,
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
    pub id: i64,
    pub blocker_id: i64,
    pub blocked_id: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model(table = "friend_circles")]
pub struct FriendCircle {
    pub id: i64,
    pub user_id: i64,
    pub friend_id: i64,
    pub circle: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct FriendItemDto {
    pub friendship_id: i64,
    pub circle: Option<String>,
    pub online: bool,
    #[serde(flatten)]
    pub member: MemberSummaryDto,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct PendingRequestDto {
    pub id: i64,
    /// Id của lời mời (bản ghi kết bạn). `id` ở trên bị `member.id` (cùng khoá sau khi dẹt) ghi đè trong JSON, nên client cần trường này
    /// để chấp nhận/từ chối/rút lại lời mời.
    pub friendship_id: i64,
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
    pub friendship_id: Option<i64>,
    pub circle: Option<String>,
}
