use laravel::str::Uuid;
use std::collections::HashSet;
use std::sync::LazyLock;

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;
use regex::Regex;
use serde_json::{Map, Value, json};

use crate::models::User;
use crate::modules::friends::BlockService;
use crate::modules::media::album_service;
use crate::modules::profile::ProfileService;
use crate::support::css_sanitizer::{CssAstSanitizer, SanitizedCss};
use crate::support::html;

use super::layout::{self, DEFAULT_MODULES};
use super::models::{
    Blog, BlogModuleRecord, BlogReportDto, BlogStatsDto, BlogTheme, BlogThemeDto, FavoriteBlogDto,
    LayoutRevision, PortalSnapshotDto,
};
use super::{service as blog_service, write_service as blog_write};

const MAX_LAYOUT_REVISIONS: usize = 20;
const MAX_CUSTOM_MODULES: usize = 10;

static HEX_COLOR_RE: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"(?i)^#[0-9a-f]{3,8}$").expect("regex"));
static RGB_COLOR_RE: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(r"(?i)^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}(?:\s*,\s*(?:0?\.\d+|1(?:\.0+)?|0))?\s*\)$")
        .expect("regex")
});
static BLUR_PX_RE: LazyLock<Regex> = LazyLock::new(|| Regex::new(r"^\d{1,2}px$").expect("regex"));

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

pub fn default_tokens_for_theme(preset_id: &str) -> Map<String, Value> {
    let base = match preset_id.trim() {
        "plus-purple" => [
            ("blog_bg_color", "#f5effa"),
            ("module_surface_bg", "rgba(255, 255, 255, 0.96)"),
            ("module_backdrop_blur", "2px"),
            ("module_title_color", "#ede4f7"),
            ("module_title_text_color", "#5b21b6"),
            ("blog_text_color", "#1f2937"),
            ("blog_link_color", "#6d28d9"),
            ("blog_border_color", "#d6c6eb"),
        ],
        "hong" => [
            ("blog_bg_color", "#fdf2f6"),
            ("module_surface_bg", "rgba(255, 255, 255, 0.95)"),
            ("module_backdrop_blur", "4px"),
            ("module_title_color", "#fce7f3"),
            ("module_title_text_color", "#9d174d"),
            ("blog_text_color", "#3f1d2b"),
            ("blog_link_color", "#be185d"),
            ("blog_border_color", "#f4c7d8"),
        ],
        "xanh-la" => [
            ("blog_bg_color", "#eef8f0"),
            ("module_surface_bg", "rgba(255, 255, 255, 0.95)"),
            ("module_backdrop_blur", "2px"),
            ("module_title_color", "#dcfce7"),
            ("module_title_text_color", "#166534"),
            ("blog_text_color", "#1a2e22"),
            ("blog_link_color", "#15803d"),
            ("blog_border_color", "#b7e4c7"),
        ],
        "dem" => [
            ("blog_bg_color", "#0f172a"),
            ("module_surface_bg", "rgba(30, 41, 59, 0.92)"),
            ("module_backdrop_blur", "6px"),
            ("module_title_color", "#334155"),
            ("module_title_text_color", "#f8fafc"),
            ("blog_text_color", "#e2e8f0"),
            ("blog_link_color", "#7dd3fc"),
            ("blog_border_color", "#475569"),
        ],
        "hoang-hon" => [
            ("blog_bg_color", "#fff4ea"),
            ("module_surface_bg", "rgba(255, 250, 245, 0.90)"),
            ("module_backdrop_blur", "8px"),
            ("module_title_color", "#ffedd5"),
            ("module_title_text_color", "#9a3412"),
            ("blog_text_color", "#431407"),
            ("blog_link_color", "#c2410c"),
            ("blog_border_color", "#fed7aa"),
        ],
        "bien" => [
            ("blog_bg_color", "#e6f6fc"),
            ("module_surface_bg", "rgba(255, 255, 255, 0.90)"),
            ("module_backdrop_blur", "8px"),
            ("module_title_color", "#cffafe"),
            ("module_title_text_color", "#0e7490"),
            ("blog_text_color", "#083344"),
            ("blog_link_color", "#0284c7"),
            ("blog_border_color", "#a5f3fc"),
        ],
        "mua-sai-gon" => [
            ("blog_bg_color", "#e5ebf2"),
            ("module_surface_bg", "rgba(255, 255, 255, 0.88)"),
            ("module_backdrop_blur", "6px"),
            ("module_title_color", "#cbd5e1"),
            ("module_title_text_color", "#1e293b"),
            ("blog_text_color", "#1e293b"),
            ("blog_link_color", "#334155"),
            ("blog_border_color", "#94a3b8"),
        ],
        "ha-noi-thu" => [
            ("blog_bg_color", "#faf3e3"),
            ("module_surface_bg", "rgba(255, 252, 245, 0.94)"),
            ("module_backdrop_blur", "2px"),
            ("module_title_color", "#f5e1b9"),
            ("module_title_text_color", "#78350f"),
            ("blog_text_color", "#451a03"),
            ("blog_link_color", "#b45309"),
            ("blog_border_color", "#e5c88c"),
        ],
        "ca-phe-sua" => [
            ("blog_bg_color", "#f3ece4"),
            ("module_surface_bg", "rgba(255, 251, 247, 0.95)"),
            ("module_backdrop_blur", "2px"),
            ("module_title_color", "#dfd0be"),
            ("module_title_text_color", "#4a2c18"),
            ("blog_text_color", "#3e2723"),
            ("blog_link_color", "#795548"),
            ("blog_border_color", "#ccb6a1"),
        ],
        _ => [
            ("blog_bg_color", "#ffffff"),
            ("module_surface_bg", "#ffffff"),
            ("module_backdrop_blur", "0px"),
            ("module_title_color", "#ffffff"),
            ("module_title_text_color", "#666666"),
            ("blog_text_color", "#555555"),
            ("blog_link_color", "#0000bb"),
            ("blog_border_color", "#cccccc"),
        ],
    };

    base.into_iter()
        .map(|(k, v)| (k.to_owned(), json!(v)))
        .collect()
}

