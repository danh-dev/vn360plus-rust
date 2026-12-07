//! Phần của **project** trong màn danh sách/biểu mẫu quản trị: khai báo từng tài nguyên (`def`: bảng, cột, trường, quyền), giá trị và tùy chọn riêng,
//! ma trận quyền, hộp chi tiết Góp ý và phần ghi thật (`save`). Engine (truy vấn, dựng JSON, trang, API, revision) là của gói `saola_admin::manager`.
use std::collections::BTreeMap;

use laravel::str::Uuid;
use laravel::validation::InvalidInput;
use saola_admin::manager::{Col, Def, Fld, Options, RowDetailCtx};
use saola_permission::{PermissionManager, RoleRef};
use serde_json::{Map, Value, json};

use crate::models::User;
use crate::modules::system::access;

const VISIBILITY: Options = &[
    ("public", "admin.posts.vis.public"),
    ("friends", "admin.posts.vis.friends"),
    ("family", "admin.posts.vis.family"),
    ("close", "admin.posts.vis.close"),
    ("private", "admin.posts.vis.private"),
];
const FB_STATUS: Options = &[
    ("new", "admin.feedback.new"),
    ("read", "admin.feedback.read"),
    ("resolved", "admin.feedback.resolved"),
    ("spam", "admin.feedback.spam"),
];
const FB_CATEGORY: Options = &[
    ("feedback", "admin.feedback.feedback"),
    ("idea", "admin.feedback.idea"),
    ("bug", "admin.feedback.bug"),
    ("contact", "admin.feedback.contact"),
];
const KIND: Options = &[
    ("featured", "admin.community.featured"),
    ("notice", "admin.community.notice"),
];
const STATUS: Options = &[
    ("open", "admin.reports.open"),
    ("resolved", "admin.reports.resolved"),
    ("dismissed", "admin.reports.dismissed"),
];

