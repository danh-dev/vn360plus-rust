use laravel::str::Uuid;
use laravel::db;
use laravel::model::model;
use laravel::time::Timestamp;
use serde::Serialize;

use crate::modules::profile::MemberSummaryDto;

#[model(table = "blasts")]
pub struct Blast {
    pub id: Uuid,
    pub user_id: Uuid,
    pub content: String,
    #[default]
    pub icon: String,
    #[default]
    pub mood_type: String,
    pub link: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, db::FromRow)]
pub struct BlastReplyRecord {
    pub id: Uuid,
    pub blast_id: Uuid,
    pub author_id: Uuid,
    pub body: String,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct BlastOptionDto {
    pub key: &'static str,
    pub label: &'static str,
    pub symbol: &'static str,
}

#[derive(Debug, Clone, Serialize)]
pub struct BlastDto {
    pub id: Uuid,
    pub user_id: Uuid,
    pub content: String,
    pub icon: String,
    pub icon_symbol: &'static str,
    pub mood_type: String,
    pub mood_symbol: &'static str,
    pub link: Option<String>,
    pub reply_count: i64,
    pub author: Option<MemberSummaryDto>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct BlastReplyDto {
    pub id: Uuid,
    pub blast_id: Uuid,
    pub author_id: Uuid,
    pub body: String,
    pub author: Option<MemberSummaryDto>,
    pub can_delete: bool,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

#[derive(Debug, Clone, Serialize)]
pub struct BlastDetailDto {
    pub blast: BlastDto,
    pub replies: Vec<BlastReplyDto>,
    pub can_reply: bool,
}
