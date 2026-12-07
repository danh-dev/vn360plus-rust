//! Blog Studio (`/cai-dat-blog`): view `profile/blog-settings` và các thao tác ghi của nó (nhận dạng & mặc định, bố cục, module, giao diện,
//! CSS riêng, nhạc nền, thư mục, xuất dữ liệu). Cách của Laravel Rust: validate → service → redirect + flash; lỗi quay lại form.
use laravel::auth::Authenticated;
use laravel::http::{IntoResponse, Redirect};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::str::Uuid;
use serde_json::{Map, Value, json};

use crate::http::saola;
use crate::models::User;

use laravel::http::UploadedFile;

use crate::modules::media::asset_service;
use crate::modules::profile::service::{ImageChanges, ProfileService};

use super::{portal_service, service, write_service};

async fn file_bytes(file: Option<&UploadedFile>) -> laravel::Result<Option<(Vec<u8>, String)>> {
    match file.filter(|f| f.size() > 0) {
        Some(f) => Ok(Some((f.bytes().await?, f.client_name().to_owned()))),
        None => Ok(None),
    }
}

/// Địa chỉ tệp media của chính ứng dụng (token chỉ nhận đường dẫn nội bộ).
fn media_path(id: Uuid) -> String {
    format!("/api/media/assets/{id}/file")
}

const FONTS: [(&str, &str); 4] = [
    ("tahoma", "Tahoma (mặc định)"),
    ("georgia", "Georgia (có chân)"),
    ("courier", "Courier (máy chữ)"),
    ("system", "Phông hệ thống"),
];
const PATTERNS: [(&str, &str); 5] = [
    ("none", "Không"),
    ("dots", "Chấm bi"),
    ("grid", "Ô vuông"),
    ("paper", "Giấy"),
    ("stars", "Sao"),
];
const CURSORS: [(&str, &str); 5] = [
    ("auto", "Mặc định"),
    ("pointer", "Bàn tay"),
    ("crosshair", "Chữ thập"),
    ("sparkle", "Lấp lánh"),
    ("heart", "Trái tim"),
];
const PER_PAGE: [i64; 4] = [5, 10, 15, 20];

fn options(list: &[(&str, &str)]) -> Vec<Value> {
    list.iter()
        .map(|(key, label)| json!({ "key": key, "label": label }))
        .collect()
}

fn checked(v: &Option<String>) -> bool {
    v.as_deref().is_some_and(|v| !v.is_empty() && v != "0" && v != "false")
}

/// Token hiệu lực của giao diện (mặc định của mẫu + phần người dùng đã chỉnh).
fn effective_tokens(theme: &super::models::BlogThemeDto) -> Map<String, Value> {
    let mut tokens = portal_service::default_tokens_for_theme(&theme.base_preset_id);
    if let Value::Object(custom) = &theme.design_tokens {
        tokens.extend(custom.clone());
    }
    tokens
}