pub fn def(key: &str) -> Option<Def> {
    Some(match key {
        "users" => Def {
            key: "users",
            title_key: "admin.users.title",
            module: "users",
            table: "users",
            from: "users as u",
            joins: &[("user_profiles as p", ("p.user_id", "u.id"))],
            id: "u.id",
            rev: "concat_ws('|', u.updated_at::text, p.updated_at::text, u.email, COALESCE(p.display_name, ''))",
            deleted: None,
            cols: &[
                Col {
                    key: "name",
                    label: "admin.users.name",
                    renderer: "text",
                    sql: "COALESCE(p.display_name, u.username)",
                    sort: Some("COALESCE(p.display_name, u.username)"),
                    map: &[],
                },
                Col {
                    key: "username",
                    label: "admin.users.username",
                    renderer: "text",
                    sql: "u.username",
                    sort: Some("u.username"),
                    map: &[],
                },
                Col {
                    key: "email",
                    label: "admin.users.email",
                    renderer: "text",
                    sql: "u.email",
                    sort: Some("u.email"),
                    map: &[],
                },
                Col {
                    key: "created_at",
                    label: "admin.users.created",
                    renderer: "date",
                    sql: "u.created_at",
                    sort: Some("u.created_at"),
                    map: &[],
                },
            ],
            search: &["p.display_name", "u.username", "u.email"],
            default_sort: "name",
            default_desc: false,
            can_create: true,
            fields: vec![
                Fld {
                    required: true,
                    create_only: true,
                    max_length: 30,
                    ..Fld::new("username", "admin.users.username", "text")
                },
                Fld {
                    required: true,
                    max_length: 80,
                    ..Fld::new("name", "admin.users.name", "text")
                },
                Fld {
                    required: true,
                    ..Fld::new("email", "admin.users.email", "email")
                },
                Fld {
                    source: "roles",
                    ..Fld::new("roles", "admin.users.roles", "multiselect")
                },
                Fld {
                    required: true,
                    write_only: true,
                    optional_on_update: true,
                    ..Fld::new("password", "admin.resource.password", "password")
                },
                Fld {
                    required: true,
                    write_only: true,
                    optional_on_update: true,
                    persist: false,
                    ..Fld::new(
                        "password_confirmation",
                        "admin.resource.password_confirmation",
                        "password",
                    )
                },
            ],
            ..Def::default()
        },
        "posts" => Def {
            key: "posts",
            title_key: "admin.posts.title",
            module: "posts",
            table: "posts",
            from: "posts as p",
            joins: &[("users as u", ("u.id", "p.author_id"))],
            id: "p.id",
            rev: "concat_ws('|', p.updated_at::text, p.is_highlighted::text, p.deleted_at::text)",
            deleted: Some("p.deleted_at"),
            cols: &[
                Col {
                    key: "title",
                    label: "admin.posts.name",
                    renderer: "text",
                    sql: "p.title",
                    sort: Some("p.title"),
                    map: &[],
                },
                Col {
                    key: "author",
                    label: "admin.posts.author",
                    renderer: "text",
                    sql: "u.username",
                    sort: Some("u.username"),
                    map: &[],
                },
                Col {
                    key: "visibility",
                    label: "admin.posts.visibility",
                    renderer: "badge",
                    sql: "p.visibility",
                    sort: Some("p.visibility"),
                    map: VISIBILITY,
                },
                Col {
                    key: "view_count",
                    label: "admin.posts.views",
                    renderer: "number",
                    sql: "p.view_count",
                    sort: Some("p.view_count"),
                    map: &[],
                },
                Col {
                    key: "published_at",
                    label: "admin.posts.published",
                    renderer: "date",
                    sql: "p.published_at",
                    sort: Some("p.published_at"),
                    map: &[],
                },
            ],
            search: &["p.title", "u.username"],
            default_sort: "published_at",
            default_desc: true,
            can_create: false,
            fields: vec![Fld {
                default: "",
                ..Fld::new("is_highlighted", "admin.posts.highlighted", "boolean")
            }],
            ..Def::default()
        },
        "comments" => Def {
            key: "comments",
            title_key: "admin.comments.title",
            module: "comments",
            table: "comments",
            from: "comments as c",
            joins: &[
                ("users as u", ("u.id", "c.author_id")),
                ("posts as p", ("p.id", "c.post_id")),
            ],
            id: "c.id",
            rev: "concat_ws('|', c.updated_at::text, c.deleted_at::text)",
            deleted: Some("c.deleted_at"),
            cols: &[
                Col {
                    key: "content",
                    label: "admin.comments.content",
                    renderer: "text",
                    sql: "left(c.body, 160)",
                    sort: None,
                    map: &[],
                },
                Col {
                    key: "author",
                    label: "admin.comments.author",
                    renderer: "text",
                    sql: "u.username",
                    sort: Some("u.username"),
                    map: &[],
                },
                Col {
                    key: "post",
                    label: "admin.comments.post",
                    renderer: "text",
                    sql: "p.title",
                    sort: Some("p.title"),
                    map: &[],
                },
                Col {
                    key: "created_at",
                    label: "admin.comments.created",
                    renderer: "date",
                    sql: "c.created_at",
                    sort: Some("c.created_at"),
                    map: &[],
                },
            ],
            search: &["c.body", "u.username"],
            default_sort: "created_at",
            default_desc: true,
            can_create: false,
            fields: vec![],
            ..Def::default()
        },
        "reports" => Def {
            key: "reports",
            title_key: "admin.reports.title",
            module: "reports",
            table: "blog_reports",
            from: "blog_reports as r",
            joins: &[
                ("blogs as b", ("b.id", "r.blog_id")),
                ("users as u", ("u.id", "r.reporter_id")),
            ],
            id: "r.id",
            rev: "concat_ws('|', r.updated_at::text, r.status)",
            deleted: None,
            cols: &[
                Col {
                    key: "blog",
                    label: "admin.reports.blog",
                    renderer: "text",
                    sql: "b.title",
                    sort: Some("b.title"),
                    map: &[],
                },
                Col {
                    key: "reporter",
                    label: "admin.reports.reporter",
                    renderer: "text",
                    sql: "u.username",
                    sort: Some("u.username"),
                    map: &[],
                },
                Col {
                    key: "reason",
                    label: "admin.reports.reason",
                    renderer: "text",
                    sql: "r.reason",
                    sort: Some("r.reason"),
                    map: &[],
                },
                Col {
                    key: "details",
                    label: "admin.reports.details",
                    renderer: "text",
                    sql: "left(r.details, 160)",
                    sort: None,
                    map: &[],
                },
                Col {
                    key: "status",
                    label: "admin.reports.status",
                    renderer: "badge",
                    sql: "r.status",
                    sort: Some("r.status"),
                    map: STATUS,
                },
            ],
            search: &["r.reason", "r.details", "r.status", "b.title"],
            default_sort: "status",
            default_desc: false,
            can_create: false,
            fields: vec![Fld {
                required: true,
                options: STATUS,
                ..Fld::new("status", "admin.reports.status", "select")
            }],
            ..Def::default()
        },
        "community" => Def {
            key: "community",
            title_key: "admin.community.title",
            module: "community",
            table: "community_picks",
            from: "community_picks as c",
            joins: &[("users as u", ("u.id", "c.user_id"))],
            id: "c.id",
            rev: "concat_ws('|', c.updated_at::text, c.deleted_at::text)",
            deleted: Some("c.deleted_at"),
            cols: &[
                Col {
                    key: "kind",
                    label: "admin.community.kind",
                    renderer: "badge",
                    sql: "c.kind",
                    sort: Some("c.kind"),
                    map: KIND,
                },
                Col {
                    key: "user",
                    label: "admin.community.user",
                    renderer: "text",
                    sql: "u.username",
                    sort: Some("u.username"),
                    map: &[],
                },
                Col {
                    key: "title",
                    label: "admin.community.name",
                    renderer: "text",
                    sql: "c.title",
                    sort: Some("c.title"),
                    map: &[],
                },
                Col {
                    key: "url",
                    label: "admin.community.url",
                    renderer: "text",
                    sql: "c.url",
                    sort: None,
                    map: &[],
                },
            ],
            search: &["c.title", "u.username"],
            default_sort: "kind",
            default_desc: false,
            can_create: true,
            fields: vec![
                Fld {
                    required: true,
                    options: KIND,
                    default: "notice",
                    ..Fld::new("kind", "admin.community.kind", "select")
                },
                Fld {
                    source: "usernames",
                    ..Fld::new("username", "admin.community.user", "select")
                },
                Fld {
                    max_length: 160,
                    ..Fld::new("title", "admin.community.name", "text")
                },
                Fld {
                    max_length: 600,
                    span: "full",
                    ..Fld::new("body", "admin.community.body", "textarea")
                },
                Fld {
                    max_length: 500,
                    ..Fld::new("url", "admin.community.url", "text")
                },
            ],
            ..Def::default()
        },
        "feedback" => Def {
            key: "feedback",
            title_key: "admin.feedback.title",
            list_only: true,
            detail_view: Some(("subject", "admin.components.feedback-detail")),
            module: "feedback",
            table: "feedback",
            from: "feedback as f",
            joins: &[],
            id: "f.id",
            rev: "concat_ws('|', f.updated_at::text, f.status)",
            deleted: None,
            cols: &[
                Col {
                    key: "created_at",
                    label: "admin.feedback.created",
                    renderer: "date",
                    sql: "f.created_at",
                    sort: Some("f.created_at"),
                    map: &[],
                },
                Col {
                    key: "category",
                    label: "admin.feedback.category",
                    renderer: "badge",
                    sql: "f.category",
                    sort: Some("f.category"),
                    map: FB_CATEGORY,
                },
                Col {
                    key: "subject",
                    label: "admin.feedback.subject",
                    renderer: "text",
                    sql: "f.subject",
                    sort: Some("f.subject"),
                    map: &[],
                },
                Col {
                    key: "name",
                    label: "admin.feedback.name",
                    renderer: "text",
                    sql: "f.name",
                    sort: Some("f.name"),
                    map: &[],
                },
                Col {
                    key: "email",
                    label: "admin.feedback.email",
                    renderer: "text",
                    sql: "f.email",
                    sort: Some("f.email"),
                    map: &[],
                },
                Col {
                    key: "status",
                    label: "admin.feedback.status",
                    renderer: "badge",
                    sql: "f.status",
                    sort: Some("f.status"),
                    map: FB_STATUS,
                },
            ],
            search: &["f.subject", "f.message", "f.name", "f.email"],
            default_sort: "created_at",
            default_desc: true,
            can_create: false,
            fields: vec![
                Fld {
                    create_only: true,
                    persist: false,
                    ..Fld::new("name", "admin.feedback.name", "text")
                },
                Fld {
                    create_only: true,
                    persist: false,
                    ..Fld::new("email", "admin.feedback.email", "text")
                },
                Fld {
                    create_only: true,
                    persist: false,
                    options: FB_CATEGORY,
                    ..Fld::new("category", "admin.feedback.category", "select")
                },
                Fld {
                    create_only: true,
                    persist: false,
                    ..Fld::new("subject", "admin.feedback.subject", "text")
                },
                Fld {
                    create_only: true,
                    persist: false,
                    max_length: 4000,
                    span: "full",
                    ..Fld::new("message", "admin.feedback.message", "textarea")
                },
                Fld {
                    required: true,
                    options: FB_STATUS,
                    ..Fld::new("status", "admin.feedback.status", "select")
                },
            ],
            ..Def::default()
        },
        "roles" => Def {
            key: "roles",
            title_key: "admin.roles.title",
            hard_delete: Some("admin.roles.delete"),
            module: "roles",
            table: "roles",
            from: "roles as r",
            joins: &[],
            id: "r.id",
            rev: "concat_ws('|', r.updated_at::text, r.name, COALESCE((SELECT string_agg(pr.permission_id::text, ',' ORDER BY pr.permission_id) FROM permission_role pr WHERE pr.role_id = r.id), ''))",
            deleted: None,
            cols: &[
                Col {
                    key: "name",
                    label: "admin.roles.name",
                    renderer: "text",
                    sql: "r.name",
                    sort: Some("r.name"),
                    map: &[],
                },
                Col {
                    key: "description",
                    label: "admin.roles.description",
                    renderer: "text",
                    sql: "left(COALESCE(r.description, ''), 120)",
                    sort: None,
                    map: &[],
                },
                Col {
                    key: "users",
                    label: "admin.roles.users",
                    renderer: "number",
                    sql: "(SELECT COUNT(*) FROM role_assignments a WHERE a.role_id = r.id)",
                    sort: Some("(SELECT COUNT(*) FROM role_assignments a WHERE a.role_id = r.id)"),
                    map: &[],
                },
                Col {
                    key: "permissions",
                    label: "admin.roles.permissions",
                    renderer: "number",
                    sql: "(SELECT COUNT(*) FROM permission_role p WHERE p.role_id = r.id)",
                    sort: Some("(SELECT COUNT(*) FROM permission_role p WHERE p.role_id = r.id)"),
                    map: &[],
                },
            ],
            search: &["r.name", "r.description"],
            default_sort: "name",
            default_desc: false,
            can_create: true,
            fields: vec![
                Fld {
                    required: true,
                    max_length: 100,
                    ..Fld::new("name", "admin.roles.name", "text")
                },
                Fld {
                    max_length: 255,
                    span: "full",
                    ..Fld::new("description", "admin.roles.description", "textarea")
                },
                Fld {
                    span: "full",
                    ..Fld::new("permissions", "admin.roles.permissions", "matrix")
                },
            ],
            ..Def::default()
        },
        _ => return None,
    })
}

