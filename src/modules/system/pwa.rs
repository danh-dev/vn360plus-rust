//! Ứng dụng web cài được (PWA) theo nhóm cài đặt `pwa`, rơi về general/branding khi để trống (như `Saola\\Admin\\Pwa` của bản PHP).
use laravel::http::{IntoResponse, Response, StatusCode};
use serde_json::{Value, json};

use crate::http::saola::site_object;

/// Service worker tối thiểu: cài được, luôn đi mạng (không có rủi ro cache cũ).
const SERVICE_WORKER: &str = "self.addEventListener('install',()=>self.skipWaiting());\nself.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));\nself.addEventListener('fetch',()=>{});\n";

pub async fn manifest() -> laravel::Result<Response> {
    let site = site_object().await;
    if site["pwa"]["enabled"] != true {
        return Err(laravel::abort(404));
    }
    Ok((StatusCode::OK, [("content-type", "application/manifest+json")], build_manifest(&site).to_string()).into_response())
}

pub async fn service_worker() -> laravel::Result<Response> {
    if site_object().await["pwa"]["enabled"] != true {
        return Err(laravel::abort(404));
    }
    Ok((StatusCode::OK, [("content-type", "text/javascript"), ("cache-control", "no-cache"), ("service-worker-allowed", "/")], SERVICE_WORKER).into_response())
}

fn build_manifest(site: &Value) -> Value {
    let pick = |keys: &[(&str, &str)]| {
        keys.iter().map(|(g, k)| site[*g][*k].as_str().unwrap_or_default().trim()).find(|v| !v.is_empty()).unwrap_or_default().to_owned()
    };
    let color = |key: &str| {
        let v = site["pwa"][key].as_str().unwrap_or_default();
        if v.len() == 7 && v.starts_with('#') && v[1..].chars().all(|c| c.is_ascii_hexdigit()) { v.to_owned() } else { "#ffffff".to_owned() }
    };
    let name = pick(&[("pwa", "name"), ("general", "website_name")]);
    let short: String = { let s = pick(&[("pwa", "short_name"), ("general", "short_name")]); if s.is_empty() { name.clone() } else { s } }.chars().take(30).collect();
    let icon192 = safe_url(&pick(&[("pwa", "icon_192_url"), ("branding", "favicon_url")]));
    let icon512 = Some(safe_url(&pick(&[("pwa", "icon_512_url")]))).filter(|u| !u.is_empty()).unwrap_or_else(|| icon192.clone());
    let maskable = safe_url(&pick(&[("pwa", "icon_maskable_url")]));
    let mut icons = Vec::new();
    for (src, sizes, purpose) in [(&icon192, "192x192", "any"), (&icon512, "512x512", "any"), (&maskable, "512x512", "maskable")] {
        if !src.is_empty() {
            icons.push(json!({ "src": src, "sizes": sizes, "type": "image/png", "purpose": purpose }));
        }
    }
    let start = Some(safe_url(&pick(&[("pwa", "start_url")]))).filter(|u| !u.is_empty()).unwrap_or_else(|| "/".to_owned());
    let mut out = json!({
        "name": name, "short_name": short, "description": pick(&[("pwa", "description"), ("general", "description")]),
        "start_url": start, "scope": "/", "display": site["pwa"]["display"].as_str().unwrap_or("standalone"),
        "theme_color": color("theme_color"), "background_color": color("background_color"), "icons": icons,
    });
    if let Value::Object(map) = &mut out {
        map.retain(|_, v| v != "" && v != &json!([]));
    }
    out
}

/// Chỉ nhận đường dẫn gốc `/…` (không `//`) hoặc http(s) tuyệt đối, không ký tự điều khiển/khoảng trắng/`\\`.
fn safe_url(v: &str) -> String {
    let ok = !v.is_empty()
        && !v.chars().any(|c| c <= ' ' || c == '\\')
        && ((v.starts_with('/') && !v.starts_with("//")) || v.to_ascii_lowercase().starts_with("http://") || v.to_ascii_lowercase().starts_with("https://"));
    if ok { v.to_owned() } else { String::new() }
}
