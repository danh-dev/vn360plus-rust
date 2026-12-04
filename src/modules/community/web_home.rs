//! Trang chủ và Cộng đồng bằng view .sao gốc `home/community`: một view cho ba trạng thái, như bản PHP —
//! khách ở `/` (trang chào + blog mỗi ngày), mọi người ở `/cong-dong` (+ tìm kiếm), thành viên ở `/` (bảng tin).
use laravel::auth::{Auth, Authenticated};
use laravel::http::{IntoResponse, Query, Redirect};
use laravel::prelude::*;
use laravel::time::Timestamp;
use serde_json::{Map, Value, json};

use crate::http::saola;
use crate::http::viewmodel::{text_html, time_label};
use crate::models::User;
use crate::modules::blast::service as blast_service;
use crate::modules::friends::FriendService;

use super::home;
use super::models::{CommunityPersonCardDto, CommunityPostCardDto};

const SEARCH_TYPES: [(&str, &str); 4] = [("post", "Bài viết"), ("blog", "Tên blog"), ("image", "Hình ảnh"), ("nickname", "Nickname")];
const FEED_PER_PAGE: usize = 8;
/// Sáu mẫu đầu của kho giao diện (tên + tệp `bia-<slug>.svg`).
const THEME_SAMPLES: [(&str, &str); 6] = [
    ("yahoo-co-dien", "Yahoo cổ điển"),
    ("bien-xanh", "Biển xanh"),
    ("hoa-anh-dao", "Hoa anh đào"),
    ("hoang-hon", "Hoàng hôn"),
    ("quan-ca-phe", "Quán cà phê"),
    ("dem-day-sao", "Đêm đầy sao"),
];

fn when(ts: Option<Timestamp>) -> String {
    ts.map(|t| time_label(&json!(t))).unwrap_or_default()
}

fn post_card(p: &CommunityPostCardDto) -> Value {
    json!({
        "id": p.id, "title": p.title, "url": p.url, "excerpt_html": text_html(&p.excerpt),
        "author_name": p.author_name, "author_url": p.author_url, "avatar": p.avatar_url, "time_label": when(p.published_at),
    })
}

fn person(p: &CommunityPersonCardDto) -> Value {
    json!({ "key": p.key, "title": p.title, "subtitle": p.subtitle, "tagline": p.tagline, "image": p.image, "url": p.url })
}

/// Dữ liệu chung của trang chủ khách, Cộng đồng và bảng tin: blog mỗi ngày, thông báo biên tập, chủ đề nóng, blogger nổi bật, bài mới.
async fn page_data(origin: &str) -> laravel::Result<Map<String, Value>> {
    let h = home::community_home(origin).await?;
    let mut out = Map::new();
    out.insert(
        "dailyBlogs".into(),
        json!(h.daily_blogs.iter().enumerate().map(|(i, p)| {
            let mut card = post_card(p);
            card["index"] = json!(i + 1);
            card["image"] = json!(p.avatar_url);
            card
        }).collect::<Vec<_>>()),
    );
    out.insert(
        "notices".into(),
        json!(h.notices.iter().map(|n| json!({
            "id": n.id, "title": n.title.clone().unwrap_or_default(), "body": n.body.clone().unwrap_or_default(),
            "url": n.url.clone().unwrap_or_default(), "date": time_label(&json!(n.created_at)).chars().take(10).collect::<String>(),
        })).collect::<Vec<_>>()),
    );
    out.insert(
        "hotTopics".into(),
        json!(h.hot_topics.iter().map(|t| json!({
            "slug": t.slug, "name": t.name, "count": t.count,
            "posts": t.posts.iter().map(|p| json!({ "id": p.id, "url": p.url, "title": p.title, "avatar": p.avatar_url, "author_name": p.author_name })).collect::<Vec<_>>(),
        })).collect::<Vec<_>>()),
    );
    out.insert("featuredBloggers".into(), json!(h.featured_bloggers.iter().map(person).collect::<Vec<_>>()));
    out.insert("latestPosts".into(), json!(h.latest_posts.iter().map(post_card).collect::<Vec<_>>()));
    Ok(out)
}

