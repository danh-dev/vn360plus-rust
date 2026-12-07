//! Mọi trang web công khai và của thành viên phải được SERVER render (template Jinja biên dịch từ `.sao`):
//! có marker hydrate `<!--s:v:`, có boot script cho client và có nội dung thật. Lỗi SSR chỉ được ghi log (trang vẫn chạy ở CSR),
//! nên không có test này thì một template hỏng sẽ lặng lẽ rơi về CSR.
use laravel::testing::prelude::*;
use serde_json::json;

async fn register_token(app: &Application, username: &str, email: &str) -> String {
    let res = app
        .post("/api/auth/register")
        .json(json!({ "username": username, "email": email, "password": "mat-khau-123", "display_name": username, "device": "web" }))
        .await;
    res.assert_created();
    res.json()["data"]["token"].as_str().unwrap().to_owned()
}

#[laravel::test]
async fn moi_trang_web_duoc_server_render(app: Application) -> laravel::Result<()> {
    let token = register_token(&app, "thao_vy", "thaovy@example.com").await;
    let auth = format!("Bearer {token}");
    app.post("/api/community/groups")
        .header("authorization", &auth)
        .json(json!({ "name": "Hội Nhiếp Ảnh", "description": "Chụp ảnh phim" }))
        .await
        .assert_created();
    app.post("/api/community/groups/hoi-nhiep-anh/topics")
        .header("authorization", &auth)
        .json(json!({ "title": "Ống kính 50mm", "body": "Thảo luận tiêu cự vàng" }))
        .await
        .assert_created();
    app.post("/api/community/reviews")
        .header("authorization", &auth)
        .json(json!({ "kind": "book", "title": "Đất Rừng Phương Nam", "rating": 5, "body": "Tuyệt vời" }))
        .await
        .assert_created();
    app.post("/api/blog/posts")
        .header("authorization", &auth)
        .json(json!({ "title": "Chiều Sài Gòn", "content_html": "<p>Nắng vàng</p>", "visibility": "public" }))
        .await
        .assert_created();
    app.post("/api/media/albums")
        .header("authorization", &auth)
        .json(json!({ "name": "Đà Nẵng", "visibility": "public" }))
        .await
        .assert_created();
    app.post("/api/blog/thao_vy/guestbook")
        .header("authorization", &auth)
        .json(json!({ "body": "Chào mừng ghé thăm nhà Thảo Vy!" }))
        .await
        .assert_created();

    let topic_id = app
        .get("/nhom/hoi-nhiep-anh")
        .header("x-saola-client", "2")
        .await
        .json()["data"]["topics"][0]["id"]
        .as_str()
        .unwrap()
        .to_owned();
    let post_url = app.get("/thao_vy/blog").header("x-saola-client", "2").await.json()["data"]["posts"][0]["url"]
        .as_str()
        .unwrap()
        .to_owned();

    // trang không cần đăng nhập: (đường dẫn, view, chữ phải có trong HTML server render)
    let public = [
        ("/cong-dong", "web.modules.community.index", "y360-shell"),
        (
            "/cong-dong?q=S%C3%A0i+G%C3%B2n&type=post",
            "web.modules.community.index",
            "y360-shell",
        ),
        ("/nhom", "web.modules.community.groups", "y360-shell"),
        ("/nhom/hoi-nhiep-anh", "web.modules.community.group", "y360-shell"),
        ("/danh-gia?loai=book", "web.modules.community.reviews", "y360-shell"),
        ("/dang-nhap", "web.modules.auth.login", "y360-shell"),
        ("/dang-ky", "web.modules.auth.register", "y360-shell"),
        ("/thao_vy", "web.modules.profile.show", "y360-shell"),
        ("/thao_vy/profile", "web.modules.blog.profile", "y360-shell"),
        ("/thao_vy/blog", "web.modules.blog.index", "y360-shell"),
        ("/thao_vy/guestbook", "web.modules.blog.guestbook", "y360-shell"),
        ("/thao_vy/album", "web.modules.media.album", "y360-shell"),
        ("/thao_vy/album?album=da-nang", "web.modules.media.album", "y360-shell"),
        ("/", "web.modules.community.index", "y360-shell"),
        ("/gioi-thieu", "web.modules.community.about", "y360-shell"),
        ("/lien-he", "web.modules.community.contact", "y360-shell"),
        ("/dieu-khoan", "web.modules.community.terms", "y360-shell"),
        ("/chinh-sach-bao-mat", "web.modules.community.privacy", "y360-shell"),
        ("/tai-ve", "web.modules.community.downloads", "y360-shell"),
        ("/kho-giao-dien", "web.modules.blog.gallery", "y360-shell"),
        ("/huong-dan-css", "web.modules.blog.css-guide", "y360-shell"),
        ("/quen-mat-khau", "web.modules.auth.forgot", "y360-shell"),
    ];
    let topic_path = format!("/nhom/hoi-nhiep-anh/chu-de/{topic_id}");
    for (path, view, text) in public.iter().map(|(p, v, t)| (*p, *v, *t)).chain([
        (topic_path.as_str(), "web.modules.community.topic", "y360-shell"),
        (post_url.as_str(), "web.modules.blog.show", "y360-shell"),
    ]) {
        let res = app.get(path).header("accept", "text/html").await;
        assert_eq!(res.status(), 200, "{path}");
        res.assert_ok()
            .assert_see("<!--s:v:")
            .assert_see("data-ref=\"saola-ssr\"")
            .assert_see(&format!("\"view\":\"{view}\""))
            .assert_see(text)
            .assert_see("Đăng nhập") // header khách của layout
            // view hệ thống `_system.app`: title/og lấy từ @section('meta:title') của view, container đánh dấu đã server render
            .assert_see("<meta property=\"og:title\"")
            .assert_see("data-server-rendered=\"true\"");
    }

    // CSS riêng của chủ blog vào <head> qua @section('meta:stylesheet') → block của view hệ thống (lượt render đầu, không chớp)
    app.get("/thao_vy")
        .header("accept", "text/html")
        .await
        .assert_see("<link id=\"y360-blog-theme-link\" rel=\"stylesheet\" href=\"")
        .assert_see("/thao_vy/theme.css")
        .assert_see("<title>");

    // trang của thành viên (phiên web)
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
    for (path, view, text) in [
        ("/viet-bai", "web.modules.blog.editor", "y360-shell"),
        ("/cai-dat", "web.modules.profile.settings", "y360-shell"),
        ("/cai-dat-blog", "web.modules.profile.blog-settings", "y360-shell"),
        ("/ban-be", "web.modules.friends.index", "y360-shell"),
        ("/hoang_nam", "web.modules.profile.show", "y360-shell"),
        ("/thong-bao", "web.modules.notifications.index", "y360-shell"),
        ("/tin-nhan", "web.modules.chat.index", "y360-shell"),
        ("/users/profile", "web.modules.profile.account", "y360-shell"),
        (
            "/cai-dat-blog/quan-ly-album",
            "web.modules.media.album-manage",
            "y360-shell",
        ),
    ] {
        let res = app
            .get(path)
            .with_cookies_from(&reg)
            .header("accept", "text/html")
            .await;
        assert_eq!(res.status(), 200, "{path}");
        res.assert_ok()
            .assert_see("<!--s:v:")
            .assert_see(&format!("\"view\":\"{view}\""))
            .assert_see(text)
            .assert_see("data-server-rendered=\"true\"") // đủ @vars: không rơi về CSR
            .assert_see("Xin chào, <strong") // header đã đăng nhập của layout y360 (authUser từ dữ liệu dùng chung)
            .assert_dont_see(">Đăng nhập</a>");
    }
    Ok(())
}
