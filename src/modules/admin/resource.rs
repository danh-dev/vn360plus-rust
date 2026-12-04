//! Màn danh sách/biểu mẫu của khu quản trị theo hợp đồng `Saola\Admin\Resources\EloquentResourceStore` (JSON `management`
//! của component `manager` trong theme `classic`): cột, tìm kiếm, sắp xếp, phân trang, thùng rác, thao tác hàng loạt, `revision` chống ghi đè.
//! Mỗi tài nguyên khai báo một lần (`def`) rồi dùng chung mọi trang; phần ghi riêng từng tài nguyên nằm ở `save`.
use laravel::str::Uuid;
use std::collections::BTreeMap;

use laravel::auth::Authenticated;
use laravel::db::{self, Builder, col, values};
use laravel::http::{IntoResponse, Json, Query};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::validation::InvalidInput;
use saola_admin::resource::DynRow;
use saola_permission::{Operation, PermissionManager, RoleRef};
use serde::Deserialize;
use serde_json::{Map, Value, json};
use sha2::{Digest, Sha256};

use super::panel;
use super::web::{can, ensure};
use crate::models::User;
use crate::modules::system::access;

type Options = &'static [(&'static str, &'static str)];

/// Cột danh sách. `sql` là biểu thức chọn dữ liệu; `sort` có thì cột sắp xếp được theo biểu thức đó.
pub struct Col {
    pub key: &'static str,
    pub label: &'static str,
    pub renderer: &'static str,
    pub sql: &'static str,
    pub sort: Option<&'static str>,
    /// Giá trị → khoá nhãn (cột `badge`).
    pub map: Options,
}

/// Trường biểu mẫu.
pub struct Fld {
    pub key: &'static str,
    pub label: &'static str,
    pub ty: &'static str,
    pub required: bool,
    pub write_only: bool,
    pub optional_on_update: bool,
    /// Chỉ nhập khi tạo; sửa thì chỉ đọc.
    pub create_only: bool,
    pub persist: bool,
    pub max_length: i64,
    pub default: &'static str,
    pub options: Options,
    /// Nguồn tuỳ chọn động.
    pub source: &'static str,
    pub span: &'static str,
}

impl Fld {
    const fn new(key: &'static str, label: &'static str, ty: &'static str) -> Self {
        Self { key, label, ty, required: false, write_only: false, optional_on_update: false, create_only: false, persist: true, max_length: 255, default: "", options: &[], source: "", span: "half" }
    }
}

pub struct Def {
    pub key: &'static str,
    pub title_key: &'static str,
    /// Mô-đun quyền `saola-permission` (sau `admin`).
    pub module: &'static str,
    pub table: &'static str,
    pub from: &'static str,
    /// `(bảng as bí danh, điều kiện nối)` — nối trái.
    pub joins: &'static [(&'static str, (&'static str, &'static str))],
    pub id: &'static str,
    /// Biểu thức dấu vân tay bản ghi (cho `revision`).
    pub rev: &'static str,
    pub deleted: Option<&'static str>,
    pub cols: &'static [Col],
    pub search: &'static [&'static str],
    pub default_sort: &'static str,
    pub default_desc: bool,
    pub fields: Vec<Fld>,
    pub can_create: bool,
}

const VISIBILITY: Options = &[("public", "admin.posts.vis.public"), ("friends", "admin.posts.vis.friends"), ("family", "admin.posts.vis.family"), ("close", "admin.posts.vis.close"), ("private", "admin.posts.vis.private")];
const FB_STATUS: Options = &[("new", "admin.feedback.new"), ("read", "admin.feedback.read"), ("resolved", "admin.feedback.resolved"), ("spam", "admin.feedback.spam")];
const FB_CATEGORY: Options = &[("feedback", "admin.feedback.feedback"), ("idea", "admin.feedback.idea"), ("bug", "admin.feedback.bug"), ("contact", "admin.feedback.contact")];
const KIND: Options = &[("featured", "admin.community.featured"), ("notice", "admin.community.notice")];
const STATUS: Options = &[("open", "admin.reports.open"), ("resolved", "admin.reports.resolved"), ("dismissed", "admin.reports.dismissed")];

