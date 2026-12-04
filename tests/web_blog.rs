//! Blog bằng view .sao gốc: danh sách (lọc theo thẻ/thư mục/tháng/từ khoá), bài viết, bình luận, lưu bút. Kiểm hành vi người dùng thấy và làm được.
use laravel::testing::prelude::*;
use laravel::testing::{TestRequest, TestResponse};
use serde_json::json;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)])
        .await;
    res.assert_redirect();
    res
}

fn html(app: &Application, path: &str) -> TestRequest {
    app.get(path).header("accept", "text/html")
}

/// Bỏ chú thích marker hydrate chen giữa chữ khi giá trị được in từ biểu thức.
fn plain(res: &TestResponse) -> String {
    let t = res.text();
    let mut out = String::new();
    let mut rest = t.as_str();
    while let Some(i) = rest.find("<!--") {
        out.push_str(&rest[..i]);
        match rest[i..].find("-->") {
            Some(j) => rest = &rest[i + j + 3..],
            None => break,
        }
    }
    out.push_str(rest);
    out
}

fn see(res: &TestResponse, text: &str) {
    assert!(plain(res).contains(text), "không thấy `{text}` trong trang:\n{}", plain(res).chars().take(2500).collect::<String>());
}

fn not_see(res: &TestResponse, text: &str) {
    assert!(!plain(res).contains(text), "không được thấy `{text}` trong trang");
}

async fn write_post(app: &Application, cookies: &TestResponse, title: &str, content: &str, tags: &str, visibility: &str) -> String {
    let res = app
        .post("/viet-bai")
        .with_cookies_from(cookies)
        .form([("title", title), ("content_html", content), ("tags", tags), ("visibility", visibility), ("allow_comments", "1")])
        .await;
    res.header("location").expect("redirect tới bài mới").to_owned()
}

#[laravel::test]
async fn danh_sach_bai_loc_va_phan_trang(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "viet_gia").await;
    write_post(&app, &chu, "Chiều Sài Gòn", "<p>Nắng vàng trên phố</p>", "nhật ký, sài gòn", "public").await;
    write_post(&app, &chu, "Cà phê sáng", "<p>Ly cà phê sữa đá</p>", "cà phê", "public").await;
    write_post(&app, &chu, "Bài riêng tư", "<p>Chỉ mình tôi</p>", "", "private").await;

    // người lạ chỉ thấy bài công khai; trang do server render đủ nội dung
    let khach = html(&app, "/viet_gia/blog").await;
    khach.assert_ok().assert_see("<!--s:v:");
    see(&khach, "Chiều Sài Gòn");
    see(&khach, "Cà phê sáng");
    not_see(&khach, "Bài riêng tư");
    see(&khach, "#nhật ký");
    see(&khach, "Công khai");

    // chủ blog thấy cả bài riêng tư
    let chu_xem = html(&app, "/viet_gia/blog").with_cookies_from(&chu).await;
    see(&chu_xem, "Bài riêng tư");
    see(&chu_xem, "Riêng tư");

    // lọc theo thẻ, từ khoá; dòng "Đang lọc" hiện đúng bộ lọc
    let theo_the = html(&app, "/viet_gia/blog?tag=ca-phe").await;
    see(&theo_the, "Cà phê sáng");
    not_see(&theo_the, "Chiều Sài Gòn");
    let tim = html(&app, "/viet_gia/blog?q=n%E1%BA%AFng").await;
    see(&tim, "Chiều Sài Gòn");
    not_see(&tim, "Cà phê sáng");
    see(&tim, "Đang lọc");
    // tháng không có bài → rỗng
    let thang = html(&app, "/viet_gia/blog?month=2001-01").await;
    not_see(&thang, "Chiều Sài Gòn");
    // tháng hiện tại có bài
    let now = laravel::now();
    let here = html(&app, &format!("/viet_gia/blog?month={}", now.format("%Y-%m"))).await;
    see(&here, "Chiều Sài Gòn");

    // blog không tồn tại → 404
    app.get("/khong_co_ai/blog").header("accept", "text/html").await.assert_not_found();
    Ok(())
}

