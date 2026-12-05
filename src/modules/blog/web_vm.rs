//! View-model của view .sao gốc cho cụm blog (`blog/index`, `blog/show`, `blog/guestbook`…).
//!
//! Bản PHP dựng sẵn "khung blog" (`blog`, `blogSettings`, `author`…) và nhãn (`published_label`, `visibility_label`, `excerpt_html`…) trong controller;
//! ở đây DTO của service giữ dữ liệu thô nên lớp này dựng lại: giờ UTC đổi sang múi giờ hiển thị, văn bản người dùng được thoát HTML,
//! `blogSettings` suy ra từ blog + giao diện (preset, token) hiện có của bản Rust.
use laravel::str::Uuid;
use serde_json::{Map, Value, json};

use crate::http::viewmodel::{flag, s, text_html, time_label};
use crate::models::User;

use super::models::{CommentDto, FolderCount, GuestbookEntryDto, LinkedPost, PortalSnapshotDto, Tag};

/// Nhãn quyền xem (đúng chữ của bản gốc).
pub fn visibility_label(visibility: &str) -> &'static str {
    match visibility {
        "public" => "Công khai",
        "friends" => "Bạn bè",
        "family" => "Gia đình",
        "close" => "Bạn thân",
        "private" => "Riêng tư",
        _ => "Công khai",
    }
}

/// Khung dùng chung của mọi trang blog: `blog`, `blogSettings`, `author`, `owner`, `audioConfig`, `isOwner`, `pageContext`.
pub fn chrome(snapshot: &PortalSnapshotDto, viewer: Option<&User>, page_context: &str) -> Map<String, Value> {
    let blog = &snapshot.blog;
    let username = snapshot.owner.username.clone();
    let home = format!("/{username}");
    let layout = match super::layout::resolve_preset(&blog.layout_preset) {
        "2col_narrow_wide" => "left-sidebar",
        "2col_wide_narrow" => "right-sidebar",
        _ => "three-column",
    };
    let mut out = Map::new();
    out.insert(
        "blog".into(),
        json!({
            "id": blog.id, "slug": blog.slug, "layout_preset": blog.layout_preset,
            "css_url": snapshot.theme.theme_css_url,
            "home_url": home, "entries_url": format!("{home}/blog"), "guestbook_url": format!("{home}/guestbook"),
            "profile_url": format!("{home}/profile"), "rss_url": format!("{home}/rss"),
        }),
    );
    out.insert(
        "blogSettings".into(),
        json!({
            "blog_title": blog.title,
            "blog_description": blog.subtitle.clone().unwrap_or_default(),
            "header_image_url": snapshot.header_image_url,
            "blog_font": token(snapshot, "blog_font", "tahoma"), "blog_bg_pattern": token(snapshot, "blog_bg_pattern", "none"), "blog_layout": layout,
            "blog_signature": blog.signature.clone().unwrap_or_default(),
            "posts_per_page": blog.posts_per_page,
            "show_tags": true, "show_blast": true, "show_visitors": true,
            "show_custom_box": false, "custom_box_title": "", "custom_box_content": "",
            "music_title": "", "music_url": "",
        }),
    );
    out.insert("author".into(), json!(snapshot.owner));
    out.insert("owner".into(), json!(snapshot.owner));
    out.insert("audioConfig".into(), audio_config(blog.audio_config.as_ref()));
    out.insert("isOwner".into(), json!(viewer.is_some_and(|u| u.id == blog.user_id)));
    out.insert("pageContext".into(), json!(page_context));
    out
}

/// Token giao diện của blog (phông, hoạ tiết…) từ phần người dùng đã chỉnh; không có thì dùng mặc định.
fn token(snapshot: &PortalSnapshotDto, key: &str, default: &str) -> String {
    snapshot.theme.design_tokens.get(key).and_then(Value::as_str).unwrap_or(default).to_owned()
}

fn tag_links(tags: &[Tag]) -> Vec<Value> {
    tags.iter().map(|t| json!({ "slug": t.slug, "name": t.name })).collect()
}