pub fn def(key: &str) -> Option<Def> {
    Some(match key {
        "users" => Def {
            key: "users", title_key: "admin.users.title", module: "users", table: "users", from: "users as u",
            joins: &[("user_profiles as p", ("p.user_id", "u.id"))], id: "u.id",
            rev: "concat_ws('|', u.updated_at::text, p.updated_at::text, u.email, COALESCE(p.display_name, ''))", deleted: None,
            cols: &[
                Col { key: "name", label: "admin.users.name", renderer: "text", sql: "COALESCE(p.display_name, u.username)", sort: Some("COALESCE(p.display_name, u.username)"), map: &[] },
                Col { key: "username", label: "admin.users.username", renderer: "text", sql: "u.username", sort: Some("u.username"), map: &[] },
                Col { key: "email", label: "admin.users.email", renderer: "text", sql: "u.email", sort: Some("u.email"), map: &[] },
                Col { key: "created_at", label: "admin.users.created", renderer: "date", sql: "u.created_at", sort: Some("u.created_at"), map: &[] },
            ],
            search: &["p.display_name", "u.username", "u.email"], default_sort: "name", default_desc: false, can_create: true,
            fields: vec![
                Fld { required: true, create_only: true, max_length: 30, ..Fld::new("username", "admin.users.username", "text") },
                Fld { required: true, max_length: 80, ..Fld::new("name", "admin.users.name", "text") },
                Fld { required: true, ..Fld::new("email", "admin.users.email", "email") },
                Fld { source: "roles", ..Fld::new("roles", "admin.users.roles", "multiselect") },
                Fld { required: true, write_only: true, optional_on_update: true, ..Fld::new("password", "admin.resource.password", "password") },
                Fld { required: true, write_only: true, optional_on_update: true, persist: false, ..Fld::new("password_confirmation", "admin.resource.password_confirmation", "password") },
            ],
        },
        "posts" => Def {
            key: "posts", title_key: "admin.posts.title", module: "posts", table: "posts", from: "posts as p",
            joins: &[("users as u", ("u.id", "p.author_id"))], id: "p.id", rev: "concat_ws('|', p.updated_at::text, p.is_highlighted::text, p.deleted_at::text)", deleted: Some("p.deleted_at"),
            cols: &[
                Col { key: "title", label: "admin.posts.name", renderer: "text", sql: "p.title", sort: Some("p.title"), map: &[] },
                Col { key: "author", label: "admin.posts.author", renderer: "text", sql: "u.username", sort: Some("u.username"), map: &[] },
                Col { key: "visibility", label: "admin.posts.visibility", renderer: "badge", sql: "p.visibility", sort: Some("p.visibility"), map: VISIBILITY },
                Col { key: "view_count", label: "admin.posts.views", renderer: "number", sql: "p.view_count", sort: Some("p.view_count"), map: &[] },
                Col { key: "published_at", label: "admin.posts.published", renderer: "date", sql: "p.published_at", sort: Some("p.published_at"), map: &[] },
            ],
            search: &["p.title", "u.username"], default_sort: "published_at", default_desc: true, can_create: false,
            fields: vec![Fld { default: "", ..Fld::new("is_highlighted", "admin.posts.highlighted", "boolean") }],
        },
        "comments" => Def {
            key: "comments", title_key: "admin.comments.title", module: "comments", table: "comments", from: "comments as c",
            joins: &[("users as u", ("u.id", "c.author_id")), ("posts as p", ("p.id", "c.post_id"))], id: "c.id", rev: "concat_ws('|', c.updated_at::text, c.deleted_at::text)", deleted: Some("c.deleted_at"),
            cols: &[
                Col { key: "content", label: "admin.comments.content", renderer: "text", sql: "left(c.body, 160)", sort: None, map: &[] },
                Col { key: "author", label: "admin.comments.author", renderer: "text", sql: "u.username", sort: Some("u.username"), map: &[] },
                Col { key: "post", label: "admin.comments.post", renderer: "text", sql: "p.title", sort: Some("p.title"), map: &[] },
                Col { key: "created_at", label: "admin.comments.created", renderer: "date", sql: "c.created_at", sort: Some("c.created_at"), map: &[] },
            ],
            search: &["c.body", "u.username"], default_sort: "created_at", default_desc: true, can_create: false, fields: vec![],
        },
        "reports" => Def {
            key: "reports", title_key: "admin.reports.title", module: "reports", table: "blog_reports", from: "blog_reports as r",
            joins: &[("blogs as b", ("b.id", "r.blog_id")), ("users as u", ("u.id", "r.reporter_id"))], id: "r.id", rev: "concat_ws('|', r.updated_at::text, r.status)", deleted: None,
            cols: &[
                Col { key: "blog", label: "admin.reports.blog", renderer: "text", sql: "b.title", sort: Some("b.title"), map: &[] },
                Col { key: "reporter", label: "admin.reports.reporter", renderer: "text", sql: "u.username", sort: Some("u.username"), map: &[] },
                Col { key: "reason", label: "admin.reports.reason", renderer: "text", sql: "r.reason", sort: Some("r.reason"), map: &[] },
                Col { key: "details", label: "admin.reports.details", renderer: "text", sql: "left(r.details, 160)", sort: None, map: &[] },
                Col { key: "status", label: "admin.reports.status", renderer: "badge", sql: "r.status", sort: Some("r.status"), map: STATUS },
            ],
            search: &["r.reason", "r.details", "r.status", "b.title"], default_sort: "status", default_desc: false, can_create: false,
            fields: vec![Fld { required: true, options: STATUS, ..Fld::new("status", "admin.reports.status", "select") }],
        },
        "community" => Def {
            key: "community", title_key: "admin.community.title", module: "community", table: "community_picks", from: "community_picks as c",
            joins: &[("users as u", ("u.id", "c.user_id"))], id: "c.id", rev: "concat_ws('|', c.updated_at::text, c.deleted_at::text)", deleted: Some("c.deleted_at"),
            cols: &[
                Col { key: "kind", label: "admin.community.kind", renderer: "badge", sql: "c.kind", sort: Some("c.kind"), map: KIND },
                Col { key: "user", label: "admin.community.user", renderer: "text", sql: "u.username", sort: Some("u.username"), map: &[] },
                Col { key: "title", label: "admin.community.name", renderer: "text", sql: "c.title", sort: Some("c.title"), map: &[] },
                Col { key: "url", label: "admin.community.url", renderer: "text", sql: "c.url", sort: None, map: &[] },
            ],
            search: &["c.title", "u.username"], default_sort: "kind", default_desc: false, can_create: true,
            fields: vec![
                Fld { required: true, options: KIND, default: "notice", ..Fld::new("kind", "admin.community.kind", "select") },
                Fld { source: "usernames", ..Fld::new("username", "admin.community.user", "select") },
                Fld { max_length: 160, ..Fld::new("title", "admin.community.name", "text") },
                Fld { max_length: 600, span: "full", ..Fld::new("body", "admin.community.body", "textarea") },
                Fld { max_length: 500, ..Fld::new("url", "admin.community.url", "text") },
            ],
        },
        "feedback" => Def {
            key: "feedback", title_key: "admin.feedback.title", module: "feedback", table: "feedback", from: "feedback as f",
            joins: &[], id: "f.id", rev: "concat_ws('|', f.updated_at::text, f.status)", deleted: None,
            cols: &[
                Col { key: "created_at", label: "admin.feedback.created", renderer: "date", sql: "f.created_at", sort: Some("f.created_at"), map: &[] },
                Col { key: "category", label: "admin.feedback.category", renderer: "badge", sql: "f.category", sort: Some("f.category"), map: FB_CATEGORY },
                Col { key: "subject", label: "admin.feedback.subject", renderer: "text", sql: "f.subject", sort: Some("f.subject"), map: &[] },
                Col { key: "name", label: "admin.feedback.name", renderer: "text", sql: "f.name", sort: Some("f.name"), map: &[] },
                Col { key: "email", label: "admin.feedback.email", renderer: "text", sql: "f.email", sort: Some("f.email"), map: &[] },
                Col { key: "status", label: "admin.feedback.status", renderer: "badge", sql: "f.status", sort: Some("f.status"), map: FB_STATUS },
            ],
            search: &["f.subject", "f.message", "f.name", "f.email"], default_sort: "created_at", default_desc: true, can_create: false,
            fields: vec![
                Fld { create_only: true, persist: false, ..Fld::new("name", "admin.feedback.name", "text") },
                Fld { create_only: true, persist: false, ..Fld::new("email", "admin.feedback.email", "text") },
                Fld { create_only: true, persist: false, options: FB_CATEGORY, ..Fld::new("category", "admin.feedback.category", "select") },
                Fld { create_only: true, persist: false, ..Fld::new("subject", "admin.feedback.subject", "text") },
                Fld { create_only: true, persist: false, max_length: 4000, span: "full", ..Fld::new("message", "admin.feedback.message", "textarea") },
                Fld { required: true, options: FB_STATUS, ..Fld::new("status", "admin.feedback.status", "select") },
            ],
        },
        "roles" => Def {
            key: "roles", title_key: "admin.roles.title", module: "roles", table: "roles", from: "roles as r",
            joins: &[], id: "r.id",
            rev: "concat_ws('|', r.updated_at::text, r.name, COALESCE((SELECT string_agg(pr.permission_id::text, ',' ORDER BY pr.permission_id) FROM permission_role pr WHERE pr.role_id = r.id), ''))", deleted: None,
            cols: &[
                Col { key: "name", label: "admin.roles.name", renderer: "text", sql: "r.name", sort: Some("r.name"), map: &[] },
                Col { key: "description", label: "admin.roles.description", renderer: "text", sql: "left(COALESCE(r.description, ''), 120)", sort: None, map: &[] },
                Col { key: "users", label: "admin.roles.users", renderer: "number", sql: "(SELECT COUNT(*) FROM role_assignments a WHERE a.role_id = r.id)", sort: Some("(SELECT COUNT(*) FROM role_assignments a WHERE a.role_id = r.id)"), map: &[] },
                Col { key: "permissions", label: "admin.roles.permissions", renderer: "number", sql: "(SELECT COUNT(*) FROM permission_role p WHERE p.role_id = r.id)", sort: Some("(SELECT COUNT(*) FROM permission_role p WHERE p.role_id = r.id)"), map: &[] },
            ],
            search: &["r.name", "r.description"], default_sort: "name", default_desc: false, can_create: true,
            fields: vec![
                Fld { required: true, max_length: 100, ..Fld::new("name", "admin.roles.name", "text") },
                Fld { max_length: 255, span: "full", ..Fld::new("description", "admin.roles.description", "textarea") },
                Fld { span: "full", ..Fld::new("permissions", "admin.roles.permissions", "matrix") },
            ],
        },
        _ => return None,
    })
}