fn fail(field: &str, message: &str) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

/// Bản dịch của một khoá `admin.*` theo ngôn ngữ giao diện đang chọn (badge được dịch phía server, như `adminVisibility`… bên PHP); thiếu thì rơi về `vi`.
pub fn tr(key: &str, locale: &str) -> String {
    static LANG: std::sync::OnceLock<std::collections::BTreeMap<&'static str, Value>> = std::sync::OnceLock::new();
    let langs = LANG.get_or_init(|| {
        ["vi", "en"]
            .into_iter()
            .map(|l| {
                (
                    l,
                    std::fs::read_to_string(format!("lang/{l}.json"))
                        .ok()
                        .and_then(|raw| serde_json::from_str(&raw).ok())
                        .unwrap_or(Value::Null),
                )
            })
            .collect()
    });
    let find = |l: &str| {
        langs
            .get(l)
            .and_then(|tree| key.split('.').try_fold(tree, |node, part| node.get(part)))
            .and_then(Value::as_str)
    };
    find(locale).or_else(|| find("vi")).unwrap_or(key).to_owned()
}

/// Tùy chọn động của trường có `source` (phần tĩnh `options` do gói thêm).
pub async fn source_options(f: &Fld) -> laravel::Result<Vec<Value>> {
    let mut out: Vec<Value> = Vec::new();
    match f.source {
        "roles" => {
            for r in laravel::resolve::<PermissionManager>().await?.list_roles().await? {
                out.push(json!({ "value": r.id.to_string(), "labelKey": "", "label": r.name }));
            }
        }
        "usernames" => {
            out.push(json!({ "value": "", "labelKey": "", "label": "—" }));
            for u in crate::modules::auth::service::AuthService::new()
                .usernames(1000)
                .await?
            {
                out.push(json!({ "value": u, "labelKey": "", "label": u }));
            }
        }
        _ => {}
    }
    Ok(out)
}

