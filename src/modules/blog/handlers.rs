use laravel::auth::{Auth, Authenticated};
use laravel::http::{IntoResponse, Redirect, StatusCode};
use laravel::prelude::*;
use saola_kit::envelope::{Envelope, wants_saola_json};
use serde_json::{Value, json};

use crate::http::saola;
use crate::models::User;
use crate::modules::blast;

use super::models::LinkedPost;
use super::{comments, guestbook, portal_service, service, web_vm, write_service};
use crate::modules::profile::visitors::VisitorService;

#[laravel::query]
pub struct Filters {
    pub folder: Option<String>,
    pub tag: Option<String>,
    /// `YYYY-MM`
    pub month: Option<String>,
    pub q: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebComposeInput {
    #[validate(required, max_length(200))]
    pub title: String,
    pub content_html: String,
    /// JSON của trình soạn theo khối (chuỗi); rỗng khi soạn bằng HTML.
    pub content_blocks: Option<String>,
    pub folder_id: Option<String>,
    pub quoted_post_id: Option<String>,
    pub visibility: Option<String>,
    #[validate(max_length(40))]
    pub mood: Option<String>,
    pub tags: Option<String>,
    /// `datetime-local` theo giờ hiển thị; rỗng = đăng ngay.
    pub published_at: Option<String>,
    pub allow_comments: Option<String>,
    pub is_highlighted: Option<String>,
}

impl WebComposeInput {
    fn folder(&self) -> Option<i64> {
        self.folder_id.as_deref().map(str::trim).filter(|s| !s.is_empty()).and_then(|s| s.parse::<i64>().ok()).filter(|id| *id > 0)
    }

    fn blocks(&self) -> Option<Value> {
        self.content_blocks.as_deref().map(str::trim).filter(|s| !s.is_empty()).and_then(|s| serde_json::from_str(s).ok())
    }

