use laravel::testing::prelude::*;
use saola_kit::envelope::{HEADER_ENVELOPE, HEADER_VIEW_REVISION};
use serde_json::json;

async fn register_user(app: &Application, username: &str, email: &str) -> String {
    let res = app
        .post("/api/auth/register")
        .json(json!({
            "username": username,
            "email": email,
            "password": "mat-khau-123",
            "display_name": username,
            "device": "web",
        }))
        .await;
    res.assert_created();
    res.json()["data"]["token"].as_str().unwrap().to_owned()
}

#[laravel::test]
async fn community_groups_reviews_and_search_web_pages_serve_html_and_envelopes(
    app: Application,
) -> laravel::Result<()> {
    let token = register_user(&app, "le_minh", "leminh@example.com").await;

    // Seed a group + topic, a review, and a public post
    app.post("/api/community/groups")
        .header("authorization", &format!("Bearer {token}"))
        .json(json!({ "name": "Hội Nhiếp Ảnh", "description": "Chụp ảnh phim" }))
        .await
        .assert_created();
    app.post("/api/community/groups/hoi-nhiep-anh/topics")
        .header("authorization", &format!("Bearer {token}"))
        .json(json!({ "title": "Ống kính 50mm", "body": "Thảo luận tiêu cự vàng" }))
        .await
        .assert_created();
    app.post("/api/community/reviews")
        .header("authorization", &format!("Bearer {token}"))
        .json(json!({ "kind": "book", "title": "Đất Rừng Phương Nam", "rating": 5, "body": "Tuyệt vời" }))
        .await
        .assert_created();
    app.post("/api/blog/posts")
        .header("authorization", &format!("Bearer {token}"))
        .json(json!({ "title": "Chiều Sài Gòn", "content_html": "<p>Nắng vàng</p>", "visibility": "public" }))
        .await
        .assert_created();

    // Verify /cong-dong, /tim-kiem, /nhom, /nhom/{slug}, /nhom/{slug}/chu-de/{id}, /danh-gia
    app.get("/cong-dong")
        .header("accept", "text/html")
        .await
        .assert_ok()
        .assert_header(HEADER_VIEW_REVISION, "vn360plus-rust-v1")
        .assert_see("web.modules.home.community");

    app.get("/tim-kiem?q=S%C3%A0i+G%C3%B2n")
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_header(HEADER_ENVELOPE, "1")
        .assert_json_path("view", "web.modules.home.community")
        .assert_json_count_at("data.results", 1);

    app.get("/nhom")
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.groups.index")
        .assert_json_count_at("data.groups", 1);

    let g_res = app
        .get("/nhom/hoi-nhiep-anh")
        .header("x-saola-client", "2")
        .await;
    g_res
        .assert_ok()
        .assert_json_path("view", "web.modules.groups.show")
        .assert_json_count_at("data.topics", 1);
    let topic_id = g_res.json()["data"]["topics"][0]["id"].as_i64().unwrap();

    app.get(&format!("/nhom/hoi-nhiep-anh/chu-de/{topic_id}"))
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.groups.topic")
        .assert_json_path("data.topic.title", "Ống kính 50mm");

    app.get("/danh-gia?loai=book")
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.reviews.index")
        .assert_json_count_at("data.reviews", 1);

    // Unknown single-segment path must still return 404 (not shadowed by /{username})
    app.get("/khong-ton-tai-123").await.assert_not_found();

    Ok(())
}

#[laravel::test]
async fn member_portal_guestbook_and_album_web_routes_work_and_respect_route_priority(
    app: Application,
) -> laravel::Result<()> {
    let token = register_user(&app, "thao_vy", "thaovy@example.com").await;

    // Seed blast, public album, guestbook entry, and public post
    app.post("/api/blasts")
        .header("authorization", &format!("Bearer {token}"))
        .json(json!({ "content": "Cà phê sáng thứ Bảy", "icon": "coffee" }))
        .await
        .assert_created();

    app.post("/api/media/albums")
        .header("authorization", &format!("Bearer {token}"))
        .json(json!({ "name": "Đà Nẵng", "visibility": "public" }))
        .await
        .assert_created();

    app.post("/api/blog/thao_vy/guestbook")
        .header("authorization", &format!("Bearer {token}"))
        .json(json!({ "body": "Chào mừng ghé thăm nhà Thảo Vy!" }))
        .await
        .assert_created();

    // 1. Static auth routes remain accessible (not shadowed by /{username})
    app.get("/dang-nhap")
        .header("accept", "text/html")
        .await
        .assert_ok()
        .assert_see("web.modules.auth.login");

    // 2. Member portal /{username} serves HTML shell & Saola JSON envelope
    app.get("/thao_vy")
        .header("accept", "text/html")
        .await
        .assert_ok()
        .assert_see("id=\"app-root\"")
        .assert_see("web.modules.blog-portal.profile")
        .assert_see("/thao_vy/theme.css");

    app.get("/thao_vy")
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.blog-portal.profile")
        .assert_json_path("data.latest_blast.content", "Cà phê sáng thứ Bảy");

    // 3. Guestbook & Album web pages
    app.get("/thao_vy/guestbook")
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.blog-portal.guestbook")
        .assert_json_count_at("data.entries", 1);

    app.get("/thao_vy/album")
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.blog-portal.albums")
        .assert_json_count_at("data.albums", 1);

    // Trang album có SSR (template Jinja biên dịch từ .sao): HTML đầy đủ + marker + boot cho client hydrate
    app.get("/thao_vy/album")
        .header("accept", "text/html")
        .await
        .assert_ok()
        .assert_see("<title>Album ảnh - ")
        .assert_see("<!--s:v:")
        .assert_see("Album ảnh — ")
        .assert_see("/thao_vy/album/da-nang")
        .assert_see("VN360° Plus")
        .assert_see("Đăng nhập")
        .assert_see("data-ref=\"saola-ssr\"")
        .assert_see("\"view\":\"web.modules.blog-portal.albums\"");

    app.get("/thao_vy/album/da-nang")
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.blog-portal.album")
        .assert_json_path("data.album.slug", "da-nang");

    Ok(())
}

