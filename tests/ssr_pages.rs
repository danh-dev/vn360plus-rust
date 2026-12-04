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
    app.post("/api/community/groups").header("authorization", &auth)
        .json(json!({ "name": "Hội Nhiếp Ảnh", "description": "Chụp ảnh phim" })).await.assert_created();
    app.post("/api/community/groups/hoi-nhiep-anh/topics").header("authorization", &auth)
        .json(json!({ "title": "Ống kính 50mm", "body": "Thảo luận tiêu cự vàng" })).await.assert_created();
    app.post("/api/community/reviews").header("authorization", &auth)
        .json(json!({ "kind": "book", "title": "Đất Rừng Phương Nam", "rating": 5, "body": "Tuyệt vời" })).await.assert_created();
    app.post("/api/blog/posts").header("authorization", &auth)
        .json(json!({ "title": "Chiều Sài Gòn", "content_html": "<p>Nắng vàng</p>", "visibility": "public" })).await.assert_created();
    app.post("/api/media/albums").header("authorization", &auth)
        .json(json!({ "name": "Đà Nẵng", "visibility": "public" })).await.assert_created();
    app.post("/api/blog/thao_vy/guestbook").header("authorization", &auth)
        .json(json!({ "body": "Chào mừng ghé thăm nhà Thảo Vy!" })).await.assert_created();

    let topic_id = app.get("/nhom/hoi-nhiep-anh").header("x-saola-client", "2").await.json()["data"]["topics"][0]["id"].as_i64().unwrap();
    let post_url = app.get("/thao_vy/blog").header("x-saola-client", "2").await.json()["data"]["posts"]["data"][0]["url"].as_str().unwrap().to_owned();

    // trang không cần đăng nhập: (đường dẫn, view, chữ phải có trong HTML server render)
    let public = [
        ("/cong-dong", "web.modules.home.index", "Blog tiêu biểu trong ngày"),
        ("/tim-kiem?q=S%C3%A0i+G%C3%B2n", "web.modules.home.search", "Chiều Sài Gòn"),
        ("/nhom", "web.modules.groups.index", "Hội Nhiếp Ảnh"),
        ("/nhom/hoi-nhiep-anh", "web.modules.groups.show", "Ống kính 50mm"),
        ("/danh-gia?loai=book", "web.modules.reviews.index", "Đất Rừng Phương Nam"),
        ("/dang-nhap", "web.modules.auth.login", "Đăng nhập VN360° Plus"),
        ("/dang-ky", "web.modules.auth.register", "Tạo tài khoản"),
        ("/thao_vy", "web.modules.blog-portal.profile", "Chiều Sài Gòn"),
        ("/thao_vy/blog", "web.modules.blog.index", "Chiều Sài Gòn"),
        ("/thao_vy/guestbook", "web.modules.blog-portal.guestbook", "Chào mừng ghé thăm nhà Thảo Vy!"),
        ("/thao_vy/album", "web.modules.blog-portal.albums", "Đà Nẵng"),
        ("/thao_vy/album/da-nang", "web.modules.blog-portal.album", "Đà Nẵng"),
    ];
    let topic_path = format!("/nhom/hoi-nhiep-anh/chu-de/{topic_id}");
    for (path, view, text) in public.iter().map(|(p, v, t)| (*p, *v, *t)).chain([
        (topic_path.as_str(), "web.modules.groups.topic", "Thảo luận tiêu cự vàng"),
        (post_url.as_str(), "web.modules.blog.show", "Nắng vàng"),
    ]) {
        let res = app.get(path).header("accept", "text/html").await;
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
    app.get("/thao_vy").header("accept", "text/html").await
        .assert_see("<link rel=\"stylesheet\" href=\"/thao_vy/theme.css")
        .assert_see("<title>");

    // trang của thành viên (phiên web)
    let reg = app.post("/dang-ky")
        .form([("username", "hoang_nam"), ("email", "hoang_nam@example.com"), ("password", "secret123"), ("display_name", "Hoàng Nam")])
        .await;
    reg.assert_redirect_to("/hoang_nam");
    for (path, view, text) in [
        ("/viet-bai", "web.modules.blog.compose", "Đăng bài viết"),
        ("/cai-dat", "web.modules.profile.settings", "Lưu hồ sơ"),
        ("/cai-dat-blog", "web.modules.profile.blog-settings", "Lưu cài đặt Blog"),
        ("/ban-be", "web.modules.friends.index", "Chưa có bạn bè nào."),
        ("/hoang_nam", "web.modules.blog-portal.profile", "Chưa có bài viết nào."),
    ] {
        app.get(path).with_cookies_from(&reg).header("accept", "text/html").await
            .assert_ok()
            .assert_see("<!--s:v:")
            .assert_see(&format!("\"view\":\"{view}\""))
            .assert_see(text)
            .assert_see("@hoang_nam") // header đã đăng nhập: nhánh auth_user() của layout
            .assert_dont_see(">Đăng nhập</a>");
    }
    Ok(())
}
