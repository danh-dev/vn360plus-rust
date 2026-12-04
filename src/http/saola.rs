use std::collections::BTreeMap;

use laravel::http::{IntoResponse, Request, Response};
use laravel::routing::Params;
use saola_kit::context::{ContextRegistry, RouteEntry, SharedRouteIndex};
use saola_kit::envelope::{
    AppBootConfig, ClientAuthProjection, ClientAuthUser, ClientShare, Envelope, ViewContextState,
    render, wants_saola_json,
};
use serde::Serialize;
use saola_admin::settings::{SettingsRegistry, SettingsStore};
use serde_json::{Map, Value, json};
use saola_kit::i18n::ClientCatalogs;

use crate::models::User;

pub const VIEW_REVISION: &str = "vn360plus-rust-v1";

pub fn auth_projection(user: Option<&User>) -> ClientAuthProjection {
    match user {
        Some(user) => ClientAuthProjection::authenticated(
            "web",
            ClientAuthUser::new(user.id)
                .with_field("username", user.username.clone())
                .with_field("email", user.email.clone()),
        ),
        None => ClientAuthProjection::guest("web"),
    }
}

/// Đối tượng `__site` (RUNTIME_CONTRACT §10: nhóm thiết lập công khai của website).
/// Thông tin công khai của website (`__site`): các nhóm general/branding/seo/contact/company trong cài đặt quản trị, theo ngôn ngữ nội dung mặc định.
/// Chưa lưu gì (hoặc chưa có bảng/cài đặt) thì dùng mặc định của nhóm: website vẫn phải chạy.
pub async fn site_object() -> Value {
    let mut site = serde_json::Map::new();
    if let (Ok(registry), Ok(store)) = (laravel::resolve::<SettingsRegistry>().await, laravel::resolve::<SettingsStore>().await) {
        for key in ["general", "branding", "seo", "contact", "company"] {
            let Ok(group) = registry.get(key) else { continue };
            let values = match store.values(group, None, true).await {
                Ok(values) => values,
                // lỗi đọc: lấy mặc định của nhóm
                Err(_) => group.fields().iter().filter(|(_, f)| f.public).map(|(k, f)| (k.clone(), f.default.clone())).collect(),
            };
            site.insert(key.to_owned(), json!(values));
        }
    }
    // chưa đặt tên website: dùng tên ứng dụng
    if let Some(general) = site.get_mut("general").and_then(Value::as_object_mut)
        && general.get("website_name").and_then(Value::as_str).is_none_or(|n| n.trim().is_empty())
    {
        general.insert("website_name".into(), json!(laravel::config().app.name.clone()));
    }
    Value::Object(site)
}

/// Tên website (`general.website_name`), mặc định là tên ứng dụng.
pub async fn site_name() -> String {
    site_object().await["general"]["website_name"]
        .as_str()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_owned)
        .unwrap_or_else(|| laravel::config().app.name.clone())
}

/// Bản tóm tắt người đang đăng nhập cho view (như `User::toSummaryArray()` của PHP): tên hiển thị, ảnh, giới thiệu, giao diện, tin nhắn chưa đọc.
async fn auth_summary(user: Option<&User>, origin: &str, theme: &str) -> Value {
    let Some(u) = user else { return json!({}) };
    let member = crate::modules::profile::ProfileService::new().members_map(&[u.id], origin).await.ok().and_then(|mut m| m.remove(&u.id));
    let unread = crate::modules::chat::ChatService::new().unread_count(u).await.unwrap_or(0);
    json!({
        "id": u.id, "username": u.username, "email": u.email,
        "display_name": member.as_ref().map(|m| m.display_name.clone()).unwrap_or_else(|| u.username.clone()),
        "avatar_url": member.as_ref().map(|m| m.avatar_url.clone()).unwrap_or_default(),
        "tagline": member.as_ref().map(|m| m.tagline.clone()).unwrap_or_default(),
        "theme": theme, "profile_url": format!("/{}", u.username), "unread_messages": unread,
    })
}

async fn account_theme_for(user: Option<&User>) -> String {
    match user {
        Some(u) => crate::modules::profile::web_handlers::account_theme(u.id).await,
        None => "classic".to_owned(),
    }
}