#[laravel::test]
async fn newly_registered_user_lands_on_portal_and_uses_member_web_pages(
    app: Application,
) -> laravel::Result<()> {
    // 1. Unauthenticated guests cannot open member-only web pages
    for path in ["/viet-bai", "/cai-dat", "/cai-dat-blog", "/ban-be"] {
        app.get(path)
            .header("accept", "application/json")
            .await
            .assert_unauthorized();
    }

    // 2. Register via web form -> redirects to /{username} -> portal resolves 200 OK
    //    even before the user creates any post (lazy ensure_blog_for_user).
    let reg = app
        .post("/dang-ky")
        .form([
            ("username", "hoang_nam"),
            ("email", "hoang_nam@example.com"),
            ("password", "secret123"),
            ("display_name", "Hoàng Nam"),
        ])
        .await;
    reg.assert_redirect_to("/hoang_nam");

    app.get("/hoang_nam")
        .with_cookies_from(&reg)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.blog-portal.profile")
        .assert_json_path("data.portal.owner.username", "hoang_nam");

    // 3. Account settings (/cai-dat) GET + POST update display_name
    app.get("/cai-dat")
        .with_cookies_from(&reg)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.profile.settings")
        .assert_json_path("data.profile.username", "hoang_nam");

    let settings_res = app
        .post("/cai-dat")
        .with_cookies_from(&reg)
        .form([
            ("display_name", "Hoàng Nam 360"),
            ("tagline", "Yêu viết lách"),
            ("location", "Hà Nội"),
        ])
        .await;
    settings_res.assert_redirect_to("/cai-dat");

    app.get("/cai-dat")
        .with_cookies_from(&reg)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("data.profile.display_name", "Hoàng Nam 360")
        .assert_json_path("data.profile.location", "Hà Nội");

    // 4. Compose post (/viet-bai) GET + POST -> redirects to /{username}/blog/{id}-{slug}
    app.get("/viet-bai")
        .with_cookies_from(&reg)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.blog.editor");

    let compose_res = app
        .post("/viet-bai")
        .with_cookies_from(&reg)
        .form([
            ("title", "Bài viết đầu tiên"),
            ("content_html", "<p>Xin chào VN360Plus!</p>"),
            ("visibility", "public"),
            ("mood", "vui"),
            ("tags", "nhật ký, chào sân"),
        ])
        .await;
    compose_res.assert_redirect();
    let post_location = compose_res
        .header("location")
        .expect("redirect location for new post")
        .to_owned();
    assert!(
        post_location.starts_with("/hoang_nam/blog/"),
        "unexpected post redirect: {post_location}"
    );

    // 5. Post show page includes blog metadata + comments list
    app.get(&post_location)
        .with_cookies_from(&reg)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.blog.show")
        .assert_json_path("data.blog.slug", "hoang_nam")
        .assert_json_path("data.title", "Bài viết đầu tiên")
        .assert_json_count_at("data.comments", 0);

    // 6. Blog settings (/cai-dat-blog) GET + POST updates title & preset
    app.get("/cai-dat-blog")
        .with_cookies_from(&reg)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.profile.blog-settings")
        .assert_json_count_at("data.presets", 10);

    let blog_set_res = app
        .post("/cai-dat-blog")
        .with_cookies_from(&reg)
        .form([
            ("title", "Nhà của Hoàng Nam"),
            ("subtitle", "Góc nhỏ mỗi ngày"),
            ("posts_per_page", "12"),
            ("base_preset_id", "dem"),
            ("raw_custom_css", ".hero { color: #223344; }"),
        ])
        .await;
    blog_set_res.assert_redirect_to("/cai-dat-blog");

    app.get("/cai-dat-blog")
        .with_cookies_from(&reg)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("data.portal.blog.title", "Nhà của Hoàng Nam")
        .assert_json_path("data.portal.theme.base_preset_id", "dem");

    // 7. Friends page (/ban-be)
    app.get("/ban-be")
        .with_cookies_from(&reg)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.friends.index")
        .assert_json_count_at("data.overview.friends", 0);

    Ok(())
}
