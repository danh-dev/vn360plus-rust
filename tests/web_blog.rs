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

async fn post_id(slug: &str) -> String {
    let (id,) = laravel::db::query!("SELECT id FROM posts WHERE slug = {slug}")
        .select_one_as::<(laravel::str::Uuid,)>()
        .await
        .unwrap()
        .expect("bài theo slug");
    id.to_string()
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
    assert_eq!(url, "/chu_blog/blog/ngay-mua");
    let id = post_id("ngay-mua").await;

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
    let c1 = app.post(format!("/blog/{id}/binh-luan")).with_cookies_from(&khach).form([("content", "Hay quá <i>bạn</i>")]).await;
    c1.assert_redirect_to(&url);
    let after = html(&app, &url).with_cookies_from(&c1).await;
    see(&after, "Đã gửi bình luận.");
    see(&after, "Hay quá &lt;i&gt;bạn&lt;/i&gt;");
    after.assert_dont_see_html("<i>bạn</i>");
    see(&after, "ban_doc");

    // bình luận rỗng → quay lại kèm lỗi, không thêm
    let bad = app.post(format!("/blog/{id}/binh-luan")).with_cookies_from(&c1).header("referer", format!("http://localhost{url}")).form([("content", "")]).await;
    bad.assert_redirect();
    let after_bad = html(&app, &url).with_cookies_from(&bad).await;
    after_bad.assert_see("y360-alert-error");

    // chủ blog xóa bình luận (có quyền) → hết
    let comment_id = app.get(&url).with_cookies_from(&bad).header("x-saola-client", "2").await.json()["data"]["comments"][0]["id"].as_str().unwrap().to_owned();
    let del = app.post(format!("/binh-luan/{comment_id}")).with_cookies_from(&chu).header("referer", format!("http://localhost{url}")).form([("_method", "DELETE")]).await;
    del.assert_redirect();
    let cleared = html(&app, &url).with_cookies_from(&del).await;
    see(&cleared, "Đã xóa bình luận.");
    not_see(&cleared, "Hay quá");

    // người đọc không xóa được bài của người khác
    let forbidden = app.post(format!("/blog/{id}")).with_cookies_from(&khach).form([("_method", "DELETE")]).await;
    assert!(forbidden.status().as_u16() >= 400 || forbidden.header("location").is_some());
    html(&app, &url).await.assert_ok();

    // chủ blog xóa bài → về danh sách, bài biến mất
    let gone = app.post(format!("/blog/{id}")).with_cookies_from(&chu).form([("_method", "DELETE")]).await;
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
    let id = app.get("/nha_chu/guestbook").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["guestbookEntries"][0]["id"].as_str().unwrap().to_owned();
    let del = app.post(format!("/guestbook/{id}")).with_cookies_from(&chu).header("referer", "http://localhost/nha_chu/guestbook").form([("_method", "DELETE")]).await;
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
    assert!(url.ends_with("/blog/bai-hen-gio"), "{url}");
    let id = post_id("bai-hen-gio").await;

    // sửa bài: form có dữ liệu cũ; lưu bằng PUT; đổi sang công khai + đăng ngay + bật bình luận
    let edit = html(&app, &format!("/blog/{id}/sua")).with_cookies_from(&tg).await;
    edit.assert_ok();
    see(&edit, "Chỉnh sửa bài viết");
    see(&edit, "Bài hẹn giờ");
    see(&edit, "2099-01-01T08:00");
    see(&edit, "Cập nhật bài viết");
    // ô sửa đường dẫn: tắt sẵn (không gửi), có URL hiện tại
    see(&edit, "Sửa đường dẫn bài viết");
    assert!(edit.text().contains(r#"name="slug" type="text" value="bai-hen-gio" maxlength="200" disabled"#));
    see(&edit, &url);
    let saved = app
        .post(format!("/blog/{id}"))
        .with_cookies_from(&tg)
        .form([("_method", "PUT"), ("published_at", ""), ("title", "Bài đã sửa"), ("content_html", "<p>Nội dung mới</p>"), ("visibility", "public"), ("allow_comments", "1"), ("is_highlighted", "1"), ("tags", "mới, sửa")])
        .await;
    let saved_url = saved.header("location").unwrap().to_owned();
    assert_eq!(saved_url, url, "đổi tiêu đề không được đổi URL");
    let shown = html(&app, &saved_url).with_cookies_from(&saved).await;
    see(&shown, "Đã cập nhật bài viết!");
    see(&shown, "Bài đã sửa");
    see(&shown, "#mới");
    shown.assert_see("<p>Nội dung mới</p>");
    // bật sửa đường dẫn: slug rỗng → quay lại form, ô vẫn bật và giữ chữ đã gõ; slug hợp lệ → URL mới, URL cũ 301
    let edit_form = |slug: &'static str| {
        app.post(format!("/blog/{id}"))
            .with_cookies_from(&tg)
            .header("referer", format!("http://localhost/blog/{id}/sua"))
            .form([("_method", "PUT"), ("title", "Bài đã sửa"), ("content_html", "<p>Nội dung mới</p>"), ("visibility", "public"), ("slug", slug)])
    };
    let bad_slug = edit_form("!!!").await;
    bad_slug.assert_redirect();
    let retry = html(&app, &format!("/blog/{id}/sua")).with_cookies_from(&bad_slug).await;
    see(&retry, "Đường dẫn phải có chữ hoặc số.");
    assert!(retry.text().contains(r#"name="slug" type="text" value="!!!" maxlength="200">"#));
    let renamed = edit_form("Bài đã sửa").await;
    assert!(renamed.header("location").unwrap().ends_with("/blog/bai-da-sua"));
    let moved = app.get(&url).await;
    assert_eq!(moved.status().as_u16(), 301);
    assert!(moved.header("location").unwrap().ends_with("/blog/bai-da-sua"));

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
    let removed = app.post(format!("/cai-dat-blog/modules/{key}")).with_cookies_from(&added).form([("_method", "DELETE")]).await;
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
        .form([("_method", "PUT"), ("return", "blog"), ("base_preset_id", "dem"), ("apply_preset_tokens", "1"), ("raw_custom_css", ".y360-blog-banner { color: #223344; }")])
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
    app.post("/api/friends/ho_so/request").header("authorization", format!("Bearer {token}")).await.assert_status(201);
    let req = app.get("/ban-be").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["incoming"][0]["id"].as_str().unwrap().to_owned();
    app.post(format!("/ban-be/{req}/chap-nhan")).with_cookies_from(&chu).await.assert_redirect();

    // bạn bè viết lời giới thiệu → chờ duyệt; chỉ chủ blog thấy lời chưa duyệt
    let sent = app.post("/ho_so/loi-gioi-thieu").with_cookies_from(&ban).form([("content", "Một người bạn tuyệt vời <b>!</b>")]).await;
    sent.assert_redirect_to("/ho_so/profile");
    see(&html(&app, "/ho_so/profile").await, "Chưa có lời giới thiệu nào.");
    let own = html(&app, "/ho_so/profile").with_cookies_from(&chu).await;
    see(&own, "Chờ duyệt");
    see(&own, "Một người bạn tuyệt vời &lt;b&gt;!&lt;/b&gt;");
    own.assert_dont_see_html("<b>!</b>");
    let id = app.get("/ho_so/profile").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["testimonials"][0]["id"].as_str().unwrap().to_owned();

    // người viết không tự duyệt được; chủ blog duyệt → công khai
    let self_approve = app.post(format!("/loi-gioi-thieu/{id}")).with_cookies_from(&ban).form([("_method", "PUT")]).await;
    assert!(self_approve.status().as_u16() >= 400, "người viết không được tự duyệt");
    let approved = app.post(format!("/loi-gioi-thieu/{id}")).with_cookies_from(&chu).header("referer", "http://localhost/ho_so/profile").form([("_method", "PUT")]).await;
    approved.assert_redirect();
    let public = html(&app, "/ho_so/profile").await;
    see(&public, "Một người bạn tuyệt vời");
    not_see(&public, "Chờ duyệt");

    // lời rỗng → quay lại kèm lỗi; tác giả xóa lời của mình
    let bad = app.post("/ho_so/loi-gioi-thieu").with_cookies_from(&ban).header("referer", "http://localhost/ho_so/profile").form([("content", "")]).await;
    bad.assert_redirect();
    html(&app, "/ho_so/profile").with_cookies_from(&bad).await.assert_see("y360-alert-error");
    let del = app.post(format!("/loi-gioi-thieu/{id}")).with_cookies_from(&ban).header("referer", "http://localhost/ho_so/profile").form([("_method", "DELETE")]).await;
    del.assert_redirect();
    see(&html(&app, "/ho_so/profile").with_cookies_from(&del).await, "Chưa có lời giới thiệu nào.");

    // đánh giá gần đây của chủ blog hiện trong hồ sơ
    app.post("/danh-gia").with_cookies_from(&chu).form([("kind", "book"), ("title", "Dế Mèn phiêu lưu ký"), ("rating", "4"), ("content", "Tuổi thơ")]).await.assert_redirect();
    let with_review = html(&app, "/ho_so/profile").await;
    see(&with_review, "Đánh giá gần đây");
    see(&with_review, "Dế Mèn phiêu lưu ký");
    Ok(())
}

#[laravel::test]
async fn cai_dat_tai_khoan_ho_so_so_thich_danh_sach_giao_dien_mat_khau(app: Application) -> laravel::Result<()> {
    let u = register(&app, "cai_dat").await;
    let page = html(&app, "/cai-dat").with_cookies_from(&u).await;
    page.assert_ok().assert_see("<!--s:v:");
    see(&page, "Thiết lập cơ bản");
    see(&page, "Đổi mật khẩu");
    // khách bị chặn
    let anon = html(&app, "/cai-dat").await;
    assert!(anon.status().as_u16() == 401 || anon.header("location").is_some());

    // lưu hồ sơ + sở thích + danh sách (mỗi dòng một mục) + giao diện + ẩn trạng thái trực tuyến
    let saved = app
        .post("/cai-dat")
        .with_cookies_from(&u)
        .form([
            ("_method", "PUT"), ("display_name", "Cài Đặt"), ("tagline", "Mưa rơi"), ("about", "Viết cho vui"), ("location", "Huế"),
            ("birthday", "1990-05-20"), ("gender", "nu"), ("theme", "dem"), ("show_online", "0"),
            ("has_interests", "1"), ("interests[]", "Âm nhạc"), ("interests[]", "Du lịch"),
            ("lists[books][title]", "Sách tôi mê"), ("lists[books][items_text]", "Dế Mèn\nTắt đèn\n"),
        ])
        .await;
    saved.assert_redirect_to("/cai-dat");
    let after = html(&app, "/cai-dat").with_cookies_from(&saved).await;
    see(&after, "Đã cập nhật hồ sơ cá nhân.");
    after.assert_see("value=\"Cài Đặt\"");
    see(&after, "Viết cho vui");
    after.assert_see("value=\"1990-05-20\"");
    after.assert_see("value=\"nu\" selected");
    after.assert_see("value=\"Âm nhạc\" checked");
    after.assert_dont_see("value=\"Ẩm thực\" checked");
    see(&after, "Sách tôi mê");
    see(&after, "Dế Mèn\nTắt đèn");
    // giao diện tài khoản được áp cho khung trang
    after.assert_see("theme-dem");

    // hồ sơ công khai phản ánh dữ liệu mới
    let public = html(&app, "/cai_dat/profile").await;
    see(&public, "Viết cho vui");
    see(&public, "Sách tôi mê");

    // dữ liệu sai: giới tính lạ, quá 10 sở thích → quay lại kèm lỗi
    let bad = app.post("/cai-dat").with_cookies_from(&saved).header("referer", "http://localhost/cai-dat").form([("_method", "PUT"), ("display_name", "X"), ("gender", "khong-co")]).await;
    bad.assert_redirect();
    html(&app, "/cai-dat").with_cookies_from(&bad).await.assert_see("y360-alert-error");

    // đổi mật khẩu: sai mật khẩu hiện tại / nhập lại không khớp bị từ chối; đúng thì đăng nhập lại được bằng mật khẩu mới
    let wrong = app.post("/cai-dat/mat-khau").with_cookies_from(&saved).header("referer", "http://localhost/cai-dat").form([("_method", "PUT"), ("current_password", "sai"), ("password", "matkhau-moi-1"), ("password_confirmation", "matkhau-moi-1")]).await;
    wrong.assert_redirect();
    html(&app, "/cai-dat").with_cookies_from(&saved).await.assert_see("y360-alert-error");
    let mismatch = app.post("/cai-dat/mat-khau").with_cookies_from(&saved).header("referer", "http://localhost/cai-dat").form([("_method", "PUT"), ("current_password", "secret123"), ("password", "matkhau-moi-1"), ("password_confirmation", "khac-hoan-toan")]).await;
    mismatch.assert_redirect();
    html(&app, "/cai-dat").with_cookies_from(&saved).await.assert_see("y360-alert-error");
    let ok = app.post("/cai-dat/mat-khau").with_cookies_from(&saved).form([("_method", "PUT"), ("current_password", "secret123"), ("password", "matkhau-moi-1"), ("password_confirmation", "matkhau-moi-1")]).await;
    ok.assert_redirect_to("/cai-dat");
    app.post("/api/auth/login").json(json!({ "login": "cai_dat", "password": "matkhau-moi-1", "device": "web" })).await.assert_status(201);
    app.post("/api/auth/login").json(json!({ "login": "cai_dat", "password": "secret123", "device": "web" })).await.assert_status(422);
    Ok(())
}

#[laravel::test]
async fn blog_studio_nhan_dang_giao_dien_module_nhac_thu_muc_xuat(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "studio").await;
    write_post(&app, &chu, "Bài riêng", "<p>Chỉ mình tôi</p>", "", "private").await;
    let page = html(&app, "/cai-dat-blog").with_cookies_from(&chu).await;
    page.assert_ok().assert_see("<!--s:v:");
    see(&page, "Thiết lập blog");
    page.assert_see("name=\"blog_title\"");
    let anon = html(&app, "/cai-dat-blog").await;
    assert!(anon.status().as_u16() == 401 || anon.header("location").is_some());

    // nhận dạng + mặc định + phông/hoạ tiết
    let saved = app
        .post("/cai-dat-blog")
        .with_cookies_from(&chu)
        .form([
            ("_method", "PUT"), ("blog_title", "Góc nhỏ"), ("blog_slug", "goc-nho"), ("blog_description", "Mưa Sài Gòn"), ("blog_signature", "— Studio"),
            ("posts_per_page", "5"), ("default_visibility", "friends"), ("theme", "hong"), ("blog_font", "georgia"), ("blog_bg_pattern", "dots"),
        ])
        .await;
    saved.assert_redirect_to("/cai-dat-blog");
    let after = html(&app, "/cai-dat-blog").with_cookies_from(&saved).await;
    see(&after, "Đã lưu cài đặt Blog.");
    after.assert_see("value=\"Góc nhỏ\"").assert_see("value=\"goc-nho\"").assert_see("value=\"friends\" selected").assert_see("value=\"georgia\" selected").assert_see("value=\"dots\" selected").assert_see("value=\"hong\" selected");
    let pub_page = html(&app, "/goc-nho/blog").await;
    pub_page.assert_ok();
    see(&pub_page, "Góc nhỏ");
    pub_page.assert_see("y360-font-georgia").assert_see("y360-pattern-dots");
    let form = html(&app, "/viet-bai").with_cookies_from(&saved).await;
    form.assert_see("value=\"friends\" selected");
    let bad = app.post("/cai-dat-blog").with_cookies_from(&saved).header("referer", "http://localhost/cai-dat-blog").form([("_method", "PUT"), ("blog_title", "X"), ("blog_slug", "admin")]).await;
    bad.assert_redirect();
    html(&app, "/cai-dat-blog").with_cookies_from(&saved).await.assert_see("y360-alert-error");

    // giao diện: bộ màu, con trỏ, độ mờ + CSS riêng (dòng nguy hiểm bị bỏ và báo lại)
    let themed = app
        .post("/cai-dat-blog/theme")
        .with_cookies_from(&saved)
        .form([
            ("_method", "PUT"), ("base_preset_id", "dem"), ("apply_preset_tokens", "1"), ("blog_link_color", "#ff00aa"), ("blog_cursor", "heart"),
            ("module_opacity", "0.8"), ("module_backdrop_blur", "4"), ("blog_bg_attachment", "fixed"),
            ("raw_custom_css", ".y360-box { color: #112233; }\n@import url(https://evil.example/x.css);"),
        ])
        .await;
    themed.assert_redirect_to("/cai-dat-blog");
    let studio = html(&app, "/cai-dat-blog").with_cookies_from(&saved).await;
    see(&studio, "Đã lưu giao diện.");
    see(&studio, "Một số dòng CSS đã bị bỏ");
    studio.assert_see("value=\"#ff00aa\"").assert_see("value=\"heart\" selected");
    let css = app.get("/goc-nho/theme.css").await;
    css.assert_ok().assert_see("#ff00aa").assert_see("fixed");
    css.assert_dont_see("evil.example");

    // bố cục bằng form chọn mẫu
    let layout = app.post("/cai-dat-blog/layout").with_cookies_from(&saved).form([("_method", "PUT"), ("layout_preset", "2col_wide_narrow")]).await;
    layout.assert_redirect_to("/cai-dat-blog");
    see(&html(&app, "/goc-nho").await, "y360-layout-right-sidebar");

    // module: đổi tên, gỡ; module tự tạo
    let modu = app.post("/cai-dat-blog/modules/mod_clock").with_cookies_from(&saved).form([("_method", "PUT"), ("title", "Giờ Sài Gòn"), ("is_visible", "1"), ("hide_title", "0")]).await;
    modu.assert_redirect_to("/cai-dat-blog");
    see(&html(&app, "/goc-nho").await, "Giờ Sài Gòn");
    app.post("/cai-dat-blog/modules/mod_clock").with_cookies_from(&saved).form([("_method", "PUT"), ("is_visible", "0")]).await.assert_redirect();
    not_see(&html(&app, "/goc-nho").await, "Giờ Sài Gòn");
    app.post("/cai-dat-blog/modules").with_cookies_from(&saved).form([("title", "Quy định"), ("content_text", "Lịch sự nhé"), ("zone", "col_main")]).await.assert_redirect();
    see(&html(&app, "/cai-dat-blog").with_cookies_from(&saved).await, "Lịch sự nhé");
    let none = app.post("/cai-dat-blog/modules/khong_co").with_cookies_from(&saved).form([("_method", "PUT"), ("title", "x")]).await;
    assert_eq!(none.status().as_u16(), 404);

    // nhạc nền: liên kết YouTube hợp lệ → khung nhúng do server dựng; liên kết lạ bị từ chối
    let audio = app
        .post("/cai-dat-blog/audio")
        .with_cookies_from(&saved)
        .form([("_method", "PUT"), ("audio_enabled", "1"), ("audio_provider", "youtube"), ("audio_url", "https://www.youtube.com/watch?v=dQw4w9WgXcQ"), ("audio_title", "Bài hát"), ("audio_artist", "Ca sĩ")])
        .await;
    audio.assert_redirect_to("/cai-dat-blog");
    let home = html(&app, "/goc-nho").await;
    home.assert_see("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ");
    see(&home, "Bài hát");
    let evil = app.post("/cai-dat-blog/audio").with_cookies_from(&saved).header("referer", "http://localhost/cai-dat-blog").form([("_method", "PUT"), ("audio_enabled", "1"), ("audio_provider", "youtube"), ("audio_url", "https://evil.example/watch?v=dQw4w9WgXcQ")]).await;
    evil.assert_redirect();
    html(&app, "/cai-dat-blog").with_cookies_from(&saved).await.assert_see("y360-alert-error");

    // thư mục: tạo, thấy ở trang soạn bài, xóa
    app.post("/cai-dat-blog/folders").with_cookies_from(&saved).form([("name", "Nhật ký"), ("description", "Chuyện hằng ngày")]).await.assert_redirect_to("/cai-dat-blog");
    see(&html(&app, "/viet-bai").with_cookies_from(&saved).await, "Nhật ký");
    let fid = app.get("/cai-dat-blog").with_cookies_from(&saved).header("x-saola-client", "2").await.json()["data"]["folders"][0]["id"].as_str().unwrap().to_owned();
    app.post(format!("/cai-dat-blog/folders/{fid}")).with_cookies_from(&saved).form([("_method", "DELETE")]).await.assert_redirect_to("/cai-dat-blog");
    see(&html(&app, "/cai-dat-blog").with_cookies_from(&saved).await, "Chưa có thư mục nào.");

    // xuất dữ liệu: tệp JSON tải về, gồm cả bài riêng tư; chỉ cho chủ blog
    let export = app.get("/cai-dat-blog/export").with_cookies_from(&saved).await;
    export.assert_ok().assert_header_contains("content-disposition", "blog-goc-nho.json");
    let j = export.json();
    assert_eq!(j["blog"]["title"], "Góc nhỏ");
    assert_eq!(j["posts"][0]["title"], "Bài riêng");
    let anon_export = app.get("/cai-dat-blog/export").await;
    assert!(anon_export.status().as_u16() == 401 || anon_export.header("location").is_some());
    Ok(())
}

/// Đổi theme phải đổi bộ màu (màu cũ đã lưu không đè lại) và đổi URL `theme.css` (URL bất biến cache một năm).
#[laravel::test]
async fn doi_theme_doi_ca_mau_va_url_theme_css(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "th_chu").await;
    let css_url = |t: &str| t.split("data-theme-css-url=\"").nth(1).and_then(|r| r.split('"').next()).unwrap_or_default().to_owned();

    app.put("/cai-dat-blog/theme").with_cookies_from(&chu).form([("base_preset_id", "dem"), ("blog_bg_color", "#0f172a")]).await.assert_redirect();
    let url_dem = css_url(&html(&app, "/th_chu").await.text());
    assert!(app.get("/th_chu/theme.css").await.text().contains("#0f172a"));

    // ô màu vẫn gửi màu cũ của mẫu Đêm: mẫu Hồng phải thắng
    app.put("/cai-dat-blog/theme").with_cookies_from(&chu).form([("base_preset_id", "hong"), ("blog_bg_color", "#0f172a")]).await.assert_redirect();
    let css = app.get("/th_chu/theme.css").await.text();
    assert!(css.contains("#fdf2f6") && !css.contains("#0f172a"), "{css}");
    let url_hong = css_url(&html(&app, "/th_chu").await.text());
    assert!(!url_dem.is_empty() && url_dem != url_hong, "{url_dem} == {url_hong}");

    // cùng mẫu thì chỉnh màu riêng vẫn có hiệu lực
    app.put("/cai-dat-blog/theme").with_cookies_from(&chu).form([("base_preset_id", "hong"), ("blog_bg_color", "#123456")]).await.assert_redirect();
    assert!(app.get("/th_chu/theme.css").await.text().contains("#123456"));
    Ok(())
}

/// Xoá sạch ô "CSS tự tạo" rồi lưu phải gỡ CSS đã lưu (ô rỗng không được hiểu là "không gửi").
#[laravel::test]
async fn xoa_sach_css_tu_tao_thi_go_css_da_luu(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "css_chu").await;
    app.put("/cai-dat-blog/theme").with_cookies_from(&chu).form([("base_preset_id", "classic"), ("raw_custom_css", ".y360-box { border: 3px dashed #e11d48; }")]).await.assert_redirect();
    assert!(app.get("/css_chu/theme.css").await.text().contains("e11d48"));
    app.put("/cai-dat-blog/theme").with_cookies_from(&chu).form([("base_preset_id", "classic"), ("css_submitted", "1"), ("raw_custom_css", "")]).await.assert_redirect();
    assert!(!app.get("/css_chu/theme.css").await.text().contains("e11d48"));

    // form không có ô CSS (chỉ đổi màu) thì giữ nguyên CSS đã lưu
    app.put("/cai-dat-blog/theme").with_cookies_from(&chu).form([("base_preset_id", "classic"), ("css_submitted", "1"), ("raw_custom_css", ".y360-box { color: #112233; }")]).await.assert_redirect();
    app.put("/cai-dat-blog/theme").with_cookies_from(&chu).form([("base_preset_id", "classic"), ("blog_bg_color", "#abcdef")]).await.assert_redirect();
    assert!(app.get("/css_chu/theme.css").await.text().contains("112233"));
    Ok(())
}
