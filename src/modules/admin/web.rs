//! Trang quản trị (`/admin`, context `admin`) bằng view .sao: tổng quan, người dùng, bài viết, bình luận, báo cáo, cộng đồng, cài đặt, vai trò.
//! Quyền theo mô hình `saola-permission` (cùng bảng quyền với bản PHP): `admin` + mô-đun + thao tác (read/create/update/delete/restore).
//! Mọi thao tác ghi là form HTML (`_method` PUT/DELETE) → service/DB → redirect + flash; không có JS riêng.
use std::collections::HashMap;

use laravel::auth::Authenticated;
use laravel::db::{self, col, values};
use laravel::http::{IntoResponse, Query, Redirect};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::validation::InvalidInput;
use saola_admin::settings::{SettingsPatch, SettingsRegistry, SettingsStore};
use saola_permission::{Operation, PermissionManager, PermissionRequirement, RoleRef};
use serde_json::{Value, json};

use crate::http::saola;
use crate::http::viewmodel::time_label;
use crate::models::User;
use crate::modules::blog::portal_service;
use crate::modules::community::home as community;

const PER_PAGE: i64 = 20;

fn fail(field: &str, message: &str) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

fn req(module: &[&str], op: Operation) -> laravel::Result<PermissionRequirement> {
    PermissionRequirement::new("admin", module.iter().copied(), op).map_err(|e| laravel::Error::msg(e.to_string()))
}

/// Có quyền `op` trên mô-đun không.
async fn can(user: &User, module: &[&str], op: Operation) -> laravel::Result<bool> {
    laravel::resolve::<PermissionManager>().await?.allows(Some(user), &req(module, op)?).await
}

/// Vào được trang quản trị (quyền `access`) và có quyền `op` trên mô-đun; không thì 403.
async fn ensure(user: &User, module: &[&str], op: Operation) -> laravel::Result<()> {
    if can(user, &[], Operation::Access).await? && (module.is_empty() || can(user, module, op).await?) {
        Ok(())
    } else {
        Err(laravel::abort(403))
    }
}

/// Menu bên trái: chỉ các mục người dùng có quyền xem.
async fn nav(user: &User, active: &str) -> laravel::Result<Vec<Value>> {
    let items: [(&str, &str, &str, &[&str], Operation); 8] = [
        ("dashboard", "Tổng quan", "/admin", &[], Operation::Access),
        ("users", "Người dùng", "/admin/users", &["users"], Operation::Read),
        ("posts", "Bài viết", "/admin/posts", &["posts"], Operation::Read),
        ("comments", "Bình luận", "/admin/comments", &["comments"], Operation::Read),
        ("reports", "Báo cáo", "/admin/reports", &["reports"], Operation::Read),
        ("community", "Cộng đồng", "/admin/community", &["community"], Operation::Read),
        ("roles", "Vai trò & quyền", "/admin/roles", &["users"], Operation::Update),
        ("settings", "Cài đặt website", "/admin/settings/general", &["settings"], Operation::Read),
    ];
    let mut out = Vec::new();
    for (key, label, url, module, op) in items {
        if can(user, module, op).await? {
            out.push(json!({ "key": key, "label": label, "url": url, "active": key == active }));
        }
    }
    // cài đặt hệ thống (quyền riêng `system`)
    if can(user, &["system"], Operation::Read).await? {
        out.push(json!({ "key": "system", "label": "Cài đặt hệ thống", "url": "/admin/settings/system-display", "active": active == "system" }));
    }
    Ok(out)
}

async fn render(request: &Request, user: &User, view: &str, title: &str, active: &str, mut data: Value) -> laravel::Result<Response> {
    data["adminNav"] = json!(nav(user, active).await?);
    data["adminActive"] = json!(active);
    let key = format!("admin.modules.{view}");
    saola::render_hybrid_page(request, "admin", &key, &format!("{title} — Quản trị"), data, Some(user)).await
}

fn done(session: &Session, message: &str, to: &str) -> Response {
    session.flash("status", message);
    Redirect::to(to).into_response()
}

fn pager(total: i64, page: i64, base: &str, extra: &str) -> Value {
    let last = ((total + PER_PAGE - 1) / PER_PAGE).max(1);
    let page = page.clamp(1, last);
    let link = |p: i64| format!("{base}?{extra}{}page={p}", if extra.is_empty() { "" } else { "&" });
    json!({
        "page": page, "last": last, "total": total,
        "prev_url": if page > 1 { link(page - 1) } else { String::new() },
        "next_url": if page < last { link(page + 1) } else { String::new() },
    })
}

/// Liên kết sắp xếp cho tiêu đề cột: bấm lần đầu tăng dần, lần sau đảo chiều.
fn sort_links(base: &str, extra: &str, cols: &[&str], sort: &str, asc: bool) -> Value {
    let mut out = serde_json::Map::new();
    for c in cols {
        let dir = if *c == sort && asc { "desc" } else { "asc" };
        let sep = if extra.is_empty() { "" } else { "&" };
        out.insert((*c).to_owned(), json!({ "url": format!("{base}?{extra}{sep}sort={c}&dir={dir}"), "active": *c == sort, "asc": asc }));
    }
    Value::Object(out)
}

fn enc(raw: &str) -> String {
    raw.bytes().map(|b| if b.is_ascii_alphanumeric() || b"-_.~".contains(&b) { (b as char).to_string() } else { format!("%{b:02X}") }).collect()
}

fn like(q: &str) -> String {
    format!("%{}%", q.replace('\\', "\\\\").replace('%', "\\%").replace('_', "\\_"))
}

#[derive(Debug, Clone, laravel::db::FromRow)]
struct CountRow {
    total: i64,
}

async fn count(sql_result: laravel::Result<Option<CountRow>>) -> laravel::Result<i64> {
    Ok(sql_result?.map(|r| r.total).unwrap_or(0))
}

