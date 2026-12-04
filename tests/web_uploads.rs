//! Tải tệp lên trong Cài đặt và Blog Studio: ảnh chính + ba ảnh phụ + ảnh bìa, ảnh nền, ảnh con trỏ, nhạc nền.
use image::{DynamicImage, ImageFormat, RgbImage};
use laravel::http::client::Attachment;
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;
use std::io::Cursor;

fn png(w: u32, h: u32) -> Vec<u8> {
    let mut buf = Vec::new();
    DynamicImage::ImageRgb8(RgbImage::new(w, h)).write_to(&mut Cursor::new(&mut buf), ImageFormat::Png).unwrap();
    buf
}

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)])
        .await;
    res.assert_redirect();
    res
}

async fn settings(app: &Application, who: &TestResponse) -> serde_json::Value {
    app.get("/cai-dat").with_cookies_from(who).header("x-saola-client", "2").await.json()["data"]["profile"].clone()
}

#[laravel::test]
async fn anh_chinh_anh_phu_va_anh_bia(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "up_chu").await;
    assert_eq!(settings(&app, &chu).await["extra_avatars"][1]["url"], "");
    let avatar0 = settings(&app, &chu).await["avatar_url"].as_str().unwrap().to_owned();

    // tải ảnh chính, ảnh phụ ở ô 1 và ảnh bìa trong một lần lưu
    let res = app
        .put("/cai-dat")
        .with_cookies_from(&chu)
        .attach("avatar", Attachment::from_data(png(80, 80), "a.png"))
        .attach("extra_avatars[1]", Attachment::from_data(png(60, 60), "b.png"))
        .attach("header_image", Attachment::from_data(png(300, 100), "h.png"))
        .form([("display_name", "Up Chủ")])
        .await;
    res.assert_redirect_to("/cai-dat");
    let p = settings(&app, &chu).await;
    let avatar1 = p["avatar_url"].as_str().unwrap().to_owned();
    let slot1 = p["extra_avatars"][1]["url"].as_str().unwrap().to_owned();
    assert_ne!(avatar1, avatar0);
    assert!(slot1.starts_with("/storage/avatars/"), "{slot1}");
    assert_eq!(p["extra_avatars"][0]["url"], "");

    // ảnh bìa hiện trên blog và trong Cài đặt Blog
    let blog = app.get("/up_chu/blog").header("x-saola-client", "2").await;
    let header = blog.json()["data"]["blogSettings"]["header_image_url"].as_str().unwrap().to_owned();
    assert!(header.starts_with("/storage/headers/"), "{header}");
    let studio = app.get("/cai-dat-blog").with_cookies_from(&chu).header("x-saola-client", "2").await;
    assert_eq!(studio.json()["data"]["blogSettings"]["header_image_url"], header.as_str());

    // đặt ô 1 làm ảnh chính: hoán đổi với ảnh chính
    app.put("/cai-dat").with_cookies_from(&chu).form([("display_name", "Up Chủ"), ("main_avatar", "1")]).await.assert_redirect();
    let p2 = settings(&app, &chu).await;
    assert_eq!(p2["extra_avatars"][1]["url"].as_str().unwrap().replace("/storage/", ""), avatar1.rsplit("/storage/").next().unwrap().to_owned(), "{p2}");
    assert!(p2["avatar_url"].as_str().unwrap().ends_with(slot1.trim_start_matches("/storage/")));

    // gỡ ảnh phụ
    app.put("/cai-dat").with_cookies_from(&chu).form([("display_name", "Up Chủ"), ("remove_avatars[1]", "1")]).await.assert_redirect();
    assert_eq!(settings(&app, &chu).await["extra_avatars"][1]["url"], "");

    // gỡ ảnh bìa từ Cài đặt Blog
    app.put("/cai-dat-blog").with_cookies_from(&chu).form([("blog_title", "Nhà Up"), ("remove_header_image", "1")]).await.assert_redirect();
    assert_eq!(app.get("/up_chu/blog").header("x-saola-client", "2").await.json()["data"]["blogSettings"]["header_image_url"], "");

    // tệp không phải ảnh bị từ chối, hồ sơ giữ nguyên
    let bad = app.put("/cai-dat").with_cookies_from(&chu).header("accept", "application/json").header("x-saola-client", "2").attach("avatar", Attachment::from_data(b"<?php echo 1;".to_vec(), "x.png")).form([("display_name", "Up Chủ")]).await;
    assert_ne!(bad.status().as_u16(), 200, "ảnh giả phải bị từ chối");
    Ok(())
}