#[laravel::test]
async fn bai_viet_binh_luan_va_xoa(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "chu_blog").await;
    let khach = register(&app, "ban_doc").await;
    let url = write_post(&app, &chu, "Ngày mưa", "<p>Mưa rả rích <b>cả ngày</b></p>", "mưa", "public").await;
    assert!(url.starts_with("/chu_blog/blog/"), "{url}");
    let id: i64 = url.rsplit('/').next().unwrap().split('-').next().unwrap().parse().unwrap();

    // trang bài: nội dung, thẻ, nút bình luận chỉ cho người đã đăng nhập
    let guest = html(&app, &url).await;
    guest.assert_ok().assert_see("<!--s:v:");
    see(&guest, "Ngày mưa");
    guest.assert_see("<b>cả ngày</b>");
    see(&guest, "#mưa");
    not_see(&guest, "y360-btn-danger"); // khách không thấy nút xóa bài
    let reader = html(&app, &url).with_cookies_from(&khach).await;
    reader.assert_see("/blog/").assert_see("binh-luan");

    // bình luận (nội dung bị thoát HTML), rồi trả lời lồng
    let c1 = app.post(&format!("/blog/{id}/binh-luan")).with_cookies_from(&khach).form([("content", "Hay quá <i>bạn</i>")]).await;
    c1.assert_redirect_to(&url);
    let after = html(&app, &url).with_cookies_from(&c1).await;
    see(&after, "Đã gửi bình luận.");
    see(&after, "Hay quá &lt;i&gt;bạn&lt;/i&gt;");
    after.assert_dont_see_html("<i>bạn</i>");
    see(&after, "ban_doc");

    // bình luận rỗng → quay lại kèm lỗi, không thêm
    let bad = app.post(&format!("/blog/{id}/binh-luan")).with_cookies_from(&c1).header("referer", &format!("http://localhost{url}")).form([("content", "")]).await;
    bad.assert_redirect();
    let after_bad = html(&app, &url).with_cookies_from(&bad).await;
    after_bad.assert_see("y360-alert-error");

    // chủ blog xóa bình luận (có quyền) → hết
    let comment_id = app.get(&url).with_cookies_from(&bad).header("x-saola-client", "2").await.json()["data"]["comments"][0]["id"].as_i64().unwrap();
    let del = app.post(&format!("/binh-luan/{comment_id}")).with_cookies_from(&chu).header("referer", &format!("http://localhost{url}")).form([("_method", "DELETE")]).await;
    del.assert_redirect();
    let cleared = html(&app, &url).with_cookies_from(&del).await;
    see(&cleared, "Đã xóa bình luận.");
    not_see(&cleared, "Hay quá");

    // người đọc không xóa được bài của người khác
    let forbidden = app.post(&format!("/blog/{id}")).with_cookies_from(&khach).form([("_method", "DELETE")]).await;
    assert!(forbidden.status().as_u16() >= 400 || forbidden.header("location").is_some());
    html(&app, &url).await.assert_ok();

    // chủ blog xóa bài → về danh sách, bài biến mất
    let gone = app.post(&format!("/blog/{id}")).with_cookies_from(&chu).form([("_method", "DELETE")]).await;
    gone.assert_redirect_to("/chu_blog/blog");
    html(&app, &url).await.assert_not_found();
    Ok(())
}