// ---------------------------------------------------------------------------
// Tổng quan
// ---------------------------------------------------------------------------

pub async fn dashboard(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &[], Operation::Access).await?;
    let users = count(db::query!("SELECT COUNT(*)::bigint AS total FROM users").select_one_as::<CountRow>().await).await?;
    let posts = count(db::query!("SELECT COUNT(*)::bigint AS total FROM posts WHERE deleted_at IS NULL").select_one_as::<CountRow>().await).await?;
    let comments = count(db::query!("SELECT COUNT(*)::bigint AS total FROM comments WHERE deleted_at IS NULL").select_one_as::<CountRow>().await).await?;
    let reports = count(db::query!("SELECT COUNT(*)::bigint AS total FROM blog_reports WHERE status = 'open'").select_one_as::<CountRow>().await).await?;
    let blasts = count(db::query!("SELECT COUNT(*)::bigint AS total FROM blasts").select_one_as::<CountRow>().await).await?;
    let latest = db::table("users").select(("id", "username", "created_at")).order_by(col("id").desc()).limit(6).get::<(i64, String, laravel::time::Timestamp)>().await?;
    let stats = json!([
        { "key": "users", "label": "Người dùng", "value": users, "url": "/admin/users" },
        { "key": "posts", "label": "Bài viết", "value": posts, "url": "/admin/posts" },
        { "key": "comments", "label": "Bình luận", "value": comments, "url": "/admin/comments" },
        { "key": "reports", "label": "Báo cáo đang mở", "value": reports, "url": "/admin/reports" },
        { "key": "blasts", "label": "Blast", "value": blasts, "url": "" },
    ]);
    let newest: Vec<Value> = latest.iter().map(|(id, name, at)| json!({ "id": id, "username": name, "created": time_label(&json!(at)) })).collect();
    render(&request, &user, "dashboard.index", "Tổng quan", "dashboard", json!({ "stats": stats, "newestUsers": newest })).await
}

// ---------------------------------------------------------------------------
// Người dùng
// ---------------------------------------------------------------------------

#[laravel::query]
#[derive(Default)]
pub struct ListQuery {
    pub q: Option<String>,
    pub page: Option<i64>,
    pub status: Option<String>,
    pub visibility: Option<String>,
    pub trash: Option<String>,
    pub sort: Option<String>,
    pub dir: Option<String>,
}

#[derive(Debug, Clone, laravel::db::FromRow)]
struct UserRow {
    id: i64,
    username: String,
    email: String,
    display_name: Option<String>,
    created_at: Option<laravel::time::Timestamp>,
    posts: i64,
}

pub async fn users_index(Authenticated(user): Authenticated<User>, Query(query): Query<ListQuery>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Read).await?;
    let q = query.q.clone().unwrap_or_default().trim().chars().take(80).collect::<String>();
    let pattern = like(&q);
    let page = query.page.unwrap_or(1).max(1);
    let offset = (page - 1) * PER_PAGE;
    let sort = query.sort.clone().filter(|c| matches!(c.as_str(), "username" | "email" | "created")).unwrap_or_default();
    let asc = query.dir.as_deref() != Some("desc");
    let total = count(
        db::query!("SELECT COUNT(*)::bigint AS total FROM users u LEFT JOIN user_profiles p ON p.user_id = u.id
                    WHERE {q} = '' OR u.username ILIKE {pattern} OR u.email ILIKE {pattern} OR COALESCE(p.display_name, '') ILIKE {pattern}")
            .select_one_as::<CountRow>()
            .await,
    )
    .await?;
    let rows = db::query!(
        "SELECT u.id, u.username, u.email, p.display_name, u.created_at,
                (SELECT COUNT(*) FROM posts x WHERE x.author_id = u.id AND x.deleted_at IS NULL)::bigint AS posts
         FROM users u LEFT JOIN user_profiles p ON p.user_id = u.id
         WHERE {q} = '' OR u.username ILIKE {pattern} OR u.email ILIKE {pattern} OR COALESCE(p.display_name, '') ILIKE {pattern}
         ORDER BY (CASE WHEN {sort} = 'username' AND {asc} THEN u.username END) ASC, (CASE WHEN {sort} = 'username' AND NOT {asc} THEN u.username END) DESC,
                  (CASE WHEN {sort} = 'email' AND {asc} THEN u.email END) ASC, (CASE WHEN {sort} = 'email' AND NOT {asc} THEN u.email END) DESC,
                  (CASE WHEN {sort} = 'created' AND {asc} THEN u.created_at END) ASC, (CASE WHEN {sort} = 'created' AND NOT {asc} THEN u.created_at END) DESC,
                  u.id DESC LIMIT {PER_PAGE} OFFSET {offset}"
    )
    .select_as::<UserRow>()
    .await?;
    let manager = laravel::resolve::<PermissionManager>().await?;
    let mut items = Vec::new();
    for r in rows {
        let roles: Vec<String> = match User::find(r.id).await? {
            Some(u) => manager.subject_roles(&u).await?.into_iter().map(|role| role.name).collect(),
            None => vec![],
        };
        items.push(json!({
            "id": r.id, "username": r.username, "email": r.email, "name": r.display_name.unwrap_or_default(),
            "created": r.created_at.map(|t| time_label(&json!(t))).unwrap_or_default(), "posts": r.posts, "roles": roles,
            "url": format!("/admin/users/{}", r.id),
        }));
    }
    let extra = if q.is_empty() { String::new() } else { format!("q={}", enc(&q)) };
    let keep = format!("{extra}{}{}", if extra.is_empty() || sort.is_empty() { "" } else { "&" }, if sort.is_empty() { String::new() } else { format!("sort={sort}&dir={}", if asc { "asc" } else { "desc" }) });
    let data = json!({
        "q": q, "users": items, "pager": pager(total, page, "/admin/users", &keep),
        "sortLinks": sort_links("/admin/users", &extra, &["username", "email", "created"], &sort, asc),
        "canCreate": can(&user, &["users"], Operation::Create).await?,
    });
    render(&request, &user, "users.index", "Người dùng", "users", data).await
}