fn truncate(map: &mut Map<String, Value>, key: &str, n: usize) {
    if let Some(Value::Array(a)) = map.get_mut(key) {
        a.truncate(n);
    }
}

fn meta(map: &mut Map<String, Value>, title: &str, description: &str) {
    map.insert("metaTitle".into(), json!(title));
    map.insert("metaDescription".into(), json!(description));
}

fn base() -> Map<String, Value> {
    let mut m = Map::new();
    for (k, v) in [("showDashboard", false), ("showWelcome", false)] {
        m.insert(k.into(), json!(v));
    }
    m
}

const DESCRIPTION: &str = "Blog mỗi ngày, blogger nổi bật và bài mới nhất từ cộng đồng.";

/// `/`: khách thấy trang chào, thành viên thấy bảng tin.
pub async fn home(
    auth: Auth<User>,
    Query(query): Query<PageQuery>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let origin = request.origin();
    let name = saola::site_name().await;
    let mut data = page_data(&origin).await?;
    let (title, user_ref) = match &user {
        Some(me) => {
            data.extend(dashboard(me, query.page.unwrap_or(1).max(1), &origin).await?);
            data.insert("showDashboard".into(), json!(true));
            data.insert("showWelcome".into(), json!(false));
            truncate(&mut data, "latestPosts", 5);
            truncate(&mut data, "featuredBloggers", 4);
            let title = format!("Trang chính — {name}");
            meta(&mut data, &title, DESCRIPTION);
            (title, Some(me))
        }
        None => {
            data.insert("showDashboard".into(), json!(false));
            data.insert("showWelcome".into(), json!(true));
            truncate(&mut data, "latestPosts", 5);
            truncate(&mut data, "featuredBloggers", 4);
            data.insert("hotTopics".into(), json!([]));
            data.insert("themeSamples".into(), json!(THEME_SAMPLES.iter().map(|(slug, name)| json!({ "slug": slug, "name": name })).collect::<Vec<_>>()));
            // trang chủ của khách lấy tiêu đề và mô tả ở Quản trị → SEO (trống thì dùng tên website và mô tả mặc định)
            let seo = saola::site_object().await["seo"].clone();
            let pick = |key: &str| seo[key].as_str().map(str::trim).filter(|s| !s.is_empty()).map(str::to_owned);
            let title = pick("meta_title").unwrap_or_else(|| name.clone());
            meta(&mut data, &title, &pick("meta_description").unwrap_or_else(|| DESCRIPTION.to_owned()));
            (title, None)
        }
    };
    saola::render_hybrid_page(&request, "web", "web.modules.home.community", &title, Value::Object(data), user_ref).await
}

#[laravel::query]
#[derive(Default)]
pub struct PageQuery {
    pub page: Option<usize>,
}

#[laravel::query]
#[derive(Default)]
pub struct CommunityQuery {
    pub q: Option<String>,
    #[serde(rename = "type")]
    pub search_type: Option<String>,
}

/// `/cong-dong` (+ `?q=&type=`): Cộng đồng và tìm kiếm.
pub async fn community(auth: Auth<User>, Query(query): Query<CommunityQuery>, request: Request) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let origin = request.origin();
    let name = saola::site_name().await;
    let q: String = query.q.unwrap_or_default().trim().chars().take(80).collect();
    let kind = query.search_type.filter(|t| SEARCH_TYPES.iter().any(|(k, _)| k == t)).unwrap_or_else(|| "post".into());
    let results = if q.is_empty() { vec![] } else { home::search(&q, &kind, &origin).await? };

    let mut data = base();
    data.extend(page_data(&origin).await?);
    data.insert("searchQuery".into(), json!(q));
    data.insert("searchType".into(), json!(kind));
    data.insert("searchTypes".into(), json!(SEARCH_TYPES.iter().map(|(k, l)| json!({ "key": k, "label": l })).collect::<Vec<_>>()));
    data.insert("results".into(), json!(results));
    let title = format!("Cộng đồng — {name}");
    meta(&mut data, &title, DESCRIPTION);
    saola::render_hybrid_page(&request, "web", "web.modules.home.community", &title, Value::Object(data), user.as_ref()).await
}