/// Giá trị hiện có của một bản ghi, theo khoá trường.
pub async fn values_of(d: &Def, row: &Map<String, Value>, id: Uuid) -> laravel::Result<Map<String, Value>> {
    let mut v = Map::new();
    match d.key {
        "users" => {
            let target = User::find(id).await?.ok_or_else(|| laravel::abort(404))?;
            v.insert("username".into(), json!(target.username));
            v.insert("name".into(), row.get("name").cloned().unwrap_or(json!("")));
            v.insert("email".into(), json!(target.email));
            let mine: Vec<String> = laravel::resolve::<PermissionManager>()
                .await?
                .subject_roles(&target)
                .await?
                .into_iter()
                .map(|r| r.id.to_string())
                .collect();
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
            let r = crate::modules::community::feedback_service::find(id)
                .await?
                .ok_or_else(|| laravel::abort(404))?;
            for (k, x) in [
                ("name", r.name),
                ("email", r.email),
                ("category", r.category),
                ("subject", r.subject),
                ("message", r.message),
                ("status", r.status),
            ] {
                v.insert(k.into(), json!(x));
            }
        }
        "roles" => {
            let role = access::find(id).await?.ok_or_else(|| laravel::abort(404))?;
            let catalog: Vec<Uuid> = access::catalog().await?.iter().map(|c| c.id).collect();
            let mine: Vec<String> = access::permission_ids(id)
                .await?
                .into_iter()
                .filter(|p| catalog.contains(p))
                .map(|p| p.to_string())
                .collect();
            v.insert("name".into(), json!(role.name));
            v.insert("description".into(), json!(role.description.unwrap_or_default()));
            v.insert("permissions".into(), json!(mine));
        }
        "community" => {
            let r = crate::modules::community::home::find_pick(id)
                .await?
                .ok_or_else(|| laravel::abort(404))?;
            v.insert("kind".into(), json!(r.kind));
            for (k, x) in [
                ("username", r.username),
                ("title", r.title),
                ("body", r.body),
                ("url", r.url),
            ] {
                v.insert(k.into(), json!(x.unwrap_or_default()));
            }
        }
        _ => {}
    }
    Ok(v)
}

