use laravel::str::Uuid;
use std::collections::HashSet;

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::friends::BlockService;
use crate::modules::notifications::{Kind, Notice, notify};
use crate::modules::profile::ProfileService;

use super::models::{Blog, CommentDto, CommentRecord};
use super::service;

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

pub async fn list_comments(post_id: Uuid, viewer: Option<Uuid>) -> laravel::Result<Vec<CommentDto>> {
    let (_blog, _post) = service::visible_post_by_id(post_id, viewer).await?;

    let rows = db::table("comments")
        .filter(col("post_id").eq(post_id) & col("deleted_at").is_null())
        .order_by(col("created_at").asc())
        .order_by(col("id").asc())
        .get::<CommentRecord>()
        .await?;

    let hidden: HashSet<Uuid> = match viewer {
        Some(viewer_id) => BlockService::new().hidden_ids(viewer_id).await?.into_iter().collect(),
        None => HashSet::new(),
    };

    let visible: Vec<CommentRecord> = rows
        .into_iter()
        .filter(|row| !hidden.contains(&row.author_id))
        .collect();

    let author_ids: Vec<Uuid> = visible.iter().map(|c| c.author_id).collect();
    let members = ProfileService::new().members_map(&author_ids).await?;

    Ok(visible
        .into_iter()
        .map(|row| CommentDto {
            id: row.id,
            post_id: row.post_id,
            parent_id: row.parent_id,
            author_id: row.author_id,
            body: row.body,
            author: members.get(&row.author_id).cloned(),
            created_at: row.created_at,
            updated_at: row.updated_at,
        })
        .collect())
}

pub async fn add_comment(
    post_id: Uuid,
    author: &User,
    body: &str,
    parent_id: Option<Uuid>,
) -> laravel::Result<CommentDto> {
    let (blog, post) = service::visible_post_by_id(post_id, Some(author.id)).await?;

    if !post.allow_comments && blog.user_id != author.id {
        return Err(laravel::abort_with(403, "Bài viết này đã tắt bình luận."));
    }

    let clean_body = body.trim();
    if clean_body.is_empty() || clean_body.chars().count() > 2000 {
        return Err(fail("body", "Nội dung bình luận phải từ 1 đến 2000 ký tự."));
    }

    // One-level threading: replying to a reply attaches under its root parent.
    let mut effective_parent_id = None;
    let mut replied_to = None;
    if let Some(pid) = parent_id
        && let Some(parent) = db::table("comments")
            .filter(col("id").eq(pid) & col("post_id").eq(post_id) & col("deleted_at").is_null())
            .first::<CommentRecord>()
            .await?
    {
        let blocks = BlockService::new();
        if !blocks.is_blocked_between(author.id, parent.author_id).await? {
            effective_parent_id = Some(parent.parent_id.unwrap_or(parent.id));
            replied_to = Some(parent.author_id);
        }
    }

    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("comments")
        .insert(values! {
        id: id,
            post_id: post_id,
            parent_id: effective_parent_id,
            author_id: author.id,
            body: clean_body,
            created_at: &now,
            updated_at: &now,
        })
        .await?;

    let row = db::table("comments")
        .filter(col("id").eq(id))
        .first::<CommentRecord>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted comment could not be loaded"))?;

    notify_comment(&blog, &post, author, replied_to, clean_body).await?;

    let members = ProfileService::new().members_map(&[author.id]).await?;
    Ok(CommentDto {
        id: row.id,
        post_id: row.post_id,
        parent_id: row.parent_id,
        author_id: row.author_id,
        body: row.body,
        author: members.get(&author.id).cloned(),
        created_at: row.created_at,
        updated_at: row.updated_at,
    })
}

/// Người được trả lời nhận «trả lời bình luận», chủ blog nhận «bình luận bài» (một người chỉ nhận một thông báo).
async fn notify_comment(
    blog: &Blog,
    post: &super::models::PostDetail,
    author: &User,
    replied_to: Option<Uuid>,
    body: &str,
) -> laravel::Result<()> {
    let Some(owner) = User::find(blog.user_id).await? else {
        return Ok(());
    };
    let url = format!("{}#comments", service::post_url(&owner, &post.slug));
    let notice = |to, kind| Notice {
        to,
        actor: author,
        kind,
        url: url.clone(),
        subject: &post.title,
        excerpt: body,
    };
    if let Some(to) = replied_to {
        notify(notice(to, Kind::CommentReply)).await;
    }
    if replied_to != Some(owner.id) {
        notify(notice(owner.id, Kind::PostComment)).await;
    }
    Ok(())
}

pub async fn delete_comment(comment_id: Uuid, actor: &User) -> laravel::Result<()> {
    let comment = db::table("comments")
        .filter(col("id").eq(comment_id) & col("deleted_at").is_null())
        .first::<CommentRecord>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let blog_id: Uuid = db::table("posts")
        .filter(col("id").eq(comment.post_id))
        .value("blog_id")
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    let blog = Blog::find(blog_id).await?.ok_or_else(|| laravel::abort(404))?;

    if comment.author_id != actor.id && blog.user_id != actor.id {
        return Err(laravel::abort(403));
    }

    let now = laravel::now();
    db::table("comments")
        .filter(col("id").eq(comment_id))
        .update(values! {
            deleted_at: &now,
            updated_at: &now,
        })
        .await?;

    Ok(())
}
