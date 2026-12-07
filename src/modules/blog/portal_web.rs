//! Trang chủ 360° của blog (`/{username}`): view `profile/show` + component `portal-module`, và các thao tác ghi từ form/JS của nó
//! (bố cục, giao diện, module tự tạo, blog yêu thích, báo cáo). Dựng dữ liệu từ service sẵn có; mỗi module trên trang đọc đúng phần
//! của nó (`latest`, `calendar`, `recent_comments`…).
use laravel::auth::{Auth, Authenticated};
use laravel::http::{Query, Redirect};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::str::Uuid;
use serde_json::{Map, Value, json};

use crate::http::saola;
use crate::http::viewmodel::{person, s, text_html, time_label};
use crate::models::User;
use crate::modules::blast;
use crate::modules::friends::FriendService;
use crate::modules::media::album_service;
use crate::modules::profile::visitors::VisitorService;
use crate::modules::profile::{ListService, ProfileService};

use super::models::{BlogModuleRecord, PortalSnapshotDto};
use super::{layout, portal_service, service, web_vm};

const DISPLAY_TZ: &str = "Asia/Ho_Chi_Minh";

#[laravel::query]
#[derive(Default)]
pub struct HomeQuery {
    /// Tháng của lịch, `YYYY-MM`.
    pub m: Option<String>,
    /// Trang của dải tâm trạng (1 = mới nhất).
    pub tam_trang: Option<u64>,
    /// Xem thử giao diện: `mode=preview&theme=<mã|draft>` (kho giao diện).
    pub mode: Option<String>,
    pub theme: Option<String>,
}

pub const PRESET_LABELS: [(&str, &str); 5] = [
    ("2col_narrow_wide", "2 cột — Hẹp · Rộng (Yahoo! 360° cổ điển)"),
    ("2col_wide_narrow", "2 cột — Rộng · Hẹp"),
    (
        "3col_narrow_wide_narrow",
        "3 cột — Hẹp · Rộng · Hẹp (Yahoo! 360° Plus phổ biến)",
    ),
    ("3col_narrow_narrow_wide", "3 cột — Hẹp · Hẹp · Rộng"),
    ("3col_wide_narrow_narrow", "3 cột — Rộng · Hẹp · Hẹp"),
];

fn module_payload(m: &BlogModuleRecord) -> Value {
    let dom_id = match m.module_type.as_str() {
        "folders" => "folder".to_owned(),
        "calendar" => "calendar".to_owned(),
        "recent_comments" => "comment_new".to_owned(),
        _ => format!("mod-{}", m.module_key),
    };
    json!({
        "dom_id": dom_id, "module_key": m.module_key, "module_type": m.module_type, "title": m.title,
        "hide_title": m.hide_title, "is_visible": m.is_visible, "config": m.config.clone().unwrap_or_else(|| json!({})),
    })
}

/// `zones`: mỗi vùng là danh sách module (đủ trường) theo thứ tự trong sơ đồ bố cục.
/// Module đã gỡ (`is_visible = false`) chỉ chủ blog được thấy (để bấm "Thêm lại"): người khác không nhận cả dữ liệu của chúng.
fn zones(snapshot: &PortalSnapshotDto, moods_nav: &Map<String, Value>, is_owner: bool) -> Value {
    let by_key: std::collections::HashMap<&str, Value> = snapshot
        .modules
        .iter()
        .filter(|m| m.is_visible || is_owner)
        .map(|m| {
            let mut payload = module_payload(m);
            if m.module_type == "moods"
                && let Some(map) = payload.as_object_mut()
            {
                map.extend(moods_nav.clone());
            }
            (m.module_key.as_str(), payload)
        })
        .collect();
    let mut out = Map::new();
    for zone in layout::ALL_ZONES {
        let list: Vec<Value> = snapshot.layout_schema["zones"][zone]
            .as_array()
            .map(|keys| {
                keys.iter()
                    .filter_map(|k| k.as_str().and_then(|k| by_key.get(k).cloned()))
                    .collect()
            })
            .unwrap_or_default();
        out.insert(zone.to_owned(), Value::Array(list));
    }
    Value::Object(out)
}