pub async fn users_new(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Create).await?;
    let manager = laravel::resolve::<PermissionManager>().await?;
    let roles: Vec<Value> = manager.list_roles().await?.into_iter().map(|r| json!({ "id": r.id, "name": r.name })).collect();
    render(&request, &user, "users.create", "Thêm người dùng", "users", json!({ "roles": roles })).await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct NewUserInput {
    #[validate(required, max_length(30))]
    pub username: String,
    #[validate(required, max_length(255))]
    pub email: String,
    #[validate(max_length(80))]
    pub name: Option<String>,
    #[validate(required, max_length(255))]
    pub password: String,
    pub password_confirmation: Option<String>,
    pub roles: Option<Vec<i64>>,
}

pub async fn users_create(Authenticated(user): Authenticated<User>, session: Session, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Create).await?;
    let input = request.validate::<NewUserInput>().await?;
    if input.password.chars().count() < 12 {
        return Err(fail("password", "Mật khẩu phải có ít nhất 12 ký tự."));
    }
    if Some(input.password.as_str()) != input.password_confirmation.as_deref() {
        return Err(fail("password", "Nhập lại mật khẩu không khớp."));
    }
    let created = crate::modules::auth::service::AuthService::new().create_account(&input.username, &input.email, &input.password, input.name.as_deref(), None).await?;
    if let Some(ids) = input.roles.filter(|r| !r.is_empty()) {
        let refs: Vec<RoleRef> = ids.iter().map(|i| RoleRef::Id(*i)).collect();
        laravel::resolve::<PermissionManager>().await?.sync_roles(&created, &refs).await?;
    }
    Ok(done(&session, &format!("Đã tạo người dùng @{}.", created.username), &format!("/admin/users/{}", created.id)))
}

pub async fn users_edit(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Read).await?;
    let target = User::find(id).await?.ok_or_else(|| laravel::abort(404))?;
    let profile = crate::modules::profile::ProfileService::new().find_profile(id).await?;
    let manager = laravel::resolve::<PermissionManager>().await?;
    let mine: Vec<i64> = manager.subject_roles(&target).await?.into_iter().map(|r| r.id).collect();
    let roles: Vec<Value> = manager.list_roles().await?.into_iter().map(|r| json!({ "id": r.id, "name": r.name, "checked": mine.contains(&r.id) })).collect();
    let data = json!({
        "target": {
            "id": target.id, "username": target.username, "email": target.email,
            "name": profile.and_then(|p| p.display_name).unwrap_or_default(), "self": target.id == user.id,
        },
        "roles": roles,
        "canUpdate": can(&user, &["users"], Operation::Update).await?,
        "canDelete": can(&user, &["users"], Operation::Delete).await?,
    });
    render(&request, &user, "users.edit", &format!("Người dùng @{}", target.username), "users", data).await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UserInput {
    #[validate(max_length(255))]
    pub email: Option<String>,
    #[validate(max_length(80))]
    pub name: Option<String>,
    #[validate(max_length(255))]
    pub password: Option<String>,
    pub password_confirmation: Option<String>,
    pub roles: Option<Vec<i64>>,
    /// Có mặt khi form gửi nhóm vai trò (phân biệt "bỏ hết" với "không gửi").
    pub has_roles: Option<String>,
}

pub async fn users_update(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Update).await?;
    let input = request.validate::<UserInput>().await?;
    let target = User::find(id).await?.ok_or_else(|| laravel::abort(404))?;
    let now = laravel::now();

    if let Some(email) = input.email.as_deref() {
        let clean = crate::modules::auth::service::AuthService::validate_email(email)?;
        if clean != target.email {
            if db::table("users").filter(col("email").eq(&clean) & col("id").ne(id)).exists().await? {
                return Err(fail("email", "Email đã được sử dụng."));
            }
            db::table("users").filter(col("id").eq(id)).update(values! { email: clean.as_str(), updated_at: &now }).await?;
        }
    }
    if let Some(name) = input.name.as_deref().map(str::trim).filter(|n| !n.is_empty()) {
        let exists = db::table("user_profiles").filter(col("user_id").eq(id)).exists().await?;
        if exists {
            db::table("user_profiles").filter(col("user_id").eq(id)).update(values! { display_name: name, updated_at: &now }).await?;
        } else {
            db::table("user_profiles").insert(values! { user_id: id, display_name: name, created_at: &now, updated_at: &now }).await?;
        }
    }
    if let Some(password) = input.password.as_deref().filter(|p| !p.is_empty()) {
        if password.chars().count() < 12 {
            return Err(fail("password", "Mật khẩu mới phải có ít nhất 12 ký tự."));
        }
        if Some(password) != input.password_confirmation.as_deref() {
            return Err(fail("password", "Nhập lại mật khẩu không khớp."));
        }
        let hashed = laravel::hash::make(&laravel::hash::Password::from(password)).await?;
        db::table("users").filter(col("id").eq(id)).update(values! { password: hashed.as_str(), updated_at: &now }).await?;
        crate::modules::auth::service::AuthService::new().revoke_tokens(id).await?;
    }
    if input.has_roles.is_some() {
        // tự gỡ vai trò của chính mình dễ tự khóa mình ngoài trang quản trị: cấm
        if id == user.id && input.roles.clone().unwrap_or_default().is_empty() {
            return Err(fail("roles", "Không thể gỡ hết vai trò của chính bạn."));
        }
        let ids = input.roles.clone().unwrap_or_default();
        let refs: Vec<RoleRef> = ids.iter().map(|i| RoleRef::Id(*i)).collect();
        laravel::resolve::<PermissionManager>().await?.sync_roles(&target, &refs).await?;
    }
    Ok(done(&session, "Đã lưu người dùng.", &format!("/admin/users/{id}")))
}

