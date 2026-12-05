use std::path::PathBuf;

use laravel::console::{Console, command};
use laravel::{Error, Result};

use crate::modules::blog::import::{self, Snapshot};

/// Import a PHP Blog snapshot into the current database, preserving record IDs.
#[command("blog:import")]
async fn import_blog_snapshot(
    /// JSON snapshot generated from the PHP database.
    snapshot: PathBuf,
    console: &mut Console,
) -> Result<()> {
    let bytes = tokio::fs::read(snapshot).await?;
    let snapshot: Snapshot = serde_json::from_slice(&bytes)
        .map_err(|error| Error::msg(format!("Invalid Blog snapshot: {error}")))?;
    let (blogs, folders, posts) = import::insert(snapshot).await?;
    console.success(format!("Imported {blogs} blog(s), {folders} folder(s), {posts} post(s)."));
    Ok(())
}

/// Đưa dữ liệu blog nhập từ bản PHP cũ về dạng chuẩn của schema mới: sơ đồ bố cục theo `layout::normalize_schema` (bản PHP lưu dạng khác),
/// module/giao diện còn thiếu được tạo, CSS riêng lọc lại bằng bộ lọc của bản Rust (kết quả lọc và mã băm của bản cũ không giữ).
/// Chạy lại nhiều lần được; `scripts/legacy/import.sh` gọi sau khi nhập.
#[command("legacy:normalize")]
async fn normalize_imported_blogs(console: &mut Console) -> Result<()> {
    use laravel::db::{self, col, values};

    use crate::modules::blog::models::Blog;
    use crate::modules::blog::portal_service;
    use crate::support::css_sanitizer::CssAstSanitizer;

    let blogs = Blog::query().order_by(Blog::id.asc()).get().await?;
    let (mut layouts, mut styles) = (0, 0);
    for blog in &blogs {
        let (fresh, theme, _modules) = portal_service::ensure_portal_for_blog(blog).await?;
        if blog.layout_schema != fresh.layout_schema {
            layouts += 1;
        }
        let raw = theme.raw_custom_css.clone().unwrap_or_default();
        let clean = CssAstSanitizer::for_app().sanitize(&raw, blog.id);
        if theme.sanitized_css.as_deref() != Some(clean.css.as_str()) || theme.css_hash.as_deref() != Some(clean.hash.as_str()) {
            let now = laravel::now();
            db::table("blog_themes")
                .filter(col("id").eq(theme.id))
                .update(values! { sanitized_css: Some(clean.css.as_str()), css_hash: Some(clean.hash.as_str()), updated_at: &now })
                .await?;
            styles += 1;
        }
    }
    console.success(format!("{} blog: chuẩn hóa {layouts} sơ đồ bố cục, lọc lại {styles} CSS riêng.", blogs.len()));
    Ok(())
}