/// Lịch tháng kiểu Chủ nhật đầu tuần: ô trống đầu tháng + mỗi ngày (`has` = có bài).
async fn calendar(
    blog: &super::models::Blog,
    viewer: Option<Uuid>,
    month_param: Option<&str>,
) -> laravel::Result<Value> {
    use laravel::time::Timestamp;
    let today = laravel::now()
        .in_tz(DISPLAY_TZ)
        .map_err(|e| laravel::Error::msg(e.to_string()))?;
    let (year, month) = month_param
        .and_then(|m| m.split_once('-'))
        .and_then(|(y, m)| Some((y.parse::<i16>().ok()?, m.parse::<i8>().ok()?)))
        .filter(|(y, m)| (1970..=9999).contains(y) && (1..=12).contains(m))
        .unwrap_or((today.year(), today.month()));
    let first = laravel::time::civil::date(year, month, 1);
    let next = first
        .checked_add(laravel::time::Span::new().months(1))
        .map_err(|e| laravel::Error::msg(e.to_string()))?;
    let tz = |d: laravel::time::civil::Date| -> laravel::Result<Timestamp> {
        d.in_tz(DISPLAY_TZ)
            .map(|z| z.timestamp())
            .map_err(|e| laravel::Error::msg(e.to_string()))
    };
    let stamps = service::published_between(blog, viewer, tz(first)?, tz(next)?).await?;
    let days: std::collections::HashSet<i8> = stamps
        .iter()
        .filter_map(|t| t.in_tz(DISPLAY_TZ).ok().map(|z| z.day()))
        .collect();
    let lead = first.weekday().to_sunday_zero_offset() as usize;
    let mut cells: Vec<Value> = (0..lead)
        .map(|i| json!({ "key": format!("pad-{i}"), "day": "", "has": false }))
        .collect();
    for day in 1..=first.days_in_month() {
        cells.push(json!({ "key": format!("{year:04}-{month:02}-{day:02}"), "day": day, "has": days.contains(&day) }));
    }
    Ok(
        json!({ "month_param": format!("{year:04}-{month:02}"), "month_label": format!("Tháng {month}/{year}"), "cells": cells }),
    )
}

/// Dải tâm trạng + liên kết cũ hơn/mới hơn (`?tam_trang=N`).
async fn mood_strip(
    blog: &super::models::Blog,
    owner: &User,
    viewer: Option<Uuid>,
    page: u64,
    home: &str,
) -> laravel::Result<(Vec<Value>, Map<String, Value>)> {
    const PER: u64 = 7;
    let page = page.max(1);
    let posts = service::mood_posts(blog, viewer, PER + 1, (page - 1) * PER).await?;
    let has_older = posts.len() as u64 > PER;
    let strip: Vec<Value> = posts
        .iter()
        .take(PER as usize)
        .map(|p| {
            json!({
                "id": p.id, "title": p.title, "url": service::post_url(owner, &p.slug),
                "mood": p.mood.clone().unwrap_or_default(), "mood_icon": web_vm::mood_icon(p.mood.as_deref().unwrap_or_default()),
                "published_label": time_label(&json!(p.published_at)),
                "published_day": time_label(&json!(p.published_at)).split(' ').next().unwrap_or_default(),
            })
        })
        .collect();
    let mut nav = Map::new();
    nav.insert(
        "older_url".into(),
        json!(if has_older {
            format!("{home}?tam_trang={}", page + 1)
        } else {
            String::new()
        }),
    );
    nav.insert(
        "newer_url".into(),
        json!(if page > 1 {
            format!("{home}?tam_trang={}", page - 1)
        } else {
            String::new()
        }),
    );
    Ok((strip, nav))
}