/// Đường tìm kiếm cũ của bản Rust: chuyển sang `/cong-dong` như bản gốc.
pub async fn search_redirect(Query(query): Query<CommunityQuery>) -> Redirect {
    let q: String = query
        .q
        .as_deref()
        .unwrap_or_default()
        .bytes()
        .map(|b| if b.is_ascii_alphanumeric() || b"-_.~".contains(&b) { (b as char).to_string() } else { format!("%{b:02X}") })
        .collect();
    let kind = query.search_type.unwrap_or_else(|| "post".into());
    Redirect::to(format!("/cong-dong?q={q}&type={kind}"))
}

// ---------------------------------------------------------------------------
// Bảng tin của thành viên
// ---------------------------------------------------------------------------

#[derive(Debug, Clone, laravel::db::FromRow)]
struct FeedPostRow {
    id: i64,
    author_id: i64,
    slug: String,
    title: String,
    excerpt: String,
    username: String,
    display_name: Option<String>,
    published_at: Option<Timestamp>,
}

#[derive(Debug, Clone, laravel::db::FromRow)]
struct CountRow {
    total: i64,
}

#[derive(Debug, Clone, laravel::db::FromRow)]
struct MyPostRow {
    id: i64,
    slug: String,
    title: String,
    visibility: String,
    view_count: i64,
    comments: i64,
}

#[derive(Debug, Clone, laravel::db::FromRow)]
struct ActivityRow {
    kind: String,
    ref_id: i64,
    at: Timestamp,
    who_id: i64,
    text: String,
    extra: String,
}

fn visibility_label(v: &str) -> &'static str {
    match v {
        "public" => "Công khai",
        "friends" => "Bạn bè",
        "family" => "Gia đình",
        "close" => "Bạn thân",
        _ => "Riêng tư",
    }
}

fn short(raw: &str) -> String {
    let t = raw.trim();
    if t.chars().count() > 90 { format!("{}…", t.chars().take(89).collect::<String>()) } else { t.to_owned() }
}

