//! Album ảnh bằng view .sao gốc: tải ảnh, trang ảnh + bình luận, quyền xem theo album, quản lý album.
use image::{DynamicImage, ImageFormat, RgbImage};
use laravel::http::client::Attachment;
use laravel::testing::prelude::*;
use laravel::testing::{TestRequest, TestResponse};
use std::io::Cursor;

fn png() -> Vec<u8> {
    let mut buf = Vec::new();
    DynamicImage::ImageRgb8(RgbImage::new(64, 48)).write_to(&mut Cursor::new(&mut buf), ImageFormat::Png).unwrap();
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

fn html(app: &Application, path: &str) -> TestRequest {
    app.get(path).header("accept", "text/html")
}

fn plain(res: &TestResponse) -> String {
    let t = res.text();
    let (mut out, mut rest) = (String::new(), t.as_str());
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

#[laravel::test]
async fn tai_anh_xem_album_binh_luan_va_quyen_xem(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "anh_chu").await;
    let khach = register(&app, "anh_khach").await;

    // chủ blog tải 1 ảnh vào album mới "Đà Lạt" → album được tạo, chuyển về trang album đó
    let up = app
        .post("/cai-dat-blog/album")
        .with_cookies_from(&chu)
        .attach("photos[]", Attachment::from_data(png(), "a.png"))
        .form([("album", "Đà Lạt"), ("caption", "Sương sớm")])
        .await;
    up.assert_redirect();
    let to = up.header("location").unwrap().to_owned();
    assert!(to.starts_with("/anh_chu/album?album="), "{to}");
    let album_slug = to.split("album=").nth(1).unwrap().to_owned();

    // người lạ thấy ảnh ở trang album do server render
    let trang = html(&app, "/anh_chu/album").await;
    trang.assert_ok();
    assert!(plain(&trang).contains("Đà Lạt"), "{}", plain(&trang).chars().take(1500).collect::<String>());
    let envelope = app.get("/anh_chu/album").header("x-saola-client", "2").await;
    envelope.assert_json_path("view", "web.modules.media.album").assert_json_count_at("data.photos", 1);
    let photo_url = envelope.json()["data"]["photos"][0]["page_url"].as_str().unwrap().to_owned();
    let photo_id = envelope.json()["data"]["photos"][0]["id"].as_str().unwrap().to_owned();

    // trang blog cá nhân trỏ ảnh về /{username}/album/{photo_id}, còn /{username}/album/{slug} chuyển sang ?album={slug}
    let portal = app.get("/anh_chu").header("x-saola-client", "2").await;
    let portal_photo_url = portal.json()["data"]["photos"][0]["page_url"].as_str().unwrap().to_owned();
    assert_eq!(portal_photo_url, format!("/anh_chu/album/{photo_id}"));
    app.get(format!("/anh_chu/album/{album_slug}")).await.assert_redirect_to(&to);
    html(&app, "/anh_chu/album/khong-ton-tai").await.assert_not_found();

    // trang ảnh + bình luận của khách
    html(&app, &photo_url).await.assert_ok();
    app.post(format!("/anh_chu/album/{photo_id}/binh-luan"))
        .with_cookies_from(&khach)
        .form([("content", "Ảnh đẹp quá <b>x</b>")])
        .await
        .assert_redirect();
    let sau = html(&app, &photo_url).await;
    let p = plain(&sau);
    assert!(p.contains("Ảnh đẹp quá"), "{p}");
    assert!(!p.contains("<b>x</b>"));
    // khách vừa bình luận được xoá lời bình của mình
    let env = app.get(&photo_url).with_cookies_from(&khach).header("x-saola-client", "2").await;
    assert_eq!(env.json()["data"]["photoComments"][0]["can_delete"], true);

    // chủ đổi album sang riêng tư → người lạ không còn thấy ảnh, trang ảnh 404
    app.put("/cai-dat-blog/album-quyen")
        .with_cookies_from(&chu)
        .form([("album", "Đà Lạt"), ("visibility", "private")])
        .await
        .assert_redirect();
    let an = app.get("/anh_chu/album").header("x-saola-client", "2").await;
    an.assert_json_count_at("data.photos", 0);
    app.get(&photo_url).header("accept", "text/html").await.assert_not_found();
    html(&app, &format!("/anh_chu/album/{album_slug}")).await.assert_not_found();
    // chủ vẫn thấy
    app.get("/anh_chu/album").with_cookies_from(&chu).header("x-saola-client", "2").await.assert_json_count_at("data.photos", 1);
    app.get(format!("/anh_chu/album/{album_slug}")).with_cookies_from(&chu).await.assert_redirect_to(&to);

    // người lạ không được tải ảnh lên / quản lý album
    app.get("/cai-dat-blog/quan-ly-album").header("accept", "application/json").await.assert_unauthorized();
    Ok(())
}

#[laravel::test]
async fn quan_ly_album_them_sua_xoa(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "qla_chu").await;
    app.post("/cai-dat-blog/quan-ly-album").with_cookies_from(&chu).form([("name", "Du lịch hè"), ("category", "Du lịch")]).await.assert_redirect();
    let trang = app.get("/cai-dat-blog/quan-ly-album").with_cookies_from(&chu).header("x-saola-client", "2").await;
    trang.assert_json_path("view", "web.modules.media.album-manage").assert_json_count_at("data.albums", 1).assert_json_path("data.albums.0.category", "Du lịch");

    app.put("/cai-dat-blog/quan-ly-album")
        .with_cookies_from(&chu)
        .form([("album", "Du lịch hè"), ("name", "Hè 2026"), ("category", "Gia đình"), ("visibility", "friends"), ("position", "3")])
        .await
        .assert_redirect();
    let sua = app.get("/cai-dat-blog/quan-ly-album").with_cookies_from(&chu).header("x-saola-client", "2").await;
    sua.assert_json_path("data.albums.0.name", "Hè 2026").assert_json_path("data.albums.0.visibility", "friends").assert_json_path("data.albums.0.position", 3);

    // trang hiển thị SSR
    let h = html(&app, "/cai-dat-blog/quan-ly-album").with_cookies_from(&chu).await;
    assert!(plain(&h).contains("Hè 2026"));

    app.delete("/cai-dat-blog/quan-ly-album").with_cookies_from(&chu).form([("album", "Hè 2026")]).await.assert_redirect();
    app.get("/cai-dat-blog/quan-ly-album").with_cookies_from(&chu).header("x-saola-client", "2").await.assert_json_count_at("data.albums", 0);
    Ok(())
}