fn fail(field: &str, message: &str) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

fn sha(input: &str) -> String {
    Sha256::digest(input.as_bytes()).iter().map(|b| format!("{b:02x}")).collect()
}

/// Bản dịch của một khoá `admin.*` theo ngôn ngữ giao diện đang chọn (badge được dịch phía server, như `adminVisibility`… bên PHP); thiếu thì rơi về `vi`.
fn tr(key: &str, locale: &str) -> String {
    static LANG: std::sync::OnceLock<std::collections::BTreeMap<&'static str, Value>> = std::sync::OnceLock::new();
    let langs = LANG.get_or_init(|| {
        ["vi", "en"].into_iter().map(|l| (l, std::fs::read_to_string(format!("lang/{l}.json")).ok().and_then(|raw| serde_json::from_str(&raw).ok()).unwrap_or(Value::Null))).collect()
    });
    let find = |l: &str| langs.get(l).and_then(|tree| key.split('.').try_fold(tree, |node, part| node.get(part))).and_then(Value::as_str);
    find(locale).or_else(|| find("vi")).unwrap_or(key).to_owned()
}

fn text_of(v: &Value) -> String {
    match v {
        Value::Null => String::new(),
        Value::String(s) => s.clone(),
        other => other.to_string(),
    }
}

/// Giá trị ô theo kiểu hiển thị (như `EloquentResourceStore::listing`).
fn cell(c: &Col, raw: &Value, locale: &str) -> String {
    let text = text_of(raw);
    match c.renderer {
        "date" => text.parse::<laravel::time::Timestamp>().ok().and_then(|t| t.in_tz("Asia/Ho_Chi_Minh").ok()).map(|l| l.format("%Y-%m-%d")).unwrap_or_default(),
        "number" => text.parse::<f64>().map(|n| format!("{n:.0}")).unwrap_or_default(),
        "badge" => c.map.iter().find(|(v, _)| *v == text).map(|(_, l)| tr(l, locale)).unwrap_or(text),
        _ => text,
    }
}

fn base(d: &Def) -> Builder {
    let mut b = db::table(d.from);
    for (table, (l, r)) in d.joins {
        b = b.left_join(*table, col(*l).eq(col(*r)));
    }
    let mut items: Vec<_> = vec![db::raw!(laravel::db::sqlx::AssertSqlSafe(d.id.to_owned())).alias("id"), db::raw!(laravel::db::sqlx::AssertSqlSafe(d.rev.to_owned())).alias("__rev")];
    if let Some(del) = d.deleted {
        items.push(db::raw!(laravel::db::sqlx::AssertSqlSafe(format!("({del} IS NOT NULL)"))).alias("__trashed"));
    }
    for c in d.cols {
        items.push(db::raw!(laravel::db::sqlx::AssertSqlSafe(c.sql.to_owned())).alias(c.key));
    }
    b.select(items)
}

#[laravel::query]
pub struct ListParams {
    #[default]
    q: String,
    #[default]
    search_by: String,
    #[default]
    sort: String,
    #[default]
    direction: String,
    #[default]
    status: String,
    #[default = 1]
    page: u64,
    #[default]
    per_page: u64,
}

fn qs(pairs: &[(&str, String)]) -> String {
    let enc = |raw: &str| -> String { raw.bytes().map(|b| if b.is_ascii_alphanumeric() || b"-_.~".contains(&b) { (b as char).to_string() } else { format!("%{b:02X}") }).collect() };
    pairs.iter().map(|(k, v)| format!("{k}={}", enc(v))).collect::<Vec<_>>().join("&")
}

fn path(d: &Def) -> String {
    format!("/admin/{}", d.key)
}

fn revision(d: &Def, id: &str, rev: &str) -> String {
    sha(&format!("{}|{id}|{rev}", d.key))
}