async fn dashboard(me: &User, page: usize, origin: &str) -> laravel::Result<Map<String, Value>> {
    use laravel::db;
    let uid = me.id;
    let now = laravel::now().timestamp();
    let overview = FriendService::new().overview(me, origin).await?;
    let friend_ids: Vec<i64> = overview.friends.iter().map(|f| f.member.id).collect();

    // dòng tin: bài của tôi (mọi mức) + bài của bạn bè (công khai/bạn bè), trộn với Blast, mới nhất trước
    let posts = db::query!(
        "SELECT p.id, p.author_id, p.slug, p.title, p.excerpt, u.username, up.display_name, p.published_at
         FROM posts p JOIN users u ON u.id = p.author_id LEFT JOIN user_profiles up ON up.user_id = u.id
         WHERE p.deleted_at IS NULL AND p.published_at IS NOT NULL AND p.published_at <= {now}
           AND (p.author_id = {uid} OR (p.visibility IN ('public', 'friends') AND p.author_id IN (
                 SELECT CASE WHEN f.requester_id = {uid} THEN f.addressee_id ELSE f.requester_id END FROM friendships f
                  WHERE f.status = 'accepted' AND (f.requester_id = {uid} OR f.addressee_id = {uid}))))
         ORDER BY p.published_at DESC, p.id DESC LIMIT 30"
    )
    .select_as::<FeedPostRow>()
    .await?;

    let mut items: Vec<(i64, Value)> = posts
        .iter()
        .filter(|p| p.author_id == uid || friend_ids.contains(&p.author_id))
        .map(|p| {
            let ts = p.published_at.map(|t| t.as_second()).unwrap_or_default();
            let name = p.display_name.clone().filter(|n| !n.trim().is_empty()).unwrap_or_else(|| p.username.clone());
            (ts, json!({
                "key": format!("post-{}", p.id), "type": "post", "type_label": "Bài blog mới", "time_label": when(p.published_at),
                "author_name": name, "author_url": format!("/{}", p.username), "title": p.title, "excerpt_html": text_html(&p.excerpt),
                "url": format!("/{}/blog/{}-{}", p.username, p.id, p.slug),
                "symbol": "", "content_html": "", "reply_url": "", "reply_count": 0, "mood_symbol": "", "mood_label": "",
            }))
        })
        .collect();
    for b in blast_service::feed(me, 30, origin).await? {
        let author = b.author.as_ref();
        let mood_label = blast_service::MOOD_TYPES.iter().find(|(k, _, _)| *k == b.mood_type).map(|(_, l, _)| *l).unwrap_or_default();
        items.push((b.created_at.as_second(), json!({
            "key": format!("blast-{}", b.id), "type": "blast", "type_label": "Blast", "time_label": time_label(&json!(b.created_at)),
            "author_name": author.map(|a| a.display_name.clone()).unwrap_or_default(),
            "author_url": author.map(|a| a.profile_url.clone()).unwrap_or_else(|| "/".into()),
            "title": "", "excerpt_html": "", "url": b.link.clone().unwrap_or_default(), "reply_url": format!("/blast/{}", b.id),
            "reply_count": b.reply_count, "symbol": b.icon_symbol, "mood_symbol": b.mood_symbol, "mood_label": mood_label,
            "content_html": text_html(&b.content),
        })));
    }
    items.sort_by(|a, b| b.0.cmp(&a.0));
    let total = items.len();
    let slice: Vec<Value> = items.into_iter().skip((page - 1) * FEED_PER_PAGE).take(FEED_PER_PAGE).map(|(_, v)| v).collect();
    let prev = if page > 1 { if page == 2 { "/".to_owned() } else { format!("/?page={}", page - 1) } } else { String::new() };
    let next = if page * FEED_PER_PAGE < total { format!("/?page={}", page + 1) } else { String::new() };

    // khung quanh dòng tin
    let blog = db::query!("SELECT id, slug FROM blogs WHERE user_id = {uid} LIMIT 1").select_as::<BlogRow>().await?.pop();
    let home_url = format!("/{}", blog.as_ref().map(|b| b.slug.clone()).unwrap_or_else(|| me.username.clone()));
    let post_stats = db::query!("SELECT COUNT(*)::bigint AS total FROM posts WHERE author_id = {uid} AND deleted_at IS NULL").select_one_as::<CountRow>().await?.map(|r| r.total).unwrap_or(0);
    let views = db::query!("SELECT COALESCE(SUM(view_count), 0)::bigint AS total FROM posts WHERE author_id = {uid} AND deleted_at IS NULL").select_one_as::<CountRow>().await?.map(|r| r.total).unwrap_or(0);
    let guestbook = match &blog {
        Some(b) => {
            let bid = b.id;
            db::query!("SELECT COUNT(*)::bigint AS total FROM guestbook_entries WHERE blog_id = {bid}").select_one_as::<CountRow>().await?.map(|r| r.total).unwrap_or(0)
        }
        None => 0,
    };
    let my_posts = db::query!(
        "SELECT p.id, p.slug, p.title, p.visibility, p.view_count,
                (SELECT COUNT(*) FROM comments c WHERE c.post_id = p.id AND c.deleted_at IS NULL)::bigint AS comments
         FROM posts p WHERE p.author_id = {uid} AND p.deleted_at IS NULL ORDER BY p.published_at DESC NULLS LAST, p.id DESC LIMIT 4"
    )
    .select_as::<MyPostRow>()
    .await?;

    let mut friends: Vec<_> = overview.friends.iter().collect();
    friends.sort_by(|a, b| a.member.username.cmp(&b.member.username));

    let mut out = Map::new();
    out.insert("myStats".into(), json!([
        { "key": "posts", "label": "Bài viết", "value": post_stats, "url": format!("/{}/blog", me.username) },
        { "key": "views", "label": "Lượt xem", "value": views, "url": home_url },
        { "key": "friends", "label": "Bạn bè", "value": friend_ids.len(), "url": "/ban-be" },
        { "key": "guestbook", "label": "Lưu bút", "value": guestbook, "url": format!("{home_url}/guestbook") },
    ]));
    out.insert("myUrl".into(), json!(home_url));
    out.insert("myPosts".into(), json!(my_posts.iter().map(|p| json!({
        "id": p.id, "title": p.title, "url": format!("/{}/blog/{}-{}", me.username, p.id, p.slug),
        "meta": format!("{} · {} xem · {} bình luận", visibility_label(&p.visibility), p.view_count, p.comments),
    })).collect::<Vec<_>>()));
    out.insert("myFriends".into(), json!(friends.iter().take(12).map(|f| json!({
        "username": f.member.username, "name": f.member.display_name, "avatar": f.member.avatar_url, "online": f.online,
    })).collect::<Vec<_>>()));
    out.insert("pendingRequests".into(), json!(overview.incoming.iter().map(|r| json!({
        "id": r.friendship_id, "username": r.member.username, "display_name": r.member.display_name,
    })).collect::<Vec<_>>()));
    out.insert("activity".into(), json!(activity(me, blog.as_ref().map(|b| (b.id, home_url.as_str())), origin, 6, true, None).await?));
    out.insert("feedItems".into(), json!(slice));
    out.insert("prevUrl".into(), json!(prev));
    out.insert("nextUrl".into(), json!(next));
    out.insert("latestBlast".into(), match blast_service::latest_for_user(uid, origin).await? {
        Some(b) => json!({
            "symbol": b.icon_symbol, "content_html": text_html(&b.content), "link": b.link.clone().unwrap_or_default(),
            "url": format!("/blast/{}", b.id), "reply_count": b.reply_count,
        }),
        None => json!({}),
    });
    out.insert("emoticons".into(), json!(blast_service::emoticon_options()));
    out.insert("blastMoods".into(), json!(blast_service::mood_options()));
    Ok(out)
}