/// Dữ liệu dùng chung của mọi trang (view-share của bản PHP): `authUser` (rỗng với khách), `csrfToken`, `flashNotice`, `pageTheme`.
/// Dữ liệu riêng của trang thắng khi trùng khoá. Cả HTML lẫn phong bì JSON đều mang các khoá này, vì client dựng view từ cùng dữ liệu.
fn with_shared<T: Serialize>(request: &Request, data: T, user: Option<&User>, page_theme: &str, summary: Value) -> Value {
    let mut map = match serde_json::to_value(&data) {
        Ok(Value::Object(map)) => map,
        Ok(other) => return other,
        Err(_) => Map::new(),
    };
    let session = request.session().ok();
    let auth_user = if user.is_some() { summary } else { json!({}) };
    let notice = session.and_then(|s| s.get::<String>("status")).unwrap_or_default();
    // Cách của Laravel Rust: validate hỏng ở form web → `Redirect::back().with_errors(..).with_input_map(..)`; lỗi nằm trong session `errors`
    // (`{ "<form>": { "<trường>": ["thông báo"] } }`), dữ liệu cũ ở `_old_input`. View gốc đọc `formErrors: string[]` và `old*`.
    let form_errors: Vec<String> = session
        .and_then(|s| s.get::<Value>("errors"))
        .and_then(|forms| {
            let mut out = Vec::new();
            for fields in forms.as_object()?.values() {
                for messages in fields.as_object()?.values() {
                    out.extend(messages.as_array()?.iter().filter_map(|m| m.as_str().map(str::to_owned)));
                }
            }
            Some(out)
        })
        .unwrap_or_default();
    let old = |key: &str| Value::String(session.and_then(|s| s.old::<String>(key)).unwrap_or_default());
    let shared = [
        ("formErrors", json!(form_errors)),
        ("oldLogin", old("login")),
        ("oldName", old("display_name")),
        ("oldUsername", old("username")),
        ("oldEmail", old("email")),
        ("authUser", auth_user),
        ("csrfToken", Value::String(session.map(|s| s.token()).unwrap_or_default())),
        ("flashNotice", Value::String(notice)),
        ("pageTheme", Value::String(page_theme.to_owned())),
    ];
    for (key, value) in shared {
        match (key, map.get_mut(key)) {
            // lỗi riêng của trang (vd Google) cộng với lỗi validate của form
            ("formErrors", Some(Value::Array(own))) => own.extend(value.as_array().cloned().unwrap_or_default()),
            (_, Some(_)) => {}
            (_, None) => {
                map.insert(key.to_owned(), value);
            }
        }
    }
    Value::Object(map)
}

pub async fn build_boot_config(request: &Request, context: &str) -> AppBootConfig {
    let mut boot = AppBootConfig::new();
    boot.context = Some(context.to_owned());

    let shared_export = export_client_share(request).await;
    for (key, value) in &shared_export {
        boot.shared.insert(key.clone(), value.clone());
    }

    let (routes, links, contexts, primary, base) = resolve_context_routing(context).await;

    // Hằng chuỗi tên view theo context (RUNTIME_CONTRACT §10): trang gọi `@extends(__layout__ + 'platform')`.
    let mut system_data = Map::new();
    for (name, prefix) in system_prefixes(context) {
        system_data.insert(name.to_owned(), Value::String(prefix));
    }
    system_data.insert("__context__".to_owned(), Value::String(context.to_owned()));
    system_data.insert("__site".to_owned(), site_object().await);

    boot.view = json!({
        "revision": VIEW_REVISION,
        "contextViews": context,
        "contextEndpoint": "/_saola/context/",
        "systemData": system_data,
        "sharedData": shared_export,
    });

    // Bản dịch cho client (phạm vi "web": y360 + vài khoá site): chỉ phần client thật sự gọi, không gửi cả từ điển.
    if let Ok(catalogs) = laravel::resolve::<ClientCatalogs>().await
        && let Ok(config) = catalogs.client_config("web", Some("vi"), None, None)
    {
        boot.i18n = serde_json::to_value(config).ok();
    }

    boot.router = json!({
        "mode": "history",
        "base": base,
        "context": context,
        "routes": routes,
        "links": links,
        "contexts": contexts,
        "primary": primary,
    });

    boot
}