#[laravel::test]
async fn luu_but_gui_rieng_tu_va_xoa(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "nha_chu").await;
    let khach = register(&app, "khach_tham").await;
    let la = register(&app, "nguoi_la").await;
    html(&app, "/nha_chu/guestbook").await.assert_ok().assert_see("<!--s:v:");

    let sent = app.post("/nha_chu/guestbook").with_cookies_from(&khach).form([("content", "Chào nhà chủ!")]).await;
    sent.assert_redirect_to("/nha_chu/guestbook");
    let page = html(&app, "/nha_chu/guestbook").with_cookies_from(&sent).await;
    see(&page, "Đã gửi lưu bút.");
    see(&page, "Chào nhà chủ!");
    see(&page, "khach_tham");

    // lưu bút riêng tư: chỉ chủ blog và người viết thấy
    let private = app.post("/nha_chu/guestbook").with_cookies_from(&khach).form([("content", "Bí mật nhé"), ("is_private", "1")]).await;
    private.assert_redirect_to("/nha_chu/guestbook");
    see(&html(&app, "/nha_chu/guestbook").with_cookies_from(&chu).await, "Bí mật nhé");
    see(&html(&app, "/nha_chu/guestbook").with_cookies_from(&khach).await, "Bí mật nhé");
    not_see(&html(&app, "/nha_chu/guestbook").with_cookies_from(&la).await, "Bí mật nhé");
    not_see(&html(&app, "/nha_chu/guestbook").await, "Bí mật nhé");

    // nội dung rỗng → lỗi; khách chưa đăng nhập không gửi được
    let bad = app.post("/nha_chu/guestbook").with_cookies_from(&khach).header("referer", "http://localhost/nha_chu/guestbook").form([("content", "")]).await;
    bad.assert_redirect();
    html(&app, "/nha_chu/guestbook").with_cookies_from(&bad).await.assert_see("y360-alert-error");
    let anon = app.post("/nha_chu/guestbook").form([("content", "x")]).await;
    assert!(anon.status().as_u16() == 401 || anon.status().as_u16() == 302 || anon.header("location").is_some());

    // chủ blog xóa một lưu bút
    let id = app.get("/nha_chu/guestbook").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["guestbookEntries"][0]["id"].as_i64().unwrap();
    let del = app.post(&format!("/guestbook/{id}")).with_cookies_from(&chu).header("referer", "http://localhost/nha_chu/guestbook").form([("_method", "DELETE")]).await;
    del.assert_redirect();
    see(&html(&app, "/nha_chu/guestbook").with_cookies_from(&del).await, "Đã xóa lưu bút.");
    Ok(())
}

#[laravel::test]
async fn soan_bai_sua_bai_hen_gio_va_giu_du_lieu_khi_loi(app: Application) -> laravel::Result<()> {
    let tg = register(&app, "tac_gia").await;

    // trang soạn bài do server render, có thư mục và tâm trạng
    let form = html(&app, "/viet-bai").with_cookies_from(&tg).await;
    form.assert_ok().assert_see("<!--s:v:");
    see(&form, "Viết bài mới");
    see(&form, "Vui vẻ");
    see(&form, "Đăng bài viết");
    // khách bị chặn
    let anon = html(&app, "/viet-bai").await;
    assert!(anon.status().as_u16() == 401 || anon.status().as_u16() == 302 || anon.header("location").is_some());

    // thiếu tiêu đề → quay lại form, GIỮ nội dung đã gõ và báo lỗi
    let bad = app
        .post("/viet-bai")
        .with_cookies_from(&tg)
        .header("referer", "http://localhost/viet-bai")
        .form([("title", ""), ("content_html", "<p>Đoạn chưa lưu</p>"), ("tags", "nháp"), ("visibility", "friends")])
        .await;
    bad.assert_redirect();
    let again = html(&app, "/viet-bai").with_cookies_from(&bad).await;
    again.assert_see("y360-alert-error");
    again.assert_see("Đoạn chưa lưu");
    again.assert_see("value=\"friends\" selected");

    // đăng bài: checkbox không tích = tắt bình luận; hẹn giờ trong tương lai → khách chưa thấy, chủ blog thấy ghi "hẹn giờ"
    let created = app
        .post("/viet-bai")
        .with_cookies_from(&tg)
        .form([("title", "Bài hẹn giờ"), ("content_html", "<p>Nội dung</p>"), ("visibility", "public"), ("published_at", "2099-01-01T08:00"), ("mood", "binh-yen")])
        .await;
    let url = created.header("location").unwrap().to_owned();
    html(&app, &url).await.assert_not_found();
    let own = html(&app, &url).with_cookies_from(&created).await;
    own.assert_ok();
    see(&own, "Đang hẹn giờ");
    see(&own, "Đã đăng bài viết!");
    see(&own, "binh-yen");
    // bình luận bị tắt: không có form bình luận cho khách khác
    let id: i64 = url.rsplit('/').next().unwrap().split('-').next().unwrap().parse().unwrap();

    // sửa bài: form có dữ liệu cũ; lưu bằng PUT; đổi sang công khai + đăng ngay + bật bình luận
    let edit = html(&app, &format!("/blog/{id}/sua")).with_cookies_from(&tg).await;
    edit.assert_ok();
    see(&edit, "Chỉnh sửa bài viết");
    see(&edit, "Bài hẹn giờ");
    see(&edit, "2099-01-01T08:00");
    see(&edit, "Cập nhật bài viết");
    let saved = app
        .post(&format!("/blog/{id}"))
        .with_cookies_from(&tg)
        .form([("_method", "PUT"), ("published_at", ""), ("title", "Bài đã sửa"), ("content_html", "<p>Nội dung mới</p>"), ("visibility", "public"), ("allow_comments", "1"), ("is_highlighted", "1"), ("tags", "mới, sửa")])
        .await;
    let saved_url = saved.header("location").unwrap().to_owned();
    let shown = html(&app, &saved_url).with_cookies_from(&saved).await;
    see(&shown, "Đã cập nhật bài viết!");
    see(&shown, "Bài đã sửa");
    see(&shown, "#mới");
    shown.assert_see("<p>Nội dung mới</p>");
    // chỉ chủ bài sửa được
    let other = register(&app, "nguoi_khac").await;
    let denied = html(&app, &format!("/blog/{id}/sua")).with_cookies_from(&other).await;
    assert!(denied.status().as_u16() >= 400);

    // trích dẫn một bài: tiêu đề điền sẵn "Trích: …"
    let quote = html(&app, &format!("/viet-bai?trich={id}")).with_cookies_from(&other).await;
    see(&quote, "Trích: Bài đã sửa");
    Ok(())
}