#[laravel::test]
async fn trinh_soan_bai_tai_anh_tra_json_de_chen(app: Application) -> laravel::Result<()> {
    // khách: phải đăng nhập
    app.post("/cai-dat-blog/media").header("accept", "application/json").attach("file", Attachment::from_data(png(), "x.png")).await.assert_unauthorized();

    let chu = register(&app, "soan_anh").await;
    let up = app
        .post("/cai-dat-blog/media")
        .with_cookies_from(&chu)
        .header("accept", "application/json")
        .attach("file", Attachment::from_data(png(), "khoi.png"))
        .form([("kind", "image")])
        .await;
    up.assert_created().assert_json_path("ok", true).assert_json_path("width", 64).assert_json_path("height", 48);
    let url = up.json()["url"].as_str().unwrap().to_owned();
    assert!(!url.is_empty());

    // sau nginx (HTTPS): URL ảnh chèn vào bài phải là https, không thì trình duyệt chặn nội dung hỗn hợp
    let qua_proxy = app
        .post("/cai-dat-blog/media")
        .with_cookies_from(&chu)
        .header("accept", "application/json")
        .header("x-forwarded-proto", "https")
        .header("x-forwarded-for", "203.0.113.7")
        .attach("file", Attachment::from_data(png(), "https.png"))
        .await;
    let https_url = qua_proxy.assert_created().json()["url"].as_str().unwrap().to_owned();
    assert!(https_url.starts_with("https://"), "{https_url}");

    // không phải ảnh → 422 kèm `errors` để trình soạn báo lỗi
    let bad = app
        .post("/cai-dat-blog/media")
        .with_cookies_from(&chu)
        .header("accept", "application/json")
        .attach("file", Attachment::from_data(b"khong phai anh".to_vec(), "x.png"))
        .await;
    bad.assert_unprocessable();
    assert!(bad.json()["errors"].is_object(), "{}", bad.text());
    Ok(())
}