    fn checked(value: &Option<String>) -> bool {
        value.as_deref().is_some_and(|v| !v.is_empty() && v != "0")
    }
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebBlogSettingsInput {
    #[validate(required, max_length(120))]
    pub title: String,
    #[validate(max_length(255))]
    pub subtitle: Option<String>,
    pub posts_per_page: Option<String>,
    #[validate(max_length(64))]
    pub slug: Option<String>,
    #[validate(max_length(50))]
    pub base_preset_id: Option<String>,
    pub raw_custom_css: Option<String>,
}

async fn editor_page(
    request: &Request,
    user: &User,
    session: &Session,
    post: Option<(super::models::PostDetail, Vec<super::models::Tag>)>,
    quote_id: Option<i64>,
) -> laravel::Result<Response> {
    let blog = write_service::ensure_blog_for_user(user).await?;
    let folders = write_service::list_folders(blog.id).await?;
    let old = |key: &str| session.old::<String>(key);

    // Bài được trích dẫn (chỉ khi người soạn xem được bài đó)
    let quote = match quote_id {
        Some(id) => service::visible_post_by_id(id, Some(user.id)).await.ok(),
        None => None,
    };
    let quote_source = match &quote {
        Some((qblog, qpost)) => {
            let author = User::find_or_fail(qblog.user_id).await?;
            json!({ "id": qpost.id, "title": qpost.title, "author": author.username })
        }
        None => json!({}),
    };

    let (is_edit, action, base) = match &post {
        Some((p, tags)) => (
            true,
            format!("/blog/{}", p.id),
            json!({
                "id": p.id, "folder_id": p.folder_id.unwrap_or(0), "title": p.title, "content_html": p.content_html,
                "content_blocks_json": p.content_blocks.as_ref().map(|v| v.to_string()).unwrap_or_default(),
                "visibility": p.visibility, "mood": p.mood.clone().unwrap_or_default(),
                "tags": tags.iter().map(|t| t.name.clone()).collect::<Vec<_>>().join(", "),
                "allow_comments": p.allow_comments, "is_highlighted": p.is_highlighted,
                "published_at": crate::http::viewmodel::timestamp_to_local_input(&json!(p.published_at)),
            }),
        ),
        None => (
            false,
            "/viet-bai".to_owned(),
            json!({
                "id": 0, "folder_id": 0, "title": quote.as_ref().map(|(_, q)| format!("Trích: {}", q.title)).unwrap_or_default(),
                "content_html": "", "content_blocks_json": "", "visibility": blog.default_visibility,
                "mood": "", "tags": "", "allow_comments": blog.default_allow_comments, "is_highlighted": false, "published_at": "",
            }),
        ),
    };
    let mut post_data = web_vm::post_data(base, &old);
    if let Some(map) = post_data.as_object_mut() {
        // checkbox: có dữ liệu cũ (form đã gửi) thì theo dữ liệu cũ
        if session.old::<String>("title").is_some() {
            map.insert("allow_comments".into(), json!(session.old::<String>("allow_comments").is_some_and(|v| !v.is_empty() && v != "0")));
            map.insert("is_highlighted".into(), json!(session.old::<String>("is_highlighted").is_some_and(|v| !v.is_empty() && v != "0")));
        }
    }
    let title = if is_edit { "Chỉnh sửa bài viết" } else { "Viết bài mới" };

    saola::render_hybrid_page(
        request,
        "web",
        "web.modules.blog.editor",
        title,
        json!({
            "isEdit": is_edit,
            "actionUrl": action,
            "folders": folders.iter().map(|f| json!({ "id": f.id, "name": f.name })).collect::<Vec<_>>(),
            "postData": post_data,
            "moods": web_vm::moods(),
            "quoteSource": quote_source,
            "albumPhotos": Vec::<Value>::new(),
        }),
        Some(user),
    )
    .await
}

#[laravel::query]
#[derive(Default)]
pub struct ComposeQuery {
    /// id bài viết được trích dẫn
    pub trich: Option<i64>,
}

pub async fn compose(
    Authenticated(user): Authenticated<User>,
    Query(query): Query<ComposeQuery>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    editor_page(&request, &user, &session, None, query.trich).await
}

pub async fn edit_post(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let (blog, post) = service::visible_post_by_id(id, Some(user.id)).await?;
    if blog.user_id != user.id {
        return Err(laravel::abort(404));
    }
    let tags = service::load_post_tags(post.id).await?;
    editor_page(&request, &user, &session, Some((post, tags)), None).await
}

fn parse_published(raw: &Option<String>) -> Option<laravel::time::Timestamp> {
    raw.as_deref().and_then(crate::http::viewmodel::local_datetime_to_timestamp)
}

/// Khi SỬA từ form web: ô hẹn giờ luôn có mặt (điền sẵn giờ cũ) và Laravel đổi chuỗi rỗng thành `None`, nên `None` = người dùng đã xoá ô
/// = "để trống: đăng ngay"; có giá trị thì dùng giá trị đó (giờ hiển thị → UTC).
fn published_for_update(raw: &Option<String>) -> Option<laravel::time::Timestamp> {
    match raw {
        None => Some(laravel::now().timestamp()),
        Some(_) => parse_published(raw),
    }
}

pub async fn store_post(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let wants_json = wants_saola_json(&request);
    let input = request.validate::<WebComposeInput>().await?;

    let (_blog, post, tags) = write_service::create_post(
        &user,
        write_service::CreatePostData {
            folder_id: input.folder(),
            content_blocks: input.blocks(),
            quoted_post_id: input.quoted_post_id.as_deref().and_then(|q| q.trim().parse::<i64>().ok()).filter(|id| *id > 0),
            visibility: input.visibility.clone().unwrap_or_else(|| "public".to_owned()),
            allow_comments: WebComposeInput::checked(&input.allow_comments) || input.allow_comments.is_none() && !wants_form(&request),
            is_highlighted: WebComposeInput::checked(&input.is_highlighted),
            published_at: parse_published(&input.published_at),
            title: input.title,
            content_html: input.content_html,
            mood: input.mood,
            tags: input.tags,
        },
    )
    .await?;

    let post_url = service::post_url(&user, post.id, &post.slug);
    if wants_json {
        return Ok(Envelope::new(json!({
            "id": post.id,
            "slug": post.slug,
            "url": post_url,
            "tags": tags,
        }))
        .status(StatusCode::CREATED)
        .auth(saola::auth_projection(Some(&user)))
        .into_response());
    }

    session.flash("status", "Đã đăng bài viết!");
    Ok(Redirect::to(&post_url).into_response())
}

/// Form HTML gửi checkbox chưa tích thì KHÔNG có trường; client JSON thì mặc định cho phép bình luận.
fn wants_form(request: &Request) -> bool {
    request.header("content-type").is_some_and(|ct| ct.contains("application/x-www-form-urlencoded") || ct.contains("multipart/form-data"))
}

pub async fn update_post_web(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let input = request.validate::<WebComposeInput>().await?;
    let (_blog, post, _tags) = write_service::update_post(
        &user,
        id,
        write_service::UpdatePostData {
            folder_id: Some(input.folder()),
            content_blocks: input.blocks(),
            visibility: input.visibility.clone().unwrap_or_else(|| "public".to_owned()),
            allow_comments: WebComposeInput::checked(&input.allow_comments),
            is_highlighted: Some(WebComposeInput::checked(&input.is_highlighted)),
            published_at: published_for_update(&input.published_at),
            title: input.title,
            content_html: input.content_html,
            mood: input.mood,
            tags: input.tags,
        },
    )
    .await?;
    session.flash("status", "Đã cập nhật bài viết!");
    Ok(Redirect::to(&service::post_url(&user, post.id, &post.slug)).into_response())
}

pub async fn blog_settings(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let snapshot = portal_service::my_portal(&user, &request.origin()).await?;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.profile.blog-settings",
        "Cài đặt Blog 360° Plus",
        json!({
            "portal": snapshot,
            "presets": portal_service::built_in_presets(),
            "csrf_token": session.token(),
            "status": session.get::<String>("status"),
        }),
        Some(&user),
    )
    .await
}

pub async fn update_blog_settings(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let wants_json = wants_saola_json(&request);
    let input = request.validate::<WebBlogSettingsInput>().await?;
    let posts_per_page = input
        .posts_per_page
        .as_deref()
        .and_then(|s| s.trim().parse::<i32>().ok());

    let blog = write_service::update_blog(
        &user,
        &input.title,
        input.subtitle.as_deref(),
        posts_per_page,
        input.slug.as_deref(),
    )
    .await?;

    let theme_res = if input.base_preset_id.is_some() || input.raw_custom_css.is_some() {
        let (theme, sanitized) = portal_service::update_theme(
            &user,
            input.base_preset_id.as_deref(),
            None,
            input.raw_custom_css.as_deref(),
        )
        .await?;
        Some((theme, sanitized.warnings))
    } else {
        None
    };

    if wants_json {
        return Ok(Envelope::ok(json!({
            "blog": blog,
            "theme": theme_res.as_ref().map(|(t, _)| t),
            "warnings": theme_res.as_ref().map(|(_, w)| w).cloned().unwrap_or_default(),
        }))
        .auth(saola::auth_projection(Some(&user)))
        .into_response());
    }

    session.flash("status", "Đã lưu cài đặt Blog.");
    Ok(Redirect::to("/cai-dat-blog").into_response())
}

pub async fn portal(
    Params(username): Params<String>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let origin = request.origin();

    let snapshot = portal_service::public_portal(&username, viewer, &origin).await?;
    let posts = service::index(&snapshot.blog, &User::find_or_fail(snapshot.blog.user_id).await?, viewer, &service::PostFilter::default()).await?;
    let latest_blast = blast::service::latest_for_user(snapshot.blog.user_id, &origin).await?;
    let title = snapshot.blog.title.clone();

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.blog-portal.profile",
        &title,
        json!({
            "portal": snapshot,
            "posts": posts,
            "latest_blast": latest_blast,
        }),
        user.as_ref(),
    )
    .await
}

