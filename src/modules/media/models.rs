use laravel::str::Uuid;
use laravel::db;
use laravel::model::model;
use laravel::time::Timestamp;
use serde::Serialize;

use crate::modules::profile::MemberSummaryDto;

#[model(table = "media_albums")]
pub struct MediaAlbum {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub name: String,
    pub slug: String,
    pub category: Option<String>,
    pub description: Option<String>,
    #[default]
    pub visibility: String,
    #[default]
    pub sort_order: i32,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[model(table = "media_assets")]
pub struct MediaAsset {
    pub id: Uuid,
    pub user_id: Uuid,
    pub blog_id: Option<Uuid>,
    pub album_id: Option<Uuid>,
    #[default]
    pub kind: String,
    #[default]
    pub disk: String,
    pub path: String,
    pub original_name: String,
    pub mime_type: String,
    pub size_bytes: i64,
    pub width: Option<i32>,
    pub height: Option<i32>,
    pub sha256: Option<String>,
    pub caption: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

impl MediaAsset {
    pub const DISK: &'static str = "local";
    pub const KIND_PHOTO: &'static str = "photo";
    pub const KIND_IMAGE: &'static str = "image";
    pub const KIND_AUDIO: &'static str = "audio";
    pub const KIND_CURSOR: &'static str = "cursor";

    pub fn to_dto(&self, origin: &str) -> MediaAssetDto {
        let base = origin.trim_end_matches('/');
        MediaAssetDto {
            id: self.id,
            user_id: self.user_id,
            blog_id: self.blog_id,
            album_id: self.album_id,
            kind: self.kind.clone(),
            original_name: self.original_name.clone(),
            mime_type: self.mime_type.clone(),
            size_bytes: self.size_bytes,
            width: self.width,
            height: self.height,
            caption: self.caption.clone(),
            url: format!("{base}/api/media/assets/{}/file", self.id),
            created_at: self.created_at,
            updated_at: self.updated_at,
        }
    }
}

#[derive(Debug, Clone, Serialize)]
pub struct MediaAlbumDto {
    pub id: Uuid,
    pub blog_id: Uuid,
    pub name: String,
    pub slug: String,
    pub category: Option<String>,
    pub description: Option<String>,
    pub visibility: String,
    pub sort_order: i32,
    pub photo_count: i64,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct MediaAssetDto {
    pub id: Uuid,
    pub user_id: Uuid,
    pub blog_id: Option<Uuid>,
    pub album_id: Option<Uuid>,
    pub kind: String,
    pub original_name: String,
    pub mime_type: String,
    pub size_bytes: i64,
    pub width: Option<i32>,
    pub height: Option<i32>,
    pub caption: Option<String>,
    pub url: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow)]
pub struct MediaCommentRecord {
    pub id: Uuid,
    pub media_asset_id: Uuid,
    pub author_id: Uuid,
    pub body: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct MediaCommentDto {
    pub id: Uuid,
    pub media_asset_id: Uuid,
    pub author_id: Uuid,
    pub body: String,
    pub author: Option<MemberSummaryDto>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}
