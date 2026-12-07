use laravel::str::Uuid;
use std::collections::HashSet;

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::friends::BlockService;
use crate::modules::notifications::{Kind, Notice, notify};
use crate::modules::profile::ProfileService;

use super::asset_service;
use super::models::{MediaCommentDto, MediaCommentRecord};

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

pub async fn list_comments(asset_id: Uuid, viewer: Option<Uuid>) -> laravel::Result<Vec<MediaCommentDto>> {
    let (_asset, _is_public) = asset_service::visible_asset(asset_id, viewer).await?;

    let rows = db::table("media_comments")
        .filter(col("media_asset_id").eq(asset_id))
        .order_by(col("id").asc())
        .get::<MediaCommentRecord>()
        .await?;

    let hidden: HashSet<Uuid> = match viewer {
        Some(viewer_id) => BlockService::new().hidden_ids(viewer_id).await?.into_iter().collect(),
        None => HashSet::new(),
    };

    let visible: Vec<MediaCommentRecord> = rows
        .into_iter()
        .filter(|row| !hidden.contains(&row.author_id))
        .collect();

    let author_ids: Vec<Uuid> = visible.iter().map(|c| c.author_id).collect();
    let members = ProfileService::new().members_map(&author_ids).await?;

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

pub async fn add_comment(asset_id: Uuid, author: &User, body: &str) -> laravel::Result<MediaCommentDto> {
    let (asset, _is_public) = asset_service::visible_asset(asset_id, Some(author.id)).await?;

    let clean_body = body.trim();
    if clean_body.is_empty() || clean_body.chars().count() > 2000 {
        return Err(fail("body", "Nội dung bình luận phải từ 1 đến 2000 ký tự."));
    }

    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("media_comments")
        .insert(values! {
        id: id,
            media_asset_id: asset_id,
            author_id: author.id,
            body: clean_body,
            created_at: &now,
            updated_at: &now,
        })
        .await?;

    let row = db::table("media_comments")
        .filter(col("id").eq(id))
        .first::<MediaCommentRecord>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted media comment could not be loaded"))?;

    if let Some(owner) = User::find(asset.user_id).await? {
        let url = format!("/{}/album/{}", owner.username, asset.id);
        notify(Notice {
            to: owner.id,
            actor: author,
            kind: Kind::PhotoComment,
            url,
            subject: "",
            excerpt: clean_body,
        })
        .await;
    }

    let members = ProfileService::new().members_map(&[author.id]).await?;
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

pub async fn delete_comment(comment_id: Uuid, actor: &User) -> laravel::Result<()> {
    let comment = db::table("media_comments")
        .filter(col("id").eq(comment_id))
        .first::<MediaCommentRecord>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let owner_id: Uuid = db::table("media_assets")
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

/// Số bình luận của từng ảnh (chỉ ảnh có bình luận mới có mặt trong kết quả).
pub async fn counts_for_assets(ids: &[Uuid]) -> laravel::Result<std::collections::HashMap<Uuid, i64>> {
    #[derive(db::FromRow)]
    struct Row {
        media_asset_id: Uuid,
        total: i64,
    }
    if ids.is_empty() {
        return Ok(Default::default());
    }
    let rows = db::table("media_comments")
        .select(("media_asset_id", col("*").count().alias("total")))
        .filter(col("media_asset_id").is_in(ids.to_vec()))
        .group_by(["media_asset_id"])
        .get::<Row>()
        .await?;
    Ok(rows.into_iter().map(|r| (r.media_asset_id, r.total)).collect())
}