pub async fn guestbook(
    Params(username): Params<String>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let origin = request.origin();
    let snapshot = portal_service::public_portal_with(&username, viewer, &origin, false).await?;
    let entries = guestbook::list_entries(&username, viewer, &origin).await?;
    let title = format!("Lưu bút - {}", snapshot.blog.title);

    let mut data = web_vm::chrome(&snapshot, user.as_ref(), "guestbook");
    data.insert("guestbookEntries".into(), json!(web_vm::guestbook_rows(&entries, user.as_ref(), snapshot.blog.user_id)));

    saola::render_hybrid_page(&request, "web", "web.modules.blog-portal.guestbook", &title, Value::Object(data), user.as_ref()).await
}

pub async fn index(
    Params(username): Params<String>,
    Query(filters): Query<Filters>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let origin = request.origin();
    let snapshot = portal_service::public_portal_with(&username, viewer, &origin, false).await?;
    let blog = &snapshot.blog;
    let owner = User::find_or_fail(blog.user_id).await?;
    let filter = service::PostFilter {
        folder: filters.folder.as_deref(),
        tag: filters.tag.as_deref(),
        month: filters.month.as_deref(),
        q: filters.q.as_deref(),
    };
    let page = service::index(blog, &owner, viewer, &filter).await?;
    let page_json = json!(page);
    let posts: Vec<LinkedPost> = Vec::new();
    let _ = posts;
    let folders = service::folder_counts(blog, viewer).await?;
    let blog_tags = service::blog_tags(blog, viewer).await?;
    let ids: Vec<i64> = page_json["data"].as_array().map(|rows| rows.iter().filter_map(|r| r["id"].as_i64()).collect()).unwrap_or_default();
    let tags = service::tags_for_posts(&ids).await?;
    let visitors = if viewer == Some(blog.user_id) {
        VisitorService::new().recent_for(blog.user_id, &origin).await?
    } else {
        Vec::new()
    };
    let blast = blast::service::latest_for_user(blog.user_id, &origin).await?;

    let mut data = web_vm::chrome(&snapshot, user.as_ref(), "blog");
    let entries_url = data["blog"]["entries_url"].as_str().unwrap_or_default().to_owned();
    data.insert("posts".into(), json!(web_vm::post_rows_from_page(&page_json, &folders, &tags)));
    data.insert("folders".into(), json!(web_vm::folder_rows(&folders, &entries_url)));
    data.insert("authorTags".into(), json!(blog_tags.iter().map(|t| json!({"slug": t.slug, "name": t.name})).collect::<Vec<_>>()));
    data.insert("recentVisitors".into(), json!(visitors));
    data.insert("latestBlast".into(), web_vm::latest_blast(blast.map(|b| json!(b)).as_ref()));
    if let (Some(extra), Some(map)) = (web_vm::pagination(&page_json).as_object(), Some(&mut data)) {
        map.extend(extra.clone());
    }
    let active = web_vm::active_filters(
        filters.folder.as_deref().unwrap_or_default(),
        filters.tag.as_deref().unwrap_or_default(),
        filters.month.as_deref().unwrap_or_default(),
        filters.q.as_deref().unwrap_or_default(),
        &folders,
    );
    data.extend(active.as_object().cloned().unwrap_or_default());

    saola::render_hybrid_page(&request, "web", "web.modules.blog.index", &blog.title, Value::Object(data), user.as_ref()).await
}

