//! Kho giao diện (`/kho-giao-dien`) và chế độ xem thử: `?mode=preview&theme=<mã>` dùng mẫu trong kho, `theme=draft` dùng CSS người xem vừa dán
//! (giữ trong session của họ). Xem thử không ghi gì vào blog: trang blog và `theme.css` chỉ đổi cách dựng cho request đó.
use laravel::auth::{Auth, Authenticated};
use laravel::http::{IntoResponse, Redirect};
use laravel::prelude::*;
use serde_json::{Value, json};

use crate::http::saola;
use crate::models::User;
use crate::support::css_sanitizer::CssAstSanitizer;

use super::models::Blog;
use super::{portal_service, write_service};

pub const DRAFT: &str = "draft";
pub const SESSION_KEY: &str = "y360_css_draft";
const MAX_CSS_BYTES: usize = 32768;

/// Mẫu trong kho: `(mã, nội dung CSS có đầu chú thích name/desc/colors)`.
const FILES: &[(&str, &str)] = &[
    ("bien-xanh", include_str!("../../../resources/data/themes-gallery/bien-xanh.css")),
    ("dem-day-sao", include_str!("../../../resources/data/themes-gallery/dem-day-sao.css")),
    ("giay-o-ly", include_str!("../../../resources/data/themes-gallery/giay-o-ly.css")),
    ("hoa-anh-dao", include_str!("../../../resources/data/themes-gallery/hoa-anh-dao.css")),
    ("hoang-hon", include_str!("../../../resources/data/themes-gallery/hoang-hon.css")),
    ("keo-ngot", include_str!("../../../resources/data/themes-gallery/keo-ngot.css")),
    ("neon", include_str!("../../../resources/data/themes-gallery/neon.css")),
    ("nhat-ky-cu", include_str!("../../../resources/data/themes-gallery/nhat-ky-cu.css")),
    ("quan-ca-phe", include_str!("../../../resources/data/themes-gallery/quan-ca-phe.css")),
    ("rung-la", include_str!("../../../resources/data/themes-gallery/rung-la.css")),
    ("toi-gian", include_str!("../../../resources/data/themes-gallery/toi-gian.css")),
    ("yahoo-co-dien", include_str!("../../../resources/data/themes-gallery/yahoo-co-dien.css")),
];

pub struct Theme {
    pub slug: String,
    pub name: String,
    pub desc: String,
    pub colors: Vec<String>,
    pub css: String,
}

fn header(raw: &str, key: &str) -> Option<String> {
    let start = raw.find(&format!("{key}:"))? + key.len() + 1;
    let rest = &raw[start..];
    let end = rest.find('\n').or_else(|| rest.find("*/")).unwrap_or(rest.len());
    Some(rest[..end].trim().trim_end_matches("*/").trim().to_owned())
}

pub fn all() -> Vec<Theme> {
    FILES
        .iter()
        .map(|(slug, raw)| Theme {
            slug: (*slug).to_owned(),
            name: header(raw, "name").unwrap_or_else(|| (*slug).to_owned()),
            desc: header(raw, "desc").unwrap_or_default(),
            colors: header(raw, "colors").unwrap_or_else(|| "#ffffff,#dddddd,#0000bb".into()).split(',').map(|c| c.trim().to_owned()).collect(),
            css: (*raw).to_owned(),
        })
        .collect()
}

/// Chuỗi truy vấn bật xem thử một mẫu.
pub fn query(theme: &str) -> String {
    format!("mode=preview&theme={theme}")
}

pub struct Preview {
    pub slug: String,
    pub name: String,
    pub css: String,
}

/// Mẫu đang xem thử ở request này; `None` nếu không có, mã lạ hoặc bản nháp rỗng.
pub fn previewing(mode: Option<&str>, theme: Option<&str>, session: Option<&Session>) -> Option<Preview> {
    let key = theme.filter(|t| !t.is_empty())?;
    if mode != Some("preview") {
        return None;
    }
    if key == DRAFT {
        let css = session.and_then(|s| s.get::<String>(SESSION_KEY)).unwrap_or_default();
        return (!css.is_empty()).then(|| Preview { slug: DRAFT.into(), name: "CSS của bạn".into(), css });
    }
    all().into_iter().find(|t| t.slug == key).map(|t| Preview { slug: t.slug, name: t.name, css: t.css })
}

