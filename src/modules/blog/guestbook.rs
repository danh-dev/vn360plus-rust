use laravel::str::Uuid;
use std::collections::HashSet;

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::friends::BlockService;
use crate::modules::notifications::{Kind, Notice, notify};
use crate::modules::profile::ProfileService;

use super::models::{Blog, GuestbookEntry, GuestbookEntryDto};
use super::service;

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

pub async fn list_entries(username: &str, viewer: Option<Uuid>) -> laravel::Result<Vec<GuestbookEntryDto>> {
    let (blog, owner) = service::resolve_blog(username).await?;
    let blocks = BlockService::new();

    if let Some(viewer_id) = viewer
        && owner.id != viewer_id
        && blocks.is_blocked_between(owner.id, viewer_id).await?
    {
        return Err(laravel::abort(404));
    }

    let hidden: HashSet<Uuid> = match viewer {
        Some(viewer_id) => blocks.hidden_ids(viewer_id).await?.into_iter().collect(),
        None => HashSet::new(),
    };

    let rows = db::table("guestbook_entries")
        .filter(col("blog_id").eq(blog.id))
        .order_by(col("id").desc())
        .limit(50)
        .get::<GuestbookEntry>()
        .await?;

    let visible: Vec<GuestbookEntry> = rows
        .into_iter()
        .filter(|entry| !hidden.contains(&entry.author_id))
        .filter(|entry| !entry.is_private || viewer == Some(blog.user_id) || viewer == Some(entry.author_id))
        .collect();

    let author_ids: Vec<Uuid> = visible.iter().map(|e| e.author_id).collect();
    let members = ProfileService::new().members_map(&author_ids).await?;

    Ok(visible
        .into_iter()
        .map(|row| GuestbookEntryDto {
            id: row.id,
            blog_id: row.blog_id,
            author_id: row.author_id,
            body: row.body,
            is_private: row.is_private,
            author: members.get(&row.author_id).cloned(),
            created_at: row.created_at,
            updated_at: row.updated_at,
        })
        .collect())
}

pub async fn add_entry(
    username: &str,
    author: &User,
    body: &str,
    is_private: bool,
) -> laravel::Result<GuestbookEntryDto> {
    let (blog, owner) = service::resolve_blog(username).await?;

    if owner.id != author.id && BlockService::new().is_blocked_between(owner.id, author.id).await? {
        return Err(laravel::abort_with(403, "Không thể ghi lưu bút cho người dùng này."));
    }

    let clean_body = body.trim();
    if clean_body.is_empty() || clean_body.chars().count() > 1000 {
        return Err(fail("body", "Lời nhắn lưu bút phải từ 1 đến 1000 ký tự."));
    }

    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("guestbook_entries")
        .insert(values! {
        id: id,
            blog_id: blog.id,
            author_id: author.id,
            body: clean_body,
            is_private: is_private,
            created_at: &now,
            updated_at: &now,
        })
        .await?;

    let row = db::table("guestbook_entries")
        .filter(col("id").eq(id))
        .first::<GuestbookEntry>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted guestbook entry could not be loaded"))?;

    let url = format!("/{}/guestbook", owner.username);
    notify(Notice {
        to: owner.id,
        actor: author,
        kind: Kind::Guestbook,
        url,
        subject: "",
        excerpt: clean_body,
    })
    .await;

    let members = ProfileService::new().members_map(&[author.id]).await?;
    Ok(GuestbookEntryDto {
        id: row.id,
        blog_id: row.blog_id,
        author_id: row.author_id,
        body: row.body,
        is_private: row.is_private,
        author: members.get(&author.id).cloned(),
        created_at: row.created_at,
        updated_at: row.updated_at,
    })
}

pub async fn delete_entry(entry_id: Uuid, actor: &User) -> laravel::Result<()> {
    let entry = db::table("guestbook_entries")
        .filter(col("id").eq(entry_id))
        .first::<GuestbookEntry>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let blog = Blog::find(entry.blog_id).await?.ok_or_else(|| laravel::abort(404))?;
    if entry.author_id != actor.id && blog.user_id != actor.id {
        return Err(laravel::abort(403));
    }

    db::table("guestbook_entries")
        .filter(col("id").eq(entry_id))
        .delete()
        .await?;

    Ok(())
}
