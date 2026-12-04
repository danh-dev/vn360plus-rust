use std::io::Cursor;

use app::modules::media::models::MediaAsset;
use image::{DynamicImage, ImageFormat, RgbImage};
use laravel::http::client::Attachment;
use laravel::storage;
use laravel::testing::prelude::*;
use serde_json::{Value, json};

async fn register_user(app: &Application, username: &str, email: &str) -> (String, String) {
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
    let body = res.json();
    (
        body["data"]["token"].as_str().unwrap().to_owned(),
        body["data"]["user"]["id"].as_str().unwrap().to_owned(),
    )
}

async fn make_friends(app: &Application, token_a: &str, username_b: &str, token_b: &str) {
    let req = app
        .post(&format!("/api/friends/{username_b}/request"))
        .header("authorization", &format!("Bearer {token_a}"))
        .await;
    req.assert_created();
    let friendship_id = req.json()["data"]["id"].as_str().unwrap().to_owned();

    app.post(&format!("/api/friends/requests/{friendship_id}/accept"))
        .header("authorization", &format!("Bearer {token_b}"))
        .await
        .assert_ok();
}

fn make_jpeg_bytes(width: u32, height: u32) -> Vec<u8> {
    let img = DynamicImage::ImageRgb8(RgbImage::new(width, height));
    let mut buf = Vec::new();
    img.write_to(&mut Cursor::new(&mut buf), ImageFormat::Jpeg)
        .expect("encode synthetic jpeg");
    buf
}

fn make_png_bytes(width: u32, height: u32) -> Vec<u8> {
    let img = DynamicImage::ImageRgb8(RgbImage::new(width, height));
    let mut buf = Vec::new();
    img.write_to(&mut Cursor::new(&mut buf), ImageFormat::Png)
        .expect("encode synthetic png");
    buf
}

