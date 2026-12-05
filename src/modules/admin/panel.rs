//! Dữ liệu khung quản trị (menu, thương hiệu, tài khoản, ngôn ngữ) cho theme `classic` của gói admin — cùng hợp đồng
//! với `Saola\Admin\Http\PanelData` bên PHP; mọi trang quản trị dùng chung.
use laravel::prelude::*;
use saola_permission::Operation;
use serde_json::{Value, json};

use super::web::{can, ensure_access};
use crate::http::saola;
use crate::models::User;

/// Đường nét biểu tượng menu (bộ nhỏ của `NavigationIcons`).
fn icon_path(name: &str) -> &'static str {
    match name {
        "dashboard" => "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
        "users" => "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M17 4a4 4 0 0 1 0 8 M22 21v-2a4 4 0 0 0-3-3.9",
        "media" => "M3 3h18v18H3z M3 16l5-5 5 5 3-3 5 5 M15 7h.01",
        "language" => "M3 5h12 M9 3v2 M6 5c0 6 3 9 8 11 M12 5c0 6-3 9-8 11 M14 21l4-10 4 10 M16 17h4",
        "settings" => "M9 3h6l1 3 3 1 2 5-2 5-3 1-1 3H9l-1-3-3-1-2-5 2-5 3-1z M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8",
        "list" => "M8 6h13 M8 12h13 M8 18h13 M3 6h.01 M3 12h.01 M3 18h.01",
        "file-text" => "M6 3h9l4 4v14H6z M14 3v5h5 M9 13h6 M9 17h6",
        "mail" => "M3 5h18v14H3zM3 6l9 7 9-7",
        "message-circle" => "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z",
        "flag" => "M5 21V4 M5 4h12l-2 4 2 4H5",
        "star" => "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z",
        "shield" => "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
        _ => "M3 7V5h6l2 2h10v13H3z",
    }
}

/// Mục menu: `(khoá, tiêu đề, url, biểu tượng, mô-đun quyền, thao tác)`. Thứ tự như `order` của bản PHP.
type MenuItem = (&'static str, &'static str, &'static str, &'static str, &'static [&'static str], Operation);
const MENU: [MenuItem; 7] = [
    ("users", "admin.users.title", "/admin/users", "users", &["users"], Operation::Read),
    ("posts", "admin.posts.title", "/admin/posts", "file-text", &["posts"], Operation::Read),
    ("comments", "admin.comments.title", "/admin/comments", "message-circle", &["comments"], Operation::Read),
    ("reports", "admin.reports.title", "/admin/reports", "flag", &["reports"], Operation::Read),
    ("community", "admin.community.title", "/admin/community", "star", &["community"], Operation::Read),
    ("feedback", "admin.feedback.title", "/admin/feedback", "mail", &["feedback"], Operation::Read),
    ("roles", "admin.roles.title", "/admin/roles", "shield", &["roles"], Operation::Read),
];

/// Nhóm cài đặt: `(khoá nhóm, danh mục, khoá tiêu đề danh mục, mô-đun quyền)`.
pub const SETTING_GROUPS: [(&str, &str, &str, &str); 10] = [
    ("general", "general", "admin.settings.categories.general", "settings"),
    ("branding", "general", "admin.settings.categories.general", "settings"),
    ("seo", "general", "admin.settings.categories.general", "settings"),
    ("pwa", "general", "admin.settings.categories.general", "settings"),
    ("contact", "company", "admin.settings.categories.company", "settings"),
    ("company", "company", "admin.settings.categories.company", "settings"),
    ("system-display", "system", "admin.settings.categories.system", "system"),
    ("embed-code", "system", "admin.settings.categories.system", "system"),
    ("mail", "system", "admin.settings.categories.system", "system"),
    ("system", "system", "admin.settings.categories.system", "system"),
];

async fn navigation(user: &User, current: &str) -> laravel::Result<Vec<Value>> {
    let mut items: Vec<Value> = Vec::new();
    for (key, title, url, icon, module, op) in MENU {
        if can(user, module, op).await? {
            items.push(json!({ "key": key, "titleKey": title, "url": url, "iconPath": icon_path(icon), "children": [] }));
        }
    }
    if can(user, &["media"], Operation::Read).await? {
        items.push(json!({ "key": "media", "titleKey": "admin.media.title", "url": "/admin/media", "iconPath": icon_path("media"), "children": [] }));
    }
    if can(user, &["languages"], Operation::Read).await? {
        items.push(json!({ "key": "languages", "titleKey": "admin.languages.title", "url": "/admin/languages", "iconPath": icon_path("language"), "children": [] }));
    }
    // Cài đặt: một mục cha, con theo danh mục (mỗi danh mục trỏ tới nhóm đầu tiên của nó).
    let mut children: Vec<Value> = Vec::new();
    let mut seen: Vec<&str> = Vec::new();
    for (group, category, title, module) in SETTING_GROUPS {
        if seen.contains(&category) || !can(user, &[module], Operation::Read).await? {
            continue;
        }
        seen.push(category);
        children.push(json!({ "key": format!("settings.{category}"), "titleKey": title, "url": format!("/admin/settings/{group}"), "active": false }));
    }
    if let Some(first) = children.first() {
        items.push(json!({ "key": "settings", "titleKey": "admin.settings.title", "url": first["url"], "iconPath": icon_path("settings"), "children": children }));
    }
    for item in &mut items {
        let key = item["key"].as_str().unwrap_or_default().to_owned();
        let kids: Vec<Value> = item["children"].as_array().cloned().unwrap_or_default().into_iter().map(|mut c| {
            c["active"] = json!(c["key"].as_str() == Some(current));
            c
        }).collect();
        let active = key == current || (key == "settings" && current.starts_with("settings."));
        item["children"] = json!(kids);
        item["active"] = json!(active);
        item["open"] = json!(active);
    }
    Ok(items)
}