/// `management` của màn danh sách.
pub async fn listing(d: &Def, user: &User, p: &ListParams, token: &str, locale: &str) -> laravel::Result<Value> {
    ensure(user, &[d.module], Operation::Read).await?;
    let trash_view = d.deleted.is_some() && can(user, &[d.module], Operation::Restore).await?;
    let status = if p.status == "trash" && trash_view { "trash" } else { "active" };
    if p.status == "trash" && !trash_view {
        return Err(laravel::abort(403));
    }
    let per_page = if [10, 25, 50].contains(&p.per_page) { p.per_page } else { 25 };
    let page_no = p.page.max(1);
    let sort_key = d.cols.iter().find(|c| c.key == p.sort && c.sort.is_some()).map(|c| c.key).unwrap_or(d.default_sort);
    let desc = if p.direction.is_empty() { d.default_desc && p.sort.is_empty() } else { p.direction == "desc" };
    let sort_sql = d.cols.iter().find(|c| c.key == sort_key).and_then(|c| c.sort).unwrap_or(d.id);

    let state = |b: Builder, trashed: bool| match d.deleted {
        Some(del) => b.filter(if trashed { col(del).is_not_null() } else { col(del).is_null() }),
        None => b,
    };
    let active_count = state(base(d), false).count().await?;
    let trash_count = if trash_view { Some(state(base(d), true).count().await?) } else { None };

    let mut b = state(base(d), status == "trash");
    let q = p.q.trim().chars().take(100).collect::<String>();
    let search_cols: Vec<&str> = if let Some(s) = d.search.iter().find(|s| !p.search_by.is_empty() && s.ends_with(p.search_by.as_str())) { vec![*s] } else { d.search.to_vec() };
    if !q.is_empty() && !search_cols.is_empty() {
        let mut cond = None;
        for c in &search_cols {
            let one = col(*c).contains(q.as_str());
            cond = Some(match cond { Some(prev) => prev | one, None => one });
        }
        if let Some(c) = cond {
            b = b.filter(c);
        }
    }
    let ordered = |b: Builder, sql: &str| {
        let raw = db::raw!(laravel::db::sqlx::AssertSqlSafe(sql.to_owned()));
        b.order_by(if desc { raw.desc() } else { raw.asc() })
    };
    b = ordered(ordered(b, sort_sql), d.id);
    let mut page = b.clone().paginate::<DynRow>(per_page).page(page_no).await?;
    if page_no > page.last_page() {
        page = b.paginate::<DynRow>(per_page).page(page.last_page()).await?;
    }
    let (total, last_page) = (page.total(), page.last_page());
    let current = page_no.min(last_page).max(1);
    let items = page.into_items();
    let from = if items.is_empty() { 0 } else { (current - 1) * per_page + 1 };
    let to = if items.is_empty() { 0 } else { from + items.len() as u64 - 1 };

    let may_edit = can(user, &[d.module], Operation::Update).await?;
    let may_delete = can(user, &[d.module], Operation::Delete).await?;
    let may_restore = can(user, &[d.module], Operation::Restore).await?;
    let may_create = d.can_create && can(user, &[d.module], Operation::Create).await?;
    let sort_dir = if desc { "desc" } else { "asc" };
    let url = |n: u64, over: &[(&str, String)]| -> String {
        let mut pairs: BTreeMap<&str, String> = BTreeMap::new();
        for (k, v) in [("status", status.to_owned()), ("q", q.clone()), ("search_by", p.search_by.clone()), ("sort", sort_key.to_owned()), ("direction", sort_dir.to_owned()), ("per_page", per_page.to_string()), ("page", n.to_string())] {
            pairs.insert(k, v);
        }
        for (k, v) in over {
            pairs.insert(k, v.clone());
        }
        format!("{}?{}", path(d), qs(&pairs.into_iter().collect::<Vec<_>>()))
    };
    let list_url = {
        let pairs: Vec<(&str, String)> = [("status", status.to_owned()), ("q", q.clone()), ("sort", sort_key.to_owned()), ("direction", sort_dir.to_owned()), ("per_page", per_page.to_string()), ("page", current.to_string())].into_iter().filter(|(_, v)| !v.is_empty()).collect();
        format!("{}?{}", path(d), qs(&pairs))
    };
    let suffix = list_url[path(d).len()..].to_owned();

    // Góp ý: bấm tiêu đề mở hộp chi tiết, nên mỗi dòng mang sẵn nội dung đầy đủ (danh sách chỉ cắt ngắn).
    let mut details: BTreeMap<String, Value> = BTreeMap::new();
    if d.key == "feedback" && !items.is_empty() {
        let ids: Vec<Uuid> = items.iter().filter_map(|r| r.0.get("id").and_then(|v| text_of(v).parse().ok())).collect();
        let found = crate::modules::community::feedback_service::bodies(ids).await?;
        let labels: Map<String, Value> = [("name", "admin.feedback.name"), ("email", "admin.feedback.email"), ("category", "admin.feedback.category"), ("created", "admin.feedback.created"), ("status", "admin.feedback.status")]
            .iter()
            .map(|(k, key)| ((*k).to_owned(), json!(tr(key, locale))))
            .collect();
        let statuses: Vec<Value> = FB_STATUS.iter().map(|(v, key)| json!({ "value": v, "label": tr(key, locale) })).collect();
        for (id, (message, at)) in found {
            details.insert(
                id.to_string(),
                json!({
                    "message": message, "at": at, "labels": labels, "statuses": statuses, "canUpdate": may_edit, "endpoint": format!("{}/_api/{id}", path(d)),
                    "csrf": token, "close": tr("admin.feedback.close", locale), "failed": tr("admin.feedback.failed", locale),
                }),
            );
        }
    }

    let mut rows = Vec::new();
    for r in &items {
        let m = &r.0;
        let id = text_of(m.get("id").unwrap_or(&Value::Null));
        let trashed = m.get("__trashed").and_then(Value::as_bool).unwrap_or(false);
        let mut vals = Map::new();
        for c in d.cols {
            vals.insert(c.key.to_owned(), json!(cell(c, m.get(c.key).unwrap_or(&Value::Null), locale)));
        }
        let mut actions = Vec::new();
        if !trashed && d.key != "feedback" {
            actions.push(json!({ "operation": "edit", "labelKey": if may_edit { "admin.resource.edit" } else { "admin.resource.view" }, "url": format!("{}/{}/edit{suffix}", path(d), id) }));
        }
        if d.deleted.is_some() {
            if status == "trash" {
                if may_restore {
                    actions.push(json!({ "operation": "restore", "labelKey": "admin.resource.restore", "url": "" }));
                }
            } else if may_delete {
                actions.push(json!({ "operation": "trash", "labelKey": "admin.resource.trash", "url": "" }));
            }
        }
        if d.key == "roles" && may_delete {
            actions.push(json!({ "operation": "trash", "labelKey": "admin.roles.delete", "url": "" }));
        }
        let selectable = d.key != "roles" && actions.iter().any(|a| matches!(a["operation"].as_str(), Some("trash" | "restore")));
        rows.push(json!({ "id": id, "values": vals, "revision": revision(d, &id, &text_of(m.get("__rev").unwrap_or(&Value::Null))), "actions": actions, "selectable": selectable, "detail": details.get(&id).cloned().unwrap_or(Value::Null) }));
    }
    let any_selectable = rows.iter().any(|r| r["selectable"].as_bool().unwrap_or(false));

    let columns: Vec<Value> = d.cols.iter().map(|c| {
        let sort_url = if c.sort.is_some() { url(1, &[("sort", c.key.to_owned()), ("direction", if c.key == sort_key && !desc { "desc" } else { "asc" }.to_owned())]) } else { String::new() };
        json!({ "key": c.key, "labelKey": c.label, "renderer": c.renderer, "sortUrl": sort_url, "view": if d.key == "feedback" && c.key == "subject" { "admin.components.feedback-detail" } else { "" } })
    }).collect();
    let sort_options: Vec<Value> = d.cols.iter().filter(|c| c.sort.is_some()).map(|c| json!({ "key": c.key, "labelKey": c.label })).collect();
    let search_options: Vec<Value> = d.cols.iter().filter(|c| d.search.iter().any(|s| s.ends_with(&format!(".{}", c.sql.rsplit('.').next().unwrap_or(c.key))) || c.key == "name")).filter(|c| c.sort.is_some()).map(|c| json!({ "key": c.key, "labelKey": c.label })).collect();

    let mut numbers: Vec<u64> = vec![1, last_page];
    numbers.extend(current.saturating_sub(2).max(1)..=(current + 2).min(last_page));
    numbers.sort_unstable();
    numbers.dedup();
    let mut pages = Vec::new();
    let mut prev = 0;
    for n in numbers {
        if prev != 0 && n > prev + 1 {
            pages.push(json!({ "key": format!("gap-{prev}"), "label": "…", "url": "", "current": false }));
        }
        pages.push(json!({ "key": format!("page-{n}"), "label": n.to_string(), "url": url(n, &[]), "current": n == current }));
        prev = n;
    }
    Ok(json!({
        "schema": 1, "key": d.key, "titleKey": d.title_key, "mode": "list", "endpoint": format!("{}/_api", path(d)), "returnUrl": path(d), "listUrl": list_url, "csrfToken": token,
        "fields": [], "rows": rows, "columns": columns, "selectable": any_selectable, "status": status,
        "trashUrl": if trash_view { url(1, &[("status", "trash".to_owned())]) } else { String::new() }, "activeUrl": url(1, &[("status", "active".to_owned())]),
        "resetUrl": format!("{}?{}", path(d), qs(&[("status", status.to_owned())])),
        "createUrl": if may_create { format!("{}/create{suffix}", path(d)) } else { String::new() },
        "counts": { "active": active_count, "trash": trash_count },
        "listing": {
            "action": path(d), "locale": "vi", "q": q, "searchBy": p.search_by, "sort": sort_key, "direction": sort_dir,
            "filtered": !q.is_empty() || !p.search_by.is_empty() || sort_key != d.default_sort || desc != d.default_desc || per_page != 25,
            "searchOptions": search_options, "sortOptions": sort_options, "perPage": per_page, "page": current, "total": total, "lastPage": last_page,
            "from": from, "to": to, "pages": pages,
            "previous": if current > 1 { url(current - 1, &[]) } else { String::new() }, "next": if current < last_page { url(current + 1, &[]) } else { String::new() },
        },
    }))
}