pub fn normalize_preset_id(raw: Option<&str>) -> &'static str {
    match raw.map(str::trim).unwrap_or("classic") {
        "plus-purple" => "plus-purple",
        "hong" => "hong",
        "xanh-la" => "xanh-la",
        "dem" => "dem",
        "hoang-hon" => "hoang-hon",
        "bien" => "bien",
        "mua-sai-gon" => "mua-sai-gon",
        "ha-noi-thu" => "ha-noi-thu",
        "ca-phe-sua" => "ca-phe-sua",
        _ => "classic",
    }
}

fn cursor_css_for(key: &str, custom_url: Option<&str>) -> String {
    match key {
        "pointer" => "pointer".to_owned(),
        "crosshair" => "crosshair".to_owned(),
        "sparkle" => r#"url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Cpath fill='%238b5cf6' stroke='%23ffffff' stroke-width='1.2' d='M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6z'/%3E%3C/svg%3E") 12 12, auto"#.to_owned(),
        "heart" => r#"url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='22' viewBox='0 0 24 24'%3E%3Cpath fill='%23ec4899' stroke='%23ffffff' stroke-width='1.2' d='M12 21s-7-4.5-9.2-9C1.1 8.5 3.3 4.5 7 4.5c2.2 0 4 1.3 5 3 1-1.7 2.8-3 5-3 3.7 0 5.9 4 4.2 7.5C19 16.5 12 21 12 21z'/%3E%3C/svg%3E") 4 4, auto"#.to_owned(),
        "custom" => {
            if let Some(url) = custom_url
                && is_internal_media_url(url)
            {
                let clean = url.replace(['"', ')', '(', '\''], "");
                return format!(r#"url("{clean}") 4 4, auto"#);
            }
            "auto".to_owned()
        }
        _ => "auto".to_owned(),
    }
}

fn is_internal_media_url(url: &str) -> bool {
    !url.contains("..")
        && !url.bytes().any(|b| b <= 0x20)
        && (url.starts_with("/storage/") || url.starts_with("/api/media/assets/"))
}

fn sanitize_css_color(raw: Option<&str>, fallback: &str) -> String {
    let Some(val) = raw.map(str::trim).filter(|s| !s.is_empty()) else {
        return fallback.to_owned();
    };
    if HEX_COLOR_RE.is_match(val) || RGB_COLOR_RE.is_match(val) {
        val.to_owned()
    } else {
        fallback.to_owned()
    }
}

fn font_family_for(key: &str) -> &'static str {
    match key {
        "georgia" => r#"Georgia, "Times New Roman", serif"#,
        "courier" => r#""Courier New", Consolas, monospace"#,
        "system" => r#"system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif"#,
        _ => r#"Tahoma, Verdana, "Segoe UI", Arial, sans-serif"#,
    }
}