fn gender_label(raw: &str) -> &'static str {
    match raw {
        "nam" => "Nam",
        "nu" => "Nữ",
        "khac" => "Khác",
        _ => "",
    }
}

/// Mã video nhúng từ liên kết YouTube (watch?v=, youtu.be/, embed/); không nhận ra thì rỗng.
fn video_id(url: &str) -> String {
    let url = url.trim();
    let id = url
        .split_once("v=")
        .map(|(_, rest)| rest)
        .or_else(|| url.split_once("youtu.be/").map(|(_, rest)| rest))
        .or_else(|| url.split_once("/embed/").map(|(_, rest)| rest))
        .unwrap_or_default();
    let id: String = id
        .chars()
        .take_while(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_')
        .collect();
    if id.len() == 11 { id } else { String::new() }
}

pub async fn home(
    Params(username): Params<String>,
    Query(query): Query<HomeQuery>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let snapshot = portal_service::public_portal(&username, viewer).await?;
    let blog = &snapshot.blog;
    let owner = User::find_or_fail(blog.user_id).await?;
    let is_owner = viewer == Some(owner.id);
    if let Some(v) = user.as_ref().filter(|u| u.id != owner.id) {
        VisitorService::new().record(v.id, owner.id).await?;
    }

    let mut data = web_vm::chrome(&snapshot, user.as_ref(), "home");
    let home_url = format!("/{}", snapshot.owner.username);
    let entries_url = format!("{home_url}/blog");

    // bài mới (số bài theo cấu hình blog), kèm thẻ/số bình luận/thư mục
    let page = service::index(blog, &owner, viewer, &service::PostFilter::default()).await?;
    let page_json = json!(page);
    let ids: Vec<Uuid> = page_json["data"]
        .as_array()
        .map(|rows| {
            rows.iter()
                .filter_map(|r| r["id"].as_str().and_then(|s| s.parse().ok()))
                .collect()
        })
        .unwrap_or_default();
    let folders = service::folder_counts(blog, viewer).await?;
    let tags_by_post = service::tags_for_posts(&ids).await?;
    let counts = service::comment_counts(&ids).await?;
    let mut posts = web_vm::post_rows_from_page(&page_json, &folders, &tags_by_post);
    for post in &mut posts {
        let id = post["id"].as_str().and_then(|s| s.parse::<Uuid>().ok());
        post["comment_count"] = json!(id.and_then(|id| counts.get(&id).copied()).unwrap_or(0));
    }

    let latest = blast::service::latest_for_user(blog.user_id).await?;
    let friend_ids = FriendService::new().friend_ids(blog.user_id).await?;
    let members = ProfileService::new()
        .members_map(&friend_ids.iter().copied().take(12).collect::<Vec<_>>())
        .await?;
    let friends: Vec<Value> = friend_ids
        .iter()
        .filter_map(|id| members.get(id))
        .map(|m| json!(m))
        .collect();
    let visitors = if is_owner {
        VisitorService::new().recent_for(blog.user_id).await?
    } else {
        Vec::new()
    };
    let lists = ListService::new().public_lists(blog.user_id).await?;
    let blog_tags = service::blog_tags(blog, viewer).await?;
    let recent = service::recent_comments(blog, viewer, 5).await?;
    let authors = ProfileService::new()
        .members_map(&recent.iter().map(|c| c.author_id).collect::<Vec<_>>())
        .await?;
    let recent_comments: Vec<Value> = recent
        .iter()
        .map(|c| {
            let (name, url, avatar) = person(authors.get(&c.author_id).map(|m| json!(m)).as_ref());
            json!({
                "id": c.id, "author_name": name, "author_url": url, "author_avatar": avatar,
                "excerpt_html": text_html(&c.body.chars().take(80).collect::<String>()), "post_title": c.title,
                "post_url": format!("{entries_url}/{}", c.slug), "created_label": time_label(&json!(c.created_at)),
            })
        })
        .collect();
    let guestbook = super::guestbook::list_entries(&username, viewer).await?;
    let guestbook_rows: Vec<Value> = web_vm::guestbook_rows(&guestbook, user.as_ref(), blog.user_id)
        .into_iter()
        .take(5)
        .collect();
    let (mood_strip, mood_nav) = mood_strip(blog, &owner, viewer, query.tam_trang.unwrap_or(1), &home_url).await?;

    // ảnh trong các album người xem được thấy
    let mut photos: Vec<Value> = Vec::new();
    if let Ok((_, _, albums)) = album_service::list_public_albums(&username, viewer).await {
        for album in albums.iter().filter(|a| a.photo_count > 0) {
            if photos.len() >= 9 {
                break;
            }
            if let Ok((_, assets)) = album_service::show_public_album(&username, &album.slug, viewer).await {
                for asset in assets.into_iter().take(9 - photos.len()) {
                    photos.push(json!({
                        "id": asset.id, "url": asset.url, "caption": asset.caption.clone().unwrap_or_default(),
                        "album": album.name, "page_url": format!("{home_url}/album/{}", album.slug),
                    }));
                }
            }
        }
    }

    let favorites = favorite_rows(&snapshot);
    let relationship = FriendService::new().relationship_status(viewer, blog.user_id).await?;
    let is_favorite = match user.as_ref().filter(|u| u.id != owner.id) {
        Some(v) => {
            let mine =
                portal_service::list_favorites(super::write_service::ensure_blog_for_user(v).await?.id, Some(v.id))
                    .await?;
            mine.iter().any(|f| f.target_blog_id == blog.id)
        }
        None => false,
    };
    let can_undo = is_owner && portal_service::can_undo_layout(blog.id).await?;
    let profile = ProfileService::new().public_profile(&owner).await?;

    let owner_json = owner_details(&snapshot, &profile);

    if let Some(blog_json) = data.get_mut("blog").and_then(Value::as_object_mut) {
        blog_json.insert("pageview_count".into(), json!(blog.pageview_count));
        blog_json.insert("online_count".into(), json!(1));
        blog_json.insert("banner_width".into(), json!(960));
        blog_json.insert("banner_height".into(), json!(200));
        blog_json.insert("title".into(), json!(blog.title));
        blog_json.insert("subtitle".into(), json!(blog.subtitle.clone().unwrap_or_default()));
        blog_json.insert(
            "stats".into(),
            json!([
                { "key": "today", "label": "Hôm nay", "value": snapshot.stats.today_views },
                { "key": "yesterday", "label": "Hôm qua", "value": snapshot.stats.yesterday_views },
                { "key": "posts", "label": "Bài viết", "value": snapshot.stats.posts_count },
                { "key": "photos", "label": "Hình ảnh", "value": snapshot.stats.photos_count },
            ]),
        );
    }
    let presets: Vec<Value> = PRESET_LABELS
        .iter()
        .map(|(key, label)| json!({ "key": key, "label": label }))
        .collect();
    data.insert("layoutSchema".into(), snapshot.layout_schema.clone());
    data.insert("zones".into(), zones(&snapshot, &mood_nav, is_owner));
    data.insert("layoutPresets".into(), json!(presets));
    data.insert("canUndoLayout".into(), json!(can_undo));
    data.insert("owner".into(), owner_json);
    data.insert(
        "latestBlast".into(),
        web_vm::latest_blast(latest.map(|b| json!(b)).as_ref()),
    );
    data.insert("posts".into(), json!(posts));
    data.insert("friends".into(), json!(friends));
    let visitor_rows: Vec<Value> = visitors
        .iter()
        .map(|v| {
            let mut row = json!(v);
            row["visited_label"] = json!(time_label(&json!(v.visited_at)));
            row
        })
        .collect();
    data.insert("visitors".into(), json!(visitor_rows));
    data.insert("lists".into(), json!(lists));
    data.insert(
        "tags".into(),
        json!(
            blog_tags
                .iter()
                .map(|t| json!({ "slug": t.slug, "name": t.name }))
                .collect::<Vec<_>>()
        ),
    );
    data.insert("folders".into(), json!(web_vm::folder_rows(&folders, &entries_url)));
    data.insert("calendar".into(), calendar(blog, viewer, query.m.as_deref()).await?);
    data.insert("recentComments".into(), json!(recent_comments));
    data.insert("guestbookEntries".into(), json!(guestbook_rows));
    data.insert("photos".into(), json!(photos));
    data.insert("moodStrip".into(), json!(mood_strip));
    data.insert("favoriteBlogs".into(), json!(favorites));
    data.insert(
        "relationship".into(),
        json!({ "status": relationship.status, "friendship_id": relationship.friendship_id }),
    );
    data.insert("ownerOnline".into(), json!(profile.online));
    data.insert("isFavorite".into(), json!(is_favorite));
    data.insert("preview".into(), json!({}));
    if let Some(preview) =
        super::gallery::previewing(query.mode.as_deref(), query.theme.as_deref(), request.session().ok())
    {
        super::gallery::apply_to_page(&mut data, &preview, blog);
    }
    data.insert(
        "themeEditor".into(),
        if is_owner {
            theme_editor(&snapshot.theme)
        } else {
            json!({})
        },
    );
    let _ = s;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.profile.show",
        &blog.title,
        Value::Object(data),
        user.as_ref(),
    )
    .await
}

