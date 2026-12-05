//! Quyền của khu quản trị (`saola-permission`: `admin` + mô-đun + thao tác) và trang cài đặt. Khung, danh sách/biểu mẫu và thao tác ghi
//! nằm ở `panel` và `resource` (theme `classic` của gói admin).
use laravel::auth::Authenticated;
use laravel::http::{IntoResponse, Query, Redirect};
use laravel::prelude::*;
use laravel::routing::Params;
use saola_admin::settings::{SettingsRegistry, SettingsStore};
use saola_permission::{Operation, PermissionManager, PermissionRequirement};
use serde_json::{Value, json};

use crate::models::User;

fn req(module: &[&str], op: Operation) -> laravel::Result<PermissionRequirement> {
    PermissionRequirement::new("admin", module.iter().copied(), op).map_err(|e| laravel::Error::msg(e.to_string()))
}

/// Có quyền `op` trên mô-đun không.
pub(super) async fn can(user: &User, module: &[&str], op: Operation) -> laravel::Result<bool> {
    laravel::resolve::<PermissionManager>().await?.allows(Some(user), &req(module, op)?).await
}

/// Vào được trang quản trị (quyền `access`); không thì 403.
pub(super) async fn ensure_access(user: &User) -> laravel::Result<()> {
    ensure(user, &[], Operation::Access).await
}

/// `/admin`: mở trang chủ của khu quản trị (mục đầu tiên người dùng được vào).
pub async fn home(Authenticated(user): Authenticated<User>) -> laravel::Result<Response> {
    ensure_access(&user).await?;
    for (module, url) in [("users", "/admin/users"), ("posts", "/admin/posts"), ("comments", "/admin/comments"), ("reports", "/admin/reports"), ("community", "/admin/community"), ("feedback", "/admin/feedback"), ("roles", "/admin/roles")] {
        if can(&user, &[module], Operation::Read).await? {
            return Ok(Redirect::to(url).into_response());
        }
    }
    Err(laravel::abort(403))
}

/// Vào được trang quản trị (quyền `access`) và có quyền `op` trên mô-đun; không thì 403.
pub(super) async fn ensure(user: &User, module: &[&str], op: Operation) -> laravel::Result<()> {
    if can(user, &[], Operation::Access).await? && (module.is_empty() || can(user, module, op).await?) {
        Ok(())
    } else {
        Err(laravel::abort(403))
    }
}

// ---------------------------------------------------------------------------
// Cài đặt (nhóm trong `SettingsRegistry`): trang dựng `editor` cho component settings-form; đọc/ghi qua `/admin/settings/{group}/_api`
// (handler `show`/`update` của saola-admin, cùng hợp đồng JSON với bản PHP).
// ---------------------------------------------------------------------------

#[laravel::query]
pub struct SettingsQuery {
    #[default]
    content_locale: String,
}