/// Ma trận quyền cho trường `matrix` (hợp đồng của gói admin: hàng = mô-đun, cột = thao tác, ô = mã quyền); `selected` là các mã đang tích.
pub async fn permissions_matrix(selected: &Value, locale: &str) -> laravel::Result<Value> {
    use saola_permission::Operation as Op;
    let on: Vec<String> = selected
        .as_array()
        .map(|a| a.iter().filter_map(|x| x.as_str().map(str::to_owned)).collect())
        .unwrap_or_default();
    let cells = access::catalog().await?;
    let ops = [Op::Access, Op::Read, Op::Create, Op::Update, Op::Delete, Op::Restore];
    let all = |ids: &[String]| !ids.is_empty() && ids.iter().all(|i| on.contains(i));
    let label = |key: String, fallback: &str| {
        let t = tr(&key, locale);
        if t == key { fallback.to_owned() } else { t }
    };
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
    let columns: Vec<Value> = headers
        .iter()
        .map(|h| json!({ "key": h["key"], "labelKey": "", "label": h["label"] }))
        .collect();
    Ok(
        json!({ "columns": columns, "headers": headers, "rows": rows, "values": every, "any": !every.is_empty(), "all": all(&every) }),
    )
}

fn s(values: &Map<String, Value>, key: &str) -> Option<String> {
    values.get(key).and_then(Value::as_str).map(|x| x.trim().to_owned())
}