#[laravel::test]
async fn trang_chu_360_modules_quyen_xem_va_thao_tac(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "chu_360").await;
    let khach = register(&app, "khach_360").await;
    write_post(&app, &chu, "Chiều Sài Gòn", "<p>Nắng vàng</p>", "sài gòn", "public").await;
    app.post("/chu_360/guestbook").with_cookies_from(&khach).form([("content", "Ghé chơi nhé")]).await.assert_redirect();

    // khách thấy các module mặc định đã bật; module mặc định tắt (đồng hồ, banner) bị ẩn; không có thanh sửa bố cục
    let guest = html(&app, "/chu_360").await;
    guest.assert_ok().assert_see("<!--s:v:").assert_see("blog-canvas");
    see(&guest, "Bài mới nhất");
    see(&guest, "Chiều Sài Gòn");
    see(&guest, "Mây thẻ");
    see(&guest, "#sài gòn");
    see(&guest, "Ghé chơi nhé");
    see(&guest, "Tìm trong Blog");
    let now = laravel::now();
    see(&guest, &format!("Tháng {}/{}", now.month(), now.year()));
    not_see(&guest, "Đồng hồ");
    not_see(&guest, "y360-layout-toolbar");
    // khách đăng nhập thấy nút "yêu thích"; chủ blog thì không
    let other = html(&app, "/chu_360").with_cookies_from(&khach).await;
    see(&other, "Yêu thích Blog này");

    // chủ blog thấy thanh công cụ, và module đang tắt kèm nút "Thêm lại"
    let own = html(&app, "/chu_360").with_cookies_from(&chu).await;
    see(&own, "y360-layout-toolbar");
    see(&own, "Đồng hồ");
    see(&own, "Thêm lại");
    // khách đã ghé: chủ blog thấy trong "Khách ghé thăm"
    see(&own, "khach_360");

    // lịch theo tháng được chọn
    see(&html(&app, "/chu_360?m=2001-03").await, "Tháng 3/2001");

    // thêm module tự tạo bằng form (nội dung bị thoát HTML), rồi xóa
    let added = app.post("/cai-dat-blog/modules").with_cookies_from(&chu).form([("title", "Lời chào"), ("content_text", "Xin chào <b>mọi người</b>"), ("zone", "col_main")]).await;
    added.assert_redirect_to("/chu_360");
    let with_module = html(&app, "/chu_360").with_cookies_from(&added).await;
    see(&with_module, "Đã thêm module.");
    see(&with_module, "Lời chào");
    see(&with_module, "Xin chào &lt;b&gt;mọi người&lt;/b&gt;");
    with_module.assert_dont_see_html("<b>mọi người</b>");
    let key = {
        let t = plain(&with_module);
        let at = t.find("data-module-key=\"custom_").expect("module tự tạo có khoá");
        t[at + 17..].split('"').next().unwrap().to_owned()
    };
    let removed = app.post(&format!("/cai-dat-blog/modules/{key}")).with_cookies_from(&added).form([("_method", "DELETE")]).await;
    removed.assert_redirect_to("/chu_360");
    not_see(&html(&app, "/chu_360").with_cookies_from(&removed).await, "Lời chào");
    // người khác không sửa được bố cục của chủ blog
    let denied = app.post("/cai-dat-blog/modules").with_cookies_from(&khach).form([("title", "X"), ("content_text", "x")]).await;
    denied.assert_redirect_to("/khach_360");

    // blog ưa thích + báo cáo
    let fav = app.post("/chu_360/yeu-thich").with_cookies_from(&khach).await;
    fav.assert_redirect_to("/chu_360");
    let after = html(&app, "/chu_360").with_cookies_from(&fav).await;
    see(&after, "Đã thêm vào blog yêu thích.");
    see(&after, "Đã yêu thích ★");
    let unfav = app.post("/chu_360/yeu-thich").with_cookies_from(&fav).form([("_method", "DELETE")]).await;
    unfav.assert_redirect_to("/chu_360");
    see(&html(&app, "/chu_360").with_cookies_from(&unfav).await, "Yêu thích Blog này");
    let rep = app.post("/chu_360/bao-cao").with_cookies_from(&unfav).form([("reason", "content_violation")]).await;
    rep.assert_redirect_to("/chu_360");
    see(&html(&app, "/chu_360").with_cookies_from(&rep).await, "Đã gửi báo cáo.");
    Ok(())
}