#[derive(Debug, Clone, laravel::db::FromRow)]
struct BlogRow {
    id: i64,
    slug: String,
}

/// Hoạt động mới trên blog của tôi, suy từ dữ liệu sẵn có (không có bảng thông báo): bình luận bài, trả lời Blast, bình luận ảnh, lưu bút.
pub(super) async fn activity(me: &User, blog: Option<(i64, &str)>, origin: &str, limit: i64, blog_only: bool, seen: Option<Timestamp>) -> laravel::Result<Vec<Value>> {
    use laravel::db;
    let uid = me.id;
    let (blog_id, home) = blog.map(|(id, h)| (id, h.to_owned())).unwrap_or((0, format!("/{}", me.username)));
    let rows = db::query!(
        "SELECT * FROM (
            SELECT 'comment' AS kind, c.id AS ref_id, c.created_at AS at, c.author_id AS who_id, c.body AS text,
                   p.title || '|' || u.username || '/blog/' || p.id || '-' || p.slug AS extra
              FROM comments c JOIN posts p ON p.id = c.post_id JOIN users u ON u.id = p.author_id
             WHERE p.author_id = {uid} AND c.author_id <> {uid} AND c.deleted_at IS NULL
            UNION ALL
            SELECT 'blast', r.id, r.created_at, r.author_id, r.body, r.blast_id::text
              FROM blast_replies r JOIN blasts b ON b.id = r.blast_id WHERE b.user_id = {uid} AND r.author_id <> {uid}
            UNION ALL
            SELECT 'photo', m.id, m.created_at, m.author_id, m.body, m.media_asset_id::text
              FROM media_comments m JOIN media_assets a ON a.id = m.media_asset_id WHERE a.blog_id = {blog_id} AND m.author_id <> {uid}
            UNION ALL
            SELECT 'guestbook', g.id, g.created_at, g.author_id, g.body, ''
              FROM guestbook_entries g WHERE g.blog_id = {blog_id} AND g.author_id <> {uid} AND g.is_private = false
            UNION ALL
            SELECT 'friend_req', f.id, f.created_at, f.requester_id, '', ''
              FROM friendships f WHERE f.addressee_id = {uid} AND f.status = 'pending'
            UNION ALL
            SELECT 'friend_ok', f.id, f.updated_at, f.addressee_id, '', ''
              FROM friendships f WHERE f.requester_id = {uid} AND f.status = 'accepted'
         ) t WHERE (NOT {blog_only} OR t.kind NOT LIKE 'friend%') ORDER BY at DESC LIMIT {limit}"
    )
    .select_as::<ActivityRow>()
    .await?;
    let ids: Vec<i64> = rows.iter().map(|r| r.who_id).collect();
    let members = crate::modules::profile::ProfileService::new().members_map(&ids, origin).await?;
    Ok(rows
        .iter()
        .map(|r| {
            let who = members.get(&r.who_id);
            let (action, url) = match r.kind.as_str() {
                "comment" => {
                    let (title, path) = r.extra.split_once('|').unwrap_or((&r.extra, ""));
                    (format!("bình luận bài “{title}”"), format!("/{path}#comments"))
                }
                "blast" => ("trả lời Blast của bạn".to_owned(), format!("/blast/{}", r.extra)),
                "friend_req" => ("gửi lời mời kết bạn".to_owned(), "/ban-be".to_owned()),
                "friend_ok" => ("đã đồng ý kết bạn".to_owned(), who.map(|m| m.profile_url.clone()).unwrap_or_else(|| "/ban-be".into())),
                "photo" => ("bình luận ảnh của bạn".to_owned(), format!("{home}/album/{}", r.extra)),
                _ => ("ghi vào sổ lưu bút".to_owned(), format!("{home}/guestbook")),
            };
            json!({
                "key": format!("{}{}", r.kind, r.ref_id), "new": seen.is_none_or(|t| r.at.as_second() > t.as_second()), "time_label": time_label(&json!(r.at)),
                "who": who.map(|m| m.display_name.clone()).unwrap_or_default(), "avatar": who.map(|m| m.avatar_url.clone()).unwrap_or_default(),
                "action": action, "text_html": text_html(&short(&r.text)), "url": url,
            })
        })
        .collect())
}

// ---------------------------------------------------------------------------
// Đăng Blast từ ô nhập ở bảng tin
// ---------------------------------------------------------------------------

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct BlastInput {
    #[validate(required, max_length(150))]
    pub content: String,
    pub mood_type: Option<String>,
    pub icon: Option<String>,
    #[validate(max_length(500))]
    pub link: Option<String>,
}

pub async fn blast_store(Authenticated(user): Authenticated<User>, session: Session, request: Request) -> laravel::Result<Response> {
    let origin = request.origin();
    let input = request.validate::<BlastInput>().await?;
    blast_service::post_blast(&user, &input.content, input.icon.as_deref(), input.mood_type.as_deref(), input.link.as_deref(), &origin).await?;
    session.flash("status", "Đã đăng Blast.");
    Ok(Redirect::to("/").into_response())
}
