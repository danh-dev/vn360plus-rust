use laravel::str::Uuid;
use std::collections::HashMap;

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::blog::models::Blog;
use crate::modules::blog::{service as blog_service, write_service as blog_write};
use crate::modules::friends::{BlockService, FriendService};
use crate::support::html;

use super::models::{MediaAlbum, MediaAlbumDto, MediaAsset, MediaAssetDto};

pub const VALID_VISIBILITIES: [&str; 5] = ["public", "friends", "family", "close", "private"];

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

fn validate_visibility(raw: Option<&str>) -> laravel::Result<String> {
    let vis = raw.unwrap_or("public").trim().to_ascii_lowercase();
    if !VALID_VISIBILITIES.contains(&vis.as_str()) {
        return Err(fail("visibility", "Quyền xem album không hợp lệ."));
    }
    Ok(vis)
}

fn clean_opt(raw: Option<&str>, max_chars: usize, field: &str) -> laravel::Result<Option<String>> {
    match raw.map(str::trim).filter(|s| !s.is_empty()) {
        Some(val) => {
            if val.chars().count() > max_chars {
                return Err(fail(field, format!("Tối đa {max_chars} ký tự.")));
            }
            Ok(Some(val.to_owned()))
        }
        None => Ok(None),
    }
}

pub async fn allowed_visibilities(
    owner_id: Uuid,
    viewer: Option<Uuid>,
) -> laravel::Result<Option<Vec<&'static str>>> {
    if viewer == Some(owner_id) {
        return Ok(None);
    }

    let mut audience = vec!["public"];
    if let Some(viewer_id) = viewer {
        let blocks = BlockService::new();
        if blocks.is_blocked_between(owner_id, viewer_id).await? {
            return Err(laravel::abort(404));
        }
        if FriendService::new().are_friends(owner_id, viewer_id).await? {
            audience.push("friends");
            match blocks.circle_of(owner_id, viewer_id).await?.as_deref() {
                Some("family") => audience.push("family"),
                Some("close") => audience.push("close"),
                _ => {}
            }
        }
    }

    Ok(Some(audience))
}

pub async fn can_view_visibility(
    owner_id: Uuid,
    visibility: &str,
    viewer: Option<Uuid>,
) -> laravel::Result<bool> {
    if viewer == Some(owner_id) {
        return Ok(true);
    }
    if let Some(viewer_id) = viewer
        && BlockService::new()
            .is_blocked_between(owner_id, viewer_id)
            .await?
    {
        return Ok(false);
    }

    let allowed = match allowed_visibilities(owner_id, viewer).await {
        Ok(Some(list)) => list,
        Ok(None) => return Ok(true),
        Err(_) => return Ok(false),
    };

    Ok(allowed.contains(&visibility))
}

async fn album_photo_counts(blog_id: Uuid) -> laravel::Result<HashMap<Uuid, i64>> {
    let rows = db::table("media_assets")
        .select(("album_id", col("*").count().alias("total")))
        .filter(col("blog_id").eq(blog_id) & col("album_id").is_not_null())
        .group_by(["album_id"])
        .get::<(Uuid, i64)>()
        .await?;

    Ok(rows.into_iter().collect())
}

fn to_dto(album: MediaAlbum, photo_count: i64) -> MediaAlbumDto {
    MediaAlbumDto {
        id: album.id,
        blog_id: album.blog_id,
        name: album.name,
        slug: album.slug,
        category: album.category,
        description: album.description,
        visibility: album.visibility,
        sort_order: album.sort_order,
        photo_count,
        created_at: album.created_at,
        updated_at: album.updated_at,
    }
}

pub async fn list_owner_albums(user: &User) -> laravel::Result<Vec<MediaAlbumDto>> {
    let blog = blog_write::ensure_blog_for_user(user).await?;
    let albums = MediaAlbum::query()
        .filter(MediaAlbum::blog_id.eq(blog.id))
        .order_by(MediaAlbum::sort_order.asc())
        .order_by(MediaAlbum::name.asc())
        .order_by(MediaAlbum::id.asc())
        .get()
        .await?;
    let counts = album_photo_counts(blog.id).await?;

    Ok(albums
        .into_iter()
        .map(|album| {
            let count = counts.get(&album.id).copied().unwrap_or(0);
            to_dto(album, count)
        })
        .collect())
}