pub async fn context_state(
    Params(context): Params<String>,
    request: Request,
) -> laravel::Result<Response> {
    let registry = laravel::resolve::<ContextRegistry>().await?;
    let Some(spec) = registry.contexts().iter().find(|spec| spec.slug == context) else {
        return Err(laravel::abort(404));
    };

    let (routes, links, contexts, primary, _) = resolve_context_routing(&spec.slug).await;
    let shared_export = export_client_share(&request).await;

    let mut state = ViewContextState::new(&spec.slug, VIEW_REVISION, &spec.slug, primary);
    state.routes = routes;
    state.shared_data = shared_export.into_iter().collect();
    state.links = links;
    state.contexts = contexts;

    Ok(state.into_response())
}

pub async fn render_page<T: Serialize>(
    request: &Request,
    context: &str,
    view_key: &str,
    title: &str,
    data: T,
    user: Option<&User>,
) -> laravel::Result<Response> {
    render_page_with(request, context, view_key, title, data, user).await
}

/// Tiền tố tên view của một context: `web` → `__layout__ = web.layouts.`, `__module__ = web.modules.`… Server (Jinja ở resources/views/<context>) và
/// client (registry) dùng chung một tên view.
fn system_prefixes(context: &str) -> [(&'static str, String); 7] {
    let p = |dir: &str| format!("{context}.{dir}.");
    [
        ("__layout__", p("layouts")),
        ("__module__", p("modules")),
        ("__component__", p("components")),
        ("__partial__", p("partials")),
        ("__page__", p("pages")),
        ("__template__", p("templates")),
        // gốc của context: `@include(__base__ + 'components.x')`
        ("__base__", format!("{context}.")),
    ]
}

/// Trang có template SSR (resources/views/<context>/…, sinh bởi `npm run build:sao`) cùng tên với khoá view thì server render sẵn.
fn ssr_template_for(view_key: &str) -> Option<String> {
    laravel::view::exists(view_key).then(|| view_key.to_owned())
}

/// Render trang; nếu view có template SSR thì server render sẵn HTML (người dùng và bot nhận đủ nội dung), client hydrate thay vì dựng lại.
async fn render_page_with<T: Serialize>(
    request: &Request,
    context: &str,
    view_key: &str,
    title: &str,
    data: T,
    user: Option<&User>,
) -> laravel::Result<Response> {
    let theme = account_theme_for(user).await;
    let summary = auth_summary(user, &request.origin(), &theme).await;
    let mut page = render(view_key, with_shared(request, data, user, &theme, summary))
        .auth(auth_projection(user))
        .title(title)
        .locale("vi")
        .context(context)
        .shell("_system.app")
        .view_revision(VIEW_REVISION);

    // Có template SSR: render CẢ TÀI LIỆU (chuỗi @extends kết thúc ở view hệ thống `_system.app`); không thì shell `_system.app` rỗng.
    if let Some(template) = ssr_template_for(view_key) {
        page = page.ssr_document(template).ssr_site(site_object().await);
        for (name, prefix) in system_prefixes(context) {
            page = page.ssr_system(name, prefix);
        }
    }

    if !wants_saola_json(request) {
        page = page.boot_config(build_boot_config(request, context).await);
    }

    Ok(page.into_response_for(request))
}

/// Renders either the HTML Saola shell (for browser navigations with `Accept: text/html`) or a
/// Saola JSON envelope (for API/JSON callers and Saola SPA requests).
pub async fn render_hybrid_page<T: Serialize>(
    request: &Request,
    context: &str,
    view_key: &str,
    title: &str,
    data: T,
    user: Option<&User>,
) -> laravel::Result<Response> {
    let accepts_html = request
        .header("accept")
        .is_some_and(|accept| accept.contains("text/html"));

    if !wants_saola_json(request) && accepts_html {
        let response = render_page(request, context, view_key, title, data, user).await?;
        return Ok(response.with_header("cache-control", "private, no-store"));
    }

    let theme = account_theme_for(user).await;
    let summary = auth_summary(user, &request.origin(), &theme).await;
    Ok(Envelope::new(with_shared(request, data, user, &theme, summary))
        .view(view_key)
        .auth(auth_projection(user))
        .view_revision(VIEW_REVISION)
        .header("cache-control", "private, no-store")
        .into_response())
}

async fn export_client_share(request: &Request) -> BTreeMap<String, Value> {
    match laravel::resolve::<ClientShare>().await {
        Ok(share) => share.export(request),
        Err(_) => BTreeMap::new(),
    }
}

async fn resolve_context_routing(
    context: &str,
) -> (
    Vec<Value>,
    BTreeMap<String, Value>,
    BTreeMap<String, Value>,
    String,
    String,
) {
    let mut routes = Vec::new();
    let mut base = "/".to_owned();

    if let Ok(registry) = laravel::resolve::<ContextRegistry>().await {
        if let Some(spec) = registry.contexts().iter().find(|spec| spec.slug == context)
            && !spec.prefix.trim().is_empty()
        {
            base = spec.prefix.clone();
        }
        if context == "web" {
            routes.push(json!({
                "name": "web.home",
                "path": "/",
                "component": "web.modules.home.community",
            }));
        }
        for entry in registry.routes() {
            if entry.context.as_deref() == Some(context) {
                routes.push(json!({
                    "name": entry.full_name,
                    "path": entry.uri,
                    "component": component_for_route(entry),
                }));
            }
        }
    }

    let mut links = BTreeMap::new();
    let mut contexts = BTreeMap::new();
    let mut primary = laravel::config().app.url.clone();

    if let Ok(shared_index) = laravel::resolve::<SharedRouteIndex>().await
        && let Ok(index) = shared_index.index()
    {
        let client_links = index.client_links(context, &[]);
        primary = client_links.primary;
        for (name, entry) in client_links.links {
            if let Ok(val) = serde_json::to_value(entry) {
                links.insert(name, val);
            }
        }
        for (slug, meta) in client_links.contexts {
            if let Ok(val) = serde_json::to_value(meta) {
                contexts.insert(slug, val);
            }
        }
    }

    (routes, links, contexts, primary, base)
}

fn component_for_route(entry: &RouteEntry) -> String {
    match entry.full_name.as_str() {
        "web.auth.login" => "web.modules.auth.login".to_owned(),
        "web.auth.register" => "web.modules.auth.register".to_owned(),
        "web.blog.css-guide" => "web.modules.blog-portal.css-guide".to_owned(),
        "web.blog.gallery" => "web.modules.blog-portal.gallery".to_owned(),
        "web.profile.account" => "web.modules.users.profile".to_owned(),
        "web.blast.show" => "web.modules.blast.show".to_owned(),
        "web.auth.forgot" => "web.modules.auth.forgot".to_owned(),
        "web.auth.reset" => "web.modules.auth.reset".to_owned(),
        "web.auth.google" => "web.modules.auth.google".to_owned(),
        "web.community.home" => "web.modules.home.community".to_owned(),
        "web.community.about" => "web.modules.home.about".to_owned(),
        "web.community.terms" => "web.modules.home.terms".to_owned(),
        "web.community.privacy" => "web.modules.home.privacy".to_owned(),
        "web.community.downloads" => "web.modules.home.downloads".to_owned(),
        "web.community.downloads.app" => "web.modules.home.download-app".to_owned(),
        "web.community.notices" => "web.modules.home.notices".to_owned(),
        "web.chat.index" | "web.chat.conversation" => "web.modules.chat.index".to_owned(),
        "web.community.search" => "web.modules.home.community".to_owned(),
        "web.community.groups.index" => "web.modules.groups.index".to_owned(),
        "web.community.groups.show" => "web.modules.groups.show".to_owned(),
        "web.community.groups.topic" => "web.modules.groups.topic".to_owned(),
        "web.community.reviews.index" => "web.modules.reviews.index".to_owned(),
        "web.media.albums.index" => "web.modules.blog-portal.album".to_owned(),
        "web.media.albums.show" => "web.modules.blog-portal.photo".to_owned(),
        "web.profile.settings" => "web.modules.profile.settings".to_owned(),
        "web.friends.index" => "web.modules.friends.index".to_owned(),
        "web.blog.compose" => "web.modules.blog.editor".to_owned(),
        "web.blog.settings" => "web.modules.profile.blog-settings".to_owned(),
        "web.blog.portal" => "web.modules.blog-portal.profile".to_owned(),
        "web.blog.guestbook" => "web.modules.blog-portal.guestbook".to_owned(),
        "web.blog.index" => "web.modules.blog.index".to_owned(),
        "web.blog.show" => "web.modules.blog.show".to_owned(),
        other => other.to_owned(),
    }
}