/// CSS đã kiểm duyệt và khóa vào đúng blog (cộng cảnh báo của bộ lọc).
pub fn compile(preview: &Preview, blog: &Blog) -> (String, Vec<String>) {
    let out = CssAstSanitizer::new().sanitize(&preview.css, blog.id);
    (out.css, out.warnings)
}

/// `theme.css` ở chế độ xem thử: nền mặc định + CSS xem thử, thay cả màu đã chọn lẫn CSS riêng của blog.
pub fn preview_theme_css(preview: &Preview, blog: &Blog) -> String {
    let (css, _) = compile(preview, blog);
    let mut out = portal_service::build_theme_css(blog, None);
    out.push('\n');
    out.push_str(&css);
    out
}

/// Phần bổ sung cho dữ liệu trang blog khi đang xem thử: giao diện, `css_url` riêng và khung `preview`.
pub fn apply_to_page(data: &mut serde_json::Map<String, Value>, preview: &Preview, blog: &Blog) {
    let (_, warnings) = compile(preview, blog);
    let stamp = preview.css.bytes().fold(0u32, |h, b| h.wrapping_mul(31).wrapping_add(u32::from(b)));
    data.insert("pageTheme".into(), json!("classic"));
    if let Some(b) = data.get_mut("blog").and_then(Value::as_object_mut) {
        b.insert("css_url".into(), json!(format!("/{}/theme.css?{}&t={stamp}", blog.slug, query(&preview.slug))));
    }
    data.insert("preview".into(), json!({ "name": preview.name, "css": preview.css, "warnings": warnings.into_iter().take(8).collect::<Vec<_>>() }));
}

// ---------------------------------------------------------------------------
// Trang kho giao diện
// ---------------------------------------------------------------------------

