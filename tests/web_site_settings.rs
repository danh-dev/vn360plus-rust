//! `__site` thật: tên website, SEO và thông tin công khai đọc từ cài đặt quản trị (nhóm general/seo/branding/...), mặc định khi chưa lưu.
use laravel::testing::prelude::*;
use saola_admin::settings::{SettingsPatch, SettingsRegistry, SettingsStore};
use serde_json::json;

async fn save(group: &str, patch: serde_json::Value) -> laravel::Result<()> {
    let registry = laravel::resolve::<SettingsRegistry>().await?;
    let store = laravel::resolve::<SettingsStore>().await?;
    let group = registry.get(group).expect("nhóm đã đăng ký");
    let revision = store.read(group).await.map_err(|e| laravel::Error::msg(e.to_string()))?.revision;
    let patch: SettingsPatch = serde_json::from_value(patch).expect("patch hợp lệ");
    store.update(group, revision, patch).await.map_err(|e| laravel::Error::msg(e.to_string()))?;
    Ok(())
}

#[laravel::test]
async fn site_mac_dinh_roi_doi_theo_cai_dat(app: Application) -> laravel::Result<()> {
    // chưa lưu gì: tên website = tên ứng dụng, các khoá công khai đều có mặt (view đọc __site['seo']['og_image_url']… không lỗi)
    let truoc = app.get("/gioi-thieu").header("accept", "text/html").await;
    truoc.assert_ok();
    assert!(truoc.text().contains("data-server-rendered=\"true\""));
    let boot = truoc.text();
    assert!(boot.contains("Giới thiệu — "), "{}", boot.chars().take(800).collect::<String>());

    app.scope(async || {
        save("general", json!({ "localized": { "vi": { "website_name": "Nhà Sao Mới & Bạn" } } })).await?;
        save("seo", json!({
            "localized": { "vi": { "meta_title": "Trang chủ Nhà Sao", "meta_description": "Mô tả SEO của trang chủ" } },
            "values": { "og_image_url": "/static/saola/decor/bia-neon.svg" }
        }))
        .await
    })
    .await?;

    // tên website đổi ở tiêu đề mọi trang (thoát ký tự), __site có trong dữ liệu khởi động của client
    let sau = app.get("/gioi-thieu").header("accept", "text/html").await;
    assert!(sau.text().contains("Giới thiệu — Nhà Sao Mới &amp; Bạn"), "{}", sau.text().chars().take(900).collect::<String>());
    assert!(sau.text().contains("data-server-rendered=\"true\""));

    // trang chủ của khách lấy tiêu đề + mô tả ở nhóm SEO
    let home = app.get("/").header("x-saola-client", "2").await;
    home.assert_json_path("data.metaTitle", "Trang chủ Nhà Sao").assert_json_path("data.metaDescription", "Mô tả SEO của trang chủ");
    let home_html = app.get("/").header("accept", "text/html").await;
    assert!(home_html.text().contains("Trang chủ Nhà Sao") && home_html.text().contains("Mô tả SEO của trang chủ"));

    // RSS và các nơi khác dùng cùng tên website
    let me = app
        .post("/dang-ky")
        .form([("username", "st_chu"), ("email", "st_chu@example.com"), ("password", "secret123"), ("display_name", "st")])
        .await;
    me.assert_redirect();
    assert!(app.get("/st_chu/rss").await.text().contains("Nhà Sao Mới &amp; Bạn"));
    Ok(())
}

#[laravel::test]
async fn ma_nhung_in_ra_trang_web_nhung_khong_lo_cho_client(app: Application) -> laravel::Result<()> {
    let truoc = app.get("/gioi-thieu").header("accept", "text/html").await;
    truoc.assert_ok().assert_dont_see("ma-nhung-");

    app.scope(async || {
        save("embed-code", json!({ "values": {
            "head": "<script>window.maNhungHead=1</script>",
            "top": "<noscript>ma-nhung-top</noscript>",
            "bottom": "<div id=\"ma-nhung-bottom\"></div>"
        } }))
        .await
    })
    .await?;

    let sau = app.get("/gioi-thieu").header("accept", "text/html").await;
    let html = sau.text();
    let head = &html[..html.find("</head>").expect("có </head>")];
    assert!(head.contains("<script>window.maNhungHead=1</script>"), "{head}");
    let body = &html[html.find("<body").unwrap()..];
    assert!(body.trim_start().contains("<noscript>ma-nhung-top</noscript>"));
    let bottom = body.find("<div id=\"ma-nhung-bottom\"></div>").expect("có mã nhúng cuối trang");
    assert!(bottom > body.find("saola-initial-envelope").unwrap(), "mã nhúng bottom phải nằm sau dữ liệu khởi động");
    // in nguyên văn vào HTML nhưng không gửi kèm dữ liệu khởi động (`__site`) của client
    let boot = &html[html.find("window.APP_CONFIGS").unwrap()..];
    let boot = &boot[..boot.find("</script>").unwrap()];
    assert!(!boot.contains("maNhung") && !boot.contains("ma-nhung"), "mã nhúng lọt vào APP_CONFIGS");
    Ok(())
}

#[laravel::test]
async fn pwa_tat_thi_404_bat_thi_co_manifest_va_service_worker(app: Application) -> laravel::Result<()> {
    app.get("/manifest.webmanifest").await.assert_not_found();
    app.get("/sw.js").await.assert_not_found();
    app.get("/gioi-thieu").header("accept", "text/html").await.assert_dont_see("rel=\"manifest\"");

    app.scope(async || {
        save("general", json!({ "localized": { "vi": { "website_name": "VN360 Plus" } } })).await?;
        save("pwa", json!({ "values": {
            "enabled": true, "theme_color": "#7b2cbf", "background_color": "#zzzzzz",
            "icon_192_url": "/static/icon-192.png", "icon_maskable_url": "//evil.example/x.png"
        } }))
        .await
    })
    .await?;

    let m = app.get("/manifest.webmanifest").await;
    m.assert_ok().assert_header("content-type", "application/manifest+json");
    let m = m.json();
    assert_eq!(m["name"], "VN360 Plus"); // rơi về tên website
    assert_eq!(m["theme_color"], "#7b2cbf");
    assert_eq!(m["background_color"], "#ffffff"); // màu sai → mặc định
    assert_eq!(m["start_url"], "/");
    let icons = m["icons"].as_array().unwrap();
    assert_eq!(icons.len(), 2, "192 + 512 (mượn 192); maskable `//…` bị bỏ: {icons:?}");
    assert_eq!(icons[1]["sizes"], "512x512");

    app.get("/sw.js").await.assert_ok().assert_header("service-worker-allowed", "/").assert_see("skipWaiting");
    app.get("/gioi-thieu").header("accept", "text/html").await
        .assert_see("<link rel=\"manifest\" href=\"/manifest.webmanifest\">")
        .assert_see("<meta name=\"theme-color\" content=\"#7b2cbf\">");
    Ok(())
}