pub async fn settings_show(Authenticated(user): Authenticated<User>, Params(group): Params<String>, Query(query): Query<SettingsQuery>, request: Request) -> laravel::Result<Response> {
    let Some((_, category, title_key, module)) = super::panel::SETTING_GROUPS.iter().find(|(k, ..)| *k == group).copied() else { return Err(laravel::abort(404)) };
    ensure(&user, &[module], Operation::Read).await?;
    let registry = laravel::resolve::<SettingsRegistry>().await?;
    let store = laravel::resolve::<SettingsStore>().await?;
    let g = registry.get(&group).map_err(|_| laravel::abort(404))?;
    let doc = store.read(g).await.map_err(|e| laravel::Error::msg(e.to_string()))?;
    let localized_group = g.has_localized_fields();
    let locale = if !localized_group { String::new() } else if doc.content_locales.contains(&query.content_locale) { query.content_locale.clone() } else { doc.default_locale.clone() };
    let mut fields = Vec::new();
    for (name, field) in g.fields() {
        let (kind, max_length, min, max, options) = match &field.kind {
            saola_admin::settings::FieldKind::Text { max_length } => ("text", *max_length as i64, Value::from(""), Value::from(""), vec![]),
            saola_admin::settings::FieldKind::Secret { max_length } => ("secret", *max_length as i64, Value::from(""), Value::from(""), vec![]),
            saola_admin::settings::FieldKind::Boolean => ("boolean", 2048, Value::from(""), Value::from(""), vec![]),
            saola_admin::settings::FieldKind::Integer { min, max } => ("integer", 2048, json!(min), json!(max), vec![]),
            saola_admin::settings::FieldKind::Select { options } => ("select", 2048, Value::from(""), Value::from(""), options.clone()),
        };
        let values = if field.localized { doc.localized.get(&locale) } else { Some(&doc.values) };
        let present = values.is_some_and(|v| v.contains_key(name));
        let fallback = if field.localized && field.locale_fallback { doc.localized.get(&doc.default_locale).and_then(|v| v.get(name)).cloned().unwrap_or(field.default.clone()) } else { field.default.clone() };
        let inherited = if !present && field.localized && kind == "text" { fallback.as_str().unwrap_or_default().to_owned() } else { String::new() };
        let value = if present { values.and_then(|v| v.get(name)).cloned().unwrap_or(Value::Null) } else if !inherited.is_empty() { json!("") } else { fallback };
        let is_media = name.ends_with("_url") && (name.contains("logo") || name.contains("favicon") || name.contains("image") || name.contains("icon"));
        // khoá của nhóm `pwa` trùng tên chung (`name`, `enabled`…): nhãn đặt tiền tố như gói admin PHP
        let label = if group == "pwa" { format!("admin.settings.fields.pwa_{name}") } else { format!("admin.settings.fields.{name}") };
        fields.push(json!({
            "key": name, "labelKey": label, "placeholderKey": "", "type": kind, "localized": field.localized, "value": value, "inherited": inherited, "present": present,
            "media": is_media, "options": options.iter().map(|o| json!({ "value": o, "label": super::mail::option_label(name, o).unwrap_or(o) })).collect::<Vec<_>>(), "maxLength": max_length, "min": min, "max": max,
        }));
    }
    let mut groups = Vec::new();
    for (k, cat, tk, m) in super::panel::SETTING_GROUPS {
        if can(&user, &[m], Operation::Read).await? {
            groups.push(json!({ "key": k, "category": cat, "titleKey": format!("admin.settings.group.{k}"), "categoryTitleKey": tk, "url": format!("/admin/settings/{k}") }));
        }
    }
    let tabs: Vec<Value> = groups.iter().filter(|g| g["category"] == category).cloned().collect();
    let mut categories: Vec<Value> = Vec::new();
    for g in &groups {
        let cat = g["category"].clone();
        match categories.iter_mut().find(|c| c["key"] == cat) {
            Some(c) => c["groups"].as_array_mut().expect("list").push(g.clone()),
            None => categories.push(json!({ "key": cat, "titleKey": g["categoryTitleKey"], "groups": [g] })),
        }
    }
    let token = request.session().ok().map(|s| s.token()).unwrap_or_default();
    let media_editor = if can(&user, &["media"], Operation::Read).await? { super::media::editor(&user, &token, false).await? } else { Value::Null };
    let editor = json!({
        "categories": categories, "localizedGroup": localized_group, "category": category, "tabs": tabs, "titleKey": format!("admin.settings.group.{group}"), "groups": groups, "group": group,
        "document": doc, "fields": fields, "contentLocale": locale, "canUpdate": can(&user, &[module], Operation::Update).await?, "csrfToken": token,
        "endpoint": format!("/admin/settings/{group}/_api"), "mailTestEndpoint": if group == crate::modules::system::mail::GROUP { json!("/admin/settings/mail/test") } else { Value::Null }, "mediaEditor": media_editor,
    });
    let _ = title_key;
    super::panel::page(&request, &user, &format!("settings.{category}"), "settings", &format!("admin.settings.group.{group}"), json!({ "editor": editor })).await
}