async fn options_of(f: &Fld) -> laravel::Result<Vec<Value>> {
    let mut out: Vec<Value> = f.options.iter().map(|(v, l)| json!({ "value": v, "labelKey": l, "label": "" })).collect();
    match f.source {
        "roles" => {
            for r in laravel::resolve::<PermissionManager>().await?.list_roles().await? {
                out.push(json!({ "value": r.id.to_string(), "labelKey": "", "label": r.name }));
            }
        }
        "usernames" => {
            out.push(json!({ "value": "", "labelKey": "", "label": "—" }));
            for u in db::table("users").select(("username",)).order_by("username").limit(1000).get::<(String,)>().await? {
                out.push(json!({ "value": u.0, "labelKey": "", "label": u.0 }));
            }
        }
        _ => {}
    }
    Ok(out)
}

/// Giá trị hiện có của một bản ghi, theo khoá trường.
async fn values_of(d: &Def, row: &Map<String, Value>, id: Uuid) -> laravel::Result<Map<String, Value>> {
    let mut v = Map::new();
    match d.key {
        "users" => {
            let target = User::find(id).await?.ok_or_else(|| laravel::abort(404))?;
            v.insert("username".into(), json!(target.username));
            v.insert("name".into(), row.get("name").cloned().unwrap_or(json!("")));
            v.insert("email".into(), json!(target.email));
            let mine: Vec<String> = laravel::resolve::<PermissionManager>().await?.subject_roles(&target).await?.into_iter().map(|r| r.id.to_string()).collect();
            v.insert("roles".into(), json!(mine));
        }
        "posts" => {
            let hl = crate::modules::blog::service::is_highlighted(id).await?;
            v.insert("is_highlighted".into(), json!(hl));
        }
        "reports" => {
            v.insert("status".into(), row.get("status").cloned().unwrap_or(json!("")));
        }
        "feedback" => {
            let r = crate::modules::community::feedback_service::find(id).await?.ok_or_else(|| laravel::abort(404))?;
            for (k, x) in [("name", r.name), ("email", r.email), ("category", r.category), ("subject", r.subject), ("message", r.message), ("status", r.status)] {
                v.insert(k.into(), json!(x));
            }
        }
        "roles" => {
            let role = access::find(id).await?.ok_or_else(|| laravel::abort(404))?;
            let catalog: Vec<Uuid> = access::catalog().await?.iter().map(|c| c.id).collect();
            let mine: Vec<String> = access::permission_ids(id).await?.into_iter().filter(|p| catalog.contains(p)).map(|p| p.to_string()).collect();
            v.insert("name".into(), json!(role.name));
            v.insert("description".into(), json!(role.description.unwrap_or_default()));
            v.insert("permissions".into(), json!(mine));
        }
        "community" => {
            let r = db::table("community_picks as c").left_join("users as u", col("u.id").eq(col("c.user_id"))).select(("c.kind", "u.username", "c.title", "c.body", "c.url")).filter(col("c.id").eq(id)).first::<(String, Option<String>, Option<String>, Option<String>, Option<String>)>().await?.ok_or_else(|| laravel::abort(404))?;
            v.insert("kind".into(), json!(r.0));
            v.insert("username".into(), json!(r.1.unwrap_or_default()));
            v.insert("title".into(), json!(r.2.unwrap_or_default()));
            v.insert("body".into(), json!(r.3.unwrap_or_default()));
            v.insert("url".into(), json!(r.4.unwrap_or_default()));
        }
        _ => {}
    }
    Ok(v)
}