pub async fn show(
    Params((username, post)): Params<(String, String)>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let origin = request.origin();
    let snapshot = portal_service::public_portal_with(&username, viewer, &origin, false).await?;
    let blog = &snapshot.blog;
    let post = service::show(blog, viewer, &post).await?;
    let tags = service::load_post_tags(post.id).await?;
    let comments = comments::list_comments(post.id, viewer, &origin).await?;
    let folders = service::folder_counts(blog, viewer).await?;
    let title = format!("{} - {}", post.title, blog.title);
    let is_owner = viewer == Some(blog.user_id);

    let mut data = web_vm::chrome(&snapshot, user.as_ref(), "blog");
    data.insert(
        "post".into(),
        json!({
            "id": post.id, "title": post.title, "excerpt": post.excerpt, "cover_url": "",
            "content_html": post.content_html,
            "tags": tags.iter().map(|t| json!({"slug": t.slug, "name": t.name})).collect::<Vec<_>>(),
            "published_label": crate::http::viewmodel::time_label(&json!(post.published_at)),
            "mood": post.mood.clone().unwrap_or_default(),
            "folder_name": post.folder_id.and_then(|id| folders.iter().find(|f| f.id == id)).map(|f| f.name.clone()).unwrap_or_default(),
            "allow_comments": post.allow_comments,
            "visibility_label": web_vm::visibility_label(&post.visibility),
            "view_count": 0,
            "is_scheduled": post.published_at.is_some_and(|t| t.as_second() > laravel::now().timestamp().as_second()),
            "is_highlighted": post.is_highlighted,
            "edit_url": format!("/blog/{}/sua", post.id),
        }),
    );
    data.insert("comments".into(), json!(web_vm::comment_rows(&comments, user.as_ref(), blog.user_id)));
    data.insert("quoted".into(), json!({}));
    data.insert("quoteUrl".into(), json!(""));
    data.insert("canManage".into(), json!(is_owner));
    data.insert("canComment".into(), json!(user.is_some() && (post.allow_comments || is_owner)));

    saola::render_hybrid_page(&request, "web", "web.modules.blog.show", &title, Value::Object(data), user.as_ref()).await
}