/// Dòng bài trong danh sách (`blog/index`).
pub fn post_rows(posts: &[LinkedPost], folders: &[FolderCount], tags: &std::collections::HashMap<Uuid, Vec<Tag>>) -> Vec<Value> {
    posts
        .iter()
        .map(|linked| {
            let p = &linked.post;
            let folder = p.folder_id.and_then(|id| folders.iter().find(|f| f.id == id)).map(|f| f.name.clone()).unwrap_or_default();
            json!({
                "id": p.id, "title": p.title, "url": linked.url,
                "is_highlighted": p.is_highlighted,
                "published_label": time_label(&json!(p.published_at)),
                "visibility_label": visibility_label(&p.visibility),
                "folder_name": folder,
                "mood": p.mood.clone().unwrap_or_default(),
                "view_count": p.view_count,
                "excerpt_html": text_html(&p.excerpt),
                "tags": tag_links(tags.get(&p.id).map(Vec::as_slice).unwrap_or(&[])),
            })
        })
        .collect()
}

pub fn folder_rows(folders: &[FolderCount], entries_url: &str) -> Vec<Value> {
    folders.iter().map(|f| json!({ "id": f.id, "name": f.name, "count": f.count, "url": format!("{entries_url}?folder={}", f.slug) })).collect()
}

/// Bình luận: view gốc đọc `author_name`, `author_avatar`, `author_url`, `content_html`, `created_label`, `is_reply`, `can_delete`.
pub fn comment_rows(comments: &[CommentDto], viewer: Option<&User>, blog_owner_id: Uuid) -> Vec<Value> {
    comments
        .iter()
        .map(|c| {
            let (name, url, avatar) = crate::http::viewmodel::person(c.author.as_ref().map(|m| json!(m)).as_ref());
            let can_delete = viewer.is_some_and(|u| u.id == c.author_id || u.id == blog_owner_id);
            json!({
                "id": c.id, "is_reply": c.parent_id.is_some(),
                "author_name": name, "author_url": url, "author_avatar": avatar,
                "content_html": text_html(&c.body), "created_label": time_label(&json!(c.created_at)),
                "can_delete": can_delete,
            })
        })
        .collect()
}

/// Lưu bút: `author_*`, `content_html`, `created_label`, `is_private`, `can_delete`.
pub fn guestbook_rows(entries: &[GuestbookEntryDto], viewer: Option<&User>, blog_owner_id: Uuid) -> Vec<Value> {
    entries
        .iter()
        .map(|e| {
            let (name, url, avatar) = crate::http::viewmodel::person(e.author.as_ref().map(|m| json!(m)).as_ref());
            let can_delete = viewer.is_some_and(|u| u.id == e.author_id || u.id == blog_owner_id);
            json!({
                "id": e.id, "is_private": e.is_private,
                "author_name": name, "author_url": url, "author_avatar": avatar,
                "content_html": text_html(&e.body), "created_label": time_label(&json!(e.created_at)),
                "can_delete": can_delete,
            })
        })
        .collect()
}

/// Phân trang: `currentPage`, `lastPage`, `prevUrl`, `nextUrl` (URL đã mang sẵn bộ lọc của query string).
pub fn pagination(page: &Value) -> Value {
    let n = |k: &str| page.get(k).and_then(Value::as_i64).unwrap_or(1);
    json!({
        "currentPage": n("current_page"), "lastPage": n("last_page"),
        "prevUrl": s(page, "prev_page_url"), "nextUrl": s(page, "next_page_url"),
    })
}

/// Nhãn gạch đầu dòng "đang lọc" của danh sách.
pub fn active_filters(folder: &str, tag: &str, month: &str, q: &str, folders: &[FolderCount]) -> Value {
    let folder_name = folders.iter().find(|f| f.slug == folder).map(|f| f.name.clone()).unwrap_or_default();
    json!({ "activeTag": tag, "activeFolder": folder_name, "activeMonth": month, "activeQuery": q })
}

/// Blast mới nhất của chủ blog (view gốc đọc `symbol`, `mood_symbol`, `mood_label`, `content_html`); `{}` khi chưa có.
pub fn latest_blast(blast: Option<&Value>) -> Value {
    let Some(b) = blast else { return json!({}) };
    json!({
        "id": b.get("id"), "symbol": s(b, "icon_symbol"), "mood_symbol": s(b, "mood_symbol"), "mood_label": s(b, "mood_type"),
        "content_html": text_html(&s(b, "content")), "reply_count": b.get("reply_count").cloned().unwrap_or(json!(0)),
        "created_label": time_label(b.get("created_at").unwrap_or(&Value::Null)),
        "url": format!("/blast/{}", b.get("id").and_then(Value::as_str).unwrap_or_default()),
        "link": s(b, "link"),
    })
}

