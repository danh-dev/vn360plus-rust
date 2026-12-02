use laravel::model::model;
use laravel::time::{Timestamp, civil};
use serde::Serialize;
use serde_json::Value;

#[model(table = "user_profiles")]
pub struct UserProfile {
    #[key]
    pub user_id: i64,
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
    pub user_id: i64,
    #[default]
    pub show_online: bool,
    #[default]
    pub locale: String,
    pub notices_seen_at: Option<Timestamp>,
    pub settings: Option<Value>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, PartialEq, Serialize)]
pub struct PublicProfileDto {
    pub id: i64,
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
