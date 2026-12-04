use laravel::str::Uuid;
use std::io::Cursor;

use image::{ImageFormat, ImageReader};
use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;
use sha2::{Digest, Sha256};

use crate::models::User;
use crate::modules::blog::write_service as blog_write;
use crate::modules::friends::BlockService;
use crate::support::images;

use super::album_service;
use super::models::{MediaAlbum, MediaAsset, MediaAssetDto};

const MAX_CURSOR_BYTES: usize = 512 * 1024;
const MAX_AUDIO_BYTES: usize = 15 * 1024 * 1024;

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

fn random_hex_24() -> String {
    let mut buf = [0u8; 12];
    getrandom::fill(&mut buf).expect("OS CSPRNG should supply 12 random bytes");
    hex::encode(buf)
}

fn detect_audio_format(raw: &[u8]) -> Option<(&'static str, &'static str)> {
    if raw.len() >= 12 && &raw[0..4] == b"RIFF" && &raw[8..12] == b"WAVE" {
        return Some(("audio/wav", "wav"));
    }
    if raw.starts_with(b"OggS") {
        return Some(("audio/ogg", "ogg"));
    }
    if raw.starts_with(b"ID3") || (raw.len() >= 2 && raw[0] == 0xFF && (raw[1] & 0xE0) == 0xE0) {
        return Some(("audio/mpeg", "mp3"));
    }
    if raw.len() >= 12 && &raw[4..8] == b"ftyp" {
        return Some(("audio/mp4", "m4a"));
    }
    None
}

fn cursor_format_meta(format: ImageFormat) -> Option<(&'static str, &'static str)> {
    match format {
        ImageFormat::Png => Some(("image/png", "png")),
        ImageFormat::Jpeg => Some(("image/jpeg", "jpg")),
        ImageFormat::Gif => Some(("image/gif", "gif")),
        ImageFormat::WebP => Some(("image/webp", "webp")),
        _ => None,
    }
}

struct StoredBinary {
    path: String,
    mime: String,
    size: i64,
    width: Option<i32>,
    height: Option<i32>,
    sha256: String,
}

async fn store_cursor_bytes(user_id: Uuid, raw: &[u8]) -> laravel::Result<StoredBinary> {
    if raw.len() > MAX_CURSOR_BYTES {
        return Err(fail("file", "Ảnh con trỏ chuột tối đa 512 KB."));
    }
    let format = image::guess_format(raw)
        .map_err(|_| fail("file", "Ảnh con trỏ chuột không hợp lệ (PNG, JPEG, GIF, WebP)."))?;
    let (mime, ext) = cursor_format_meta(format)
        .ok_or_else(|| fail("file", "Ảnh con trỏ chuột không hợp lệ (PNG, JPEG, GIF, WebP)."))?;

    let (width, height) = ImageReader::with_format(Cursor::new(raw), format)
        .into_dimensions()
        .map_err(|_| fail("file", "Không đọc được kích thước ảnh con trỏ."))?;

    if width < 1 || height < 1 || width > 32 || height > 32 {
        return Err(fail(
            "file",
            "Ảnh con trỏ chuột tùy biến phải có kích thước tối đa 32×32 pixel.",
        ));
    }

    let path = format!("media/{user_id}/{}.{ext}", random_hex_24());
    let sha256 = hex::encode(Sha256::digest(raw));
    let size = raw.len() as i64;

    laravel::storage::disk(MediaAsset::DISK)?
        .put(&path, raw.to_vec())
        .await?;

    Ok(StoredBinary {
        path,
        mime: mime.to_owned(),
        size,
        width: Some(width as i32),
        height: Some(height as i32),
        sha256,
    })
}

async fn store_audio_bytes(user_id: Uuid, raw: &[u8]) -> laravel::Result<StoredBinary> {
    if raw.is_empty() || raw.len() > MAX_AUDIO_BYTES {
        return Err(fail("file", "Tệp âm thanh tối đa 15 MB."));
    }
    let (mime, ext) = detect_audio_format(raw).ok_or_else(|| {
        fail(
            "file",
            "Tệp âm thanh không hợp lệ theo chữ ký nhị phân (hỗ trợ MP3, OGG, WAV, M4A).",
        )
    })?;

    let path = format!("media/{user_id}/{}.{ext}", random_hex_24());
    let sha256 = hex::encode(Sha256::digest(raw));
    let size = raw.len() as i64;

    laravel::storage::disk(MediaAsset::DISK)?
        .put(&path, raw.to_vec())
        .await?;

    Ok(StoredBinary {
        path,
        mime: mime.to_owned(),
        size,
        width: None,
        height: None,
        sha256,
    })
}