// ---------------------------------------------------------------------------
// Thao tác ghi từ form web của view gốc: bình luận, lưu bút, xóa bài. Cách của Laravel Rust: validate → service → redirect + flash.
// ---------------------------------------------------------------------------

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebCommentInput {
    #[validate(required, max_length(2000))]
    pub content: String,
    pub parent_id: Option<String>,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebGuestbookInput {
    #[validate(required, max_length(600))]
    pub content: String,
    pub is_private: Option<String>,
}

fn flash_and_go(session: &Session, message: &str, to: &str) -> laravel::Result<Response> {
    session.flash("status", message);
    Ok(Redirect::to(to).into_response())
}

pub async fn comment_create(
    Authenticated(user): Authenticated<User>,
    Params(post_id): Params<i64>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let origin = request.origin();
    let input = request.validate::<WebCommentInput>().await?;
    let parent = input.parent_id.as_deref().and_then(|p| p.trim().parse::<i64>().ok()).filter(|id| *id > 0);
    let (blog, post) = service::visible_post_by_id(post_id, Some(user.id)).await?;
    comments::add_comment(post_id, &user, &input.content, parent, &origin).await?;
    let owner = User::find_or_fail(blog.user_id).await?;
    flash_and_go(&session, "Đã gửi bình luận.", &service::post_url(&owner, post.id, &post.slug))
}

pub async fn comment_delete(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    session: Session,
) -> laravel::Result<Response> {
    comments::delete_comment(id, &user).await?;
    session.flash("status", "Đã xóa bình luận.");
    Ok(Redirect::back().into_response())
}

pub async fn guestbook_create(
    Authenticated(user): Authenticated<User>,
    Params(username): Params<String>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let origin = request.origin();
    let input = request.validate::<WebGuestbookInput>().await?;
    let private = input.is_private.as_deref().is_some_and(|v| !v.is_empty() && v != "0");
    guestbook::add_entry(&username, &user, &input.content, private, &origin).await?;
    flash_and_go(&session, "Đã gửi lưu bút.", &format!("/{username}/guestbook"))
}

pub async fn guestbook_delete(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    session: Session,
) -> laravel::Result<Response> {
    guestbook::delete_entry(id, &user).await?;
    session.flash("status", "Đã xóa lưu bút.");
    Ok(Redirect::back().into_response())
}

pub async fn post_delete(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<i64>,
    session: Session,
) -> laravel::Result<Response> {
    write_service::delete_post(&user, id).await?;
    flash_and_go(&session, "Đã xóa bài viết.", &format!("/{}/blog", user.username))
}
