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

    let mut system_data = Map::new();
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
    render_page_with(request, context, view_key, title, data, user, None).await
}

/// Như [`render_page`], nhưng render trên server bằng template Jinja `ssr.<template>` (do `npm run build:sao` sinh từ `.sao`)
/// để người dùng và bot nhận HTML đầy đủ; client hydrate thay vì dựng lại.
async fn render_page_with<T: Serialize>(
    request: &Request,
    context: &str,
    view_key: &str,
    title: &str,
    data: T,
    user: Option<&User>,
    ssr_template: Option<&str>,
) -> laravel::Result<Response> {
    let mut page = render(view_key, data)
        .auth(auth_projection(user))
        .title(title)
        .locale("vi")
        .context(context)
        .view_revision(VIEW_REVISION);

    if let Some(template) = ssr_template {
        // `@extends(__layout__ + 'platform')` → view `ssr.platform`
        page = page
            .ssr(format!("ssr.{template}"))
            .ssr_system("__layout__", "ssr.")
            .ssr_system("__component__", "ssr.");
    }

    if !wants_saola_json(request) {
        page = page.boot_config(build_boot_config(request, context).await);
    }

    Ok(page.into_response_for(request))
}

/// [`render_hybrid_page`] có SSR: dùng khi trang đã có `.sao` biên dịch (`ssr.<template>`).
pub async fn render_hybrid_ssr_page<T: Serialize>(
    request: &Request,
    context: &str,
    view_key: &str,
    title: &str,
    data: T,
    user: Option<&User>,
    ssr_template: &str,
) -> laravel::Result<Response> {
    let accepts_html = request
        .header("accept")
        .is_some_and(|accept| accept.contains("text/html"));

    if !wants_saola_json(request) && accepts_html {
        let response =
            render_page_with(request, context, view_key, title, data, user, Some(ssr_template)).await?;
        return Ok(response.with_header("cache-control", "private, no-store"));
    }

    Ok(Envelope::new(data)
        .view(view_key)
        .auth(auth_projection(user))
        .view_revision(VIEW_REVISION)
        .header("cache-control", "private, no-store")
        .into_response())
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
                "component": "web.pages.home",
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
        "web.auth.login" => "web.pages.auth.login".to_owned(),
        "web.auth.register" => "web.pages.auth.register".to_owned(),
        "web.auth.google" => "web.pages.auth.google".to_owned(),
        "web.community.home" => "web.pages.home".to_owned(),
        "web.community.search" => "web.pages.community.search".to_owned(),
        "web.community.groups.index" => "web.pages.groups.index".to_owned(),
        "web.community.groups.show" => "web.pages.groups.show".to_owned(),
        "web.community.groups.topic" => "web.pages.groups.topic".to_owned(),
        "web.community.reviews.index" => "web.pages.reviews.index".to_owned(),
        "web.media.albums.index" => "web.pages.media.albums".to_owned(),
        "web.media.albums.show" => "web.pages.media.album".to_owned(),
        "web.profile.settings" => "web.pages.settings.account".to_owned(),
        "web.friends.index" => "web.pages.friends.index".to_owned(),
        "web.blog.compose" => "web.pages.blog.compose".to_owned(),
        "web.blog.settings" => "web.pages.blog.settings".to_owned(),
        "web.blog.portal" => "web.pages.blog.portal".to_owned(),
        "web.blog.guestbook" => "web.pages.blog.guestbook".to_owned(),
        "web.blog.index" => "web.pages.blog.index".to_owned(),
        "web.blog.show" => "web.pages.blog.show".to_owned(),
        other => other.to_owned(),
    }
}
