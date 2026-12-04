use laravel::str::Uuid;
use laravel::db;
use laravel::model::model;
use laravel::time::Timestamp;
use serde::Serialize;
use serde_json::Value;

use crate::modules::profile::MemberSummaryDto;

#[model(table = "blogs")]
pub struct Blog {
    pub id: Uuid,
    pub user_id: Uuid,
    pub slug: String,
    pub title: String,
    pub subtitle: Option<String>,
    #[default]
    pub posts_per_page: i32,
    #[default]
    pub pageview_count: i64,
    #[default]
    pub layout_preset: String,
    pub layout_schema: Option<Value>,
    pub active_theme_id: Option<Uuid>,
    pub audio_config: Option<Value>,
    pub signature: Option<String>,
    #[default]
    pub default_visibility: String,
    #[default]
    pub default_allow_comments: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model(table = "blog_themes")]
pub struct BlogTheme {
    pub id: Uuid,
    pub blog_id: Uuid,
    #[default]
    pub base_preset_id: String,
    pub design_tokens: Option<Value>,
    pub raw_custom_css: Option<String>,
    pub sanitized_css: Option<String>,
    pub css_hash: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct BlogModuleRecord {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub module_key: String,
    pub module_type: String,
    pub title: String,
    pub hide_title: bool,
    pub config: Option<Value>,
    pub is_visible: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct LayoutRevision {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub layout_preset: String,
    pub layout_schema: Value,
    pub created_at: Option<Timestamp>,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct FavoriteBlogDto {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub target_blog_id: Uuid,
    pub target_slug: String,
    pub target_title: String,
    pub target_username: String,
    pub note: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct BlogReportDto {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub blog_slug: String,
    pub blog_title: String,
    pub reporter_id: Option<Uuid>,
    pub reporter_username: Option<String>,
    pub reason: String,
    pub details: Option<String>,
    pub status: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct BlogThemeDto {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub base_preset_id: String,
    pub design_tokens: Value,
    pub raw_custom_css: String,
    pub sanitized_css: String,
    pub css_hash: String,
    pub theme_css_url: String,
}

#[derive(Debug, Clone, Serialize)]
pub struct BlogStatsDto {
    pub total_views: i64,
    pub today_views: i64,
    pub yesterday_views: i64,
    pub posts_count: i64,
    pub photos_count: i64,
}

#[derive(Debug, Clone, Serialize)]
pub struct PortalSnapshotDto {
    pub blog: Blog,
    pub owner: MemberSummaryDto,
    /// Ảnh bìa của chủ blog (`/storage/...`), rỗng nếu chưa có.
    pub header_image_url: String,
    pub theme: BlogThemeDto,
    pub layout_schema: Value,
    pub modules: Vec<BlogModuleRecord>,
    pub stats: BlogStatsDto,
    pub favorites: Vec<FavoriteBlogDto>,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct Folder {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub name: String,
    pub slug: String,
    pub description: Option<String>,
    pub sort_order: i32,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct Tag {
    pub id: Uuid,
    pub name: String,
    pub slug: String,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct PostSummary {
    pub id: Uuid,
    pub author_id: Uuid,
    pub folder_id: Option<Uuid>,
    pub title: String,
    pub slug: String,
    pub excerpt: String,
    pub visibility: String,
    pub mood: Option<String>,
    pub view_count: i64,
    pub is_highlighted: bool,
    pub published_at: Option<Timestamp>,
}

/// Thư mục kèm số bài người xem được thấy.
#[derive(Debug, Clone, Serialize)]
pub struct FolderCount {
    pub id: Uuid,
    pub name: String,
    pub slug: String,
    pub count: u64,
}

#[derive(Debug, Clone, db::FromRow, Serialize)]
pub struct PostDetail {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub author_id: Uuid,
    pub folder_id: Option<Uuid>,
    pub quoted_post_id: Option<Uuid>,
    pub title: String,
    pub slug: String,
    pub excerpt: String,
    pub visibility: String,
    pub mood: Option<String>,
    pub allow_comments: bool,
    pub is_highlighted: bool,
    pub published_at: Option<Timestamp>,
    pub content_html: String,
    pub content_blocks: Option<Value>,
}

#[derive(Serialize)]
pub struct LinkedPost {
    #[serde(flatten)]
    pub post: PostSummary,
    pub url: String,
}

#[derive(Debug, Clone, db::FromRow)]
pub struct CommentRecord {
    pub id: Uuid,
    pub post_id: Uuid,
    pub parent_id: Option<Uuid>,
    pub author_id: Uuid,
    pub body: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
    pub deleted_at: Option<Timestamp>,
}

#[derive(Debug, Clone, Serialize)]
pub struct CommentDto {
    pub id: Uuid,
    pub post_id: Uuid,
    pub parent_id: Option<Uuid>,
    pub author_id: Uuid,
    pub body: String,
    pub author: Option<MemberSummaryDto>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow)]
pub struct GuestbookEntry {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub author_id: Uuid,
    pub body: String,
    pub is_private: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct GuestbookEntryDto {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub author_id: Uuid,
    pub body: String,
    pub is_private: bool,
    pub author: Option<MemberSummaryDto>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