#[laravel::test]
async fn album_crud_visibility_circles_and_blocks(app: Application) -> laravel::Result<()> {
    let (owner_token, owner_id) = register_user(&app, "linh", "linh@example.com").await;
    let (friend_token, _friend_id) = register_user(&app, "khanh", "khanh@example.com").await;
    let (stranger_token, _stranger_id) = register_user(&app, "khach", "khach@example.com").await;

    make_friends(&app, &owner_token, "khanh", &friend_token).await;

    // Chat-only token cannot access /api/media/* -> 403
    let chat_res = app
        .post("/api/chat/token")
        .json(json!({ "login": "linh", "password": "mat-khau-123", "device": "buzz" }))
        .await;
    chat_res.assert_created();
    let chat_token = chat_res.json()["data"]["token"].as_str().unwrap().to_owned();
    assert!(!owner_id.is_empty());

    app.get("/api/media/albums")
        .header("authorization", &format!("Bearer {chat_token}"))
        .await
        .assert_forbidden();

    // Create public, friends, family, private albums
    let pub_res = app
        .post("/api/media/albums")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({
            "name": "Kỷ niệm Đà Lạt",
            "category": "Du lịch",
            "description": "Ảnh cuối năm",
            "visibility": "public",
            "sort_order": 2,
        }))
        .await;
    pub_res.assert_created();
    let pub_id = pub_res.json()["data"]["id"].as_str().unwrap().to_owned();
    assert_eq!(pub_res.json()["data"]["slug"], "ky-niem-da-lat");

    // Duplicate Vietnamese slug rejected with 422
    app.post("/api/media/albums")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "name": "Ky niem Da Lat" }))
        .await
        .assert_status(422);

    let friends_res = app
        .post("/api/media/albums")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({
            "name": "Nhật ký bạn bè",
            "visibility": "friends",
            "sort_order": 1,
        }))
        .await;
    friends_res.assert_created();

    let family_res = app
        .post("/api/media/albums")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({
            "name": "Gia đình nhỏ",
            "visibility": "family",
            "sort_order": 3,
        }))
        .await;
    family_res.assert_created();

    let private_res = app
        .post("/api/media/albums")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({
            "name": "Riêng tư",
            "visibility": "private",
            "sort_order": 4,
        }))
        .await;
    private_res.assert_created();

    // Owner sees all 4 ordered by sort_order ASC (friends=1, public=2, family=3, private=4)
    let owner_list = app
        .get("/api/media/albums")
        .header("authorization", &format!("Bearer {owner_token}"))
        .await;
    owner_list
        .assert_ok()
        .assert_json_count_at("data", 4)
        .assert_json_path("data.0.slug", "nhat-ky-ban-be")
        .assert_json_path("data.1.slug", "ky-niem-da-lat");

    // Update public album name and sort_order
    app.put(&format!("/api/media/albums/{pub_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({
            "name": "Đà Lạt 2026",
            "visibility": "public",
            "sort_order": 0,
        }))
        .await
        .assert_ok()
        .assert_json_path("data.slug", "da-lat-2026")
        .assert_json_path("data.sort_order", 0);

    // Guest sees only 1 public album; friends/family/private return 404
    app.get("/api/media/linh/albums")
        .await
        .assert_ok()
        .assert_json_count_at("data.albums", 1)
        .assert_json_path("data.albums.0.slug", "da-lat-2026");

    app.get("/api/media/linh/albums/nhat-ky-ban-be")
        .await
        .assert_not_found();

    // Stranger cannot view friends/family/private albums
    app.get("/api/media/linh/albums/nhat-ky-ban-be")
        .header("authorization", &format!("Bearer {stranger_token}"))
        .await
        .assert_not_found();

    // Regular friend sees public + friends (2), still 404 on family/private
    app.get("/api/media/linh/albums")
        .header("authorization", &format!("Bearer {friend_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data.albums", 2);
    app.get("/api/media/linh/albums/gia-dinh-nho")
        .header("authorization", &format!("Bearer {friend_token}"))
        .await
        .assert_not_found();

    // Adding friend to "family" circle grants access to family album, still not private
    app.put("/api/friends/khanh/circle")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "circle": "family" }))
        .await
        .assert_ok();

    app.get("/api/media/linh/albums")
        .header("authorization", &format!("Bearer {friend_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data.albums", 3);
    app.get("/api/media/linh/albums/gia-dinh-nho")
        .header("authorization", &format!("Bearer {friend_token}"))
        .await
        .assert_ok();
    app.get("/api/media/linh/albums/rieng-tu")
        .header("authorization", &format!("Bearer {friend_token}"))
        .await
        .assert_not_found();

    // Blocking hides even public album
    app.post("/api/friends/khach/block")
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok();
    app.get("/api/media/linh/albums")
        .header("authorization", &format!("Bearer {stranger_token}"))
        .await
        .assert_not_found();
    app.get("/api/media/linh/albums/da-lat-2026")
        .header("authorization", &format!("Bearer {stranger_token}"))
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn asset_upload_conversion_private_serving_move_and_album_delete_guard(
    app: Application,
) -> laravel::Result<()> {
    let local_disk = storage::fake("local")?;
    let public_disk = storage::fake("public")?;

    let (owner_token, _owner_id) = register_user(&app, "mai", "mai@example.com").await;
    let (friend_token, _friend_id) = register_user(&app, "nam", "nam@example.com").await;
    let (stranger_token, _stranger_id) = register_user(&app, "nguoi_la", "la@example.com").await;

    make_friends(&app, &owner_token, "nam", &friend_token).await;

    // Create a friends-only album
    let album_res = app
        .post("/api/media/albums")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({
            "name": "Ảnh bạn bè",
            "visibility": "friends",
        }))
        .await;
    album_res.assert_created();
    let album_id = album_res.json()["data"]["id"].as_str().unwrap().to_owned();

    // Upload oversized 2400x1200 JPEG into friends album -> resized 1920x960, WebP on local disk
    let large_jpg = make_jpeg_bytes(2400, 1200);
    let upload_res = app
        .post("/api/media/assets")
        .header("authorization", &format!("Bearer {owner_token}"))
        .header("accept", "application/json")
        .attach("file", Attachment::from_data(large_jpg, "trip.jpg"))
        .form([
            ("album_id", album_id.to_string()),
            ("caption", "Hoàng hôn".to_owned()),
        ])
        .await;
    upload_res
        .assert_created()
        .assert_json_path("data.kind", "photo")
        .assert_json_path("data.album_id", album_id.clone())
        .assert_json_path("data.width", 1920)
        .assert_json_path("data.height", 960)
        .assert_json_path("data.mime_type", "image/webp")
        .assert_json_path("data.caption", "Hoàng hôn");

    let asset_id = upload_res.json()["data"]["id"].as_str().unwrap().to_owned();
    let asset_url = upload_res.json()["data"]["url"].as_str().unwrap().to_owned();
    assert!(asset_url.ends_with(&format!("/api/media/assets/{asset_id}/file")));

    let stored = app
        .scope(async || MediaAsset::find_or_fail(asset_id.parse::<laravel::str::Uuid>().unwrap()).await)
        .await?;
    local_disk.assert_exists(&stored.path).await;
    public_disk.assert_missing(&stored.path).await;

    // Invalid magic bytes rejected -> 422
    app.post("/api/media/assets")
        .header("authorization", &format!("Bearer {owner_token}"))
        .header("accept", "application/json")
        .attach("file", Attachment::from_data(b"<?php evil();".to_vec(), "bad.png"))
        .await
        .assert_status(422);

    // Cursor > 32x32 -> 422; 16x16 cursor -> 201 preserving image/png
    app.post("/api/media/assets")
        .header("authorization", &format!("Bearer {owner_token}"))
        .header("accept", "application/json")
        .attach("file", Attachment::from_data(make_png_bytes(64, 64), "big_cursor.png"))
        .form([("kind", "cursor")])
        .await
        .assert_status(422);

    app.post("/api/media/assets")
        .header("authorization", &format!("Bearer {owner_token}"))
        .header("accept", "application/json")
        .attach("file", Attachment::from_data(make_png_bytes(16, 16), "cursor.png"))
        .form([("kind", "cursor")])
        .await
        .assert_created()
        .assert_json_path("data.kind", "cursor")
        .assert_json_path("data.mime_type", "image/png")
        .assert_json_path("data.width", 16)
        .assert_json_path("data.height", 16);

    // Serving the asset file respects friends-only visibility
    let file_path = format!("/api/media/assets/{asset_id}/file");
    app.get(&file_path).await.assert_not_found();
    app.get(&file_path)
        .header("authorization", &format!("Bearer {stranger_token}"))
        .await
        .assert_not_found();

    app.get(&file_path)
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok()
        .assert_header("content-type", "image/webp")
        .assert_header_contains("cache-control", "private");

    app.get(&file_path)
        .header("authorization", &format!("Bearer {friend_token}"))
        .await
        .assert_ok()
        .assert_header("content-type", "image/webp")
        .assert_header_contains("cache-control", "private");

    // Non-empty album cannot be deleted -> 422
    app.delete(&format!("/api/media/albums/{album_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_status(422);

    // Unlink asset from album (`album_id: null`) -> becomes unalbummed public image
    app.put(&format!("/api/media/assets/{asset_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({
            "album_id": Value::Null,
            "caption": "Ảnh ngoài album",
        }))
        .await
        .assert_ok()
        .assert_json_path("data.album_id", Value::Null)
        .assert_json_path("data.caption", "Ảnh ngoài album");

    app.get(&file_path)
        .await
        .assert_ok()
        .assert_header_contains("cache-control", "public");

    // Now the empty album can be deleted cleanly
    app.delete(&format!("/api/media/albums/{album_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    // Deleting asset removes DB row and cleans file on local disk
    app.delete(&format!("/api/media/assets/{asset_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.get(&format!("/api/media/assets/{asset_id}"))
        .await
        .assert_not_found();
    local_disk.assert_missing(&stored.path).await;

    Ok(())
}

#[laravel::test]
async fn media_comments_respect_visibility_blocks_and_deletion_rules(
    app: Application,
) -> laravel::Result<()> {
    let _local_disk = storage::fake("local")?;

    let (owner_token, _owner_id) = register_user(&app, "phuong", "phuong@example.com").await;
    let (friend_a_token, _a_id) = register_user(&app, "tuan", "tuan@example.com").await;
    let (friend_b_token, _b_id) = register_user(&app, "thuy_vy", "vy@example.com").await;
    let (stranger_token, _s_id) = register_user(&app, "la2", "la2@example.com").await;

    make_friends(&app, &owner_token, "tuan", &friend_a_token).await;
    make_friends(&app, &owner_token, "thuy_vy", &friend_b_token).await;

    let album_res = app
        .post("/api/media/albums")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "name": "Album bạn bè", "visibility": "friends" }))
        .await;
    album_res.assert_created();
    let album_id = album_res.json()["data"]["id"].as_str().unwrap().to_owned();

    let asset_res = app
        .post("/api/media/assets")
        .header("authorization", &format!("Bearer {owner_token}"))
        .header("accept", "application/json")
        .attach("file", Attachment::from_data(make_jpeg_bytes(400, 300), "pic.jpg"))
        .form([("album_id", album_id.to_string())])
        .await;
    asset_res.assert_created();
    let asset_id = asset_res.json()["data"]["id"].as_str().unwrap().to_owned();

    // Stranger cannot list or comment on friends-only asset
    app.get(&format!("/api/media/assets/{asset_id}/comments"))
        .header("authorization", &format!("Bearer {stranger_token}"))
        .await
        .assert_not_found();
    app.post(&format!("/api/media/assets/{asset_id}/comments"))
        .header("authorization", &format!("Bearer {stranger_token}"))
        .json(json!({ "body": "Xin chào" }))
        .await
        .assert_not_found();

    // Both friends comment
    let c1 = app
        .post(&format!("/api/media/assets/{asset_id}/comments"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .json(json!({ "body": "Ảnh đẹp quá!" }))
        .await;
    c1.assert_created();
    let c1_id = c1.json()["data"]["id"].as_str().unwrap().to_owned();

    let c2 = app
        .post(&format!("/api/media/assets/{asset_id}/comments"))
        .header("authorization", &format!("Bearer {friend_b_token}"))
        .json(json!({ "body": "Chụp ở đâu thế?" }))
        .await;
    c2.assert_created();
    let c2_id = c2.json()["data"]["id"].as_str().unwrap().to_owned();

    app.get(&format!("/api/media/assets/{asset_id}/comments"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 2);

    // Friend A blocks Friend B -> Friend A only sees Friend A's comment
    app.post("/api/friends/thuy_vy/block")
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .await
        .assert_ok();

    app.get(&format!("/api/media/assets/{asset_id}/comments"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.id", c1_id.clone());

    // Friend A cannot delete Friend B's comment -> 403
    app.delete(&format!("/api/media/comments/{c2_id}"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .await
        .assert_forbidden();

    // Friend A can delete own comment; photo owner can delete Friend B's comment
    app.delete(&format!("/api/media/comments/{c1_id}"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .await
        .assert_ok();
    app.delete(&format!("/api/media/comments/{c2_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.get(&format!("/api/media/assets/{asset_id}/comments"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 0);

    Ok(())
}