pub async fn save(d: &Def, user: &User, id: Option<Uuid>, v: &Map<String, Value>) -> laravel::Result<Uuid> {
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
            let role_ids: Option<Vec<Uuid>> = v.get("roles").and_then(Value::as_array).map(|a| {
                a.iter()
                    .filter_map(|x| x.as_str().and_then(|t| t.parse().ok()))
                    .collect()
            });
            let target_id = match id {
                None => {
                    let username = s(v, "username")
                        .filter(|u| !u.is_empty())
                        .ok_or_else(|| fail("username", "Cần nhập tên đăng nhập."))?;
                    let email = s(v, "email").unwrap_or_default();
                    let password = password.ok_or_else(|| fail("password", "Cần nhập mật khẩu."))?;
                    auth.create_account(&username, &email, &password, s(v, "name").as_deref(), None)
                        .await?
                        .id
                }
                Some(id) => {
                    let target = User::find(id).await?.ok_or_else(|| laravel::abort(404))?;
                    let name = s(v, "name").filter(|n| !n.is_empty());
                    crate::modules::profile::ProfileService::new()
                        .update_account(&target, name.as_deref(), s(v, "email").as_deref())
                        .await?;
                    if let Some(p) = &password {
                        auth.set_password(id, p).await?;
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
                laravel::resolve::<PermissionManager>()
                    .await?
                    .sync_roles(&target, &refs)
                    .await?;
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
            let selected: Vec<Uuid> = v
                .get("permissions")
                .and_then(Value::as_array)
                .map(|a| {
                    a.iter()
                        .filter_map(|x| x.as_str().and_then(|t| t.parse().ok()))
                        .collect()
                })
                .unwrap_or_default();
            access::save(
                id,
                &s(v, "name").unwrap_or_default(),
                s(v, "description").as_deref(),
                &selected,
            )
            .await
        }
        "community" => {
            use crate::modules::community::home as community;
            let (title, body, url) = (s(v, "title"), s(v, "body"), s(v, "url"));
            match id {
                None => {
                    let kind = s(v, "kind").unwrap_or_default();
                    let made = community::create_pick(
                        &kind,
                        s(v, "username").as_deref(),
                        title.as_deref(),
                        body.as_deref(),
                        url.as_deref(),
                    )
                    .await?;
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

/// Hộp chi tiết của Góp ý: bấm tiêu đề mở nội dung đầy đủ (danh sách chỉ cắt ngắn).
pub async fn row_details(d: &Def, ids: &[Uuid], ctx: &RowDetailCtx) -> laravel::Result<BTreeMap<String, Value>> {
    let mut details = BTreeMap::new();
    if d.key != "feedback" {
        return Ok(details);
    }
    let locale = ctx.locale.as_str();
    let found = crate::modules::community::feedback_service::bodies(ids.to_vec()).await?;
    let labels: Map<String, Value> = [
        ("name", "admin.feedback.name"),
        ("email", "admin.feedback.email"),
        ("category", "admin.feedback.category"),
        ("created", "admin.feedback.created"),
        ("status", "admin.feedback.status"),
    ]
    .iter()
    .map(|(k, key)| ((*k).to_owned(), json!(tr(key, locale))))
    .collect();
    let statuses: Vec<Value> = FB_STATUS
        .iter()
        .map(|(v, key)| json!({ "value": v, "label": tr(key, locale) }))
        .collect();
    for (id, (message, at)) in found {
        details.insert(
            id.to_string(),
            json!({
                "message": message, "at": at, "labels": labels, "statuses": statuses, "canUpdate": ctx.can_update, "endpoint": format!("{}/{id}", ctx.endpoint),
                "csrf": ctx.token, "close": tr("admin.feedback.close", locale), "failed": tr("admin.feedback.failed", locale),
            }),
        );
    }
    Ok(details)
}

/// Xóa hẳn một vai trò (chỉ khi chưa gán cho ai).
pub async fn remove(d: &Def, id: Uuid) -> laravel::Result<()> {
    match d.key {
        "roles" => access::remove(id).await,
        _ => Err(laravel::abort(404)),
    }
}
