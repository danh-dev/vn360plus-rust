use std::collections::BTreeMap;

use laravel::http::{IntoResponse, Request, Response};
use laravel::routing::Params;
use saola_admin::settings::{SettingsRegistry, SettingsStore};
use saola_kit::context::{ContextRegistry, SharedRouteIndex};
use saola_kit::envelope::{
    AppBootConfig, ClientAuthProjection, ClientAuthUser, ClientShare, Envelope, ViewContextState, render,
    wants_saola_json,
};
use saola_kit::i18n::ClientCatalogs;
use serde::Serialize;
use serde_json::{Map, Value, json};

use crate::models::User;

pub const VIEW_REVISION: &str = "vn360plus-rust-v1";

/// Một trang trong bảng route của router client: route có tên → view, kèm middleware phía client (xem `resources/js/app.ts`).
/// Mỗi module khai báo trang của mình ở `PAGES`; `auth` phải khớp nhóm `Authenticate` của route (khách vào bằng SPA được chuyển tới
/// /dang-nhap thay vì nhận 401), `guest` chuyển người đã đăng nhập về /.
pub struct Page {
    pub route: &'static str,
    pub view: &'static str,
    pub middleware: Option<&'static str>,
}

impl Page {
    pub const fn new(route: &'static str, view: &'static str) -> Self {
        Self {
            route,
            view,
            middleware: None,
        }
    }

    pub const fn auth(self) -> Self {
        Self {
            middleware: Some("auth"),
            ..self
        }
    }

    pub const fn guest(self) -> Self {
        Self {
            middleware: Some("guest"),
            ..self
        }
    }
}

