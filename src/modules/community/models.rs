use laravel::db;
use laravel::model::model;
use laravel::str::Uuid;
use laravel::time::Timestamp;
use serde::Serialize;

use crate::modules::profile::MemberSummaryDto;

#[model(table = "interest_groups")]
pub struct InterestGroup {
    pub id: Uuid,
    pub owner_id: Uuid,
    pub slug: String,
    pub name: String,
    #[default]
    pub description: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model(table = "group_topics")]
pub struct GroupTopic {
    pub id: Uuid,
    pub group_id: Uuid,
    pub author_id: Uuid,
    pub title: String,
    pub body: String,
    pub last_activity_at: Timestamp,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow)]
pub struct GroupReplyRecord {
    pub id: Uuid,
    pub topic_id: Uuid,
    pub author_id: Uuid,
    pub body: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model(table = "reviews")]
pub struct Review {
    pub id: Uuid,
    pub author_id: Uuid,
    pub kind: String,
    pub title: String,
    pub rating: i16,
    pub body: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct CommunityPickRecord {
    pub id: Uuid,
    pub kind: String,
    pub user_id: Option<Uuid>,
    pub title: Option<String>,
    pub body: Option<String>,
    pub url: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
    pub deleted_at: Option<Timestamp>,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct GroupCardDto {
    pub id: Uuid,
    pub owner_id: Uuid,
    pub slug: String,
    pub name: String,
    pub description: String,
    pub url: String,
    pub member_count: i64,
    pub topic_count: i64,
    pub created_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct GroupTopicDto {
    pub id: Uuid,
    pub group_id: Uuid,
    pub author_id: Uuid,
    pub title: String,
    pub url: String,
    pub reply_count: i64,
    pub author: Option<MemberSummaryDto>,
    pub last_activity_at: Timestamp,
    pub created_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct GroupDetailDto {
    pub group: GroupCardDto,
    pub owner: Option<MemberSummaryDto>,
    pub topics: Vec<GroupTopicDto>,
    pub is_member: bool,
    pub is_owner: bool,
    pub can_delete: bool,
}

#[derive(Debug, Clone, Serialize)]
pub struct GroupReplyDto {
    pub id: Uuid,
    pub topic_id: Uuid,
    pub author_id: Uuid,
    pub body: String,
    pub author: Option<MemberSummaryDto>,
    pub can_delete: bool,
    pub created_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct GroupTopicDetailDto {
    pub group: GroupCardDto,
    pub topic: GroupTopicDto,
    pub body: String,
    pub can_delete: bool,
    pub replies: Vec<GroupReplyDto>,
    pub is_member: bool,
}

#[derive(Debug, Clone, Serialize)]
pub struct ReviewKindDto {
    pub key: &'static str,
    pub label: &'static str,
    pub url: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct ReviewDto {
    pub id: Uuid,
    pub author_id: Uuid,
    pub kind: String,
    pub kind_label: &'static str,
    pub title: String,
    pub rating: i16,
    pub stars: String,
    pub body: String,
    pub author: Option<MemberSummaryDto>,
    pub can_delete: bool,
    pub created_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct CommunityPickDto {
    pub id: Uuid,
    pub kind: String,
    pub user_id: Option<Uuid>,
    pub username: Option<String>,
    pub title: Option<String>,
    pub body: Option<String>,
    pub url: Option<String>,
    pub created_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct CommunityPostCardDto {
    pub id: Uuid,
    pub title: String,
    pub excerpt: String,
    pub url: String,
    pub author_name: String,
    pub author_url: String,
    pub avatar_url: String,
    pub published_at: Option<Timestamp>,
    pub view_count: i64,
    pub comment_count: i64,
}

#[derive(Debug, Clone, Serialize)]
pub struct HotTopicDto {
    pub slug: String,
    pub name: String,
    pub count: i64,
    pub posts: Vec<CommunityPostCardDto>,
}

#[derive(Debug, Clone, Serialize)]
pub struct CommunityPersonCardDto {
    pub key: String,
    pub title: String,
    pub subtitle: String,
    pub tagline: String,
    pub image: String,
    pub url: String,
    pub joined_at: Option<Timestamp>,
}

#[derive(Debug, Clone, Serialize)]
pub struct CommunityHomeDto {
    pub daily_blogs: Vec<CommunityPostCardDto>,
    pub notices: Vec<CommunityPickDto>,
    pub hot_topics: Vec<HotTopicDto>,
    pub featured_bloggers: Vec<CommunityPersonCardDto>,
    pub latest_posts: Vec<CommunityPostCardDto>,
}

#[derive(Debug, Clone, Serialize)]
pub struct SearchResultDto {
    pub key: String,
    pub title: String,
    pub subtitle: String,
    pub image: String,
    pub url: String,
}