pub async fn show(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let mine = match &user {
        Some(u) => format!("/{}", write_service::ensure_blog_for_user(u).await?.slug),
        None => String::new(),
    };
    // blog mẫu: "demo" nếu có, không thì blog đầu tiên
    let sample = match Blog::query().filter(Blog::slug.eq("demo")).first().await? {
        Some(b) => Some(b),
        None => Blog::query().order_by(Blog::id.asc()).first().await?,
    };
    let sample_url = sample.map(|b| format!("/{}", b.slug)).unwrap_or_else(|| mine.clone());
    let themes: Vec<Value> = all()
        .iter()
        .map(|t| {
            let at = |i: usize, d: &str| t.colors.get(i).cloned().unwrap_or_else(|| d.to_owned());
            json!({
                "slug": t.slug, "name": t.name, "desc": t.desc, "css": t.css,
                "bg": at(0, "#ffffff"), "bar": at(1, "#dddddd"), "link": at(2, "#0000bb"),
                "sample_url": if sample_url.is_empty() { String::new() } else { format!("{sample_url}?{}", query(&t.slug)) },
                "mine_url": if mine.is_empty() { String::new() } else { format!("{mine}?{}", query(&t.slug)) },
            })
        })
        .collect();
    let draft = request.session().ok().and_then(|s| s.get::<String>(SESSION_KEY)).unwrap_or_default();
    let data = json!({ "hasBlog": user.is_some(), "themes": themes, "draftCss": draft });
    saola::render_hybrid_page(&request, "web", "web.modules.blog-portal.gallery", "Kho giao diện", data, user.as_ref()).await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct DraftInput {
    pub css: Option<String>,
    /// Hộp thoại trên blog gửi ô "CSS tự tạo" với tên này.
    pub raw_custom_css: Option<String>,
}

/// Lưu CSS dán vào session của người xem rồi mở blog của họ ở chế độ xem thử.
pub async fn preview_draft(Authenticated(user): Authenticated<User>, session: Session, request: Request) -> laravel::Result<Response> {
    let input = request.validate::<DraftInput>().await?;
    let css = input.css.or(input.raw_custom_css).unwrap_or_default();
    if css.trim().is_empty() {
        return Err(laravel::validation::InvalidInput::new().with("css", "Vui lòng dán CSS muốn xem thử.").into());
    }
    if css.len() > MAX_CSS_BYTES {
        return Err(laravel::validation::InvalidInput::new().with("css", "CSS tối đa 32 KB.").into());
    }
    session.put(SESSION_KEY, &css);
    let slug = write_service::ensure_blog_for_user(&user).await?.slug;
    // `t` đổi mỗi lần để router client và trình duyệt không dùng lại trang xem thử cũ
    let stamp = laravel::now().timestamp();
    Ok(Redirect::to(format!("/{slug}?{}&t={stamp}", query(DRAFT))).into_response())
}

// ---------------------------------------------------------------------------
// Hướng dẫn thiết kế blog (tài liệu .md → HTML)
// ---------------------------------------------------------------------------

const GUIDE_MD: &str = include_str!("../../../resources/docs/huong-dan-css.md");

fn safe_link(url: &str) -> bool {
    let u = url.trim().to_ascii_lowercase();
    u.starts_with('/') || u.starts_with('#') || u.starts_with("http://") || u.starts_with("https://") || u.starts_with("mailto:")
}

/// Markdown → HTML: HTML thô bị loại, liên kết lạ (`javascript:`…) bị vô hiệu, mỗi đoạn mã có nút Sao chép riêng
/// (khối chữ minh họa cú pháp không cần nút; CSS và lời nhắn cho AI thì có).
fn guide_html() -> &'static str {
    use pulldown_cmark::{CodeBlockKind, Event, Options, Parser, Tag, TagEnd, html};
    use std::sync::OnceLock;
    static HTML: OnceLock<String> = OnceLock::new();
    HTML.get_or_init(|| {
        let mut events: Vec<Event> = Vec::new();
        let mut code: Option<(String, String)> = None;
        let mut n = 0;
        for event in Parser::new_ext(GUIDE_MD, Options::ENABLE_TABLES) {
            match event {
                Event::Html(_) | Event::InlineHtml(_) => {}
                Event::Start(Tag::CodeBlock(kind)) => {
                    let lang = match kind {
                        CodeBlockKind::Fenced(l) => l.to_string(),
                        CodeBlockKind::Indented => String::new(),
                    };
                    code = Some((lang, String::new()));
                }
                Event::Text(t) if code.is_some() => code.as_mut().unwrap().1.push_str(&t),
                Event::End(TagEnd::CodeBlock) => {
                    let (lang, body) = code.take().unwrap_or_default();
                    let esc = crate::http::viewmodel::text_html(&body);
                    let class = if lang.is_empty() { String::new() } else { format!(" class=\"language-{lang}\"") };
                    if lang == "text" && !body.contains("Đọc tài liệu") {
                        events.push(Event::Html(format!("<pre><code{class}>{esc}</code></pre>\n").into()));
                    } else {
                        n += 1;
                        events.push(Event::Html(
                            format!("<div class=\"y360-code-block\"><button type=\"button\" class=\"y360-btn y360-btn-secondary\" data-copy=\"#doan-{n}\">Sao chép</button><pre><code id=\"doan-{n}\"{class}>{esc}</code></pre></div>\n").into(),
                        ));
                    }
                }
                Event::Start(Tag::Link { link_type, dest_url, title, id }) if !safe_link(&dest_url) => {
                    events.push(Event::Start(Tag::Link { link_type, dest_url: "#".into(), title, id }));
                }
                Event::Start(Tag::Image { link_type, dest_url, title, id }) if !safe_link(&dest_url) => {
                    events.push(Event::Start(Tag::Image { link_type, dest_url: "#".into(), title, id }));
                }
                other => events.push(other),
            }
        }
        let mut out = String::new();
        html::push_html(&mut out, events.into_iter());
        out
    })
}

pub async fn css_guide(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let user = auth.user().await?;
    saola::render_hybrid_page(&request, "web", "web.modules.blog-portal.css-guide", "Hướng dẫn thiết kế blog", json!({ "guideHtml": guide_html() }), user.as_ref()).await
}

pub async fn css_guide_download() -> Response {
    (laravel::http::StatusCode::OK, GUIDE_MD)
        .into_response()
        .with_header("content-type", "text/markdown; charset=utf-8")
        .with_header("content-disposition", "attachment; filename=\"huong-dan-css-blog.md\"")
        .with_header("x-content-type-options", "nosniff")
}