pub async fn users_delete(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Delete).await?;
    if id == user.id {
        return Err(fail("user", "Không thể xóa chính tài khoản đang đăng nhập."));
    }
    let target = User::find(id).await?.ok_or_else(|| laravel::abort(404))?;
    let manager = laravel::resolve::<PermissionManager>().await?;
    manager.detach_all_roles(&target).await?;
    // khóa ngoại ON DELETE CASCADE dọn blog, bài, bình luận… của người này
    db::table("users").filter(col("id").eq(id)).delete().await?;
    Ok(done(&session, &format!("Đã xóa người dùng @{}.", target.username), "/admin/users"))
}

// ---------------------------------------------------------------------------
// Bài viết
// ---------------------------------------------------------------------------

#[derive(Debug, Clone, laravel::db::FromRow)]
struct PostRow {
    id: i64,
    title: String,
    slug: String,
    username: String,
    visibility: String,
    view_count: i64,
    is_highlighted: bool,
    published_at: Option<laravel::time::Timestamp>,
    deleted_at: Option<laravel::time::Timestamp>,
}

pub async fn posts_index(Authenticated(user): Authenticated<User>, Query(query): Query<ListQuery>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["posts"], Operation::Read).await?;
    let q = query.q.clone().unwrap_or_default().trim().chars().take(80).collect::<String>();
    let pattern = like(&q);
    let vis = query.visibility.clone().filter(|v| matches!(v.as_str(), "public" | "friends" | "family" | "close" | "private")).unwrap_or_default();
    let trash = query.trash.as_deref().is_some_and(|t| t == "1");
    let page = query.page.unwrap_or(1).max(1);
    let offset = (page - 1) * PER_PAGE;
    let sort = query.sort.clone().filter(|c| matches!(c.as_str(), "title" | "views" | "published")).unwrap_or_default();
    let asc = query.dir.as_deref() != Some("desc");
    let total = count(
        db::query!("SELECT COUNT(*)::bigint AS total FROM posts p WHERE ((p.deleted_at IS NOT NULL) = {trash}) AND ({q} = '' OR p.title ILIKE {pattern}) AND ({vis} = '' OR p.visibility = {vis})")
            .select_one_as::<CountRow>()
            .await,
    )
    .await?;
    let rows = db::query!(
        "SELECT p.id, p.title, p.slug, u.username, p.visibility, p.view_count, p.is_highlighted, p.published_at, p.deleted_at
         FROM posts p JOIN users u ON u.id = p.author_id
         WHERE ((p.deleted_at IS NOT NULL) = {trash}) AND ({q} = '' OR p.title ILIKE {pattern}) AND ({vis} = '' OR p.visibility = {vis})
         ORDER BY (CASE WHEN {sort} = 'title' AND {asc} THEN p.title END) ASC, (CASE WHEN {sort} = 'title' AND NOT {asc} THEN p.title END) DESC,
                  (CASE WHEN {sort} = 'views' AND {asc} THEN p.view_count END) ASC, (CASE WHEN {sort} = 'views' AND NOT {asc} THEN p.view_count END) DESC,
                  (CASE WHEN {sort} = 'published' AND {asc} THEN p.published_at END) ASC, (CASE WHEN {sort} = 'published' AND NOT {asc} THEN p.published_at END) DESC,
                  p.id DESC LIMIT {PER_PAGE} OFFSET {offset}"
    )
    .select_as::<PostRow>()
    .await?;
    let items: Vec<Value> = rows
        .iter()
        .map(|p| json!({
            "id": p.id, "title": p.title, "author": p.username, "visibility": p.visibility, "views": p.view_count, "highlighted": p.is_highlighted,
            "published": p.published_at.map(|t| time_label(&json!(t))).unwrap_or_default(), "trashed": p.deleted_at.is_some(),
            "url": format!("/{}/blog/{}-{}", p.username, p.id, p.slug),
        }))
        .collect();
    let mut extra = Vec::new();
    if !q.is_empty() {
        extra.push(format!("q={}", enc(&q)));
    }
    if !vis.is_empty() {
        extra.push(format!("visibility={vis}"));
    }
    if trash {
        extra.push("trash=1".to_owned());
    }
    let base_extra = extra.join("&");
    let keep = format!("{base_extra}{}{}", if base_extra.is_empty() || sort.is_empty() { "" } else { "&" }, if sort.is_empty() { String::new() } else { format!("sort={sort}&dir={}", if asc { "asc" } else { "desc" }) });
    let data = json!({
        "sortLinks": sort_links("/admin/posts", &base_extra, &["title", "views", "published"], &sort, asc),
        "q": q, "visibility": vis, "trash": trash, "posts": items, "pager": pager(total, page, "/admin/posts", &keep),
        "canDelete": can(&user, &["posts"], Operation::Delete).await?, "canRestore": can(&user, &["posts"], Operation::Restore).await?,
        "canUpdate": can(&user, &["posts"], Operation::Update).await?,
    });
    render(&request, &user, "posts.index", "Bài viết", "posts", data).await
}

pub async fn posts_delete(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session) -> laravel::Result<Response> {
    ensure(&user, &["posts"], Operation::Delete).await?;
    let now = laravel::now();
    let n = db::table("posts").filter(col("id").eq(id) & col("deleted_at").is_null()).update(values! { deleted_at: &now, updated_at: &now }).await?;
    if n == 0 {
        return Err(laravel::abort(404));
    }
    Ok(done(&session, "Đã chuyển bài viết vào thùng rác.", "/admin/posts"))
}

