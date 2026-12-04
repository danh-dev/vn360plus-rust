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
