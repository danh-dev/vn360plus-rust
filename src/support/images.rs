use std::io::Cursor;

use image::imageops::FilterType;
use image::{ImageFormat, ImageReader};
use laravel::validation::InvalidInput;
use sha2::{Digest, Sha256};

pub const MAX_BYTES: usize = 5 * 1024 * 1024;
pub const MAX_ANIMATED_BYTES: usize = 2 * 1024 * 1024;
pub const MAX_PIXELS: u64 = 24_000_000;
pub const SIDE: u32 = 1920;
pub const AVATAR_SIDE: u32 = 512;

#[derive(Debug, Clone)]
pub struct StoredImage {
    pub path: String,
    pub mime: String,
    pub size: usize,
    pub width: u32,
    pub height: u32,
    pub sha256: String,
}

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

fn format_meta(format: ImageFormat) -> Option<(&'static str, &'static str)> {
    match format {
        ImageFormat::Jpeg => Some(("image/jpeg", "jpg")),
        ImageFormat::Png => Some(("image/png", "png")),
        ImageFormat::Gif => Some(("image/gif", "gif")),
        ImageFormat::WebP => Some(("image/webp", "webp")),
        _ => None,
    }
}

fn find_bytes(haystack: &[u8], needle: &[u8]) -> Option<usize> {
    haystack.windows(needle.len()).position(|w| w == needle)
}

fn is_animated(raw: &[u8], format: ImageFormat) -> bool {
    match format {
        ImageFormat::Gif => true,
        ImageFormat::WebP => {
            raw.len() > 20
                && &raw[0..4] == b"RIFF"
                && &raw[8..16] == b"WEBPVP8X"
                && (raw[20] & 2) != 0
        }
        ImageFormat::Png => find_bytes(raw, b"IDAT")
            .and_then(|idat| find_bytes(&raw[..idat], b"acTL"))
            .is_some(),
        _ => false,
    }
}

fn random_hex_24() -> String {
    let mut buf = [0u8; 12];
    getrandom::fill(&mut buf).expect("OS CSPRNG should supply 12 random bytes");
    hex::encode(buf)
}

pub async fn store_bytes(
    raw: &[u8],
    dir: &str,
    max_side: u32,
    field: &str,
    disk_name: &str,
) -> laravel::Result<StoredImage> {
    if raw.len() > MAX_BYTES {
        return Err(fail(field, format!("Ảnh tối đa {} MB.", MAX_BYTES / 1024 / 1024)));
    }

    let format = image::guess_format(raw)
        .map_err(|_| fail(field, "Tệp ảnh không hợp lệ (chỉ hỗ trợ PNG, JPEG, GIF, WebP)."))?;
    let (orig_mime, orig_ext) = format_meta(format)
        .ok_or_else(|| fail(field, "Tệp ảnh không hợp lệ (chỉ hỗ trợ PNG, JPEG, GIF, WebP)."))?;

    let (width, height) = ImageReader::with_format(Cursor::new(raw), format)
        .into_dimensions()
        .map_err(|_| fail(field, "Không đọc được kích thước ảnh."))?;

    if width < 1 || height < 1 {
        return Err(fail(field, "Kích thước ảnh không hợp lệ."));
    }
    if u64::from(width) * u64::from(height) > MAX_PIXELS {
        return Err(fail(
            field,
            format!("Ảnh quá lớn, tối đa {} triệu điểm ảnh.", MAX_PIXELS / 1_000_000),
        ));
    }

    let (output, mime, out_w, out_h, ext) = if is_animated(raw, format) {
        if raw.len() > MAX_ANIMATED_BYTES {
            return Err(fail(
                field,
                format!(
                    "Ảnh động tối đa {} MB.",
                    MAX_ANIMATED_BYTES / 1024 / 1024
                ),
            ));
        }
        (raw.to_vec(), orig_mime, width, height, orig_ext)
    } else {
        let decoded = image::load_from_memory_with_format(raw, format)
            .map_err(|_| fail(field, "Không đọc được nội dung ảnh."))?;
        let was_resized = width > max_side || height > max_side;
        let processed = if was_resized {
            decoded.resize(max_side, max_side, FilterType::Triangle)
        } else {
            decoded
        };
        let pw = processed.width();
        let ph = processed.height();

        let mut webp = Vec::new();
        let encoded_ok = processed
            .write_to(&mut Cursor::new(&mut webp), ImageFormat::WebP)
            .is_ok();

        if !encoded_ok
            || webp.is_empty()
            || (format != ImageFormat::Jpeg && !was_resized && webp.len() >= raw.len())
        {
            (raw.to_vec(), orig_mime, width, height, orig_ext)
        } else {
            (webp, "image/webp", pw, ph, "webp")
        }
    };

    let clean_dir = dir.trim_matches('/');
    let filename = format!("{}.{ext}", random_hex_24());
    let path = if clean_dir.is_empty() {
        filename
    } else {
        format!("{clean_dir}/{filename}")
    };

    let size = output.len();
    let sha256 = hex::encode(Sha256::digest(&output));

    laravel::storage::disk(disk_name)?
        .put(&path, output)
        .await?;

    Ok(StoredImage {
        path,
        mime: mime.to_owned(),
        size,
        width: out_w,
        height: out_h,
        sha256,
    })
}