pub async fn posts_restore(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session) -> laravel::Result<Response> {
    ensure(&user, &["posts"], Operation::Restore).await?;
    let now = laravel::now();
    let n = db::table("posts").filter(col("id").eq(id) & col("deleted_at").is_not_null()).update(values! { deleted_at: None::<laravel::time::Timestamp>, updated_at: &now }).await?;
    if n == 0 {
        return Err(laravel::abort(404));
    }
    Ok(done(&session, "Đã khôi phục bài viết.", "/admin/posts?trash=1"))
}

pub async fn posts_highlight(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session) -> laravel::Result<Response> {
    ensure(&user, &["posts"], Operation::Update).await?;
    let now = laravel::now();
    let current = db::table("posts").select(("is_highlighted",)).filter(col("id").eq(id) & col("deleted_at").is_null()).first::<(bool,)>().await?.ok_or_else(|| laravel::abort(404))?;
    db::table("posts").filter(col("id").eq(id)).update(values! { is_highlighted: !current.0, updated_at: &now }).await?;
    Ok(done(&session, "Đã đổi trạng thái nổi bật.", "/admin/posts"))
}

// ---------------------------------------------------------------------------
// Bình luận
// ---------------------------------------------------------------------------

#[derive(Debug, Clone, laravel::db::FromRow)]
struct CommentRow {
    id: i64,
    body: String,
    author: String,
    post_title: String,
    created_at: Option<laravel::time::Timestamp>,
    deleted_at: Option<laravel::time::Timestamp>,
}

pub async fn comments_index(Authenticated(user): Authenticated<User>, Query(query): Query<ListQuery>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["comments"], Operation::Read).await?;
    let q = query.q.clone().unwrap_or_default().trim().chars().take(80).collect::<String>();
    let pattern = like(&q);
    let trash = query.trash.as_deref().is_some_and(|t| t == "1");
    let page = query.page.unwrap_or(1).max(1);
    let offset = (page - 1) * PER_PAGE;
    let sort = query.sort.clone().filter(|c| c == "created").unwrap_or_default();
    let asc = query.dir.as_deref() != Some("desc");
    let total = count(
        db::query!("SELECT COUNT(*)::bigint AS total FROM comments c WHERE ((c.deleted_at IS NOT NULL) = {trash}) AND ({q} = '' OR c.body ILIKE {pattern})").select_one_as::<CountRow>().await,
    )
    .await?;
    let rows = db::query!(
        "SELECT c.id, c.body, u.username AS author, p.title AS post_title, c.created_at, c.deleted_at
         FROM comments c JOIN users u ON u.id = c.author_id JOIN posts p ON p.id = c.post_id
         WHERE ((c.deleted_at IS NOT NULL) = {trash}) AND ({q} = '' OR c.body ILIKE {pattern})
         ORDER BY (CASE WHEN {sort} = 'created' AND {asc} THEN c.created_at END) ASC, (CASE WHEN {sort} = 'created' AND NOT {asc} THEN c.created_at END) DESC, c.id DESC
         LIMIT {PER_PAGE} OFFSET {offset}"
    )
    .select_as::<CommentRow>()
    .await?;
    let items: Vec<Value> = rows
        .iter()
        .map(|c| json!({
            "id": c.id, "body": c.body.chars().take(160).collect::<String>(), "author": c.author, "post": c.post_title,
            "created": c.created_at.map(|t| time_label(&json!(t))).unwrap_or_default(), "trashed": c.deleted_at.is_some(),
        }))
        .collect();
    let mut extra = Vec::new();
    if !q.is_empty() {
        extra.push(format!("q={}", enc(&q)));
    }
    if trash {
        extra.push("trash=1".to_owned());
    }
    let base_extra = extra.join("&");
    let keep = format!("{base_extra}{}{}", if base_extra.is_empty() || sort.is_empty() { "" } else { "&" }, if sort.is_empty() { String::new() } else { format!("sort={sort}&dir={}", if asc { "asc" } else { "desc" }) });
    let data = json!({
        "sortLinks": sort_links("/admin/comments", &base_extra, &["created"], &sort, asc),
        "q": q, "trash": trash, "comments": items, "pager": pager(total, page, "/admin/comments", &keep),
        "canDelete": can(&user, &["comments"], Operation::Delete).await?, "canRestore": can(&user, &["comments"], Operation::Restore).await?,
    });
    render(&request, &user, "comments.index", "Bình luận", "comments", data).await
}

pub async fn comments_delete(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session) -> laravel::Result<Response> {
    ensure(&user, &["comments"], Operation::Delete).await?;
    let now = laravel::now();
    let n = db::table("comments").filter(col("id").eq(id) & col("deleted_at").is_null()).update(values! { deleted_at: &now, updated_at: &now }).await?;
    if n == 0 {
        return Err(laravel::abort(404));
    }
    Ok(done(&session, "Đã chuyển bình luận vào thùng rác.", "/admin/comments"))
}

pub async fn comments_restore(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session) -> laravel::Result<Response> {
    ensure(&user, &["comments"], Operation::Restore).await?;
    let now = laravel::now();
    let n = db::table("comments").filter(col("id").eq(id) & col("deleted_at").is_not_null()).update(values! { deleted_at: None::<laravel::time::Timestamp>, updated_at: &now }).await?;
    if n == 0 {
        return Err(laravel::abort(404));
    }
    Ok(done(&session, "Đã khôi phục bình luận.", "/admin/comments?trash=1"))
}

// ---------------------------------------------------------------------------
// Báo cáo
// ---------------------------------------------------------------------------