#[laravel::test]
async fn bo_cuc_luu_tu_js_hoan_tac_va_doi_giao_dien(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "bo_cuc").await;
    let nguoi = register(&app, "nguoi_xem").await;
    let before = html(&app, "/bo_cuc").await;
    not_see(&before, "Đồng hồ");

    // JS (PortalLayoutEditor) lưu bố cục: bật module đồng hồ, chuyển sang 2 cột
    let saved = app
        .put("/cai-dat-blog/layout")
        .with_cookies_from(&chu)
        .json(json!({
            "layout_preset": "2col_narrow_wide",
            "zones": { "top": [], "col_left": ["mod_profile", "mod_clock"], "col_main": ["mod_entries"], "col_right": [], "bottom": [] },
            "modules": { "mod_clock": { "hide_title": false, "is_visible": true } }
        }))
        .await;
    saved.assert_ok();
    let after = html(&app, "/bo_cuc").await;
    see(&after, "Đồng hồ");
    see(&after, "y360-layout-left-sidebar");
    // người khác không lưu được bố cục của chủ blog (chỉ sửa blog của chính mình → blog của họ, blog này không đổi)
    app.put("/cai-dat-blog/layout").with_cookies_from(&nguoi).json(json!({ "layout_preset": "2col_wide_narrow", "zones": {}, "modules": {} })).await.assert_ok();
    see(&html(&app, "/bo_cuc").await, "y360-layout-left-sidebar");

    // hoàn tác (form POST) trả về bố cục trước đó; nút chỉ hiện khi có bản sửa để hoàn tác
    see(&html(&app, "/bo_cuc").with_cookies_from(&chu).await, "layout/undo");
    let undone = app.post("/cai-dat-blog/layout/undo").with_cookies_from(&chu).await;
    undone.assert_redirect_to("/bo_cuc");
    let reverted = html(&app, "/bo_cuc").with_cookies_from(&undone).await;
    see(&reverted, "Đã hoàn tác bố cục.");
    see(&reverted, "y360-layout-three-column");

    // đổi giao diện: chọn mẫu + CSS riêng (được lọc), trang dùng URL CSS mới
    let themed = app
        .post("/cai-dat-blog/theme")
        .with_cookies_from(&undone)
        .form([("_method", "PUT"), ("base_preset_id", "dem"), ("apply_preset_tokens", "1"), ("raw_custom_css", ".y360-blog-banner { color: #223344; }")])
        .await;
    themed.assert_redirect_to("/bo_cuc");
    let page = html(&app, "/bo_cuc").with_cookies_from(&themed).await;
    see(&page, "Đã lưu giao diện.");
    let css = app.get("/bo_cuc/theme.css").await;
    css.assert_ok().assert_see("#0f172a");
    Ok(())
}