pub async fn create_album(
    user: &User,
    name: &str,
    category: Option<&str>,
    description: Option<&str>,
    visibility: Option<&str>,
    sort_order: Option<i32>,
) -> laravel::Result<MediaAlbumDto> {
    let blog = blog_write::ensure_blog_for_user(user).await?;

    let clean_name = name.trim();
    if clean_name.is_empty() || clean_name.chars().count() > 80 {
        return Err(fail("name", "Tên album phải từ 1 đến 80 ký tự."));
    }

    let vis = validate_visibility(visibility)?;
    let clean_category = clean_opt(category, 60, "category")?;
    let clean_description = clean_opt(description, 255, "description")?;
    let slug = html::slugify(clean_name, 96, "album");

    let clash = MediaAlbum::query()
        .filter(MediaAlbum::blog_id.eq(blog.id) & MediaAlbum::slug.eq(&slug))
        .exists()
        .await?;
    if clash {
        return Err(fail("name", format!("Đã có album tương tự “{clean_name}”.")));
    }

    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("media_albums")
        .insert(
            values! {
            id: id,
                blog_id: blog.id,
                name: clean_name,
                slug: &slug,
                category: clean_category.as_deref(),
                description: clean_description.as_deref(),
                visibility: &vis,
                sort_order: sort_order.unwrap_or(0),
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    let album = MediaAlbum::find_or_fail(id).await?;
    Ok(to_dto(album, 0))
}

pub async fn update_album(
    user: &User,
    album_id: Uuid,
    name: &str,
    category: Option<&str>,
    description: Option<&str>,
    visibility: Option<&str>,
    sort_order: Option<i32>,
) -> laravel::Result<MediaAlbumDto> {
    let blog = blog_write::ensure_blog_for_user(user).await?;
    let existing = MediaAlbum::query()
        .filter(MediaAlbum::id.eq(album_id) & MediaAlbum::blog_id.eq(blog.id))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let clean_name = name.trim();
    if clean_name.is_empty() || clean_name.chars().count() > 80 {
        return Err(fail("name", "Tên album phải từ 1 đến 80 ký tự."));
    }

    let vis = match visibility {
        Some(v) => validate_visibility(Some(v))?,
        None => existing.visibility.clone(),
    };
    let clean_category = match category {
        Some(_) => clean_opt(category, 60, "category")?,
        None => existing.category.clone(),
    };
    let clean_description = match description {
        Some(_) => clean_opt(description, 255, "description")?,
        None => existing.description.clone(),
    };
    let slug = html::slugify(clean_name, 96, "album");

    let clash = MediaAlbum::query()
        .filter(
            MediaAlbum::blog_id.eq(blog.id)
                & MediaAlbum::slug.eq(&slug)
                & MediaAlbum::id.ne(existing.id),
        )
        .exists()
        .await?;
    if clash {
        return Err(fail("name", format!("Đã có album tương tự “{clean_name}”.")));
    }

    let now = laravel::now();
    db::table("media_albums")
        .filter(col("id").eq(existing.id))
        .update(values! {
            name: clean_name,
            slug: &slug,
            category: clean_category.as_deref(),
            description: clean_description.as_deref(),
            visibility: &vis,
            sort_order: sort_order.unwrap_or(existing.sort_order),
            updated_at: &now,
        })
        .await?;

    let updated = MediaAlbum::find_or_fail(existing.id).await?;
    let count = MediaAsset::query()
        .filter(MediaAsset::album_id.eq(updated.id))
        .count()
        .await? as i64;
    Ok(to_dto(updated, count))
}

pub async fn delete_album(user: &User, album_id: Uuid) -> laravel::Result<()> {
    let blog = blog_write::ensure_blog_for_user(user).await?;
    let existing = MediaAlbum::query()
        .filter(MediaAlbum::id.eq(album_id) & MediaAlbum::blog_id.eq(blog.id))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let has_assets = MediaAsset::query()
        .filter(MediaAsset::album_id.eq(existing.id))
        .exists()
        .await?;
    if has_assets {
        return Err(fail("album", "Album còn ảnh nên chưa xóa được."));
    }

    db::table("media_albums")
        .filter(col("id").eq(existing.id))
        .delete()
        .await?;

    Ok(())
}

pub async fn list_public_albums(
    slug_or_username: &str,
    viewer: Option<Uuid>,
) -> laravel::Result<(Blog, User, Vec<MediaAlbumDto>)> {
    let (blog, owner) = blog_service::resolve_blog(slug_or_username).await?;
    let allowed = allowed_visibilities(blog.user_id, viewer).await?;

    let mut query = MediaAlbum::query().filter(MediaAlbum::blog_id.eq(blog.id));
    if let Some(vis_list) = allowed {
        query = query.filter(MediaAlbum::visibility.is_in(vis_list));
    }

    let albums = query
        .order_by(MediaAlbum::sort_order.asc())
        .order_by(MediaAlbum::name.asc())
        .order_by(MediaAlbum::id.asc())
        .get()
        .await?;
    let counts = album_photo_counts(blog.id).await?;

    let dtos = albums
        .into_iter()
        .map(|album| {
            let count = counts.get(&album.id).copied().unwrap_or(0);
            to_dto(album, count)
        })
        .collect();

    Ok((blog, owner, dtos))
}

pub async fn show_public_album(
    slug_or_username: &str,
    album_slug: &str,
    viewer: Option<Uuid>,
    origin: &str,
) -> laravel::Result<(MediaAlbumDto, Vec<MediaAssetDto>)> {
    let (blog, _owner) = blog_service::resolve_blog(slug_or_username).await?;
    let allowed = allowed_visibilities(blog.user_id, viewer).await?;
    let clean_slug = album_slug.trim().to_ascii_lowercase();

    let mut query = MediaAlbum::query()
        .filter(MediaAlbum::blog_id.eq(blog.id) & MediaAlbum::slug.eq(&clean_slug));
    if let Some(vis_list) = allowed {
        query = query.filter(MediaAlbum::visibility.is_in(vis_list));
    }

    let album = query.first().await?.ok_or_else(|| laravel::abort(404))?;
    let assets = MediaAsset::query()
        .filter(MediaAsset::album_id.eq(album.id))
        .order_by(MediaAsset::id.desc())
        .get()
        .await?;

    let asset_dtos: Vec<MediaAssetDto> = assets.iter().map(|asset| asset.to_dto(origin)).collect();
    let count = asset_dtos.len() as i64;
    Ok((to_dto(album, count), asset_dtos))
}