pub async fn reports_index(Authenticated(user): Authenticated<User>, Query(query): Query<ListQuery>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["reports"], Operation::Read).await?;
    let status = query.status.clone().filter(|s| matches!(s.as_str(), "open" | "resolved" | "dismissed")).unwrap_or_default();
    let reports = portal_service::list_reports(if status.is_empty() { None } else { Some(status.as_str()) }).await?;
    let items: Vec<Value> = reports
        .iter()
        .map(|r| json!({
            "id": r.id, "blog": r.blog_title, "blog_url": format!("/{}", r.blog_slug), "reporter": r.reporter_username.clone().unwrap_or_default(),
            "reason": r.reason, "details": r.details.clone().unwrap_or_default(), "status": r.status, "created": time_label(&json!(r.created_at)),
        }))
        .collect();
    let data = json!({ "status": status, "reports": items, "canUpdate": can(&user, &["reports"], Operation::Update).await? });
    render(&request, &user, "reports.index", "Báo cáo", "reports", data).await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct ReportInput {
    #[validate(required)]
    pub status: String,
}

pub async fn reports_update(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["reports"], Operation::Update).await?;
    let input = request.validate::<ReportInput>().await?;
    portal_service::update_report_status(id, &input.status).await?;
    Ok(done(&session, "Đã cập nhật báo cáo.", "/admin/reports"))
}

// ---------------------------------------------------------------------------
// Cộng đồng (blogger nổi bật + thông báo biên tập)
// ---------------------------------------------------------------------------

pub async fn community_index(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["community"], Operation::Read).await?;
    let picks = community::list_picks(None).await?;
    let items: Vec<Value> = picks
        .iter()
        .map(|p| json!({
            "id": p.id, "kind": if p.kind == "featured" { "Blogger nổi bật" } else { "Thông báo" }, "user": p.username.clone().unwrap_or_default(),
            "title": p.title.clone().unwrap_or_default(), "body": p.body.clone().unwrap_or_default(), "url": p.url.clone().unwrap_or_default(),
        }))
        .collect();
    let data = json!({
        "picks": items, "canCreate": can(&user, &["community"], Operation::Create).await?, "canDelete": can(&user, &["community"], Operation::Delete).await?,
        "canUpdate": can(&user, &["community"], Operation::Update).await?,
    });
    render(&request, &user, "community.index", "Cộng đồng", "community", data).await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct PickInput {
    pub kind: String,
    pub username: Option<String>,
    pub title: Option<String>,
    pub body: Option<String>,
    pub url: Option<String>,
}

pub async fn community_create(Authenticated(user): Authenticated<User>, session: Session, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["community"], Operation::Create).await?;
    let input = request.validate::<PickInput>().await?;
    if input.kind.trim().is_empty() {
        return Err(fail("kind", "Vui lòng chọn loại mục."));
    }
    community::create_pick(&input.kind, input.username.as_deref(), input.title.as_deref(), input.body.as_deref(), input.url.as_deref()).await?;
    Ok(done(&session, "Đã thêm mục cộng đồng.", "/admin/community"))
}

pub async fn community_edit(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["community"], Operation::Update).await?;
    let pick = community::list_picks(None).await?.into_iter().find(|p| p.id == id).ok_or_else(|| laravel::abort(404))?;
    let data = json!({ "pick": {
        "id": pick.id, "kind": if pick.kind == "featured" { "Blogger nổi bật" } else { "Thông báo" }, "user": pick.username.clone().unwrap_or_default(),
        "title": pick.title.clone().unwrap_or_default(), "body": pick.body.clone().unwrap_or_default(), "url": pick.url.clone().unwrap_or_default(),
    } });
    render(&request, &user, "community.edit", "Sửa mục cộng đồng", "community", data).await
}

pub async fn community_update(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["community"], Operation::Update).await?;
    let input = request.validate::<PickInput>().await?;
    community::update_pick(id, input.title.as_deref(), input.body.as_deref(), input.url.as_deref()).await?;
    Ok(done(&session, "Đã lưu mục cộng đồng.", "/admin/community"))
}

pub async fn community_delete(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session) -> laravel::Result<Response> {
    ensure(&user, &["community"], Operation::Delete).await?;
    community::delete_pick(id).await?;
    Ok(done(&session, "Đã xóa mục cộng đồng.", "/admin/community"))
}

// ---------------------------------------------------------------------------
// Cài đặt (nhóm trong `SettingsRegistry`)
// ---------------------------------------------------------------------------

const WEBSITE_GROUPS: [(&str, &str); 5] = [("general", "Thông tin chung"), ("branding", "Nhận diện"), ("seo", "SEO"), ("contact", "Liên hệ"), ("company", "Doanh nghiệp")];
const SYSTEM_GROUPS: [(&str, &str); 3] = [("system-display", "Hiển thị & phân trang"), ("embed-code", "Mã nhúng"), ("system", "Bảo trì")];
const LOCALES: [(&str, &str); 2] = [("vi", "Tiếng Việt"), ("en", "English")];