pub async fn upload_asset(
    user: &User,
    raw_bytes: &[u8],
    original_name: &str,
    kind: Option<&str>,
    album_id: Option<Uuid>,
    caption: Option<&str>,
    origin: &str,
) -> laravel::Result<MediaAssetDto> {
    if raw_bytes.is_empty() {
        return Err(fail("file", "Vui lòng chọn tệp tải lên."));
    }

    let blog = blog_write::ensure_blog_for_user(user).await?;

    let resolved_kind = match kind.map(str::trim).filter(|s| !s.is_empty()) {
        Some(k) => k.to_ascii_lowercase(),
        None if album_id.is_some() => MediaAsset::KIND_PHOTO.to_owned(),
        None => MediaAsset::KIND_IMAGE.to_owned(),
    };
    if !matches!(
        resolved_kind.as_str(),
        MediaAsset::KIND_PHOTO
            | MediaAsset::KIND_IMAGE
            | MediaAsset::KIND_AUDIO
            | MediaAsset::KIND_CURSOR
    ) {
        return Err(fail("kind", "Loại tệp đa phương tiện không hợp lệ."));
    }

    if let Some(aid) = album_id {
        if matches!(
            resolved_kind.as_str(),
            MediaAsset::KIND_AUDIO | MediaAsset::KIND_CURSOR
        ) {
            return Err(fail("album_id", "Chỉ có thể thêm ảnh vào album."));
        }
        let exists = MediaAlbum::query()
            .filter(MediaAlbum::id.eq(aid) & MediaAlbum::blog_id.eq(blog.id))
            .exists()
            .await?;
        if !exists {
            return Err(fail("album_id", "Album không thuộc blog của bạn."));
        }
    }

    let clean_caption = match caption.map(str::trim).filter(|s| !s.is_empty()) {
        Some(c) => {
            if c.chars().count() > 255 {
                return Err(fail("caption", "Chú thích tối đa 255 ký tự."));
            }
            Some(c.to_owned())
        }
        None => None,
    };

    let clean_name: String = {
        let trimmed = original_name.trim();
        let fallback = if trimmed.is_empty() { "upload" } else { trimmed };
        fallback.chars().take(250).collect()
    };

    let dir = format!("media/{}", user.id);
    let stored = match resolved_kind.as_str() {
        MediaAsset::KIND_CURSOR => store_cursor_bytes(user.id, raw_bytes).await?,
        MediaAsset::KIND_AUDIO => store_audio_bytes(user.id, raw_bytes).await?,
        _ => {
            let img =
                images::store_bytes(raw_bytes, &dir, images::SIDE, "file", MediaAsset::DISK).await?;
            StoredBinary {
                path: img.path,
                mime: img.mime,
                size: img.size as i64,
                width: Some(img.width as i32),
                height: Some(img.height as i32),
                sha256: img.sha256,
            }
        }
    };

    let now = laravel::now();
    let id = laravel::str::uuid7();
    let inserted = db::table("media_assets")
        .insert(
            values! {
            id: id,
                user_id: user.id,
                blog_id: Some(blog.id),
                album_id: album_id,
                kind: &resolved_kind,
                disk: MediaAsset::DISK,
                path: &stored.path,
                original_name: &clean_name,
                mime_type: &stored.mime,
                size_bytes: stored.size,
                width: stored.width,
                height: stored.height,
                sha256: Some(stored.sha256.as_str()),
                caption: clean_caption.as_deref(),
                created_at: &now,
                updated_at: &now,
            },
        )
        .await;

    match inserted {
        Ok(_) => {}
        Err(err) => {
            let _ = laravel::storage::disk(MediaAsset::DISK)?
                .delete(&stored.path)
                .await;
            return Err(err);
        }
    };

    let asset = MediaAsset::find_or_fail(id).await?;
    Ok(asset.to_dto(origin))
}