// ---------------------------------------------------------------------------
// Thao tác ghi của trang chủ 360°
// ---------------------------------------------------------------------------

fn done(session: &Session, message: &str, to: &str) -> laravel::Result<Response> {
    session.flash("status", message);
    Ok(Redirect::to(to).into_response())
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebModuleInput {
    #[validate(required, max_length(80))]
    pub title: String,
    #[validate(max_length(10000))]
    pub content_text: Option<String>,
    pub zone: Option<String>,
}

pub async fn module_create(
    Authenticated(user): Authenticated<User>,
    session: Session,
    Valid(input): Valid<WebModuleInput>,
) -> laravel::Result<Response> {
    let body = text_html(input.content_text.as_deref().unwrap_or_default()).replace('\n', "<br>");
    portal_service::create_custom_module(
        &user,
        &input.title,
        &format!("<p>{body}</p>"),
        false,
        input.zone.as_deref(),
    )
    .await?;
    done(&session, "Đã thêm module.", &format!("/{}", user.username))
}

pub async fn module_delete(
    Authenticated(user): Authenticated<User>,
    Params(key): Params<String>,
    session: Session,
) -> laravel::Result<Response> {
    portal_service::delete_custom_module(&user, &key).await?;
    done(&session, "Đã xóa module.", &format!("/{}", user.username))
}

pub async fn layout_undo(Authenticated(user): Authenticated<User>, session: Session) -> laravel::Result<Response> {
    portal_service::undo_layout(&user).await?;
    done(&session, "Đã hoàn tác bố cục.", &format!("/{}", user.username))
}

pub async fn favorite_add(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
    session: Session,
) -> laravel::Result<Response> {
    portal_service::add_favorite(&user, &slug, None).await?;
    done(&session, "Đã thêm vào blog yêu thích.", &format!("/{slug}"))
}

pub async fn favorite_remove(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
    session: Session,
) -> laravel::Result<Response> {
    let (target, _) = service::resolve_blog(&slug).await?;
    portal_service::remove_favorite(&user, target.id).await?;
    done(&session, "Đã bỏ khỏi blog yêu thích.", &format!("/{slug}"))
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebReportInput {
    #[validate(required, max_length(64))]
    pub reason: String,
}

pub async fn report(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
    session: Session,
    Valid(input): Valid<WebReportInput>,
) -> laravel::Result<Response> {
    portal_service::submit_report(&user, &slug, &input.reason, None).await?;
    done(&session, "Đã gửi báo cáo. Cảm ơn bạn.", &format!("/{slug}"))
}

/// Hồ sơ chủ blog cho view: thành viên + giới thiệu, nơi ở, ngày sinh, giới tính, sở thích, video.
fn owner_details(snapshot: &PortalSnapshotDto, profile: &crate::modules::profile::PublicProfileDto) -> Value {
    json!({
        "id": snapshot.owner.id, "username": snapshot.owner.username, "display_name": snapshot.owner.display_name,
        "avatar_url": snapshot.owner.avatar_url, "tagline": snapshot.owner.tagline, "profile_url": snapshot.owner.profile_url,
        "interests": profile.interests, "extra_avatars": Vec::<String>::new(),
        "about": profile.about.clone().unwrap_or_default(), "location": profile.location.clone().unwrap_or_default(),
        "birthday": profile.birthday.clone().unwrap_or_default(), "gender": gender_label(profile.gender.as_deref().unwrap_or_default()),
        "video_id": video_id(profile.intro_video.as_deref().unwrap_or_default()), "header_image_url": profile.header_image_url,
        "is_plus": false,
    })
}

/// Blog yêu thích của chủ blog (dùng cho trang chủ 360° và trang hồ sơ).
fn favorite_rows(snapshot: &PortalSnapshotDto) -> Vec<Value> {
    snapshot
        .favorites
        .iter()
        .map(|f| json!({ "id": f.id, "title": f.target_title, "owner_name": f.target_username, "url": format!("/{}", f.target_username), "note": f.note.clone().unwrap_or_default() }))
        .collect()
}

/// Trang hồ sơ "Blog về tôi" (`/{username}/profile`): giới thiệu, danh sách sở thích, blog yêu thích, lời giới thiệu từ bạn bè, đánh giá gần đây.
pub async fn profile_page(
    Params(username): Params<String>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let snapshot = portal_service::public_portal_with(&username, viewer, false).await?;
    let blog = &snapshot.blog;
    let owner = User::find_or_fail(blog.user_id).await?;
    let is_owner = viewer == Some(owner.id);
    let profile = ProfileService::new().public_profile(&owner).await?;
    let lists = ListService::new().public_lists(owner.id).await?;

    // chủ blog thấy cả lời chưa duyệt (để duyệt/xóa); người khác chỉ thấy lời đã duyệt, tác giả được xóa lời của mình
    let service_t = crate::modules::profile::testimonials::TestimonialService::new();
    let items = if is_owner {
        service_t.for_owner(owner.id).await?
    } else {
        service_t.public_for(owner.id).await?
    };
    let testimonials: Vec<Value> = items
        .iter()
        .map(|t| {
            json!({
                "id": t.id, "name": t.author.display_name, "url": t.author.profile_url, "avatar": t.author.avatar_url,
                "content_html": text_html(&t.content), "pending": !t.approved,
                "can_approve": is_owner && !t.approved, "can_delete": is_owner || viewer == Some(t.author.id),
            })
        })
        .collect();

    let (_, review_rows) =
        crate::modules::community::reviews::list_reviews(None, Some(&owner.username), user.as_ref()).await?;
    let reviews: Vec<Value> = review_rows
        .iter()
        .take(5)
        .map(|r| json!({ "id": r.id, "title": r.title, "stars": r.stars, "content_html": text_html(&r.body) }))
        .collect();

    let mut data = web_vm::chrome(&snapshot, user.as_ref(), "profile");
    data.insert("owner".into(), owner_details(&snapshot, &profile));
    data.insert("lists".into(), json!(lists));
    data.insert("favoriteBlogs".into(), json!(favorite_rows(&snapshot)));
    data.insert("testimonials".into(), json!(testimonials));
    data.insert("canWriteTestimonial".into(), json!(user.is_some() && !is_owner));
    data.insert("reviews".into(), json!(reviews));
    data.insert("reviewsUrl".into(), json!(format!("/danh-gia?cua={}", owner.username)));
    let title = format!("{} — Hồ sơ", snapshot.owner.display_name);
    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.blog.profile",
        &title,
        Value::Object(data),
        user.as_ref(),
    )
    .await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebTestimonialInput {
    #[validate(required, max_length(600))]
    pub content: String,
}

pub async fn testimonial_create(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
    session: Session,
    Valid(input): Valid<WebTestimonialInput>,
) -> laravel::Result<Response> {
    let (blog, _) = service::resolve_blog(&slug).await?;
    crate::modules::profile::testimonials::TestimonialService::new()
        .write(user.id, blog.user_id, &input.content)
        .await?;
    done(
        &session,
        "Đã gửi lời giới thiệu, chờ chủ blog duyệt.",
        &format!("/{slug}/profile"),
    )
}

pub async fn testimonial_approve(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    crate::modules::profile::testimonials::TestimonialService::new()
        .approve(user.id, id)
        .await?;
    session.flash("status", "Đã duyệt lời giới thiệu.");
    Ok(Redirect::back().into_response())
}

pub async fn testimonial_delete(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    crate::modules::profile::testimonials::TestimonialService::new()
        .delete(user.id, id)
        .await?;
    session.flash("status", "Đã xóa lời giới thiệu.");
    Ok(Redirect::back().into_response())
}

fn is_hex(v: &str) -> bool {
    v.len() == 7 && v.starts_with('#') && v[1..].chars().all(|c| c.is_ascii_hexdigit())
}

/// Dữ liệu cho hộp thoại đổi giao diện của chủ blog: các mẫu có sẵn (màu nền/tiêu đề/liên kết để vẽ ô xem nhanh), các ô chọn màu và CSS tự tạo.
/// Ô chọn màu chỉ nhận `#rrggbb`: màu kiểu khác không đưa ra để khỏi bị ghi đè thành đen.
fn theme_editor(theme: &super::models::BlogThemeDto) -> Value {
    let pick = |tokens: &serde_json::Map<String, Value>, key: &str, fallback: &str| -> String {
        tokens
            .get(key)
            .and_then(Value::as_str)
            .filter(|v| is_hex(v))
            .unwrap_or(fallback)
            .to_owned()
    };
    let themes: Vec<Value> = portal_service::built_in_presets()
        .iter()
        .map(|p| {
            let tokens = p["tokens"].as_object().cloned().unwrap_or_default();
            json!({
                "key": p["id"], "label": p["label"], "locked": false, "current": p["id"] == json!(theme.base_preset_id),
                "bg": pick(&tokens, "blog_bg_color", "#eeeeee"), "head": pick(&tokens, "module_title_color", "#cccccc"), "link": pick(&tokens, "blog_link_color", "#1d4ed8"),
            })
        })
        .collect();

    let mut tokens = portal_service::default_tokens_for_theme(&theme.base_preset_id);
    if let Value::Object(custom) = &theme.design_tokens {
        tokens.extend(custom.clone());
    }
    let colors: Vec<Value> = [
        ("blog_bg_color", "Nền trang"),
        ("module_title_color", "Nền tiêu đề khung"),
        ("module_title_text_color", "Chữ tiêu đề khung"),
        ("blog_text_color", "Chữ nội dung"),
        ("blog_link_color", "Liên kết"),
        ("blog_border_color", "Viền khung"),
    ]
    .iter()
    .filter_map(|(name, label)| {
        let value = tokens.get(*name)?.as_str().filter(|v| is_hex(v))?;
        Some(json!({ "name": name, "label": label, "value": value }))
    })
    .collect();

    json!({ "current": theme.base_preset_id, "themes": themes, "colors": colors, "css": theme.raw_custom_css })
}
