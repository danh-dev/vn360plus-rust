//! Kho giao diện: danh sách mẫu, xem thử mẫu và CSS nháp trên blog thật mà không ghi gì vào blog.
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)])
        .await;
    res.assert_redirect();
    res
}

#[laravel::test]
async fn kho_giao_dien_xem_thu_mau_va_css_nhap(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "kg_chu").await;

    // khách xem kho: 12 mẫu có tên/mô tả/màu, chưa có blog để thử
    let khach = app.get("/kho-giao-dien").header("x-saola-client", "2").await;
    khach.assert_json_path("view", "web.modules.blog-portal.gallery").assert_json_count_at("data.themes", 12).assert_json_path("data.hasBlog", false);
    let t0 = khach.json()["data"]["themes"][0].clone();
    assert!(!t0["name"].as_str().unwrap().is_empty() && !t0["desc"].as_str().unwrap().is_empty() && t0["bg"].as_str().unwrap().starts_with('#'), "{t0}");
    assert!(t0["css"].as_str().unwrap().contains("body"));
    assert_eq!(t0["mine_url"], "");
    let html = app.get("/kho-giao-dien").header("accept", "text/html").await;
    html.assert_ok();
    assert!(html.text().contains("data-server-rendered=\"true\"") && html.text().contains("Kho giao diện blog"));

    // thành viên: nút "Thử trên blog của tôi" trỏ tới blog của họ ở chế độ xem thử
    let toi = app.get("/kho-giao-dien").with_cookies_from(&chu).header("x-saola-client", "2").await;
    toi.assert_json_path("data.hasBlog", true);
    let slug = toi.json()["data"]["themes"][0]["slug"].as_str().unwrap().to_owned();
    let mine = toi.json()["data"]["themes"][0]["mine_url"].as_str().unwrap().to_owned();
    assert_eq!(mine, format!("/kg_chu?mode=preview&theme={slug}"));

    // trang blog ở chế độ xem thử: thanh xem thử + css_url riêng; trang thường không có
    let thu = app.get(&mine).header("x-saola-client", "2").await;
    thu.assert_json_path("data.pageTheme", "classic");
    assert_eq!(thu.json()["data"]["preview"]["name"], t0["name"]);
    assert!(thu.json()["data"]["blog"]["css_url"].as_str().unwrap().contains(&format!("mode=preview&theme={slug}")));
    let thuong = app.get("/kg_chu").header("x-saola-client", "2").await;
    assert_eq!(thuong.json()["data"]["preview"], serde_json::json!({}));
    let ht = app.get(&mine).header("accept", "text/html").await;
    assert!(ht.text().contains("Đang xem thử"));

    // theme.css xem thử mang CSS của mẫu, không cache; theme.css thường thì không
    let css = app.get(&format!("/kg_chu/theme.css?mode=preview&theme={slug}")).await;
    css.assert_ok().assert_header("cache-control", "private, no-store");
    assert!(css.text().contains("#yblogtitle"), "{}", css.text().chars().take(300).collect::<String>());
    // mã lạ: bỏ qua, trả CSS thường
    let la = app.get("/kg_chu/theme.css?mode=preview&theme=khong-co").await;
    la.assert_ok();
    assert_ne!(la.header("cache-control"), Some("private, no-store"));

    // CSS nháp: cần đăng nhập, lưu session, mở blog ở chế độ xem thử; CSS nguy hiểm bị lọc
    app.post("/kho-giao-dien/xem-thu").header("accept", "application/json").form([("css", "body{color:red}")]).await.assert_unauthorized();
    app.post("/kho-giao-dien/xem-thu").with_cookies_from(&chu).header("accept", "application/json").form([("css", "  ")]).await.assert_status(422);
    let nhap = app.post("/kho-giao-dien/xem-thu").with_cookies_from(&chu).form([("css", "body{color:#123456} .x{background:url(javascript:alert(1))}")]).await;
    nhap.assert_redirect();
    let to = nhap.header("location").unwrap().to_owned();
    assert!(to.contains("/kg_chu?mode=preview&theme=draft&t="), "{to}");
    let ban_nhap = app.get(&to).with_cookies_from(&nhap).header("x-saola-client", "2").await;
    assert_eq!(ban_nhap.json()["data"]["preview"]["name"], "CSS của bạn");
    let css_nhap = app.get("/kg_chu/theme.css?mode=preview&theme=draft").with_cookies_from(&nhap).await;
    assert!(css_nhap.text().contains("#123456") && !css_nhap.text().contains("javascript:"));
    // người khác không thấy bản nháp của tôi (session riêng) → CSS thường
    let nguoi_khac = app.get("/kg_chu/theme.css?mode=preview&theme=draft").await;
    assert!(!nguoi_khac.text().contains("#123456"));
    // xem thử không ghi vào blog: CSS thường vẫn không có màu nháp
    assert!(!app.get("/kg_chu/theme.css").await.text().contains("#123456"));
    Ok(())
}