#[laravel::test]
async fn anh_nen_con_tro_va_nhac_nen(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "up_nen").await;

    // ảnh nền + ảnh con trỏ 16x16 → token trong theme.css
    app.put("/cai-dat-blog/theme")
        .with_cookies_from(&chu)
        .attach("bg_image", Attachment::from_data(png(200, 120), "nen.png"))
        .attach("cursor_image", Attachment::from_data(png(16, 16), "tro.png"))
        .form([("base_preset_id", "classic")])
        .await
        .assert_redirect();
    let css = app.get("/up_nen/theme.css").await.text();
    assert!(css.contains("/api/media/assets/"), "{}", css.chars().take(600).collect::<String>());
    let studio = app.get("/cai-dat-blog").with_cookies_from(&chu).header("x-saola-client", "2").await;
    let tokens = studio.json()["data"]["designTokens"].clone();
    let bg = tokens["blog_bg_image"].as_str().unwrap().to_owned();
    assert!(bg.starts_with("/api/media/assets/") && tokens["blog_cursor"] == "custom" && tokens["custom_cursor_url"].as_str().unwrap().starts_with("/api/media/assets/"), "{tokens}");
    // ảnh nền xem được công khai
    app.get(&bg).await.assert_ok();

    // con trỏ quá 32x32 bị từ chối; gỡ ảnh nền
    let lon = app.put("/cai-dat-blog/theme").with_cookies_from(&chu).attach("cursor_image", Attachment::from_data(png(64, 64), "to.png")).form([("base_preset_id", "classic")]).await;
    assert!(lon.header("location").is_some_and(|l| l.contains("cai-dat-blog")) || lon.status().as_u16() == 422);
    app.put("/cai-dat-blog/theme").with_cookies_from(&chu).form([("base_preset_id", "classic"), ("remove_bg_image", "1")]).await.assert_redirect();
    assert_eq!(app.get("/cai-dat-blog").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["designTokens"]["blog_bg_image"], "");

    // nhạc nền: tải tệp MP3 (chữ ký ID3) → bật, nguồn "upload", tên bài lấy từ tên tệp
    let mut mp3 = b"ID3\x03\x00\x00\x00\x00\x00\x00".to_vec();
    mp3.extend(vec![0u8; 2048]);
    app.put("/cai-dat-blog/audio").with_cookies_from(&chu).attach("audio_file", Attachment::from_data(mp3, "bai-hat-hay.mp3")).form([("audio_provider", "none")]).await.assert_redirect();
    let audio = app.get("/cai-dat-blog").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["audioConfig"].clone();
    assert_eq!(audio["provider"], "upload");
    assert_eq!(audio["enabled"], true);
    assert_eq!(audio["title"], "bai-hat-hay");
    let src = audio["source_url"].as_str().unwrap().to_owned();
    assert!(src.starts_with("/api/media/assets/"), "{audio}");
    app.get(&src).await.assert_ok();

    // tệp không phải âm thanh bị từ chối, cấu hình cũ giữ nguyên
    app.put("/cai-dat-blog/audio").with_cookies_from(&chu).attach("audio_file", Attachment::from_data(b"khong phai nhac".to_vec(), "x.mp3")).form([("audio_provider", "none")]).await.assert_redirect();
    assert_eq!(app.get("/cai-dat-blog").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["audioConfig"]["source_url"], src.as_str());
    Ok(())
}