pub async fn page(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let snapshot = portal_service::my_portal(&user).await?;
    let blog = &snapshot.blog;
    let tokens = effective_tokens(&snapshot.theme);
    let tok = |k: &str, d: &str| tokens.get(k).and_then(Value::as_str).unwrap_or(d).to_owned();
    let folders = write_service::list_folders(blog.id).await?;
    let custom_count = snapshot
        .modules
        .iter()
        .filter(|m| m.module_type == "custom_rich")
        .count();
    let modules: Vec<Value> = snapshot
        .modules
        .iter()
        .map(|m| {
            let custom = m.module_type == "custom_rich";
            json!({
                "module_key": m.module_key, "module_type": m.module_type, "title": m.title,
                "hide_title": m.hide_title, "is_visible": m.is_visible, "is_custom": custom,
                "content_text": if custom { strip_tags(m.config.as_ref().and_then(|c| c.get("rendered_html")).and_then(Value::as_str).unwrap_or_default()) } else { String::new() },
            })
        })
        .collect();
    let presets = portal_service::built_in_presets();
    let themes: Vec<Value> = presets
        .iter()
        .map(|p| json!({ "key": p["id"], "label": p["label"] }))
        .collect();
    let layouts: Vec<Value> = super::portal_web::PRESET_LABELS
        .iter()
        .map(|(k, l)| json!({ "key": k, "label": l }))
        .collect();
    // `blur_px`: số nguyên cho ô nhập (token lưu dạng "2px")
    let blur_px = tok("module_backdrop_blur", "0px")
        .trim_end_matches("px")
        .parse::<i64>()
        .unwrap_or(0);
    let mut design = Value::Object(tokens.clone());
    design["blur_px"] = json!(blur_px);

    let theme_json = json!({ "blog_cursor": tok("blog_cursor", "auto") });
    let _ = theme_json;
    let audio = super::web_vm::audio_config(blog.audio_config.as_ref());
    let css_warnings: Vec<String> = session.get::<Vec<String>>("css_warnings").unwrap_or_default();

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.profile.blog-settings",
        "Cài đặt Blog 360° Plus",
        json!({
            "cssWarnings": css_warnings,
            "blogSettings": {
                "blog_title": blog.title, "blog_slug": blog.slug, "blog_description": blog.subtitle.clone().unwrap_or_default(),
                "blog_signature": blog.signature.clone().unwrap_or_default(), "posts_per_page": blog.posts_per_page,
                "default_visibility": blog.default_visibility, "default_allow_comments": blog.default_allow_comments,
                "theme": snapshot.theme.base_preset_id, "blog_font": tok("blog_font", "tahoma"), "blog_bg_pattern": tok("blog_bg_pattern", "none"),
                "layout_preset": super::layout::resolve_preset(&blog.layout_preset), "header_image_url": snapshot.header_image_url, "is_plus": false,
            },
            "blogId": blog.id, "designTokens": design, "rawCustomCss": snapshot.theme.raw_custom_css,
            "sanitizedCssPreview": snapshot.theme.sanitized_css, "audioConfig": audio, "portalModules": modules,
            "customModuleCount": custom_count, "maxCustomModules": 10,
            "folders": folders.iter().map(|f| json!({ "id": f.id, "name": f.name, "slug": f.slug })).collect::<Vec<_>>(),
            "portalLayouts": layouts.clone(), "layouts": layouts, "themes": themes,
            "fonts": options(&FONTS), "patterns": options(&PATTERNS), "cursors": options(&CURSORS), "perPageOptions": PER_PAGE,
        }),
        Some(&user),
    )
    .await
}

/// Văn bản thuần từ HTML đã dựng (để sửa lại trong ô nội dung): bỏ thẻ, `<br>` thành xuống dòng, trả thực thể về ký tự.
fn strip_tags(html: &str) -> String {
    let mut out = String::new();
    let mut in_tag = false;
    let mut tag = String::new();
    for ch in html.chars() {
        match ch {
            '<' => {
                in_tag = true;
                tag.clear();
            }
            '>' if in_tag => {
                in_tag = false;
                if tag.trim_start_matches('/').to_ascii_lowercase().starts_with("br") || tag.starts_with("/p") {
                    out.push('\n');
                }
            }
            _ if in_tag => tag.push(ch),
            _ => out.push(ch),
        }
    }
    out.trim()
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&quot;", "\"")
        .replace("&#39;", "'")
        .replace("&amp;", "&")
}