fn field_label(key: &str) -> String {
    match key {
        "website_name" => "Tên website", "description" => "Mô tả", "tagline" => "Khẩu hiệu", "short_name" => "Tên ngắn", "website_url" => "Địa chỉ website",
        "about_url" => "Liên kết Giới thiệu", "privacy_policy_url" => "Liên kết Chính sách bảo mật", "terms_url" => "Liên kết Điều khoản", "copyright" => "Bản quyền (chân trang)",
        "logo_url" => "Logo", "logo_dark_url" => "Logo nền tối", "logo_text" => "Chữ cạnh logo", "show_logo_text" => "Hiện chữ cạnh logo", "favicon_url" => "Favicon",
        "meta_title" => "Tiêu đề trang chủ (SEO)", "meta_description" => "Mô tả (SEO)", "meta_keywords" => "Từ khóa", "og_title" => "Tiêu đề chia sẻ", "og_description" => "Mô tả chia sẻ",
        "og_image_url" => "Ảnh chia sẻ", "indexable" => "Cho công cụ tìm kiếm lập chỉ mục",
        "contact_email" => "Email liên hệ", "support_email" => "Email hỗ trợ", "contact_phone" => "Điện thoại", "address" => "Địa chỉ", "business_hours" => "Giờ làm việc",
        "facebook_url" => "Facebook", "x_url" => "X", "youtube_url" => "YouTube", "linkedin_url" => "LinkedIn", "tiktok_url" => "TikTok",
        "company_name" => "Tên công ty", "company_legal_name" => "Tên pháp lý", "tax_code" => "Mã số thuế", "business_registration_number" => "Số đăng ký kinh doanh",
        "legal_representative" => "Người đại diện", "company_url" => "Website công ty",
        "maintenance_mode" => "Bật chế độ bảo trì (chặn người không có quyền quản trị)", "maintenance_message" => "Thông báo bảo trì", "date_format" => "Định dạng ngày", "time_format" => "Định dạng giờ", "items_per_page" => "Số mục mỗi trang", "head" => "Mã trong <head>", "top" => "Mã đầu <body>", "bottom" => "Mã cuối <body>",
        other => other,
    }
    .to_owned()
}

async fn setting_group(key: &str) -> laravel::Result<(saola_admin::settings::SettingsGroup, SettingsStore)> {
    let registry = laravel::resolve::<SettingsRegistry>().await?;
    let store = laravel::resolve::<SettingsStore>().await?;
    let group = registry.get(key).map_err(|_| laravel::abort(404))?.clone();
    Ok((group, (*store).clone()))
}

fn group_module(key: &str) -> &'static str {
    if SYSTEM_GROUPS.iter().any(|(k, _)| *k == key) { "system" } else { "settings" }
}

pub async fn settings_show(Authenticated(user): Authenticated<User>, Params(group): Params<String>, request: Request) -> laravel::Result<Response> {
    let module = group_module(&group);
    ensure(&user, &[module], Operation::Read).await?;
    if !WEBSITE_GROUPS.iter().chain(SYSTEM_GROUPS.iter()).any(|(k, _)| *k == group) {
        return Err(laravel::abort(404));
    }
    let (g, store) = setting_group(&group).await?;
    let doc = store.read(&g).await.map_err(|e| laravel::Error::msg(e.to_string()))?;
    let mut per_locale = HashMap::new();
    for (loc, _) in LOCALES {
        per_locale.insert(loc, store.values(&g, Some(loc), false).await.map_err(|e| laravel::Error::msg(e.to_string()))?);
    }
    let mut fields = Vec::new();
    for (name, field) in g.fields() {
        let schema = field.schema();
        let (kind, max, options) = match &field.kind {
            saola_admin::settings::FieldKind::Text { max_length } => (if *max_length > 200 { "textarea" } else { "text" }, *max_length as i64, vec![]),
            saola_admin::settings::FieldKind::Boolean => ("checkbox", 0, vec![]),
            saola_admin::settings::FieldKind::Integer { min, max } => ("number", *max, vec![min.to_string()]),
            saola_admin::settings::FieldKind::Select { options } => ("select", 0, options.clone()),
        };
        let values: Vec<Value> = if schema.localized {
            // chỉ giá trị đã lưu cho từng ngôn ngữ (không điền sẵn mặc định kế thừa)
            LOCALES.iter().map(|(loc, label)| json!({ "locale": loc, "label": label, "value": per_locale[loc].get(name).cloned().unwrap_or(Value::Null) })).collect()
        } else {
            vec![json!({ "locale": "", "label": "", "value": per_locale["vi"].get(name).cloned().unwrap_or(Value::Null) })]
        };
        let options: Vec<Value> = options.iter().enumerate().map(|(i, o)| json!({ "key": format!("o{i}"), "value": o })).collect();
        fields.push(json!({ "name": name, "label": field_label(name), "kind": kind, "max": max, "options": options, "localized": schema.localized, "values": values }));
    }
    let tabs: Vec<Value> = WEBSITE_GROUPS.iter().chain(SYSTEM_GROUPS.iter())
        .filter(|(k, _)| group_module(k) == module)
        .map(|(k, l)| json!({ "key": k, "label": l, "url": format!("/admin/settings/{k}"), "active": *k == group }))
        .collect();
    let can_update = can(&user, &[module], Operation::Update).await?;
    let title = WEBSITE_GROUPS.iter().chain(SYSTEM_GROUPS.iter()).find(|(k, _)| *k == group).map(|(_, l)| *l).unwrap_or("Cài đặt");
    let data = json!({ "group": group, "groupTitle": title, "revision": doc.revision, "fields": fields, "tabs": tabs, "canUpdate": can_update });
    render(&request, &user, "settings.show", title, if module == "system" { "system" } else { "settings" }, data).await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct SettingsInput {
    pub revision: i64,
    /// `f[<tên>]`: trường không theo ngôn ngữ.
    pub f: Option<HashMap<String, String>>,
    /// `l[<ngôn ngữ>][<tên>]`: trường theo ngôn ngữ.
    pub l: Option<HashMap<String, HashMap<String, String>>>,
}

pub async fn settings_update(Authenticated(user): Authenticated<User>, Params(group): Params<String>, session: Session, request: Request) -> laravel::Result<Response> {
    let module = group_module(&group);
    ensure(&user, &[module], Operation::Update).await?;
    let input = request.validate::<SettingsInput>().await?;
    let (g, store) = setting_group(&group).await?;
    let mut patch = SettingsPatch::default();
    let typed = |name: &str, raw: &str| -> Value {
        match g.fields().get(name).map(|f| &f.kind) {
            Some(saola_admin::settings::FieldKind::Boolean) => json!(matches!(raw, "1" | "true" | "on")),
            Some(saola_admin::settings::FieldKind::Integer { .. }) => raw.trim().parse::<i64>().map(|n| json!(n)).unwrap_or(Value::Null),
            _ => json!(raw),
        }
    };
    for (name, raw) in input.f.unwrap_or_default() {
        if g.fields().contains_key(&name) {
            patch.values.insert(name.clone(), typed(&name, &raw));
        }
    }
    for (loc, fields) in input.l.unwrap_or_default() {
        if !LOCALES.iter().any(|(l, _)| *l == loc) {
            continue;
        }
        for (name, raw) in fields {
            if g.fields().get(&name).is_some_and(|f| f.localized) {
                patch.localized.entry(loc.clone()).or_default().insert(name, json!(raw));
            }
        }
    }
    // giá trị không hợp lệ (vd số ngoài khoảng) → null làm validate báo lỗi thay vì lặng lẽ bỏ
    match store.update(&g, input.revision, patch).await {
        Ok(_) => Ok(done(&session, "Đã lưu cài đặt.", &format!("/admin/settings/{group}"))),
        Err(saola_admin::settings::SettingsError::Conflict) => Err(fail("revision", "Cài đặt đã được người khác sửa. Hãy tải lại trang rồi nhập lại.")),
        Err(other) => Err(fail("settings", &format!("Giá trị không hợp lệ: {other}"))),
    }
}

// ---------------------------------------------------------------------------
// Vai trò & quyền
// ---------------------------------------------------------------------------

pub async fn roles_index(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Update).await?;
    let manager = laravel::resolve::<PermissionManager>().await?;
    let mut items = Vec::new();
    for r in manager.list_roles().await? {
        let members = count(db::query!("SELECT COUNT(*)::bigint AS total FROM role_assignments WHERE role_id = {r.id}").select_one_as::<CountRow>().await).await?;
        items.push(json!({
            "id": r.id, "name": r.name, "description": r.description.clone().unwrap_or_default(), "permissions": manager.role_permission_ids(r.id).await?.len(), "members": members,
            "url": format!("/admin/roles/{}", r.id),
        }));
    }
    render(&request, &user, "roles.index", "Vai trò & quyền", "roles", json!({ "roles": items })).await
}