/// Ma trận quyền cho trường `matrix` (hợp đồng của gói admin: hàng = mô-đun, cột = thao tác, ô = mã quyền); `selected` là các mã đang tích.
async fn permissions_matrix(selected: &Value, locale: &str) -> laravel::Result<Value> {
    use saola_permission::Operation as Op;
    let on: Vec<String> = selected.as_array().map(|a| a.iter().filter_map(|x| x.as_str().map(str::to_owned)).collect()).unwrap_or_default();
    let cells = access::catalog().await?;
    let ops = [Op::Access, Op::Read, Op::Create, Op::Update, Op::Delete, Op::Restore];
    let all = |ids: &[String]| !ids.is_empty() && ids.iter().all(|i| on.contains(i));
    let label = |key: String, fallback: &str| { let t = tr(&key, locale); if t == key { fallback.to_owned() } else { t } };
    let headers: Vec<Value> = ops.iter().map(|op| {
        let ids: Vec<String> = cells.iter().filter(|c| c.op == *op).map(|c| c.id.to_string()).collect();
        json!({ "key": op.as_str(), "labelKey": "", "label": label(format!("admin.roles.ops.{}", op.as_str()), op.as_str()), "values": ids, "any": !ids.is_empty(), "all": all(&ids) })
    }).collect();
    let mut modules: Vec<&str> = vec![""];
    modules.extend(access::CATALOG.iter().map(|(m, _)| *m));
    let rows: Vec<Value> = modules.iter().map(|m| {
        let own: Vec<_> = cells.iter().filter(|c| c.module == *m).collect();
        let values: Vec<String> = own.iter().map(|c| c.id.to_string()).collect();
        let row_cells: Vec<Value> = ops.iter().map(|op| match own.iter().find(|c| c.op == *op) {
            Some(c) => { let ids = vec![c.id.to_string()]; json!({ "values": ids, "enabled": true, "any": true, "all": all(&ids), "selected": all(&ids) }) }
            None => json!({ "values": [], "enabled": false, "any": false, "all": false, "selected": false }),
        }).collect();
        let name = if m.is_empty() { label("admin.roles.access".into(), "Access") } else { label(format!("admin.roles.modules.{m}"), m) };
        json!({ "key": if m.is_empty() { "access" } else { m }, "labelKey": "", "label": name, "kind": "item", "depth": 0, "cells": row_cells, "values": values, "any": !own.is_empty(), "all": all(&values) })
    }).collect();
    let every: Vec<String> = cells.iter().map(|c| c.id.to_string()).collect();
    let columns: Vec<Value> = headers.iter().map(|h| json!({ "key": h["key"], "labelKey": "", "label": h["label"] })).collect();
    Ok(json!({ "columns": columns, "headers": headers, "rows": rows, "values": every, "any": !every.is_empty(), "all": all(&every) }))
}

/// `management` của màn tạo/sửa.
pub async fn editor(d: &Def, user: &User, id: Option<Uuid>, token: &str, list_query: &str, locale: &str) -> laravel::Result<Value> {
    ensure(user, &[d.module], Operation::Read).await?;
    let (row, can_save) = match id {
        Some(id) => {
            let row = base(d).filter(col(d.id).eq(id)).first::<DynRow>().await?.ok_or_else(|| laravel::abort(404))?.0;
            if row.get("__trashed").and_then(Value::as_bool).unwrap_or(false) {
                return Err(laravel::abort(404));
            }
            (Some(row), can(user, &[d.module], Operation::Update).await? && !d.fields.is_empty())
        }
        None => {
            if !(d.can_create && can(user, &[d.module], Operation::Create).await?) {
                return Err(laravel::abort(403));
            }
            (None, true)
        }
    };
    let values = match (&row, id) { (Some(r), Some(i)) => values_of(d, r, i).await?, _ => Map::new() };
    let mut fields = Vec::new();
    for f in &d.fields {
        let read_only = !can_save || (f.create_only && id.is_some());
        let multi = f.ty == "multiselect";
        let mut value = if f.write_only { json!("") } else { values.get(f.key).cloned().unwrap_or_else(|| if multi || f.ty == "matrix" { json!([]) } else if f.ty == "boolean" { json!(false) } else { json!(f.default) }) };
        if f.ty == "boolean" {
            value = json!(value.as_bool().unwrap_or(false));
        }
        let options = if matches!(f.ty, "select" | "multiselect") { options_of(f).await? } else { vec![] };
        let selected = |o: &Value| match &value { Value::Array(a) => a.iter().any(|x| x == &o["value"]), other => text_of(other) == text_of(&o["value"]) };
        let options: Vec<Value> = options.into_iter().map(|mut o| { o["selected"] = json!(selected(&o)); o }).collect();
        let required = f.required && !(id.is_some() && f.optional_on_update);
        fields.push(json!({
            "key": f.key, "labelKey": f.label, "type": f.ty, "template": if f.source == "roles" { "checkboxes" } else { f.ty }, "value": value, "readOnly": read_only, "required": required, "writeOnly": f.write_only,
            "maxLength": f.max_length, "nullable": false, "helpKey": if id.is_some() && f.write_only && f.optional_on_update { "admin.resource.keep_password" } else { "" },
            "tagText": "", "previewUrl": "", "commands": [], "section": "main", "span": if f.ty == "textarea" { "full" } else { f.span }, "view": "", "rules": [], "messages": {},
            "placeholderKey": "", "rows": 6, "min": "", "max": "", "step": "any", "maxItems": 50, "itemMaxLength": 100, "matrix": if f.ty == "matrix" { permissions_matrix(&value, locale).await? } else { Value::Null }, "options": options,
        }));
    }
    let groups = if fields.is_empty() { json!([]) } else { json!([{ "key": "main", "labelKey": "", "descriptionKey": "", "fields": fields }]) };
    let revision_value = match (&row, id) { (Some(r), Some(i)) => revision(d, &i.to_string(), &text_of(r.get("__rev").unwrap_or(&Value::Null))), _ => String::new() };
    let endpoint = format!("{}/_api{}", path(d), id.map(|i| format!("/{i}")).unwrap_or_default());
    Ok(json!({
        "schema": 1, "key": d.key, "titleKey": d.title_key, "mode": if id.is_some() { "edit" } else { "create" }, "endpoint": endpoint, "returnUrl": path(d),
        "listUrl": format!("{}{list_query}", path(d)), "csrfToken": token, "fields": fields, "rows": [], "columns": [], "id": id.map(|i| i.to_string()),
        "canSave": can_save, "groups": groups, "firstSection": "main", "formLayout": "sections", "sections": [{ "key": "main", "labelKey": "", "descriptionKey": "" }],
        "mediaEditor": null, "revision": revision_value,
    }))
}

