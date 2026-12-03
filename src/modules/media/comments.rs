use std::collections::HashSet;

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::friends::BlockService;
use crate::modules::profile::ProfileService;

use super::asset_service;
use super::models::{MediaCommentDto, MediaCommentRecord};

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

pub async fn list_comments(
    asset_id: i64,
    viewer: Option<i64>,
    origin: &str,
) -> laravel::Result<Vec<MediaCommentDto>> {
    let (_asset, _is_public) = asset_service::visible_asset(asset_id, viewer).await?;

    let rows = db::table("media_comments")
        .filter(col("media_asset_id").eq(asset_id))
        .order_by(col("id").asc())
        .get::<MediaCommentRecord>()
        .await?;

    let hidden: HashSet<i64> = match viewer {
        Some(viewer_id) => BlockService::new()
            .hidden_ids(viewer_id)
            .await?
            .into_iter()
            .collect(),
        None => HashSet::new(),
    };

    let visible: Vec<MediaCommentRecord> = rows
        .into_iter()
        .filter(|row| !hidden.contains(&row.author_id))
        .collect();

    let author_ids: Vec<i64> = visible.iter().map(|c| c.author_id).collect();
    let members = ProfileService::new().members_map(&author_ids, origin).await?;

    Ok(visible
        .into_iter()
        .map(|row| MediaCommentDto {
            id: row.id,
            media_asset_id: row.media_asset_id,
            author_id: row.author_id,
            body: row.body,
            author: members.get(&row.author_id).cloned(),
            created_at: row.created_at,
            updated_at: row.updated_at,
        })
        .collect())
}

pub async fn add_comment(
    asset_id: i64,
    author: &User,
    body: &str,
    origin: &str,
) -> laravel::Result<MediaCommentDto> {
    let (_asset, _is_public) = asset_service::visible_asset(asset_id, Some(author.id)).await?;

    let clean_body = body.trim();
    if clean_body.is_empty() || clean_body.chars().count() > 2000 {
        return Err(fail("body", "Nội dung bình luận phải từ 1 đến 2000 ký tự."));
    }

    let now = laravel::now();
    let id = db::table("media_comments")
        .insert_get_id(
            values! {
                media_asset_id: asset_id,
                author_id: author.id,
                body: clean_body,
                created_at: &now,
                updated_at: &now,
            },
            "id",
        )
        .await?;

    let row = db::table("media_comments")
        .filter(col("id").eq(id))
        .first::<MediaCommentRecord>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted media comment could not be loaded"))?;

    let members = ProfileService::new().members_map(&[author.id], origin).await?;
    Ok(MediaCommentDto {
        id: row.id,
        media_asset_id: row.media_asset_id,
        author_id: row.author_id,
        body: row.body,
        author: members.get(&author.id).cloned(),
        created_at: row.created_at,
        updated_at: row.updated_at,
    })
}

pub async fn delete_comment(comment_id: i64, actor: &User) -> laravel::Result<()> {
    let comment = db::table("media_comments")
        .filter(col("id").eq(comment_id))
        .first::<MediaCommentRecord>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let owner_id: i64 = db::table("media_assets")
        .filter(col("id").eq(comment.media_asset_id))
        .value("user_id")
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    if comment.author_id != actor.id && owner_id != actor.id {
        return Err(laravel::abort(403));
    }

    db::table("media_comments")
        .filter(col("id").eq(comment_id))
        .delete()
        .await?;

    Ok(())
}