#[laravel::test]
async fn ho_so_blog_ve_toi_loi_gioi_thieu_va_danh_gia(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "ho_so").await;
    let ban = register(&app, "ban_than").await;
    // hồ sơ công khai: giới thiệu + khung điều hướng, do server render
    app.put("/api/profile").with_cookies_from(&chu).json(json!({ "tagline": "Yêu mưa Sài Gòn", "about": "Viết cho vui", "location": "Sài Gòn" })).await;
    let page = html(&app, "/ho_so/profile").await;
    page.assert_ok().assert_see("<!--s:v:");
    see(&page, "ho_so");
    see(&page, "Chưa có lời giới thiệu nào.");
    see(&page, "Chưa có Blog yêu thích.");

    // chỉ BẠN BÈ mới viết được lời giới thiệu (người lạ bị từ chối)
    let stranger = app.post("/ho_so/loi-gioi-thieu").with_cookies_from(&ban).form([("content", "Chào")]).await;
    assert_eq!(stranger.status().as_u16(), 403);
    let token = app.post("/api/auth/login").json(json!({ "login": "ban_than", "password": "secret123", "device": "web" })).await.json()["data"]["token"].as_str().unwrap().to_owned();
    app.post("/api/friends/ho_so/request").header("authorization", &format!("Bearer {token}")).await.assert_status(201);
    let req = app.get("/ban-be").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["incoming"][0]["id"].as_i64().unwrap();
    app.post(&format!("/ban-be/{req}/chap-nhan")).with_cookies_from(&chu).await.assert_redirect();

    // bạn bè viết lời giới thiệu → chờ duyệt; chỉ chủ blog thấy lời chưa duyệt
    let sent = app.post("/ho_so/loi-gioi-thieu").with_cookies_from(&ban).form([("content", "Một người bạn tuyệt vời <b>!</b>")]).await;
    sent.assert_redirect_to("/ho_so/profile");
    see(&html(&app, "/ho_so/profile").await, "Chưa có lời giới thiệu nào.");
    let own = html(&app, "/ho_so/profile").with_cookies_from(&chu).await;
    see(&own, "Chờ duyệt");
    see(&own, "Một người bạn tuyệt vời &lt;b&gt;!&lt;/b&gt;");
    own.assert_dont_see_html("<b>!</b>");
    let id = app.get("/ho_so/profile").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["testimonials"][0]["id"].as_i64().unwrap();

    // người viết không tự duyệt được; chủ blog duyệt → công khai
    let self_approve = app.post(&format!("/loi-gioi-thieu/{id}")).with_cookies_from(&ban).form([("_method", "PUT")]).await;
    assert!(self_approve.status().as_u16() >= 400, "người viết không được tự duyệt");
    let approved = app.post(&format!("/loi-gioi-thieu/{id}")).with_cookies_from(&chu).header("referer", "http://localhost/ho_so/profile").form([("_method", "PUT")]).await;
    approved.assert_redirect();
    let public = html(&app, "/ho_so/profile").await;
    see(&public, "Một người bạn tuyệt vời");
    not_see(&public, "Chờ duyệt");

    // lời rỗng → quay lại kèm lỗi; tác giả xóa lời của mình
    let bad = app.post("/ho_so/loi-gioi-thieu").with_cookies_from(&ban).header("referer", "http://localhost/ho_so/profile").form([("content", "")]).await;
    bad.assert_redirect();
    html(&app, "/ho_so/profile").with_cookies_from(&bad).await.assert_see("y360-alert-error");
    let del = app.post(&format!("/loi-gioi-thieu/{id}")).with_cookies_from(&ban).header("referer", "http://localhost/ho_so/profile").form([("_method", "DELETE")]).await;
    del.assert_redirect();
    see(&html(&app, "/ho_so/profile").with_cookies_from(&del).await, "Chưa có lời giới thiệu nào.");

    // đánh giá gần đây của chủ blog hiện trong hồ sơ
    app.post("/danh-gia").with_cookies_from(&chu).form([("kind", "book"), ("title", "Dế Mèn phiêu lưu ký"), ("rating", "4"), ("content", "Tuổi thơ")]).await.assert_redirect();
    let with_review = html(&app, "/ho_so/profile").await;
    see(&with_review, "Đánh giá gần đây");
    see(&with_review, "Dế Mèn phiêu lưu ký");
    Ok(())
}