// ---------------------------------------------------------------------------
// Trang
// ---------------------------------------------------------------------------

fn find(key: &str) -> laravel::Result<Def> {
    def(key).ok_or_else(|| laravel::abort(404))
}

fn token_of(request: &Request) -> String {
    request.session().ok().map(|s| s.token()).unwrap_or_default()
}

pub async fn list_page(Authenticated(user): Authenticated<User>, Params(key): Params<String>, Query(p): Query<ListParams>, request: Request) -> laravel::Result<Response> {
    let d = find(&key)?;
    let management = listing(&d, &user, &p, &token_of(&request), &super::panel::ui_locale(&request)).await?;
    panel::page(&request, &user, d.key, "resource", d.title_key, json!({ "management": management, "screen": "" })).await
}

pub async fn create_page(Authenticated(user): Authenticated<User>, Params(key): Params<String>, request: Request) -> laravel::Result<Response> {
    let d = find(&key)?;
    let suffix = request.uri().query().map(|q| format!("?{q}")).unwrap_or_default();
    let management = editor(&d, &user, None, &token_of(&request), &suffix, &super::panel::ui_locale(&request)).await?;
    panel::page(&request, &user, d.key, "resource", d.title_key, json!({ "management": management, "screen": "" })).await
}

pub async fn edit_page(Authenticated(user): Authenticated<User>, Params((key, id)): Params<(String, Uuid)>, request: Request) -> laravel::Result<Response> {
    let d = find(&key)?;
    let suffix = request.uri().query().map(|q| format!("?{q}")).unwrap_or_default();
    let management = editor(&d, &user, Some(id), &token_of(&request), &suffix, &super::panel::ui_locale(&request)).await?;
    panel::page(&request, &user, d.key, "resource", d.title_key, json!({ "management": management, "screen": "" })).await
}

// ---------------------------------------------------------------------------
// Ghi
// ---------------------------------------------------------------------------

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct WriteBody {
    values: Map<String, Value>,
    #[serde(rename = "requestId", default)]
    request_id: Option<String>,
    #[serde(default)]
    revision: Option<String>,
}

fn s(values: &Map<String, Value>, key: &str) -> Option<String> {
    values.get(key).and_then(Value::as_str).map(|x| x.trim().to_owned())
}

async fn save(d: &Def, user: &User, id: Option<Uuid>, v: &Map<String, Value>) -> laravel::Result<Uuid> {
    let now = laravel::now();
    match d.key {
        "users" => {
            let auth = crate::modules::auth::service::AuthService::new();
            let password = s(v, "password").filter(|p| !p.is_empty());
            if let Some(p) = &password {
                if p.chars().count() < 12 {
                    return Err(fail("password", "Mật khẩu phải có ít nhất 12 ký tự."));
                }
                if s(v, "password_confirmation").as_deref() != Some(p.as_str()) {
                    return Err(fail("password_confirmation", "Nhập lại mật khẩu không khớp."));
                }
            }
            let role_ids: Option<Vec<Uuid>> = v.get("roles").and_then(Value::as_array).map(|a| a.iter().filter_map(|x| x.as_str().and_then(|t| t.parse().ok())).collect());
            let target_id = match id {
                None => {
                    let username = s(v, "username").filter(|u| !u.is_empty()).ok_or_else(|| fail("username", "Cần nhập tên đăng nhập."))?;
                    let email = s(v, "email").unwrap_or_default();
                    let password = password.ok_or_else(|| fail("password", "Cần nhập mật khẩu."))?;
                    auth.create_account(&username, &email, &password, s(v, "name").as_deref(), None).await?.id
                }
                Some(id) => {
                    let target = User::find(id).await?.ok_or_else(|| laravel::abort(404))?;
                    if let Some(email) = s(v, "email") {
                        let clean = crate::modules::auth::service::AuthService::validate_email(&email)?;
                        if clean != target.email {
                            if db::table("users").filter(col("email").eq(&clean) & col("id").ne(id)).exists().await? {
                                return Err(fail("email", "Email đã được sử dụng."));
                            }
                            db::table("users").filter(col("id").eq(id)).update(values! { email: clean.as_str(), updated_at: &now }).await?;
                        }
                    }
                    if let Some(name) = s(v, "name").filter(|n| !n.is_empty()) {
                        if db::table("user_profiles").filter(col("user_id").eq(id)).exists().await? {
                            db::table("user_profiles").filter(col("user_id").eq(id)).update(values! { display_name: name.as_str(), updated_at: &now }).await?;
                        } else {
                            db::table("user_profiles").insert(values! { user_id: id, display_name: name.as_str(), created_at: &now, updated_at: &now }).await?;
                        }
                    }
                    if let Some(p) = &password {
                        let hashed = laravel::hash::make(&laravel::hash::Password::from(p.as_str())).await?;
                        db::table("users").filter(col("id").eq(id)).update(values! { password: hashed.as_str(), updated_at: &now }).await?;
                        auth.revoke_tokens(id).await?;
                    }
                    id
                }
            };
            if let Some(ids) = role_ids {
                if target_id == user.id && ids.is_empty() {
                    return Err(fail("roles", "Không thể gỡ hết vai trò của chính bạn."));
                }
                let target = User::find(target_id).await?.ok_or_else(|| laravel::abort(404))?;
                let refs: Vec<RoleRef> = ids.iter().map(|i| RoleRef::Id(*i)).collect();
                laravel::resolve::<PermissionManager>().await?.sync_roles(&target, &refs).await?;
            }
            Ok(target_id)
        }
        "posts" => {
            let id = id.ok_or_else(|| laravel::abort(404))?;
            let hl = v.get("is_highlighted").and_then(Value::as_bool);
            if let Some(hl) = hl {
                crate::modules::blog::service::set_highlighted(id, hl).await?;
            }
            Ok(id)
        }
        "reports" => {
            let id = id.ok_or_else(|| laravel::abort(404))?;
            let status = s(v, "status").unwrap_or_default();
            crate::modules::blog::portal_service::update_report_status(id, &status).await?;
            Ok(id)
        }
        "feedback" => {
            let id = id.ok_or_else(|| laravel::abort(404))?;
            crate::modules::community::feedback_service::set_status(id, &s(v, "status").unwrap_or_default()).await?;
            Ok(id)
        }
        "roles" => {
            let selected: Vec<Uuid> = v.get("permissions").and_then(Value::as_array).map(|a| a.iter().filter_map(|x| x.as_str().and_then(|t| t.parse().ok())).collect()).unwrap_or_default();
            access::save(id, &s(v, "name").unwrap_or_default(), s(v, "description").as_deref(), &selected).await
        }
        "community" => {
            use crate::modules::community::home as community;
            let (title, body, url) = (s(v, "title"), s(v, "body"), s(v, "url"));
            match id {
                None => {
                    let kind = s(v, "kind").unwrap_or_default();
                    let made = community::create_pick(&kind, s(v, "username").as_deref(), title.as_deref(), body.as_deref(), url.as_deref()).await?;
                    Ok(made.id)
                }
                Some(id) => {
                    community::update_pick(id, title.as_deref(), body.as_deref(), url.as_deref()).await?;
                    Ok(id)
                }
            }
        }
        _ => Err(laravel::abort(404)),
    }
}

