//! Trang tĩnh bằng view .sao gốc: giới thiệu, điều khoản, bảo mật, tải về (từng phần mềm) và thông báo.
//! Danh mục phần mềm là dữ liệu (`resources/data/downloads.json`); bộ cài do lệnh đồng bộ chép về đĩa `public`
//! (`downloads/<app>/release.json`) — lệnh `y360:downloads:sync`; chưa đồng bộ thì trang chỉ có liên kết GitHub, đúng như bản PHP.
use laravel::auth::{Auth, Authenticated};
use laravel::prelude::*;
use laravel::routing::Params;
use serde_json::{Value, json};

use crate::http::saola;
use crate::models::User;
use crate::modules::profile::ProfileService;

use super::web_home;

const CATALOG: &str = include_str!("../../../resources/data/downloads.json");

fn catalog() -> Value {
    serde_json::from_str(CATALOG).expect("downloads.json hợp lệ")
}

/// Các ứng dụng trong danh mục Tải về, theo thứ tự khai báo.
pub fn app_slugs() -> Vec<String> {
    catalog()["apps"].as_object().map(|apps| apps.keys().cloned().collect()).unwrap_or_default()
}

pub fn app_entry(slug: &str) -> Option<Value> {
    catalog()["apps"].get(slug).cloned()
}

async fn page(request: &Request, user: Option<&User>, view: &str, title: &str, data: Value) -> laravel::Result<Response> {
    let name = saola::site_name().await;
    saola::render_hybrid_page(request, "web", &format!("web.modules.community.{view}"), &format!("{title} — {name}"), data, user).await
}

pub async fn about(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    page(&request, auth.user().await?.as_ref(), "about", "Giới thiệu", json!({})).await
}

pub async fn terms(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    page(&request, auth.user().await?.as_ref(), "terms", "Điều khoản", json!({})).await
}

pub async fn privacy(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    page(&request, auth.user().await?.as_ref(), "privacy", "Chính sách bảo mật", json!({})).await
}

/// Hệ điều hành của người xem; rỗng nếu là điện thoại, máy tính bảng hoặc không rõ.
fn os_of(user_agent: &str) -> &'static str {
    let ua = user_agent;
    if ["Android", "iPhone", "iPad", "iPod"].iter().any(|m| ua.contains(m)) {
        ""
    } else if ua.contains("Windows") {
        "windows"
    } else if ua.contains("Mac OS X") {
        "mac"
    } else if ua.contains("Linux") {
        "linux"
    } else {
        ""
    }
}

async fn release(slug: &str) -> Value {
    let Ok(disk) = laravel::storage::disk("public") else { return json!({}) };
    match disk.get(&format!("downloads/{slug}/release.json")).await {
        Ok(raw) => serde_json::from_slice(&raw).unwrap_or_else(|_| json!({})),
        Err(_) => json!({}),
    }
}

fn s(v: &Value, k: &str) -> String {
    v.get(k).and_then(Value::as_str).unwrap_or_default().to_owned()
}

async fn app_data(slug: &str, os: &str, origin: &str) -> Option<Value> {
    let cat = catalog();
    let app = cat["apps"].get(slug)?;
    let rel = release(slug).await;
    let tag = s(&rel, "tag");
    let files: Vec<Value> = rel["files"]
        .as_array()
        .cloned()
        .unwrap_or_default()
        .iter()
        .map(|f| {
            let label = s(f, "label");
            let kind = if label.starts_with("macOS") { "mac" } else if label.starts_with("Windows") { "windows" } else { "linux" };
            let mb = f["size"].as_f64().unwrap_or(0.0) / 1_048_576.0;
            json!({
                "name": s(f, "name"), "label": label, "os": kind, "size": format!("{mb:.1} MB").replace('.', ","), "sha256": s(f, "sha256"),
                "url": format!("/storage/downloads/{slug}/{tag}/{}", s(f, "name")),
            })
        })
        .collect();
    let base = origin.trim_end_matches('/');
    let shell = format!("curl -fsSL {base}/install.sh | sh -s {slug}");
    let powershell = format!("$env:VN360_APP='{slug}'; irm {base}/install.ps1 | iex");

    let mut platforms: Vec<Value> = ["mac", "windows", "linux"]
        .iter()
        .map(|key| {
            let p = &cat["platforms"][key];
            let win = *key == "windows";
            json!({
                "name": s(p, "name"), "steps": p["steps"], "os": key, "current": *key == os,
                "files": files.iter().filter(|f| f["os"] == *key).cloned().collect::<Vec<_>>(),
                "command": if win { &powershell } else { &shell }, "terminal": if win { "PowerShell" } else { "Terminal" },
            })
        })
        .collect();
    platforms.sort_by_key(|p| !p["current"].as_bool().unwrap_or(false));
    let quick: Vec<Value> = platforms
        .iter()
        .filter(|p| !p["files"].as_array().unwrap().is_empty() && (os.is_empty() || p["current"] == true))
        .map(|p| {
            let mut f = p["files"][0].clone();
            f["platform"] = p["name"].clone();
            f
        })
        .collect();
    let repo = s(app, "repo");
    Some(json!({
        "slug": slug, "name": s(app, "name"), "description": s(app, "description"), "icon": s(app, "icon"),
        "features": app["features"], "screenshots": app["screenshots"], "usage": app["usage"], "notes": s(app, "notes"),
        "url": format!("/tai-ve/{slug}"), "github": format!("https://github.com/{repo}"), "releases": format!("https://github.com/{repo}/releases"),
        "version": tag, "files": files, "platforms": platforms, "quick": quick,
    }))
}

fn user_os(request: &Request) -> &'static str {
    os_of(request.header("user-agent").unwrap_or_default())
}

pub async fn downloads(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let os = user_os(&request);
    let origin = request.origin();
    let mut apps = Vec::new();
    if let Some(map) = catalog()["apps"].as_object() {
        for slug in map.keys() {
            apps.extend(app_data(slug, os, &origin).await);
        }
    }
    page(&request, auth.user().await?.as_ref(), "downloads", "Tải về", json!({ "apps": apps })).await
}

pub async fn download_app(Params(slug): Params<String>, auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let item = app_data(&slug, user_os(&request), &request.origin()).await.ok_or_else(|| laravel::abort(404))?;
    let title = format!("Tải {}", s(&item, "name"));
    page(&request, auth.user().await?.as_ref(), "download-app", &title, json!({ "item": item, "pageTitle": title })).await
}

/// `/thông-báo`: danh sách mới nhất, mục sau lần xem trước được tô "Mới"; xem xong thì đặt mốc đã xem.
pub async fn notices(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    let origin = request.origin();
    let seen = ProfileService::new().find_preferences(user.id).await?.and_then(|p| p.notices_seen_at);
    let blog = crate::modules::blog::write_service::blog_slug_of(user.id).await?;
    let home = format!("/{}", blog.as_ref().map(|b| b.1.clone()).unwrap_or_else(|| user.username.clone()));
    let items = web_home::activity(&user, blog.as_ref().map(|b| (b.0, home.as_str())), &origin, 40, false, seen).await?;
    ProfileService::new().mark_notices_seen(user.id).await?;
    
    page(&request, Some(&user), "notices", "Thông báo", json!({ "notices": items })).await
}