pub async fn list_owner_assets(
    user: &User,
    album_id: Option<Uuid>,
    kind: Option<&str>,
    origin: &str,
) -> laravel::Result<Vec<MediaAssetDto>> {
    let mut query = MediaAsset::query().filter(MediaAsset::user_id.eq(user.id));

    if let Some(aid) = album_id {
        query = query.filter(MediaAsset::album_id.eq(aid));
    }
    if let Some(k) = kind.map(str::trim).filter(|s| !s.is_empty()) {
        query = query.filter(MediaAsset::kind.eq(&k.to_ascii_lowercase()));
    }

    let rows = query.order_by(MediaAsset::id.desc()).get().await?;
    Ok(rows.into_iter().map(|row| row.to_dto(origin)).collect())
}

pub async fn visible_asset(asset_id: Uuid, viewer: Option<Uuid>) -> laravel::Result<(MediaAsset, bool)> {
    let asset = MediaAsset::find(asset_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let album_vis = match asset.album_id {
        Some(aid) => {
            let album = MediaAlbum::find(aid)
                .await?
                .ok_or_else(|| laravel::abort(404))?;
            Some(album.visibility)
        }
        None => None,
    };
    let is_public = album_vis.as_deref().unwrap_or("public") == "public";

    if viewer == Some(asset.user_id) {
        return Ok((asset, is_public));
    }

    if let Some(viewer_id) = viewer
        && BlockService::new()
            .is_blocked_between(asset.user_id, viewer_id)
            .await?
    {
        return Err(laravel::abort(404));
    }

    if let Some(visibility) = album_vis.as_deref()
        && !album_service::can_view_visibility(asset.user_id, visibility, viewer).await?
    {
        return Err(laravel::abort(404));
    }

    Ok((asset, is_public))
}

pub async fn update_asset(
    user: &User,
    asset_id: Uuid,
    caption: Option<Option<String>>,
    album_id: Option<Option<Uuid>>,
    origin: &str,
) -> laravel::Result<MediaAssetDto> {
    let asset = MediaAsset::query()
        .filter(MediaAsset::id.eq(asset_id) & MediaAsset::user_id.eq(user.id))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let mut next_blog_id = asset.blog_id;
    let mut next_album_id = asset.album_id;
    if let Some(target_album) = album_id {
        match target_album {
            Some(aid) => {
                if matches!(
                    asset.kind.as_str(),
                    MediaAsset::KIND_AUDIO | MediaAsset::KIND_CURSOR
                ) {
                    return Err(fail("album_id", "Chỉ có thể thêm ảnh vào album."));
                }
                let blog = blog_write::ensure_blog_for_user(user).await?;
                let exists = MediaAlbum::query()
                    .filter(MediaAlbum::id.eq(aid) & MediaAlbum::blog_id.eq(blog.id))
                    .exists()
                    .await?;
                if !exists {
                    return Err(fail("album_id", "Album không thuộc blog của bạn."));
                }
                next_blog_id = Some(blog.id);
                next_album_id = Some(aid);
            }
            None => {
                next_album_id = None;
            }
        }
    }

    let next_caption = match caption {
        None => asset.caption.clone(),
        Some(raw) => match raw.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
            Some(c) => {
                if c.chars().count() > 255 {
                    return Err(fail("caption", "Chú thích tối đa 255 ký tự."));
                }
                Some(c.to_owned())
            }
            None => None,
        },
    };

    let now = laravel::now();
    db::table("media_assets")
        .filter(col("id").eq(asset.id))
        .update(values! {
            blog_id: next_blog_id,
            album_id: next_album_id,
            caption: next_caption.as_deref(),
            updated_at: &now,
        })
        .await?;

    let updated = MediaAsset::find_or_fail(asset.id).await?;
    Ok(updated.to_dto(origin))
}

pub async fn delete_asset(user: &User, asset_id: Uuid) -> laravel::Result<()> {
    let asset = MediaAsset::query()
        .filter(MediaAsset::id.eq(asset_id) & MediaAsset::user_id.eq(user.id))
        .first()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    db::table("media_assets")
        .filter(col("id").eq(asset.id))
        .delete()
        .await?;

    let _ = laravel::storage::disk(&asset.disk)?
        .delete(&asset.path)
        .await;

    Ok(())
}

pub async fn read_asset_bytes(
    asset_id: Uuid,
    viewer: Option<Uuid>,
) -> laravel::Result<(MediaAsset, bool, Vec<u8>)> {
    let (asset, is_public) = visible_asset(asset_id, viewer).await?;
    let bytes = laravel::storage::disk(&asset.disk)?
        .get(&asset.path)
        .await?;
    Ok((asset, is_public, bytes.to_vec()))
}
