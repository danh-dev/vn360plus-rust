use laravel::str::Uuid;
use laravel::db::FromRow;
use laravel::model::model;
use laravel::time::{Timestamp, civil};
use serde::Serialize;
use serde_json::Value;

#[model(table = "user_profiles")]
pub struct UserProfile {
    #[key]
    pub user_id: Uuid,
    pub display_name: Option<String>,
    pub avatar_path: Option<String>,
    pub tagline: Option<String>,
    pub about: Option<String>,
    pub location: Option<String>,
    pub birthday: Option<civil::Date>,
    pub gender: Option<String>,
    pub intro_video: Option<String>,
    pub interests: Option<Value>,
    pub extra_avatars: Option<Value>,
    pub header_image_path: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl UserProfile {
    pub const DEFAULT_AVATAR: &'static str = "/static/saola/brand/default-avatar.png";
    pub const AVATAR_DISK: &'static str = "public";
}

#[model(table = "user_preferences")]
pub struct UserPreference {
    #[key]
    pub user_id: Uuid,
    #[default]
    pub show_online: bool,
    #[default]
    pub locale: String,
    pub notices_seen_at: Option<Timestamp>,
    pub settings: Option<Value>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model(table = "user_lists")]
pub struct UserList {
    pub id: Uuid,
    pub user_id: Uuid,
    #[column("type")]
    #[serde(rename = "type")]
    pub kind: String,
    pub title: String,
    pub items: Value,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model(table = "testimonials")]
pub struct Testimonial {
    pub id: Uuid,
    pub subject_id: Uuid,
    pub author_id: Uuid,
    pub content: String,
    pub approved_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

/// `profile_visits` has no `created_at`/`updated_at`, so it is read as a plain row.
#[derive(Debug, Clone, FromRow)]
pub struct ProfileVisit {
    pub id: Uuid,
    pub profile_user_id: Uuid,
    pub visitor_id: Uuid,
    pub visited_at: Timestamp,
}

/// Compact member card shared by friends, testimonials and visitors.
#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct MemberSummaryDto {
    pub id: Uuid,
    pub username: String,
    pub display_name: String,
    pub avatar_url: String,
    pub tagline: String,
    pub profile_url: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct UserListDto {
    #[serde(rename = "type")]
    pub kind: String,
    pub title: String,
    pub items: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct TestimonialDto {
    pub id: Uuid,
    pub content: String,
    pub approved: bool,
    pub approved_at: Option<String>,
    pub created_at: String,
    pub author: MemberSummaryDto,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct VisitorDto {
    #[serde(flatten)]
    pub member: MemberSummaryDto,
    pub visited_at: String,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct PublicProfileDto {
    pub id: Uuid,
    pub username: String,
    pub display_name: String,
    pub avatar_url: String,
    pub tagline: String,
    pub about: Option<String>,
    pub location: Option<String>,
    pub birthday: Option<String>,
    pub gender: Option<String>,
    pub intro_video: Option<String>,
    pub interests: Vec<String>,
    pub blog_url: String,
    pub online: bool,
    /// Ảnh bìa của trang cá nhân/blog (tải lên ở Cài đặt); rỗng nếu chưa có.
    pub header_image_url: String,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct PreferencesDto {
    pub show_online: bool,
    pub locale: String,
    pub notices_seen_at: Option<String>,
    pub settings: Option<Value>,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct MyProfileDto {
    #[serde(flatten)]
    pub profile: PublicProfileDto,
    pub email: String,
    pub extra_avatars: Option<Value>,
    pub preferences: PreferencesDto,
}