pub fn auth_projection(user: Option<&User>) -> ClientAuthProjection {
    match user {
        Some(user) => ClientAuthProjection::authenticated(
            "web",
            ClientAuthUser::new(user.id.to_string())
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
    if let (Ok(registry), Ok(store)) = (
        laravel::resolve::<SettingsRegistry>().await,
        laravel::resolve::<SettingsStore>().await,
    ) {
        for key in ["general", "branding", "seo", "contact", "company", "pwa"] {
            let Ok(group) = registry.get(key) else { continue };
            let values = match store.values(group, None, true).await {
                Ok(values) => values,
                // lỗi đọc: lấy mặc định của nhóm
                Err(_) => group
                    .fields()
                    .iter()
                    .filter(|(_, f)| f.public)
                    .map(|(k, f)| (k.clone(), f.default.clone()))
                    .collect(),
            };
            site.insert(key.to_owned(), json!(values));
        }
    }
    // chưa đặt tên website: dùng tên ứng dụng
    if let Some(general) = site.get_mut("general").and_then(Value::as_object_mut)
        && general
            .get("website_name")
            .and_then(Value::as_str)
            .is_none_or(|n| n.trim().is_empty())
    {
        general.insert("website_name".into(), json!(laravel::config().app.name.clone()));
    }
    // chưa đặt địa chỉ website: dùng APP_URL (og:image cần URL tuyệt đối, ghép từ đây)
    if let Some(general) = site.get_mut("general").and_then(Value::as_object_mut)
        && general
            .get("website_url")
            .and_then(Value::as_str)
            .is_none_or(|u| u.trim().is_empty())
    {
        general.insert(
            "website_url".into(),
            json!(laravel::config().app.url.trim_end_matches('/')),
        );
    }
    Value::Object(site)
}

/// Mã nhúng của website (`embed-code`: head/top/bottom) — chỉ cho template SSR, không gửi xuống client trong `__site`.
async fn embed_codes() -> Value {
    let (Ok(registry), Ok(store)) = (
        laravel::resolve::<SettingsRegistry>().await,
        laravel::resolve::<SettingsStore>().await,
    ) else {
        return json!({});
    };
    let Ok(group) = registry.get("embed-code") else {
        return json!({});
    };
    store
        .values(group, None, false)
        .await
        .map(|values| json!(values))
        .unwrap_or_else(|_| json!({}))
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
async fn auth_summary(user: Option<&User>, theme: &str) -> Value {
    let Some(u) = user else { return json!({}) };
    let member = crate::modules::profile::ProfileService::new()
        .members_map(&[u.id])
        .await
        .ok()
        .and_then(|mut m| m.remove(&u.id));
    let unread = crate::modules::chat::ChatService::new()
        .unread_count(u)
        .await
        .unwrap_or(0);
    let notices = crate::modules::notifications::service::unread_count(u.id)
        .await
        .unwrap_or(0);
    json!({
        "id": u.id, "username": u.username, "email": u.email,
        "display_name": member.as_ref().map(|m| m.display_name.clone()).unwrap_or_else(|| u.username.clone()),
        "avatar_url": member.as_ref().map(|m| m.avatar_url.clone()).unwrap_or_default(),
        "tagline": member.as_ref().map(|m| m.tagline.clone()).unwrap_or_default(),
        "theme": theme, "profile_url": format!("/{}", u.username), "unread_messages": unread, "unread_notices": notices,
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
fn with_shared<T: Serialize>(
    request: &Request,
    data: T,
    user: Option<&User>,
    page_theme: &str,
    summary: Value,
) -> Value {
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
                    out.extend(
                        messages
                            .as_array()?
                            .iter()
                            .filter_map(|m| m.as_str().map(str::to_owned)),
                    );
                }
            }
            Some(out)
        })
        .unwrap_or_default();
    let old = |key: &str| Value::String(session.and_then(|s| s.old::<String>(key)).unwrap_or_default());
    let shared = [
        ("formErrors", json!(form_errors)),
        ("oldLogin", old("login")),
        (
            "oldName",
            Value::String(
                session
                    .and_then(|s| s.old::<String>("name").or_else(|| s.old::<String>("display_name")))
                    .unwrap_or_default(),
            ),
        ),
        ("oldUsername", old("username")),
        ("oldEmail", old("email")),
        ("authUser", auth_user),
        (
            "csrfToken",
            Value::String(session.map(|s| s.token()).unwrap_or_default()),
        ),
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

pub async fn build_boot_config(request: &Request, context: &str, ssr: Option<(&str, &Value)>) -> AppBootConfig {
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
        "ssrData": ssr.map(|(view_key, data)| ssr_data(view_key, data)).unwrap_or(Value::Null),
    });

    // Bản dịch cho client (phạm vi "web": y360 + vài khoá site): chỉ phần client thật sự gọi, không gửi cả từ điển.
    if let Ok(catalogs) = laravel::resolve::<ClientCatalogs>().await
        && let Ok(config) = catalogs.client_config(
            if context == "admin" { "admin" } else { "web" },
            Some(ui_locale(request, context).as_str()),
            None,
            None,
        )
    {
        boot.i18n = serde_json::to_value(config).ok();
    }
    // `trans()` của view biên dịch (tương thích bản PHP) tra `messages` kiểu Laravel `{ json, groups }`, còn `catalogs` chỉ dành cho `text()`:
    // thiếu `messages` thì client in ra chính khoá (`y360.auth.login_title`). Nhóm = phạm vi "web" ở `app.rs`.
    if let Some(Value::Object(i18n)) = boot.i18n.as_mut() {
        i18n.insert("messages".into(), client_messages(context == "admin"));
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

pub async fn context_state(Params(context): Params<String>, request: Request) -> laravel::Result<Response> {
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

/// Ngôn ngữ giao diện của yêu cầu: khu quản trị nhớ lựa chọn trong phiên (đặt khi người dùng đổi ngôn ngữ), còn lại là `vi`.
fn ui_locale(request: &Request, context: &str) -> String {
    if context == "admin"
        && let Some(chosen) = request
            .session()
            .ok()
            .and_then(|s| s.get::<String>(crate::modules::admin::language::UI_LOCALE_KEY))
        && ["vi", "en"].contains(&chosen.as_str())
    {
        return chosen;
    }
    "vi".to_owned()
}

/// Trang có template SSR (resources/views/<context>/…, sinh bởi `npm run build:sao`) cùng tên với khoá view thì server render sẵn.
fn ssr_template_for(view_key: &str) -> Option<String> {
    laravel::view::exists(view_key).then(|| view_key.to_owned())
}

/// Bản dịch cho `trans()` ở client, theo từng ngôn ngữ: `{ vi: { json: {}, groups: { y360: {..}, "site.profile": {..} } } }`.
/// Cùng nguồn với SSR (`HybridStore`: bản đã xuất bản trong DB, chưa có thì `lang/*.json`), để chữ do server render không đổi sau khi hydrate.
fn client_messages(admin: bool) -> Value {
    use saola_kit::i18n::LanguageStore;
    let store = crate::modules::admin::language::store();
    let mut out = serde_json::Map::new();
    for locale in ["vi", "en"] {
        let Ok(tree) = serde_json::to_value(store.snapshot(locale).messages) else {
            continue;
        };
        let mut groups = serde_json::Map::new();
        if admin {
            if let Some(a) = tree.get("admin") {
                groups.insert("admin".into(), a.clone());
            }
        } else if let Some(y360) = tree.get("y360") {
            groups.insert("y360".into(), y360.clone());
        }
        if let Some(profile) = tree.get("site").and_then(|s| s.get("profile")) {
            groups.insert("site.profile".into(), profile.clone());
        }
        out.insert(locale.into(), json!({ "json": {}, "groups": groups }));
    }
    Value::Object(out)
}

/// Id SSR của chuỗi view (trang → layout → layout cha) để client hydrate đúng DOM server đã dựng (`APP_CONFIGS.view.ssrData`).
/// Server gắn id bằng cách nối hậu tố vào `__VIEW_ID__`: template của view con đặt id của layout cha (`__VIEW_ID__ ~ '-<hậu tố>'`) rồi `@extends`.
/// Không có bảng này, client chỉ còn cách quét marker `s:v:` và lấy nhầm id của layout ngoài cùng cho mọi layout.
fn ssr_data(view_key: &str, data: &Value) -> Value {
    use std::sync::LazyLock;
    static SUFFIX: LazyLock<regex::Regex> =
        LazyLock::new(|| regex::Regex::new(r"__VIEW_ID__ ~ '-([a-z0-9]+)'").expect("regex"));
    static EXTENDS: LazyLock<regex::Regex> =
        LazyLock::new(|| regex::Regex::new(r#"\{% extends \(__layout__ ~ "([^"]+)"\) %\}"#).expect("regex"));

    let context = view_key.split('.').next().unwrap_or("web");
    let page_id = saola_kit::envelope::ssr::root_view_id(view_key);
    let mut out = serde_json::Map::new();
    out.insert(
        view_key.to_owned(),
        json!({ "instances": { page_id.clone(): { "viewId": page_id, "data": data } } }),
    );

    let (mut name, mut id) = (view_key.to_owned(), page_id);
    for _ in 0..4 {
        let path = format!("resources/views/{}.html", name.replace('.', "/"));
        let Ok(source) = std::fs::read_to_string(&path) else {
            break;
        };
        let (Some(suffix), Some(layout)) = (SUFFIX.captures(&source), EXTENDS.captures(&source)) else {
            break;
        };
        let parent_name = format!("{context}.layouts.{}", &layout[1]);
        let parent_id = format!("{id}-{}", &suffix[1]);
        out.insert(
            parent_name.clone(),
            json!({ "instances": { parent_id.clone(): { "viewId": parent_id, "parent": { "id": id } } } }),
        );
        (name, id) = (parent_name, parent_id);
    }
    Value::Object(out)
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
    let summary = auth_summary(user, &theme).await;
    let payload = with_shared(request, data, user, &theme, summary);
    let mut page = render(view_key, payload.clone())
        .auth(auth_projection(user))
        .title(title)
        .locale(ui_locale(request, context))
        .context(context)
        .shell("_system.app")
        .view_revision(VIEW_REVISION);

    // Có template SSR: render CẢ TÀI LIỆU (chuỗi @extends kết thúc ở view hệ thống `_system.app`); không thì shell `_system.app` rỗng.
    if let Some(template) = ssr_template_for(view_key) {
        let mut site = site_object().await;
        if context == "web" {
            site["embed"] = embed_codes().await;
        }
        page = page.ssr_document(template).ssr_site(site);
        for (name, prefix) in system_prefixes(context) {
            page = page.ssr_system(name, prefix);
        }
    }

    if !wants_saola_json(request) {
        let ssr = ssr_template_for(view_key).map(|_| (view_key, &payload));
        let mut boot = build_boot_config(request, context, ssr).await;
        // `App.Auth` của client khởi tạo từ `APP_CONFIGS.shared.auth`: thiếu thì client coi mọi người là khách và middleware `auth` chặn điều hướng.
        if let Ok(snapshot) = serde_json::to_value(auth_projection(user)) {
            boot.shared.insert("auth".to_owned(), snapshot);
        }
        page = page.boot_config(boot);
    }

    Ok(page.into_response_for(request))
}

/// Renders the HTML Saola page, or a Saola JSON envelope for JSON callers and Saola SPA requests.
pub async fn render_hybrid_page<T: Serialize>(
    request: &Request,
    context: &str,
    view_key: &str,
    title: &str,
    data: T,
    user: Option<&User>,
) -> laravel::Result<Response> {
    // Như bản PHP: chỉ trả phong bì JSON khi client đòi JSON; `*/*` hay thiếu `Accept` (bot xem trước link, uptime) nhận HTML.
    let wants_json = request
        .header("accept")
        .is_some_and(|accept| accept.contains("json") && !accept.contains("text/html"));

    if !wants_saola_json(request) && !wants_json {
        let response = render_page(request, context, view_key, title, data, user).await?;
        return Ok(response.with_header("cache-control", "private, no-store"));
    }

    let theme = account_theme_for(user).await;
    let summary = auth_summary(user, &theme).await;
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

    if let Ok(registry) = laravel::resolve::<ContextRegistry>().await
        && let Some(spec) = registry.contexts().iter().find(|spec| spec.slug == context)
        && !spec.prefix.trim().is_empty()
    {
        base = spec.prefix.clone();
    }

    // Bảng route của router client: các route có tên của context này mà có trang (view) tương ứng.
    // `ContextRegistry` lấy qua container là bản chụp lúc đăng ký (chưa có route nào); chỉ `SharedRouteIndex` thấy route đã đăng ký,
    // và nó chỉ liệt kê route của context KHÁC với context đang hỏi — nên hỏi bằng một context khác.
    if let Ok(shared_index) = laravel::resolve::<SharedRouteIndex>().await
        && let Ok(index) = shared_index.index()
        && let Some(asker) = ["web", "api", "admin"].into_iter().find(|c| *c != context)
    {
        for (name, link) in index.client_links(asker, &[]).links {
            if link.context != context {
                continue;
            }
            // route không phải trang (ghi, JSON…) thì không vào bảng
            let Some(page) = crate::modules::PAGES
                .iter()
                .flat_map(|pages| pages.iter())
                .find(|p| p.route == name)
            else {
                continue;
            };
            let mut route = json!({ "name": name, "path": link.uri, "component": page.view });
            if let Some(alias) = page.middleware {
                route["meta"] = json!({ "middleware": [alias] });
            }
            routes.push(route);
        }
        // router client khớp theo thứ tự: đường tĩnh trước đường có tham số (`/nhom` phải thắng `/{username}`), ít tham số và nhiều chữ cố định hơn đứng trước
        let weight = |route: &Value| {
            let path = route["path"].as_str().unwrap_or_default();
            let params = path.matches('{').count();
            let literal: usize = path.split('/').filter(|seg| !seg.starts_with('{')).map(str::len).sum();
            (params, std::cmp::Reverse(literal))
        };
        routes.sort_by_key(|r| weight(r));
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