pub fn build_theme_css(blog: &Blog, theme: Option<&BlogTheme>) -> String {
    let base_id = theme
        .map(|t| t.base_preset_id.as_str())
        .unwrap_or("classic");
    let mut merged = default_tokens_for_theme(base_id);
    if let Some(Value::Object(custom_tokens)) = theme.and_then(|t| t.design_tokens.as_ref()) {
        for (k, v) in custom_tokens {
            merged.insert(k.clone(), v.clone());
        }
    }

    let str_tok = |key: &str| -> Option<&str> { merged.get(key).and_then(Value::as_str) };
    let cursor_key = str_tok("blog_cursor").unwrap_or("auto");
    let cursor_css = cursor_css_for(cursor_key, str_tok("custom_cursor_url"));

    let bg_image_css = match str_tok("blog_bg_image") {
        Some(url) if is_internal_media_url(url) => {
            let clean = url.replace(['"', ')', '(', '\''], "");
            format!(r#"url("{clean}")"#)
        }
        _ => "none".to_owned(),
    };

    let font_family = font_family_for(str_tok("blog_font").unwrap_or("tahoma"));
    let bg_attachment = if str_tok("blog_bg_attachment") == Some("fixed") {
        "fixed"
    } else {
        "scroll"
    };
    let blur = match str_tok("module_backdrop_blur") {
        Some(b) if BLUR_PX_RE.is_match(b.trim()) => b.trim(),
        _ => "0px",
    };

    let mut surface_bg = sanitize_css_color(
        str_tok("module_surface_bg"),
        "rgba(255, 255, 255, 0.96)",
    );
    if let Some(opacity) = merged.get("module_opacity").and_then(Value::as_f64)
        && surface_bg.starts_with('#')
        && surface_bg.len() == 7
        && let (Ok(r), Ok(g), Ok(b)) = (
            u8::from_str_radix(&surface_bg[1..3], 16),
            u8::from_str_radix(&surface_bg[3..5], 16),
            u8::from_str_radix(&surface_bg[5..7], 16),
        )
    {
        let clamped = opacity.clamp(0.3, 1.0);
        surface_bg = format!("rgba({r}, {g}, {b}, {clamped:.2})");
    }

    let bg_color = sanitize_css_color(str_tok("blog_bg_color"), "#eef2f9");
    let title_color = sanitize_css_color(str_tok("module_title_color"), "#dde6f5");
    let title_text_color = sanitize_css_color(str_tok("module_title_text_color"), "#1e3a8a");
    let text_color = sanitize_css_color(str_tok("blog_text_color"), "#1f2937");
    let link_color = sanitize_css_color(str_tok("blog_link_color"), "#1d4ed8");
    let border_color = sanitize_css_color(str_tok("blog_border_color"), "#b9c9e4");

    let mut css = format!(
        "#blog-canvas[data-blog-id=\"{}\"] {{\n\
         \x20 --blog-bg-color: {bg_color};\n\
         \x20 --blog-bg-image: {bg_image_css};\n\
         \x20 --blog-bg-attachment: {bg_attachment};\n\
         \x20 --module-surface-bg: {surface_bg};\n\
         \x20 --module-backdrop-blur: {blur};\n\
         \x20 --module-title-color: {title_color};\n\
         \x20 --module-title-text-color: {title_text_color};\n\
         \x20 --blog-text-color: {text_color};\n\
         \x20 --blog-link-color: {link_color};\n\
         \x20 --blog-border-color: {border_color};\n\
         \x20 --blog-font-family: {font_family};\n\
         \x20 --blog-cursor: {cursor_css};\n\
         }}\n",
        blog.id
    );

    if let Some(sanitized) = theme
        .and_then(|t| t.sanitized_css.as_deref())
        .map(str::trim)
        .filter(|s| !s.is_empty())
    {
        css.push('\n');
        css.push_str(sanitized);
        css.push('\n');
    }

    css
}

pub fn theme_css_hash(blog: &Blog, theme: Option<&BlogTheme>) -> String {
    use sha2::{Digest, Sha256};
    hex::encode(Sha256::digest(build_theme_css(blog, theme).as_bytes()))
}

pub fn theme_css_url(blog: &Blog, theme: Option<&BlogTheme>) -> String {
    // băm cả CSS sinh ra (màu, mẫu, ảnh nền…), không chỉ CSS riêng: URL bất biến được cache một năm
    let hash = theme_css_hash(blog, theme);
    format!("/{}/theme.css?v={}", blog.slug, &hash[..12])
}

fn theme_to_dto(blog: &Blog, theme: &BlogTheme) -> BlogThemeDto {
    let mut merged = default_tokens_for_theme(&theme.base_preset_id);
    if let Some(Value::Object(extra)) = theme.design_tokens.as_ref() {
        for (k, v) in extra {
            merged.insert(k.clone(), v.clone());
        }
    }

    BlogThemeDto {
        id: theme.id,
        blog_id: theme.blog_id,
        base_preset_id: theme.base_preset_id.clone(),
        design_tokens: Value::Object(merged),
        raw_custom_css: theme.raw_custom_css.clone().unwrap_or_default(),
        sanitized_css: theme.sanitized_css.clone().unwrap_or_default(),
        css_hash: theme.css_hash.clone().unwrap_or_default(),
        theme_css_url: theme_css_url(blog, Some(theme)),
    }
}

pub async fn ensure_portal_for_blog(
    blog: &Blog,
) -> laravel::Result<(Blog, BlogTheme, Vec<BlogModuleRecord>)> {
    let now = laravel::now();

    // 1. Ensure active blog_themes row exists
    let theme = match blog.active_theme_id {
        Some(tid) => match BlogTheme::query()
            .filter(BlogTheme::id.eq(tid) & BlogTheme::blog_id.eq(blog.id))
            .first()
            .await?
        {
            Some(found) => found,
            None => ensure_default_theme(blog.id).await?,
        },
        None => ensure_default_theme(blog.id).await?,
    };

    if blog.active_theme_id != Some(theme.id) {
        db::table("blogs")
            .filter(col("id").eq(blog.id))
            .update(values! {
                active_theme_id: Some(theme.id),
                updated_at: &now,
            })
            .await?;
    }

    // 2. Ensure default 22 modules exist
    let mut modules = db::table("blog_modules")
        .filter(col("blog_id").eq(blog.id))
        .order_by(col("id").asc())
        .get::<BlogModuleRecord>()
        .await?;

    if modules.is_empty() {
        for def in &DEFAULT_MODULES {
            db::table("blog_modules")
                .insert(values! {
                    blog_id: blog.id,
                    module_key: def.module_key,
                    module_type: def.module_type,
                    title: def.title,
                    hide_title: def.hide_title,
                    config: None::<&Value>,
                    is_visible: def.is_visible,
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;
        }
        modules = db::table("blog_modules")
            .filter(col("blog_id").eq(blog.id))
            .order_by(col("id").asc())
            .get::<BlogModuleRecord>()
            .await?;
    }

    let valid_keys: Vec<String> = modules.iter().map(|m| m.module_key.clone()).collect();
    let normalized_schema = match &blog.layout_schema {
        Some(existing) => layout::normalize_schema(existing, &blog.layout_preset, &valid_keys),
        None => layout::default_schema(&blog.layout_preset, Some(&valid_keys)),
    };

    if blog.layout_schema.as_ref() != Some(&normalized_schema) {
        db::table("blogs")
            .filter(col("id").eq(blog.id))
            .update(values! {
                layout_schema: Some(&normalized_schema),
                updated_at: &now,
            })
            .await?;
    }

    let has_revision = db::table("layout_revisions")
        .filter(col("blog_id").eq(blog.id))
        .exists()
        .await?;
    if !has_revision {
        db::table("layout_revisions")
            .insert(values! {
                blog_id: blog.id,
                layout_preset: layout::resolve_preset(&blog.layout_preset),
                layout_schema: &normalized_schema,
                created_at: &now,
            })
            .await?;
    }

    let fresh_blog = Blog::find_or_fail(blog.id).await?;
    Ok((fresh_blog, theme, modules))
}

async fn ensure_default_theme(blog_id: Uuid) -> laravel::Result<BlogTheme> {
    if let Some(existing) = BlogTheme::query()
        .filter(BlogTheme::blog_id.eq(blog_id))
        .order_by(BlogTheme::id.desc())
        .first()
        .await?
    {
        return Ok(existing);
    }

    let now = laravel::now();
    let tokens = Value::Object(default_tokens_for_theme("classic"));
    let empty_hash = CssAstSanitizer::for_app().sanitize("", blog_id).hash;
    let id = laravel::str::uuid7();
    db::table("blog_themes")
        .insert(
            values! {
            id: id,
                blog_id: blog_id,
                base_preset_id: "classic",
                design_tokens: Some(&tokens),
                raw_custom_css: Some(""),
                sanitized_css: Some(""),
                css_hash: Some(empty_hash.as_str()),
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    BlogTheme::find_or_fail(id).await
}

pub async fn ensure_portal_for_user(
    user: &User,
) -> laravel::Result<(Blog, BlogTheme, Vec<BlogModuleRecord>)> {
    let blog = blog_write::ensure_blog_for_user(user).await?;
    ensure_portal_for_blog(&blog).await
}

pub async fn update_theme(
    user: &User,
    base_preset_id: Option<&str>,
    design_tokens: Option<Value>,
    raw_custom_css: Option<&str>,
) -> laravel::Result<(BlogThemeDto, SanitizedCss)> {
    let (blog, existing_theme, _modules) = ensure_portal_for_user(user).await?;
    let preset = normalize_preset_id(
        base_preset_id.or(Some(existing_theme.base_preset_id.as_str())),
    );

    let mut next_tokens = default_tokens_for_theme(preset);
    // đổi mẫu thì bộ màu của mẫu cũ không được đè lên mẫu mới (nếu không đổi theme trông như không có tác dụng)
    let preset_changed = preset != normalize_preset_id(Some(existing_theme.base_preset_id.as_str()));
    let old_palette = default_tokens_for_theme(&existing_theme.base_preset_id);
    if let Some(Value::Object(prev)) = existing_theme.design_tokens.as_ref() {
        for (k, v) in prev {
            if preset_changed && (old_palette.contains_key(k) || next_tokens.contains_key(k)) {
                continue;
            }
            next_tokens.insert(k.clone(), v.clone());
        }
    }
    if let Some(Value::Object(incoming)) = design_tokens {
        for (k, v) in incoming {
            if !k.trim().is_empty() {
                next_tokens.insert(k, v);
            }
        }
    }
    let merged_tokens = Value::Object(next_tokens);

    let raw_css = raw_custom_css
        .unwrap_or_else(|| existing_theme.raw_custom_css.as_deref().unwrap_or(""));
    let sanitized = CssAstSanitizer::for_app().sanitize(raw_css, blog.id);
    let now = laravel::now();

    db::table("blog_themes")
        .filter(col("id").eq(existing_theme.id))
        .update(values! {
            base_preset_id: preset,
            design_tokens: Some(&merged_tokens),
            raw_custom_css: Some(raw_css),
            sanitized_css: Some(sanitized.css.as_str()),
            css_hash: Some(sanitized.hash.as_str()),
            updated_at: &now,
        })
        .await?;

    let updated = BlogTheme::find_or_fail(existing_theme.id).await?;
    let dto = theme_to_dto(&blog, &updated);
    Ok((dto, sanitized))
}

pub async fn save_layout(
    user: &User,
    layout_preset: Option<&str>,
    zones: Option<Value>,
    module_overrides: Option<Value>,
) -> laravel::Result<(Blog, Value, Vec<BlogModuleRecord>)> {
    let (blog, _theme, _modules) = ensure_portal_for_user(user).await?;
    let target_preset = layout::resolve_preset(layout_preset.unwrap_or(&blog.layout_preset));
    let now = laravel::now();

    if let Some(Value::Object(overrides)) = module_overrides {
        for (key, patch) in overrides {
            let Some(patch_obj) = patch.as_object() else {
                continue;
            };
            let existing = db::table("blog_modules")
                .filter(col("blog_id").eq(blog.id) & col("module_key").eq(key.as_str()))
                .first::<BlogModuleRecord>()
                .await?;
            let Some(rec) = existing else {
                continue;
            };
            let hide_title = patch_obj
                .get("hide_title")
                .and_then(Value::as_bool)
                .unwrap_or(rec.hide_title);
            let is_visible = patch_obj
                .get("is_visible")
                .and_then(Value::as_bool)
                .unwrap_or(rec.is_visible);

            db::table("blog_modules")
                .filter(col("id").eq(rec.id))
                .update(values! {
                    hide_title: hide_title,
                    is_visible: is_visible,
                    updated_at: &now,
                })
                .await?;
        }
    }

    let modules = db::table("blog_modules")
        .filter(col("blog_id").eq(blog.id))
        .order_by(col("id").asc())
        .get::<BlogModuleRecord>()
        .await?;
    let valid_keys: Vec<String> = modules.iter().map(|m| m.module_key.clone()).collect();

    let base_schema = match zones {
        Some(zones_val) => json!({ "zones": zones_val }),
        None => blog
            .layout_schema
            .clone()
            .unwrap_or_else(|| layout::default_schema(target_preset, Some(&valid_keys))),
    };
    let normalized = layout::normalize_schema(&base_schema, target_preset, &valid_keys);

    db::table("blogs")
        .filter(col("id").eq(blog.id))
        .update(values! {
            layout_preset: target_preset,
            layout_schema: Some(&normalized),
            updated_at: &now,
        })
        .await?;

    db::table("layout_revisions")
        .insert(values! {
            blog_id: blog.id,
            layout_preset: target_preset,
            layout_schema: &normalized,
            created_at: &now,
        })
        .await?;

    prune_old_revisions(blog.id).await?;

    let fresh_blog = Blog::find_or_fail(blog.id).await?;
    Ok((fresh_blog, normalized, modules))
}

async fn prune_old_revisions(blog_id: Uuid) -> laravel::Result<()> {
    let revisions = db::table("layout_revisions")
        .filter(col("blog_id").eq(blog_id))
        .order_by(col("id").desc())
        .get::<LayoutRevision>()
        .await?;

    if revisions.len() > MAX_LAYOUT_REVISIONS {
        let stale_ids: Vec<Uuid> = revisions
            .into_iter()
            .skip(MAX_LAYOUT_REVISIONS)
            .map(|r| r.id)
            .collect();
        db::table("layout_revisions")
            .filter(col("id").is_in(stale_ids))
            .delete()
            .await?;
    }
    Ok(())
}

pub async fn undo_layout(user: &User) -> laravel::Result<(Blog, Value)> {
    let (blog, _theme, modules) = ensure_portal_for_user(user).await?;
    let revisions = db::table("layout_revisions")
        .filter(col("blog_id").eq(blog.id))
        .order_by(col("id").desc())
        .limit(2)
        .get::<LayoutRevision>()
        .await?;

    if revisions.len() < 2 {
        return Err(fail("layout", "Chưa có phiên bản bố cục trước đó để hoàn tác."));
    }

    let latest_id = revisions[0].id;
    let prev = &revisions[1];
    let valid_keys: Vec<String> = modules.iter().map(|m| m.module_key.clone()).collect();
    let normalized = layout::normalize_schema(&prev.layout_schema, &prev.layout_preset, &valid_keys);
    let now = laravel::now();

    db::table("layout_revisions")
        .filter(col("id").eq(latest_id))
        .delete()
        .await?;

    db::table("blogs")
        .filter(col("id").eq(blog.id))
        .update(values! {
            layout_preset: prev.layout_preset.as_str(),
            layout_schema: Some(&normalized),
            updated_at: &now,
        })
        .await?;

    let fresh_blog = Blog::find_or_fail(blog.id).await?;
    Ok((fresh_blog, normalized))
}

pub async fn create_custom_module(
    user: &User,
    title: &str,
    content_html: &str,
    hide_title: bool,
    zone: Option<&str>,
) -> laravel::Result<(BlogModuleRecord, Value)> {
    let (blog, _theme, modules) = ensure_portal_for_user(user).await?;

    let custom_count = modules
        .iter()
        .filter(|m| m.module_type == "custom_rich")
        .count();
    if custom_count >= MAX_CUSTOM_MODULES {
        return Err(fail(
            "title",
            format!("Mỗi blog tối đa {MAX_CUSTOM_MODULES} khối nội dung tự thiết kế."),
        ));
    }

    let clean_title = title.trim();
    if clean_title.is_empty() || clean_title.chars().count() > 80 {
        return Err(fail("title", "Tiêu đề khối phải từ 1 đến 80 ký tự."));
    }

    let clean_html = html::sanitize_post_html(content_html);
    if clean_html.trim().is_empty() {
        return Err(fail("content_html", "Nội dung khối không được để trống."));
    }

    let existing_keys: HashSet<&str> = modules.iter().map(|m| m.module_key.as_str()).collect();
    let mut index = 1usize;
    let module_key = loop {
        let candidate = format!("custom_{index}");
        if !existing_keys.contains(candidate.as_str()) {
            break candidate;
        }
        index += 1;
    };

    let target_zone = match zone.map(str::trim) {
        Some(z) if layout::ALL_ZONES.contains(&z) => z,
        _ => "col_right",
    };

    let config = json!({ "rendered_html": clean_html });
    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("blog_modules")
        .insert(
            values! {
            id: id,
                blog_id: blog.id,
                module_key: module_key.as_str(),
                module_type: "custom_rich",
                title: clean_title,
                hide_title: hide_title,
                config: Some(&config),
                is_visible: true,
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    let record = db::table("blog_modules")
        .filter(col("id").eq(id))
        .first::<BlogModuleRecord>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted custom module could not be loaded"))?;

    let mut all_keys: Vec<String> = modules.into_iter().map(|m| m.module_key).collect();
    all_keys.push(module_key.clone());

    let mut schema = blog
        .layout_schema
        .unwrap_or_else(|| layout::default_schema(&blog.layout_preset, Some(&all_keys)));
    if let Some(zones_obj) = schema.get_mut("zones").and_then(Value::as_object_mut)
        && let Some(arr) = zones_obj.get_mut(target_zone).and_then(Value::as_array_mut)
    {
        arr.push(json!(module_key));
    }
    let normalized = layout::normalize_schema(&schema, &blog.layout_preset, &all_keys);

    db::table("blogs")
        .filter(col("id").eq(blog.id))
        .update(values! {
            layout_schema: Some(&normalized),
            updated_at: &now,
        })
        .await?;

    Ok((record, normalized))
}

pub async fn update_module(
    user: &User,
    module_key: &str,
    title: Option<&str>,
    content_html: Option<&str>,
    hide_title: Option<bool>,
    is_visible: Option<bool>,
) -> laravel::Result<BlogModuleRecord> {
    let (blog, _theme, _modules) = ensure_portal_for_user(user).await?;
    let existing = db::table("blog_modules")
        .filter(col("blog_id").eq(blog.id) & col("module_key").eq(module_key.trim()))
        .first::<BlogModuleRecord>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let next_title = match title {
        Some(t) => {
            let trimmed = t.trim();
            if trimmed.is_empty() || trimmed.chars().count() > 80 {
                return Err(fail("title", "Tiêu đề khối phải từ 1 đến 80 ký tự."));
            }
            trimmed.to_owned()
        }
        None => existing.title.clone(),
    };

    let next_config = if existing.module_type == "custom_rich" {
        if let Some(raw_html) = content_html {
            let clean = html::sanitize_post_html(raw_html);
            if clean.trim().is_empty() {
                return Err(fail("content_html", "Nội dung khối không được để trống."));
            }
            Some(json!({ "rendered_html": clean }))
        } else {
            existing.config.clone()
        }
    } else {
        existing.config.clone()
    };

    let now = laravel::now();
    db::table("blog_modules")
        .filter(col("id").eq(existing.id))
        .update(values! {
            title: next_title.as_str(),
            hide_title: hide_title.unwrap_or(existing.hide_title),
            is_visible: is_visible.unwrap_or(existing.is_visible),
            config: next_config.as_ref(),
            updated_at: &now,
        })
        .await?;

    db::table("blog_modules")
        .filter(col("id").eq(existing.id))
        .first::<BlogModuleRecord>()
        .await?
        .ok_or_else(|| laravel::abort(404))
}

pub async fn delete_custom_module(user: &User, module_key: &str) -> laravel::Result<Value> {
    let (blog, _theme, modules) = ensure_portal_for_user(user).await?;
    let key = module_key.trim();
    let existing = db::table("blog_modules")
        .filter(col("blog_id").eq(blog.id) & col("module_key").eq(key))
        .first::<BlogModuleRecord>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    if existing.module_type != "custom_rich" {
        return Err(fail("module", "Chỉ có thể xóa khối nội dung tự thiết kế."));
    }

    db::table("blog_modules")
        .filter(col("id").eq(existing.id))
        .delete()
        .await?;

    let remaining_keys: Vec<String> = modules
        .into_iter()
        .filter(|m| m.module_key != key)
        .map(|m| m.module_key)
        .collect();
    let base_schema = blog
        .layout_schema
        .unwrap_or_else(|| layout::default_schema(&blog.layout_preset, Some(&remaining_keys)));
    let normalized = layout::normalize_schema(&base_schema, &blog.layout_preset, &remaining_keys);

    let now = laravel::now();
    db::table("blogs")
        .filter(col("id").eq(blog.id))
        .update(values! {
            layout_schema: Some(&normalized),
            updated_at: &now,
        })
        .await?;

    Ok(normalized)
}

pub async fn list_favorites(
    blog_id: Uuid,
    viewer: Option<Uuid>,
) -> laravel::Result<Vec<FavoriteBlogDto>> {
    let rows = db::query!(
        "SELECT f.id,
                f.blog_id,
                f.target_blog_id,
                b.slug AS target_slug,
                b.title AS target_title,
                u.username AS target_username,
                f.note,
                f.created_at,
                f.updated_at,
                b.user_id AS target_user_id
         FROM favorite_blogs f
         JOIN blogs b ON b.id = f.target_blog_id
         JOIN users u ON u.id = b.user_id
         WHERE f.blog_id = {blog_id}
         ORDER BY f.id DESC"
    )
    .select_as::<FavoriteRow>()
    .await?;

    let hidden: HashSet<Uuid> = match viewer {
        Some(vid) => BlockService::new()
            .hidden_ids(vid)
            .await?
            .into_iter()
            .collect(),
        None => HashSet::new(),
    };

    Ok(rows
        .into_iter()
        .filter(|row| !hidden.contains(&row.target_user_id))
        .map(|row| FavoriteBlogDto {
            id: row.id,
            blog_id: row.blog_id,
            target_blog_id: row.target_blog_id,
            target_slug: row.target_slug,
            target_title: row.target_title,
            target_username: row.target_username,
            note: row.note,
            created_at: row.created_at,
            updated_at: row.updated_at,
        })
        .collect())
}

#[derive(Debug, Clone, db::FromRow)]
struct FavoriteRow {
    id: Uuid,
    blog_id: Uuid,
    target_blog_id: Uuid,
    target_slug: String,
    target_title: String,
    target_username: String,
    note: Option<String>,
    created_at: laravel::time::Timestamp,
    updated_at: laravel::time::Timestamp,
    target_user_id: Uuid,
}

pub async fn add_favorite(
    user: &User,
    target_slug_or_username: &str,
    note: Option<&str>,
) -> laravel::Result<FavoriteBlogDto> {
    let my_blog = blog_write::ensure_blog_for_user(user).await?;
    let (target_blog, target_owner) = blog_service::resolve_blog(target_slug_or_username).await?;

    if target_blog.id == my_blog.id {
        return Err(fail("target", "Không thể tự thêm blog của chính mình."));
    }
    if BlockService::new()
        .is_blocked_between(user.id, target_owner.id)
        .await?
    {
        return Err(laravel::abort(404));
    }

    let clean_note = match note.map(str::trim).filter(|s| !s.is_empty()) {
        Some(n) => {
            if n.chars().count() > 160 {
                return Err(fail("note", "Ghi chú tối đa 160 ký tự."));
            }
            Some(n.to_owned())
        }
        None => None,
    };

    let now = laravel::now();
    let note_ref = clean_note.as_deref();
    let my_blog_id = my_blog.id;
    let target_blog_id = target_blog.id;

    db::query!(
        "INSERT INTO favorite_blogs (blog_id, target_blog_id, note, created_at, updated_at)
         VALUES ({my_blog_id}, {target_blog_id}, {note_ref}, {now}, {now})
         ON CONFLICT (blog_id, target_blog_id) DO UPDATE SET
            note = excluded.note,
            updated_at = excluded.updated_at"
    )
    .update()
    .await?;

    let list = list_favorites(my_blog.id, Some(user.id)).await?;
    list.into_iter()
        .find(|f| f.target_blog_id == target_blog.id)
        .ok_or_else(|| laravel::Error::msg("Saved favorite blog could not be loaded"))
}

pub async fn remove_favorite(user: &User, target_blog_id: Uuid) -> laravel::Result<()> {
    let my_blog = blog_write::ensure_blog_for_user(user).await?;
    let deleted = db::table("favorite_blogs")
        .filter(col("blog_id").eq(my_blog.id) & col("target_blog_id").eq(target_blog_id))
        .delete()
        .await?;

    if deleted == 0 {
        return Err(laravel::abort(404));
    }
    Ok(())
}

pub async fn record_pageview(blog_id: Uuid) -> laravel::Result<()> {
    db::query!("UPDATE blogs SET pageview_count = pageview_count + 1 WHERE id = {blog_id}")
        .update()
        .await?;

    db::query!(
        "INSERT INTO blog_daily_stats (blog_id, day, views)
         VALUES ({blog_id}, CURRENT_DATE, 1)
         ON CONFLICT (blog_id, day)
         DO UPDATE SET views = blog_daily_stats.views + 1"
    )
    .update()
    .await?;

    Ok(())
}

#[derive(Debug, Clone, db::FromRow)]
struct DailyViewsRow {
    today_views: i64,
    yesterday_views: i64,
}

pub async fn blog_stats(blog: &Blog, viewer: Option<Uuid>) -> laravel::Result<BlogStatsDto> {
    let blog_id = blog.id;
    let daily = db::query!(
        "SELECT
            COALESCE((SELECT views FROM blog_daily_stats WHERE blog_id = {blog_id} AND day = CURRENT_DATE), 0)::bigint AS today_views,
            COALESCE((SELECT views FROM blog_daily_stats WHERE blog_id = {blog_id} AND day = CURRENT_DATE - 1), 0)::bigint AS yesterday_views"
    )
    .select_one_as::<DailyViewsRow>()
    .await?
    .unwrap_or(DailyViewsRow {
        today_views: 0,
        yesterday_views: 0,
    });

    let posts_count = blog_service::visible_posts(blog, viewer)
        .await?
        .count()
        .await? as i64;

    let photos_count = match album_service::allowed_visibilities(blog.user_id, viewer).await? {
        None => db::table("media_assets")
            .filter(
                col("blog_id").eq(blog.id)
                    & col("kind").is_in(["photo", "image"]),
            )
            .count()
            .await? as i64,
        Some(allowed) => {
            let visible_albums = db::table("media_albums")
                .select(["id"])
                .filter(col("blog_id").eq(blog.id) & col("visibility").is_in(allowed));
            db::table("media_assets")
                .filter(col("blog_id").eq(blog.id) & col("kind").is_in(["photo", "image"]))
                .filter(col("album_id").is_null() | col("album_id").is_in(visible_albums))
                .count()
                .await? as i64
        }
    };

    Ok(BlogStatsDto {
        total_views: blog.pageview_count,
        today_views: daily.today_views,
        yesterday_views: daily.yesterday_views,
        posts_count,
        photos_count,
    })
}

pub async fn public_portal(
    slug_or_username: &str,
    viewer: Option<Uuid>,
    origin: &str,
) -> laravel::Result<PortalSnapshotDto> {
    public_portal_with(slug_or_username, viewer, origin, true).await
}

/// Như [`public_portal`]; `count_view = false` cho các trang con của blog (bài viết, lưu bút…) không tính thêm lượt xem trang chủ.
pub async fn public_portal_with(
    slug_or_username: &str,
    viewer: Option<Uuid>,
    origin: &str,
    count_view: bool,
) -> laravel::Result<PortalSnapshotDto> {
    let (resolved_blog, owner) = blog_service::resolve_blog(slug_or_username).await?;

    if let Some(viewer_id) = viewer
        && viewer_id != owner.id
        && BlockService::new()
            .is_blocked_between(owner.id, viewer_id)
            .await?
    {
        return Err(laravel::abort(404));
    }

    if count_view && viewer != Some(owner.id) {
        record_pageview(resolved_blog.id).await?;
    }

    let (blog, theme, modules) = ensure_portal_for_blog(&resolved_blog).await?;
    let layout_schema = blog
        .layout_schema
        .clone()
        .unwrap_or_else(|| layout::default_schema(&blog.layout_preset, None));
    let theme_dto = theme_to_dto(&blog, &theme);
    let stats = blog_stats(&blog, viewer).await?;
    let favorites = list_favorites(blog.id, viewer).await?;
    let profile = ProfileService::new().find_profile(owner.id).await?;
    let owner_summary = ProfileService::member_summary(&owner, profile.as_ref(), origin);

    Ok(PortalSnapshotDto {
        blog,
        owner: owner_summary,
        header_image_url: ProfileService::header_image_url(profile.as_ref()),
        theme: theme_dto,
        layout_schema,
        modules,
        stats,
        favorites,
    })
}

pub async fn my_portal(user: &User, origin: &str) -> laravel::Result<PortalSnapshotDto> {
    let (blog, theme, modules) = ensure_portal_for_user(user).await?;
    let layout_schema = blog
        .layout_schema
        .clone()
        .unwrap_or_else(|| layout::default_schema(&blog.layout_preset, None));
    let theme_dto = theme_to_dto(&blog, &theme);
    let stats = blog_stats(&blog, Some(user.id)).await?;
    let favorites = list_favorites(blog.id, Some(user.id)).await?;
    let profile = ProfileService::new().find_profile(user.id).await?;
    let owner_summary = ProfileService::member_summary(user, profile.as_ref(), origin);

    Ok(PortalSnapshotDto {
        blog,
        owner: owner_summary,
        header_image_url: ProfileService::header_image_url(profile.as_ref()),
        theme: theme_dto,
        layout_schema,
        modules,
        stats,
        favorites,
    })
}

pub async fn submit_report(
    reporter: &User,
    target_slug_or_username: &str,
    reason: &str,
    details: Option<&str>,
) -> laravel::Result<BlogReportDto> {
    let (blog, _owner) = blog_service::resolve_blog(target_slug_or_username).await?;
    if blog.user_id == reporter.id {
        return Err(fail("reason", "Không thể tự báo cáo blog của chính mình."));
    }

    let clean_reason = reason.trim();
    if clean_reason.is_empty() || clean_reason.chars().count() > 60 {
        return Err(fail("reason", "Lý do báo cáo phải từ 1 đến 60 ký tự."));
    }

    let clean_details = match details.map(str::trim).filter(|s| !s.is_empty()) {
        Some(d) => {
            if d.chars().count() > 2000 {
                return Err(fail("details", "Chi tiết báo cáo tối đa 2000 ký tự."));
            }
            Some(d.to_owned())
        }
        None => None,
    };

    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("blog_reports")
        .insert(
            values! {
            id: id,
                blog_id: blog.id,
                reporter_id: Some(reporter.id),
                reason: clean_reason,
                details: clean_details.as_deref(),
                status: "open",
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    find_report_dto(id)
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted report could not be loaded"))
}

pub async fn list_reports(status_filter: Option<&str>) -> laravel::Result<Vec<BlogReportDto>> {
    match status_filter.map(str::trim).filter(|s| !s.is_empty()) {
        Some(status) => {
            if !matches!(status, "open" | "resolved" | "dismissed") {
                return Err(fail("status", "Trạng thái báo cáo không hợp lệ."));
            }
            db::query!(
                "SELECT r.id,
                        r.blog_id,
                        b.slug AS blog_slug,
                        b.title AS blog_title,
                        r.reporter_id,
                        u.username AS reporter_username,
                        r.reason,
                        r.details,
                        r.status,
                        r.created_at,
                        r.updated_at
                 FROM blog_reports r
                 JOIN blogs b ON b.id = r.blog_id
                 LEFT JOIN users u ON u.id = r.reporter_id
                 WHERE r.status = {status}
                 ORDER BY r.id DESC"
            )
            .select_as::<BlogReportDto>()
            .await
        }
        None => {
            db::query!(
                "SELECT r.id,
                        r.blog_id,
                        b.slug AS blog_slug,
                        b.title AS blog_title,
                        r.reporter_id,
                        u.username AS reporter_username,
                        r.reason,
                        r.details,
                        r.status,
                        r.created_at,
                        r.updated_at
                 FROM blog_reports r
                 JOIN blogs b ON b.id = r.blog_id
                 LEFT JOIN users u ON u.id = r.reporter_id
                 ORDER BY r.id DESC"
            )
            .select_as::<BlogReportDto>()
            .await
        }
    }
}

pub async fn update_report_status(
    report_id: Uuid,
    status: &str,
) -> laravel::Result<BlogReportDto> {
    let clean = status.trim().to_ascii_lowercase();
    if !matches!(clean.as_str(), "open" | "resolved" | "dismissed") {
        return Err(fail(
            "status",
            "Trạng thái báo cáo chỉ nhận open, resolved hoặc dismissed.",
        ));
    }

    let exists = db::table("blog_reports")
        .filter(col("id").eq(report_id))
        .exists()
        .await?;
    if !exists {
        return Err(laravel::abort(404));
    }

    let now = laravel::now();
    db::table("blog_reports")
        .filter(col("id").eq(report_id))
        .update(values! {
            status: clean.as_str(),
            updated_at: &now,
        })
        .await?;

    find_report_dto(report_id)
        .await?
        .ok_or_else(|| laravel::abort(404))
}

async fn find_report_dto(report_id: Uuid) -> laravel::Result<Option<BlogReportDto>> {
    db::query!(
        "SELECT r.id,
                r.blog_id,
                b.slug AS blog_slug,
                b.title AS blog_title,
                r.reporter_id,
                u.username AS reporter_username,
                r.reason,
                r.details,
                r.status,
                r.created_at,
                r.updated_at
         FROM blog_reports r
         JOIN blogs b ON b.id = r.blog_id
         LEFT JOIN users u ON u.id = r.reporter_id
         WHERE r.id = {report_id}"
    )
    .select_one_as::<BlogReportDto>()
    .await
}

pub fn built_in_presets() -> Vec<Value> {
    [
        ("classic", "Mặc định (Yahoo! 360° Plus)"),
        ("plus-purple", "Yahoo! 360° Plus Tím Cổ Điển"),
        ("hong", "Hồng Pastel"),
        ("xanh-la", "Xanh Lá Mùa Hạ"),
        ("dem", "Đêm Huyền Bí"),
        ("hoang-hon", "Hoàng Hôn Sài Gòn (Plus)"),
        ("bien", "Biển Xanh Nha Trang (Plus)"),
        ("mua-sai-gon", "Mưa Chiều Sài Gòn"),
        ("ha-noi-thu", "Hà Nội Mùa Thu Hoa Sữa"),
        ("ca-phe-sua", "Cà Phê Sữa Đá"),
    ]
    .into_iter()
    .map(|(id, label)| {
        json!({
            "id": id,
            "label": label,
            "tokens": Value::Object(default_tokens_for_theme(id)),
        })
    })
    .collect()
}

/// Có thể hoàn tác bố cục: ngoài bản đang dùng còn ít nhất một bản cũ.
pub async fn can_undo_layout(blog_id: Uuid) -> laravel::Result<bool> {
    Ok(db::table("layout_revisions").filter(col("blog_id").eq(blog_id)).count().await? > 1)
}
