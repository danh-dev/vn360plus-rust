//! Middleware của nhóm `web`.
use laravel::auth::Auth;
use laravel::http::{IntoResponse, Next, StatusCode, middleware};
use laravel::prelude::*;
use saola_admin::settings::{SettingsRegistry, SettingsStore};
use saola_kit::envelope::wants_saola_json;
use saola_permission::{Operation, PermissionManager, PermissionRequirement};

use crate::models::User;

/// Đường dẫn vẫn mở khi bảo trì: khu quản trị (để tắt công tắc), đăng nhập/đăng xuất, tài nguyên tĩnh, trạng thái ngữ cảnh.
fn exempt(path: &str) -> bool {
    path == "/admin" || ["/admin/", "/dang-nhap", "/dang-xuat", "/static/", "/build/", "/_saola/", "/storage/", "/up"].iter().any(|p| path.starts_with(p))
}

/// Công tắc bảo trì ở Admin → Cài đặt hệ thống (`system.maintenance_mode`). Người có quyền vào quản trị vẫn dùng bình thường.
#[middleware]
pub async fn maintenance(auth: Auth<User>, request: Request, next: Next) -> laravel::Result<Response> {
    crate::modules::admin::language::ensure_loaded().await;
    if exempt(request.path()) {
        return Ok(next.run(request).await);
    }
    let (Ok(registry), Ok(store)) = (laravel::resolve::<SettingsRegistry>().await, laravel::resolve::<SettingsStore>().await) else {
        return Ok(next.run(request).await);
    };
    let Some(group) = registry.get("system").ok().cloned() else { return Ok(next.run(request).await) };
    // lỗi đọc cài đặt không được làm sập website: coi như không bảo trì
    let Ok(values) = store.values(&group, None, false).await else { return Ok(next.run(request).await) };
    if values.get("maintenance_mode").and_then(|v| v.as_bool()) != Some(true) {
        return Ok(next.run(request).await);
    }
    if let Some(user) = auth.user().await? {
        let manager = laravel::resolve::<PermissionManager>().await?;
        if manager.allows(Some(&user), &PermissionRequirement::new("admin", Vec::<String>::new(), Operation::Access).map_err(|e| laravel::Error::msg(e.to_string()))?).await? {
            return Ok(next.run(request).await);
        }
    }
    let message = values.get("maintenance_message").and_then(|v| v.as_str()).map(str::trim).filter(|m| !m.is_empty()).unwrap_or("Trang đang bảo trì, bạn quay lại sau nhé.").to_owned();
    if wants_saola_json(&request) || request.header("accept").is_some_and(|a| a.contains("application/json")) {
        return Ok((StatusCode::SERVICE_UNAVAILABLE, laravel::http::Json(serde_json::json!({ "message": message }))).into_response());
    }
    let escaped = crate::http::viewmodel::text_html(&message);
    let html = format!(
        "<!doctype html><html lang=\"vi\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>Đang bảo trì</title>\
         <style>body{{font-family:system-ui,sans-serif;background:#f4f5f8;color:#1f2937;display:grid;place-items:center;min-height:100vh;margin:0}}main{{background:#fff;border:1px solid #e3e7ef;border-radius:10px;padding:32px 40px;max-width:480px;text-align:center}}</style></head>\
         <body><main><h1>Đang bảo trì</h1><p>{escaped}</p></main></body></html>"
    );
    Ok((StatusCode::SERVICE_UNAVAILABLE, html).into_response().with_header("content-type", "text/html; charset=utf-8").with_header("retry-after", "300"))
}