async fn current_revision(d: &Def, id: Uuid) -> laravel::Result<Option<(String, bool)>> {
    Ok(base(d).filter(col(d.id).eq(id)).first::<DynRow>().await?.map(|r| {
        let m = r.0;
        (revision(d, &id.to_string(), &text_of(m.get("__rev").unwrap_or(&Value::Null))), m.get("__trashed").and_then(Value::as_bool).unwrap_or(false))
    }))
}

/// Thân JSON của lời gọi ghi (`{values, requestId|revision}`); sai dạng → 422.
fn body<T: serde::de::DeserializeOwned>(request: &Request) -> laravel::Result<T> {
    let bytes = request.content().ok_or_else(|| fail("body", "Cần thân JSON."))?;
    serde_json::from_slice(bytes).map_err(|_| fail("body", "Thân JSON không hợp lệ."))
}

pub async fn api_create(Authenticated(user): Authenticated<User>, Params(key): Params<String>, request: Request) -> laravel::Result<Response> {
    let body: WriteBody = body(&request)?;
    let d = find(&key)?;
    if !d.can_create {
        return Err(laravel::abort(404));
    }
    ensure(&user, &[d.module], Operation::Create).await?;
    body.request_id.as_deref().filter(|r| !r.is_empty()).ok_or_else(|| fail("requestId", "Thiếu mã yêu cầu."))?;
    let id = save(&d, &user, None, &body.values).await?;
    Ok((laravel::http::StatusCode::CREATED, Json(json!({ "schema": 1, "redirect": path(&d), "id": id.to_string(), "replayed": false }))).into_response())
}

pub async fn api_update(Authenticated(user): Authenticated<User>, Params((key, id)): Params<(String, Uuid)>, request: Request) -> laravel::Result<Response> {
    let body: WriteBody = body(&request)?;
    let d = find(&key)?;
    ensure(&user, &[d.module], Operation::Update).await?;
    let (rev, trashed) = current_revision(&d, id).await?.ok_or_else(|| laravel::abort(404))?;
    if trashed || body.revision.as_deref() != Some(rev.as_str()) {
        return Err(laravel::abort_with(409, "Resource conflict."));
    }
    save(&d, &user, Some(id), &body.values).await?;
    Ok(Json(json!({ "schema": 1, "redirect": path(&d), "id": id.to_string() })).into_response())
}

#[derive(Debug, Deserialize)]
pub struct Item {
    id: String,
    revision: String,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct BulkBody {
    operation: String,
    items: Vec<Item>,
}

#[derive(Debug, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct OneBody {
    revision: String,
}

async fn transition(d: &Def, user: &User, operation: &str, items: &[Item]) -> laravel::Result<Response> {
    if d.key == "roles" {
        // Vai trò không có thùng rác: thao tác "trash" của nút trên dòng là xoá hẳn (chỉ khi chưa gán cho ai).
        if operation != "trash" {
            return Err(laravel::abort(404));
        }
        ensure(user, &[d.module], Operation::Delete).await?;
        for it in items.iter().take(1) {
            let id: Uuid = it.id.parse().map_err(|_| laravel::abort(404))?;
            let (rev, _) = current_revision(d, id).await?.ok_or_else(|| laravel::abort(404))?;
            if rev != it.revision {
                return Err(laravel::abort_with(409, "Resource conflict."));
            }
            access::remove(id).await?;
        }
        return Ok(Json(json!({ "schema": 1, "affected": 1 })).into_response());
    }
    let del = d.deleted.ok_or_else(|| laravel::abort(404))?;
    let op = match operation { "trash" => Operation::Delete, "restore" => Operation::Restore, _ => return Err(laravel::abort(404)) };
    ensure(user, &[d.module], op).await?;
    if items.is_empty() || items.len() > 50 {
        return Err(fail("items", "Chọn từ 1 đến 50 bản ghi."));
    }
    let mut ids = Vec::new();
    for it in items {
        let id: Uuid = it.id.parse().map_err(|_| laravel::abort(404))?;
        let (rev, trashed) = current_revision(d, id).await?.ok_or_else(|| laravel::abort(404))?;
        if rev != it.revision || trashed != (operation == "restore") {
            return Err(laravel::abort_with(409, "Resource conflict."));
        }
        ids.push(id);
    }
    let now = laravel::now();
    let column = del.rsplit('.').next().unwrap_or("deleted_at");
    for id in &ids {
        let t = db::table(d.table).filter(col("id").eq(*id));
        if operation == "trash" {
            t.update(values! { deleted_at: &now, updated_at: &now }).await?;
        } else {
            t.update(values! { deleted_at: None::<laravel::time::Timestamp>, updated_at: &now }).await?;
        }
    }
    let _ = column;
    Ok(Json(json!({ "schema": 1, "affected": ids.len() })).into_response())
}

pub async fn api_bulk(Authenticated(user): Authenticated<User>, Params(key): Params<String>, request: Request) -> laravel::Result<Response> {
    let body: BulkBody = body(&request)?;
    let d = find(&key)?;
    transition(&d, &user, &body.operation, &body.items).await
}

pub async fn api_state(Authenticated(user): Authenticated<User>, Params((key, id, operation)): Params<(String, String, String)>, request: Request) -> laravel::Result<Response> {
    let body: OneBody = body(&request)?;
    let d = find(&key)?;
    transition(&d, &user, &operation, &[Item { id, revision: body.revision }]).await
}