/// Khung chung của mọi trang: `current` là khoá menu đang mở (`users`, `settings.general`…).
pub async fn shell(user: &User, current: &str, session_token: &str) -> laravel::Result<Value> {
    let brand = saola::site_name().await;
    let site = saola::site_object().await;
    let image = |group: &str, key: &str| site[group][key].as_str().map(str::to_owned).unwrap_or_default();
    let logo = [image("branding", "logo_dark_url"), image("branding", "logo_url")].into_iter().find(|s| !s.is_empty()).unwrap_or_default();
    let compact = [logo.clone(), image("branding", "favicon_url")].into_iter().find(|s| !s.is_empty()).unwrap_or_default();
    let name = crate::modules::profile::ProfileService::new()
        .find_profile(user.id)
        .await?
        .and_then(|p| p.display_name)
        .filter(|n| !n.trim().is_empty())
        .unwrap_or_else(|| user.username.clone());
    let initials: String = {
        let parts: Vec<&str> = name.split_whitespace().collect();
        match parts.as_slice() {
            [] => "U".to_owned(),
            [only] => only.chars().take(1).collect::<String>().to_uppercase(),
            [first, .., last] => format!("{}{}", first.chars().take(1).collect::<String>(), last.chars().take(1).collect::<String>()).to_uppercase(),
        }
    };
    let state = super::language::state().await.unwrap_or(Value::Null);
    let ui_default = state["uiDefault"].as_str().unwrap_or("vi").to_owned();
    let mut locales: Vec<Value> = super::language::ui_locales().await.into_iter().map(|l| json!({ "code": l["code"], "name": l["name"] })).collect();
    if locales.is_empty() {
        locales.push(json!({ "code": "vi", "name": "Tiếng Việt" }));
    }
    Ok(json!({
        "brand": brand,
        "branding": { "logoUrl": logo, "compactLogoUrl": compact, "showBrandText": true, "initials": brand.chars().take(1).collect::<String>().to_uppercase() },
        "currentPage": current,
        "navigation": navigation(user, current).await?,
        "locales": locales,
        "uiLocale": ui_default,
        "dictionaryPattern": "/admin/_dictionary/_locale_",
        "account": {
            "name": name, "email": user.email, "subtitle": "", "avatar": "", "initials": initials,
            "links": [{ "key": "profile", "titleKey": "admin.shell.profile", "url": "/cai-dat" }],
            "logoutUrl": "/dang-xuat", "logoutMethod": "POST", "csrfToken": session_token,
        },
    }))
}

/// Ngôn ngữ giao diện admin người dùng đã chọn (lưu ở phiên khi đổi), mặc định `vi`.
pub fn ui_locale(request: &Request) -> String {
    request.session().ok().and_then(|s| s.get::<String>(super::language::UI_LOCALE_KEY)).filter(|l| ["vi", "en"].contains(&l.as_str())).unwrap_or_else(|| "vi".to_owned())
}

/// Dựng một trang quản trị: khung + dữ liệu riêng của trang, view `admin.pages.<page>` (HTML hay envelope tuỳ yêu cầu).
pub async fn page(request: &Request, user: &User, current: &str, page_view: &str, title_key: &str, data: Value) -> laravel::Result<Response> {
    ensure_access(user).await?;
    let token = request.session().ok().map(|s| s.token()).unwrap_or_default();
    let mut merged = shell(user, current, &token).await?;
    // Ngôn ngữ giao diện người dùng đã chọn (lưu ở phiên khi đổi), chỉ nhận nếu còn bật.
    if let Some(chosen) = request.session().ok().and_then(|s| s.get::<String>(super::language::UI_LOCALE_KEY))
        && merged["locales"].as_array().is_some_and(|l| l.iter().any(|x| x["code"] == chosen.as_str())) {
            merged["uiLocale"] = json!(chosen);
        }
    if let (Value::Object(m), Value::Object(extra)) = (&mut merged, data) {
        m.extend(extra);
    }
    merged["page"] = json!({ "titleKey": title_key });
    let title = merged["brand"].as_str().unwrap_or("Admin").to_owned();
    saola::render_hybrid_page(request, "admin", &format!("admin.pages.{page_view}"), &title, merged, Some(user)).await
}