fn back(session: &Session, message: &str, to: &str) -> laravel::Result<Response> {
    session.flash("status", message);
    Ok(Redirect::to(to).into_response())
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct IdentityInput {
    #[validate(required, max_length(120))]
    pub blog_title: String,
    #[validate(max_length(64))]
    pub blog_slug: Option<String>,
    #[validate(max_length(300))]
    pub blog_description: Option<String>,
    pub blog_signature: Option<String>,
    pub posts_per_page: Option<String>,
    pub default_visibility: Option<String>,
    pub default_allow_comments: Option<String>,
    pub theme: Option<String>,
    pub blog_font: Option<String>,
    pub blog_bg_pattern: Option<String>,
    pub header_image: Option<UploadedFile>,
    pub remove_header_image: Option<String>,
}

/// PUT /cai-dat-blog — nhận dạng (tên, đường dẫn, mô tả, chữ ký), giao diện cơ bản (mẫu, phông, hoạ tiết) và mặc định bài viết.
pub async fn update_identity(
    Authenticated(user): Authenticated<User>,
    session: Session,
    Valid(input): Valid<IdentityInput>,
) -> laravel::Result<Response> {
    let per_page = input
        .posts_per_page
        .as_deref()
        .and_then(|s| s.trim().parse::<i32>().ok());
    let blog = write_service::update_blog(
        &user,
        &input.blog_title,
        input.blog_description.as_deref(),
        per_page,
        input.blog_slug.as_deref(),
    )
    .await?;
    write_service::update_blog_defaults(
        &user,
        input.blog_signature.as_deref(),
        input.default_visibility.as_deref().unwrap_or("public"),
        checked(&input.default_allow_comments),
    )
    .await?;
    let mut tokens = Map::new();
    if let Some(font) = input.blog_font.as_deref().filter(|f| FONTS.iter().any(|(k, _)| k == f)) {
        tokens.insert("blog_font".into(), json!(font));
    }
    if let Some(pattern) = input
        .blog_bg_pattern
        .as_deref()
        .filter(|p| PATTERNS.iter().any(|(k, _)| k == p))
    {
        tokens.insert("blog_bg_pattern".into(), json!(pattern));
    }
    portal_service::update_theme(&user, input.theme.as_deref(), Some(Value::Object(tokens)), None).await?;
    // ảnh bìa (dùng chung với trang cá nhân): tải ảnh mới hoặc gỡ ảnh hiện có
    let header = file_bytes(input.header_image.as_ref()).await?.map(|(bytes, _)| bytes);
    if header.is_some() || checked(&input.remove_header_image) {
        ProfileService::new()
            .apply_images(
                user.id,
                ImageChanges {
                    header,
                    remove_header: checked(&input.remove_header_image),
                    ..Default::default()
                },
            )
            .await?;
    }
    back(&session, "Đã lưu cài đặt Blog.", "/cai-dat-blog").inspect(|_r| {
        let _ = &blog;
    })
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct StudioThemeInput {
    #[validate(max_length(50))]
    pub base_preset_id: Option<String>,
    pub apply_preset_tokens: Option<String>,
    pub raw_custom_css: Option<String>,
    /// Form có ô CSS gửi kèm cờ này: ô rỗng nghĩa là xoá CSS (khung rỗng bị đọc thành "không gửi").
    pub css_submitted: Option<String>,
    pub blog_cursor: Option<String>,
    pub blog_bg_color: Option<String>,
    pub module_title_color: Option<String>,
    pub module_title_text_color: Option<String>,
    pub blog_text_color: Option<String>,
    pub blog_link_color: Option<String>,
    pub module_opacity: Option<String>,
    pub module_backdrop_blur: Option<String>,
    pub blog_bg_attachment: Option<String>,
    pub bg_image: Option<UploadedFile>,
    pub remove_bg_image: Option<String>,
    pub cursor_image: Option<UploadedFile>,
    /// Nơi quay về sau khi lưu: `blog` = trang chủ 360°, mặc định = Studio.
    pub r#return: Option<String>,
}

/// PUT /cai-dat-blog/theme — mẫu, bộ màu, con trỏ, độ mờ, CSS riêng (CSS được lọc; dòng bị bỏ báo lại cho người dùng).
pub async fn update_theme(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let input = request.validate::<StudioThemeInput>().await?;
    let mut tokens = Map::new();
    // Đổi mẫu (hoặc tick "ghi đè bảng màu") thì lấy bộ màu của mẫu mới. Form luôn gửi lại cả năm ô màu đang lưu nên ô nào
    // còn y nguyên giá trị đã lưu là màu cũ, bỏ qua; ô nào người dùng vừa sửa thì vẫn thắng.
    let (_, current, _) = portal_service::ensure_portal_for_user(&user).await?;
    let reset = checked(&input.apply_preset_tokens)
        || input.base_preset_id.as_deref().is_some_and(|p| {
            portal_service::normalize_preset_id(Some(p))
                != portal_service::normalize_preset_id(Some(current.base_preset_id.as_str()))
        });
    if reset && let Some(preset) = input.base_preset_id.as_deref() {
        tokens.extend(portal_service::default_tokens_for_theme(
            portal_service::normalize_preset_id(Some(preset)),
        ));
    }
    let mut saved = portal_service::default_tokens_for_theme(&current.base_preset_id);
    if let Some(Value::Object(prev)) = current.design_tokens.as_ref() {
        saved.extend(prev.clone());
    }
    let colors = [
        ("blog_bg_color", &input.blog_bg_color),
        ("module_title_color", &input.module_title_color),
        ("module_title_text_color", &input.module_title_text_color),
        ("blog_text_color", &input.blog_text_color),
        ("blog_link_color", &input.blog_link_color),
    ];
    for (key, value) in colors {
        if let Some(v) = value.as_deref().map(str::trim).filter(|v| !v.is_empty())
            && !(reset && saved.get(key).and_then(Value::as_str) == Some(v))
        {
            tokens.insert(key.into(), json!(v));
        }
    }
    if let Some(c) = input
        .blog_cursor
        .as_deref()
        .filter(|c| CURSORS.iter().any(|(k, _)| k == c))
    {
        tokens.insert("blog_cursor".into(), json!(c));
    }
    if let Some(o) = input
        .module_opacity
        .as_deref()
        .and_then(|v| v.trim().parse::<f64>().ok())
    {
        tokens.insert("module_opacity".into(), json!(o.clamp(0.35, 1.0)));
    }
    if let Some(b) = input
        .module_backdrop_blur
        .as_deref()
        .and_then(|v| v.trim().parse::<i64>().ok())
    {
        tokens.insert("module_backdrop_blur".into(), json!(format!("{}px", b.clamp(0, 20))));
    }
    if let Some(a) = input
        .blog_bg_attachment
        .as_deref()
        .filter(|a| matches!(*a, "scroll" | "fixed"))
    {
        tokens.insert("blog_bg_attachment".into(), json!(a));
    }
    // ảnh nền / ảnh con trỏ: lưu thành tệp media của blog rồi ghi địa chỉ vào token
    if checked(&input.remove_bg_image) {
        tokens.insert("blog_bg_image".into(), json!(""));
    }
    if let Some((bytes, name)) = file_bytes(input.bg_image.as_ref()).await? {
        let asset = asset_service::upload_asset(&user, &bytes, &name, Some("image"), None, None).await?;
        tokens.insert("blog_bg_image".into(), json!(media_path(asset.id)));
    }
    if let Some((bytes, name)) = file_bytes(input.cursor_image.as_ref()).await? {
        let asset = asset_service::upload_asset(&user, &bytes, &name, Some("cursor"), None, None).await?;
        tokens.insert("custom_cursor_url".into(), json!(media_path(asset.id)));
        tokens.insert("blog_cursor".into(), json!("custom"));
    }
    let raw_css = if checked(&input.css_submitted) {
        Some(input.raw_custom_css.clone().unwrap_or_default())
    } else {
        input.raw_custom_css.clone()
    };
    let (_theme, sanitized) = portal_service::update_theme(
        &user,
        input.base_preset_id.as_deref(),
        Some(Value::Object(tokens)),
        raw_css.as_deref(),
    )
    .await?;
    session.flash("css_warnings", &sanitized.warnings);
    let to = if input.r#return.as_deref() == Some("blog") {
        format!("/{}", user.username)
    } else {
        "/cai-dat-blog".to_owned()
    };
    back(&session, "Đã lưu giao diện.", &to)
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct StudioLayoutInput {
    pub layout_preset: Option<String>,
}

/// PUT /cai-dat-blog/layout — hai kiểu gọi: JSON từ trình kéo-thả (trả JSON) hoặc form chọn mẫu bố cục ở Studio (redirect).
pub async fn save_layout(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let is_form = request.header("content-type").is_some_and(|ct| ct.contains("form"));
    if !is_form {
        let body: Value = request.json()?;
        let (_b, schema, _m) = portal_service::save_layout(
            &user,
            body.get("layout_preset").and_then(Value::as_str),
            body.get("zones").cloned(),
            body.get("modules").cloned(),
        )
        .await?;
        return Ok(laravel::http::Json(json!({ "data": { "layout_schema": schema } })).into_response());
    }
    let input = request.validate::<StudioLayoutInput>().await?;
    portal_service::save_layout(&user, input.layout_preset.as_deref(), None, None).await?;
    back(&session, "Đã đổi mẫu bố cục.", "/cai-dat-blog")
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct StudioModuleInput {
    #[validate(max_length(80))]
    pub title: Option<String>,
    #[validate(max_length(10000))]
    pub content_text: Option<String>,
    /// Form gửi trường ẩn `0` rồi checkbox `1`: giá trị cuối cùng thắng.
    pub is_visible: Option<String>,
    pub hide_title: Option<String>,
}

/// PUT /cai-dat-blog/modules/{key}
pub async fn update_module(
    Authenticated(user): Authenticated<User>,
    Params(key): Params<String>,
    session: Session,
    Valid(input): Valid<StudioModuleInput>,
) -> laravel::Result<Response> {
    let html = input
        .content_text
        .as_deref()
        .map(|t| format!("<p>{}</p>", crate::http::viewmodel::text_html(t).replace('\n', "<br>")));
    portal_service::update_module(
        &user,
        &key,
        input.title.as_deref(),
        html.as_deref(),
        input.hide_title.as_ref().map(|_| checked(&input.hide_title)),
        input.is_visible.as_ref().map(|_| checked(&input.is_visible)),
    )
    .await?;
    back(&session, "Đã lưu module.", "/cai-dat-blog")
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct StudioAudioInput {
    pub audio_enabled: Option<String>,
    pub audio_autoplay_opt_in: Option<String>,
    pub audio_provider: Option<String>,
    pub audio_url: Option<String>,
    pub audio_title: Option<String>,
    pub audio_artist: Option<String>,
    pub audio_file: Option<UploadedFile>,
}

/// PUT /cai-dat-blog/audio
pub async fn update_audio(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let input = request.validate::<StudioAudioInput>().await?;
    let mut enabled = checked(&input.audio_enabled);
    let mut provider = input.audio_provider.clone().unwrap_or_else(|| "none".into());
    let mut source = input.audio_url.clone().unwrap_or_default();
    let mut title = input.audio_title.clone().unwrap_or_default();
    // tệp tải lên thắng mọi cấu hình khác: bật nhạc nền, nguồn "upload", tên bài lấy từ tên tệp nếu để trống
    if let Some((bytes, name)) = file_bytes(input.audio_file.as_ref()).await? {
        let asset = asset_service::upload_asset(&user, &bytes, &name, Some("audio"), None, None).await?;
        enabled = true;
        provider = "upload".into();
        source = media_path(asset.id);
        if title.trim().is_empty() {
            let stem = name.rsplit_once('.').map_or(name.as_str(), |(stem, _)| stem);
            title = if stem.trim().is_empty() {
                "Nhạc nền tải lên".into()
            } else {
                stem.chars().take(120).collect()
            };
        }
    }
    write_service::update_audio(
        &user,
        enabled,
        &provider,
        &source,
        &title,
        input.audio_artist.as_deref().unwrap_or_default(),
        checked(&input.audio_autoplay_opt_in),
    )
    .await?;
    back(&session, "Đã lưu nhạc nền.", "/cai-dat-blog")
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct StudioFolderInput {
    #[validate(required, max_length(80))]
    pub name: String,
    #[validate(max_length(255))]
    pub description: Option<String>,
}

pub async fn folder_create(
    Authenticated(user): Authenticated<User>,
    session: Session,
    Valid(input): Valid<StudioFolderInput>,
) -> laravel::Result<Response> {
    let blog = write_service::ensure_blog_for_user(&user).await?;
    write_service::create_folder(blog.id, &input.name, input.description.as_deref(), None).await?;
    back(&session, "Đã tạo thư mục.", "/cai-dat-blog")
}

pub async fn folder_delete(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    let blog = write_service::ensure_blog_for_user(&user).await?;
    write_service::delete_folder(blog.id, id).await?;
    back(&session, "Đã xóa thư mục.", "/cai-dat-blog")
}

/// GET /cai-dat-blog/export — tải về toàn bộ dữ liệu blog của chính mình (JSON): thiết lập, giao diện, module, thư mục, bài viết (cả riêng tư).
pub async fn export(Authenticated(user): Authenticated<User>) -> laravel::Result<Response> {
    let snapshot = portal_service::my_portal(&user).await?;
    let blog = &snapshot.blog;
    let folders = write_service::list_folders(blog.id).await?;
    let posts = service::all_posts_for_export(blog).await?;
    let body = json!({
        "exported_at": laravel::now().to_string(),
        "blog": { "slug": blog.slug, "title": blog.title, "subtitle": blog.subtitle, "signature": blog.signature, "posts_per_page": blog.posts_per_page,
                  "default_visibility": blog.default_visibility, "default_allow_comments": blog.default_allow_comments, "audio_config": blog.audio_config,
                  "layout_preset": blog.layout_preset, "layout_schema": snapshot.layout_schema },
        "theme": snapshot.theme, "modules": snapshot.modules, "folders": folders, "posts": posts,
    });
    let file = format!("blog-{}.json", blog.slug);
    Ok(laravel::http::Json(body)
        .into_response()
        .with_header("content-disposition", format!("attachment; filename=\"{file}\"")))
}