/// Như [`post_rows`] nhưng từ JSON của một trang phân trang (`data` = các `LinkedPost` đã tuần tự hoá).
pub fn post_rows_from_page(page: &Value, folders: &[FolderCount], tags: &std::collections::HashMap<Uuid, Vec<Tag>>) -> Vec<Value> {
    page.get("data")
        .and_then(Value::as_array)
        .map(|rows| {
            rows.iter()
                .map(|p| {
                    let id = p.get("id").cloned().unwrap_or(Value::Null);
                    let folder = p.get("folder_id").and_then(Value::as_str).and_then(|fid| folders.iter().find(|f| f.id.to_string() == fid)).map(|f| f.name.clone()).unwrap_or_default();
                    json!({
                        "id": id, "title": s(p, "title"), "url": s(p, "url"),
                        "is_highlighted": flag(p, "is_highlighted"),
                        "published_label": time_label(p.get("published_at").unwrap_or(&Value::Null)),
                        "visibility_label": visibility_label(&s(p, "visibility")),
                        "folder_name": folder,
                        "mood": s(p, "mood"), "mood_icon": mood_icon(&s(p, "mood")),
                        "folder_slug": p.get("folder_id").and_then(Value::as_str).and_then(|fid| folders.iter().find(|f| f.id.to_string() == fid)).map(|f| f.slug.clone()).unwrap_or_default(),
                        "view_count": p.get("view_count").cloned().unwrap_or(json!(0)),
                        "excerpt_html": text_html(&s(p, "excerpt")),
                        "tags": tag_links(id.as_str().and_then(|i| i.parse::<Uuid>().ok()).and_then(|i| tags.get(&i)).map(Vec::as_slice).unwrap_or(&[])),
                    })
                })
                .collect()
        })
        .unwrap_or_default()
}

/// Tâm trạng của bài viết (`config/yahoo360.php` → `moods`).
pub fn moods() -> Vec<Value> {
    [
        ("vui-ve", "Vui vẻ 😊"),
        ("hoai-niem", "Hoài niệm 🕰️"),
        ("lang-man", "Lãng mạn 🌸"),
        ("suy-tu", "Suy tư 💭"),
        ("hao-hung", "Hào hứng 🎉"),
        ("met-moi", "Mệt mỏi 😮‍💨"),
        ("binh-yen", "Bình yên 🍃"),
    ]
    .iter()
    .map(|(key, label)| json!({ "key": key, "label": label }))
    .collect()
}

/// `postData` của form soạn bài. `old` ghi đè (dữ liệu cũ sau khi validate hỏng); `base` là bài đang sửa hoặc mặc định.
pub fn post_data(base: Value, old: &dyn Fn(&str) -> Option<String>) -> Value {
    let mut map = base.as_object().cloned().unwrap_or_default();
    for key in ["title", "content_html", "mood", "tags", "visibility", "published_at"] {
        if let Some(v) = old(key) {
            map.insert(key.into(), json!(v));
        }
    }
    if let Some(v) = old("content_blocks") {
        map.insert("content_blocks_json".into(), json!(v));
    }
    if let Some(v) = old("folder_id") {
        map.insert("folder_id".into(), json!(v));
    }
    // Ô slug bị disabled thì không được gửi: có giá trị cũ nghĩa là người viết đã bật sửa đường dẫn.
    if let Some(v) = old("slug") {
        map.insert("slug".into(), json!(v));
        map.insert("slug_editing".into(), json!(true));
    }
    Value::Object(map)
}

/// Biểu tượng của tâm trạng bài viết (rỗng khi không có tâm trạng).
pub fn mood_icon(mood: &str) -> &'static str {
    match mood {
        "" => "",
        "vui-ve" => "😊",
        "hoai-niem" => "🕰️",
        "lang-man" => "🌸",
        "suy-tu" => "💭",
        "hao-hung" => "🎉",
        "met-moi" => "😮‍💨",
        "binh-yen" => "🍃",
        _ => "💬",
    }
}

/// `audioConfig` đủ khoá mà view đọc (mặc định: tắt).
pub fn audio_config(raw: Option<&Value>) -> Value {
    let mut base = json!({ "enabled": false, "provider": "none", "title": "", "artist": "", "embed_url": "", "source_url": "", "autoplay_opt_in": false });
    if let (Some(map), Some(Value::Object(extra))) = (base.as_object_mut(), raw) {
        for (k, v) in extra {
            if !v.is_null() {
                map.insert(k.clone(), v.clone());
            }
        }
    }
    base
}