pub async fn roles_show(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Update).await?;
    let manager = laravel::resolve::<PermissionManager>().await?;
    let role = manager.find_role(id).await?.ok_or_else(|| laravel::abort(404))?;
    let granted = manager.role_permission_ids(id).await?;
    // nhóm quyền theo mô-đun
    let mut groups: Vec<(String, Vec<Value>)> = Vec::new();
    for p in manager.list_permissions(Some("admin")).await? {
        let module = p.module_path_vec().ok().and_then(|v| v.first().cloned()).unwrap_or_default();
        let name = if module.is_empty() { "access".to_owned() } else { module };
        let entry = json!({ "id": p.id, "operation": p.operation, "checked": granted.contains(&p.id) });
        match groups.iter_mut().find(|(n, _)| *n == name) {
            Some((_, list)) => list.push(entry),
            None => groups.push((name, vec![entry])),
        }
    }
    let groups: Vec<Value> = groups.into_iter().map(|(name, perms)| json!({ "key": name.clone(), "name": if name == "access" { "Truy cập trang quản trị".to_owned() } else { name }, "perms": perms })).collect();
    let members = db::query!("SELECT u.username AS name, u.id AS total FROM role_assignments a JOIN users u ON u.id = a.subject_id WHERE a.role_id = {id} ORDER BY u.username")
        .select_as::<(String, i64)>()
        .await
        .unwrap_or_default();
    let data = json!({
        "role": { "id": role.id, "name": role.name, "description": role.description.clone().unwrap_or_default() },
        "groups": groups,
        "members": members.iter().map(|(n, i)| json!({ "username": n, "url": format!("/admin/users/{i}") })).collect::<Vec<_>>(),
    });
    render(&request, &user, "roles.show", &format!("Vai trò {}", role.name), "roles", data).await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct RoleInput {
    #[validate(required, max_length(80))]
    pub name: String,
    #[validate(max_length(255))]
    pub description: Option<String>,
    pub permissions: Option<Vec<i64>>,
}

pub async fn roles_create(Authenticated(user): Authenticated<User>, session: Session, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Update).await?;
    let input = request.validate::<RoleInput>().await?;
    let role = laravel::resolve::<PermissionManager>().await?.create_role(&input.name, input.description.as_deref()).await.map_err(|e| fail("name", &e.to_string()))?;
    Ok(done(&session, "Đã tạo vai trò.", &format!("/admin/roles/{}", role.id)))
}

pub async fn roles_update(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session, request: Request) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Update).await?;
    let input = request.validate::<RoleInput>().await?;
    let manager = laravel::resolve::<PermissionManager>().await?;
    manager.update_role(id, &input.name, input.description.as_deref()).await.map_err(|e| fail("name", &e.to_string()))?;
    manager.sync_role_permission_ids(id, &input.permissions.unwrap_or_default()).await?;
    Ok(done(&session, "Đã lưu vai trò.", &format!("/admin/roles/{id}")))
}

pub async fn roles_delete(Authenticated(user): Authenticated<User>, Params(id): Params<i64>, session: Session) -> laravel::Result<Response> {
    ensure(&user, &["users"], Operation::Update).await?;
    let manager = laravel::resolve::<PermissionManager>().await?;
    // không xóa vai trò đang cho chính người dùng này quyền vào quản trị (tự khóa)
    if manager.subject_roles(&user).await?.iter().any(|r| r.id == id) && manager.subject_roles(&user).await?.len() == 1 {
        return Err(fail("role", "Không thể xóa vai trò duy nhất của chính bạn."));
    }
    manager.delete_role(id).await?;
    Ok(done(&session, "Đã xóa vai trò.", "/admin/roles"))
}
