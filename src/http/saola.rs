use std::collections::BTreeMap;

use laravel::http::{IntoResponse, Request, Response};
use laravel::routing::Params;
use saola_kit::context::{ContextRegistry, RouteEntry, SharedRouteIndex};
use saola_kit::envelope::{
    AppBootConfig, ClientAuthProjection, ClientAuthUser, ClientShare, Envelope, ViewContextState,
    render, wants_saola_json,
};
use serde::Serialize;
use serde_json::{Map, Value, json};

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

    boot.view = json!({
        "revision": VIEW_REVISION,
        "contextViews": context,
        "contextEndpoint": "/_saola/context/",
        "systemData": system_data,
        "sharedData": shared_export,
    });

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
fn system_prefixes(context: &str) -> [(&'static str, String); 5] {
    let p = |dir: &str| format!("{context}.{dir}.");
    [
        ("__layout__", p("layouts")),
        ("__module__", p("modules")),
        ("__component__", p("components")),
        ("__partial__", p("partials")),
        ("__page__", p("pages")),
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
    let mut page = render(view_key, data)
        .auth(auth_projection(user))
        .title(title)
        .locale("vi")
        .context(context)
        .shell("_system.app")
        .view_revision(VIEW_REVISION);

    // Có template SSR: render CẢ TÀI LIỆU (chuỗi @extends kết thúc ở view hệ thống `_system.app`); không thì shell `_system.app` rỗng.
    if let Some(template) = ssr_template_for(view_key) {
        page = page.ssr_document(template);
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

    Ok(Envelope::new(data)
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
                "component": "web.modules.home.index",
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
        "web.auth.google" => "web.modules.auth.google".to_owned(),
        "web.community.home" => "web.modules.home.index".to_owned(),
        "web.community.search" => "web.modules.home.search".to_owned(),
        "web.community.groups.index" => "web.modules.groups.index".to_owned(),
        "web.community.groups.show" => "web.modules.groups.show".to_owned(),
        "web.community.groups.topic" => "web.modules.groups.topic".to_owned(),
        "web.community.reviews.index" => "web.modules.reviews.index".to_owned(),
        "web.media.albums.index" => "web.modules.blog-portal.albums".to_owned(),
        "web.media.albums.show" => "web.modules.blog-portal.album".to_owned(),
        "web.profile.settings" => "web.modules.profile.settings".to_owned(),
        "web.friends.index" => "web.modules.friends.index".to_owned(),
        "web.blog.compose" => "web.modules.blog.compose".to_owned(),
        "web.blog.settings" => "web.modules.profile.blog-settings".to_owned(),
        "web.blog.portal" => "web.modules.blog-portal.profile".to_owned(),
        "web.blog.guestbook" => "web.modules.blog-portal.guestbook".to_owned(),
        "web.blog.index" => "web.modules.blog.index".to_owned(),
        "web.blog.show" => "web.modules.blog.show".to_owned(),
        other => other.to_owned(),
    }
}
