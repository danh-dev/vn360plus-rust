use std::collections::BTreeMap;
use std::io::Cursor;

use app::models::User;
use app::modules::chat::ChatMessage;
use app::modules::chat::events::ChatMessageSent;
use app::modules::friends::Friendship;
use app::modules::presence::PresenceService;
use app::modules::profile::{ProfileService, UserProfile};
use app::support::audibles;
use image::{DynamicImage, ImageFormat, RgbImage};
use laravel::broadcast;
use laravel::db;
use laravel::http::client::Attachment;
use laravel::model::create;
use laravel::storage;
use laravel::testing::prelude::*;
use saola_kit::context::{HrefOptions, RouteIndex};
use saola_kit::tokens::TokenStore;
use serde_json::{Value, json};

async fn seed_users_and_friendship() -> laravel::Result<(User, User, User)> {
    let an = create!(User {
        username: "an",
        email: "an@example.com",
        email_verified_at: laravel::now(),
        password: "mat-khau-an",
    })
    .await?;

    let binh = create!(User {
        username: "binh",
        email: "binh@example.com",
        email_verified_at: laravel::now(),
        password: "mat-khau-binh",
    })
    .await?;

    let nguoi_la = create!(User {
        username: "nguoi_la",
        email: "la@example.com",
        email_verified_at: laravel::now(),
        password: "mat-khau-la",
    })
    .await?;

    create!(Friendship {
        requester_id: an.id,
        addressee_id: binh.id,
        status: Friendship::STATUS_ACCEPTED,
    })
    .await?;

    Ok((an, binh, nguoi_la))
}

async fn login_token(app: &Application, login: &str, password: &str, device: &str) -> String {
    let res = app
        .post("/api/chat/token")
        .json(json!({
            "login": login,
            "password": password,
            "device": device,
        }))
        .await;
    res.assert_created();
    let payload = res.json();
    payload["data"]["token"]
        .as_str()
        .expect("token string in /api/chat/token response")
        .to_owned()
}

fn make_jpeg_bytes(width: u32, height: u32) -> Vec<u8> {
    let img = DynamicImage::ImageRgb8(RgbImage::new(width, height));
    let mut buf = Vec::new();
    img.write_to(&mut Cursor::new(&mut buf), ImageFormat::Jpeg)
        .expect("encode synthetic jpeg");
    buf
}

fn make_gif_bytes(width: u32, height: u32) -> Vec<u8> {
    let img = DynamicImage::ImageRgb8(RgbImage::new(width, height));
    let mut buf = Vec::new();
    img.write_to(&mut Cursor::new(&mut buf), ImageFormat::Gif)
        .expect("encode synthetic gif");
    buf
}

#[laravel::test]
async fn issues_chat_token_enforces_throttle_and_revokes_it(app: Application) -> laravel::Result<()> {
    let (an, _, _) = app.scope(seed_users_and_friendship).await?;

    // Wrong password returns 422
    app.post("/api/chat/token")
        .json(json!({ "login": "an", "password": "sai", "device": "x" }))
        .await
        .assert_status(422);

    // Unauthenticated call returns 401
    app.get("/api/chat/friends")
        .header("accept", "application/json")
        .await
        .assert_unauthorized();

    // Login via username succeeds and socket is null when BROADCAST_CONNECTION != reverb
    let token = login_token(&app, "an", "mat-khau-an", "BuzzMac").await;
    let me_res = app
        .get("/api/chat/me")
        .header("authorization", &format!("Bearer {token}"))
        .await;
    me_res
        .assert_ok()
        .assert_json_path("data.username", "an")
        .assert_json_path("data.channel", format!("private-chat.{}", an.id))
        .assert_json_path("data.socket", Value::Null);

    // Token with non-chat ability is rejected with 403
    let other_token = app
        .scope(async || {
            TokenStore::create_token("App\\Modules\\User\\Models\\User", an.id, "khac", &["doc"], None)
                .await
        })
        .await?
        .plain_text_token;

    app.get("/api/chat/friends")
        .header("authorization", &format!("Bearer {other_token}"))
        .await
        .assert_forbidden();

    // Re-login with email + same device revokes old token and issues a fresh one
    let token_via_email = login_token(&app, "an@example.com", "mat-khau-an", "BuzzMac").await;
    assert_ne!(token_via_email, token);
    app.get("/api/chat/me")
        .header("authorization", &format!("Bearer {token}"))
        .await
        .assert_unauthorized();

    // Logout revokes current token
    app.delete("/api/chat/token")
        .header("authorization", &format!("Bearer {token_via_email}"))
        .await
        .assert_ok()
        .assert_json_path("data", true);

    app.get("/api/chat/me")
        .header("authorization", &format!("Bearer {token_via_email}"))
        .await
        .assert_unauthorized();

    // 5 failed attempts trigger throttle (6th blocked with 422)
    for _ in 0..5 {
        app.post("/api/chat/token")
            .json(json!({ "login": "an", "password": "wrong", "device": "brute" }))
            .await
            .assert_status(422);
    }
    let throttled = app
        .post("/api/chat/token")
        .json(json!({ "login": "an", "password": "mat-khau-an", "device": "brute" }))
        .await;
    throttled.assert_status(422);
    let errs = throttled.json();
    assert!(errs["errors"]["login"].is_array());

    // Factory smoke test ensures extended User works with factories too
    let generated = app.scope(async || User::factory().create().await).await?;
    assert!(!generated.username.is_empty());

    Ok(())
}

#[laravel::test]
async fn sends_audible_by_id_without_storing_a_file(app: Application) -> laravel::Result<()> {
    app.scope(seed_users_and_friendship).await?;
    let an_token = login_token(&app, "an", "mat-khau-an", "test").await;

    let res = app
        .post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({ "type": "audible", "body": "yodel" }))
        .await;
    res.assert_created()
        .assert_json_path("data.type", "audible")
        .assert_json_path("data.body", "♪ Yahoo!")
        .assert_json_path("data.sound.id", "yodel");

    let msg_id = res.json()["data"]["id"].as_str().unwrap().to_owned();
    let stored = app
        .scope(async || ChatMessage::find_or_fail(msg_id.parse::<laravel::str::Uuid>().unwrap()).await)
        .await?;
    assert_eq!(stored.body, "yodel");

    for bad in ["khong-co", "../x", ""] {
        app.post("/api/chat/friends/binh/messages")
            .header("authorization", &format!("Bearer {an_token}"))
            .json(json!({ "type": "audible", "body": bad }))
            .await
            .assert_status(422);
    }
    assert_eq!(audibles::all().len(), 3);

    Ok(())
}

#[laravel::test]
async fn keeps_chat_images_private_to_the_two_friends(app: Application) -> laravel::Result<()> {
    let (an, binh, _la) = app.scope(seed_users_and_friendship).await?;
    let local_disk = storage::fake("local")?;
    let public_disk = storage::fake("public")?;

    let an_token = login_token(&app, "an", "mat-khau-an", "test").await;
    let large_jpg = make_jpeg_bytes(2400, 1200);

    let res = app
        .post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .header("accept", "application/json")
        .attach("image", Attachment::from_data(large_jpg.clone(), "a.jpg"))
        .form([("type", "image"), ("client_id", "anh-1")])
        .await;
    res.assert_created()
        .assert_json_path("data.body", "[Hình ảnh]")
        .assert_json_path("data.image.width", 1920)
        .assert_json_path("data.image.height", 960);

    let sent_json = res.json();
    let msg_id = sent_json["data"]["id"].as_str().unwrap().to_owned();
    assert!(!sent_json.to_string().contains(".webp"));

    // Idempotent retry on same client_id returns existing message without storing a duplicate
    let retry = app
        .post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .header("accept", "application/json")
        .attach("image", Attachment::from_data(make_jpeg_bytes(100, 100), "a.jpg"))
        .form([("type", "image"), ("client_id", "anh-1")])
        .await;
    retry.assert_created().assert_json_path("data.id", msg_id.clone());

    let saved = app
        .scope(async || ChatMessage::find_or_fail(msg_id.parse::<laravel::str::Uuid>().unwrap()).await)
        .await?;
    let stored_path = saved.image_meta().expect("image metadata").path;
    assert!(stored_path.starts_with(&format!("chat/{}/", an.id)));
    local_disk.assert_exists(&stored_path).await;
    public_disk.assert_missing(&stored_path).await;

    // Invalid file bytes rejected with 422
    app.post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .header("accept", "application/json")
        .attach("image", Attachment::from_data(b"<?php echo 1;".to_vec(), "b.png"))
        .form([("type", "image"), ("client_id", "anh-2")])
        .await
        .assert_status(422);

    // JSON spoof for type=image without file rejected with 422
    app.post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({
            "type": "image",
            "body": r#"{"path":"../.env","width":1,"height":1}"#,
        }))
        .await
        .assert_status(422);

    // Sending image to stranger returns 404
    app.post("/api/chat/friends/nguoi_la/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .header("accept", "application/json")
        .attach("image", Attachment::from_data(make_jpeg_bytes(40, 40), "c.jpg"))
        .form([("type", "image")])
        .await
        .assert_not_found();

    // Only sender and friend can fetch the private image
    let image_url = format!("/api/chat/images/{msg_id}");
    app.get(&image_url)
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_header("content-type", "image/webp")
        .assert_header_contains("cache-control", "private");

    let binh_token = login_token(&app, "binh", "mat-khau-binh", "test").await;
    app.get(&image_url)
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok();

    let la_token = login_token(&app, "nguoi_la", "mat-khau-la", "test").await;
    app.get(&image_url)
        .header("authorization", &format!("Bearer {la_token}"))
        .await
        .assert_not_found();

    app.get(&image_url)
        .header("accept", "application/json")
        .await
        .assert_unauthorized();

    // Web session endpoint serves the same image for an authenticated friend
    app.get(&format!("/tin-nhan/du-lieu/images/{msg_id}"))
        .acting_as(&binh)
        .await
        .assert_ok();

    // Unfriending closes image access
    app.scope(async || db::table("friendships").delete().await)
        .await?;
    app.get(&image_url)
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn limits_how_many_chat_images_one_member_sends(app: Application) -> laravel::Result<()> {
    app.scope(seed_users_and_friendship).await?;
    let _local_disk = storage::fake("local")?;
    let an_token = login_token(&app, "an", "mat-khau-an", "test").await;
    let gif = make_gif_bytes(5, 5);

    for _ in 0..10 {
        app.post("/api/chat/friends/binh/messages")
            .header("authorization", &format!("Bearer {an_token}"))
            .header("accept", "application/json")
            .attach("image", Attachment::from_data(gif.clone(), "a.gif"))
            .form([("type", "image")])
            .await
            .assert_created();
    }

    app.post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .header("accept", "application/json")
        .attach("image", Attachment::from_data(gif, "a.gif"))
        .form([("type", "image")])
        .await
        .assert_status(429);

    // Text messages are unaffected by image upload quota
    app.post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({ "body": "chữ vẫn gửi được" }))
        .await
        .assert_created();

    Ok(())
}

#[laravel::test]
async fn lets_friends_exchange_messages_and_buzz_once_per_client_id(
    app: Application,
) -> laravel::Result<()> {
    let (an, binh, _) = app.scope(seed_users_and_friendship).await?;
    let broadcasts = broadcast::fake();
    let an_token = login_token(&app, "an", "mat-khau-an", "test").await;

    let first = app
        .post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({ "body": "<b>chào</b>", "client_id": "c1" }))
        .await;
    first.assert_created();
    let first_id = first.json()["data"]["id"].as_str().unwrap().to_owned();

    // Retry with same client_id returns original message without inserting a second row
    app.post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({ "body": "gửi lại", "client_id": "c1" }))
        .await
        .assert_created()
        .assert_json_path("data.id", first_id.clone());

    app.post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({ "type": "buzz" }))
        .await
        .assert_created()
        .assert_json_path("data.type", "buzz");

    // Empty text body returns 422
    app.post("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({ "body": "" }))
        .await
        .assert_status(422);

    let total = app
        .scope(async || ChatMessage::query().count().await)
        .await?;
    assert_eq!(total, 2);

    broadcasts.assert_broadcasted_times::<ChatMessageSent>(2);
    let expected_channels = vec![
        format!("private-chat.{}", binh.id),
        format!("private-chat.{}", an.id),
    ];
    broadcasts.assert_broadcasted_where::<ChatMessageSent>(|event| {
        event.channels == expected_channels && event.name == "message.sent"
    });

    // Recipient sees unread count & messages via API, and unread via web endpoint
    let binh_token = login_token(&app, "binh", "mat-khau-binh", "test").await;
    app.get("/api/chat/friends")
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.0.username", "an")
        .assert_json_path("data.0.unread", 2);

    app.get("/tin-nhan/du-lieu/unread")
        .acting_as(&binh)
        .await
        .assert_ok()
        .assert_json_path("data.unread", 2);

    let history_res = app
        .get("/api/chat/friends/an/messages")
        .header("authorization", &format!("Bearer {binh_token}"))
        .await;
    history_res.assert_ok();
    let list = history_res.json()["data"].as_array().unwrap().clone();
    assert_eq!(list.len(), 2);
    assert_eq!(list[0]["body"], "<b>chào</b>");
    assert_eq!(list[1]["type"], "buzz");

    let msg0_id = list[0]["id"].as_str().unwrap().to_owned();
    let msg1_id = list[1]["id"].as_str().unwrap().to_owned();

    app.get(&format!("/api/chat/friends/an/messages?after={msg0_id}"))
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.id", msg1_id.clone());

    app.get(&format!("/api/chat/friends/an/messages?before={msg1_id}"))
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.id", msg0_id.clone());

    app.post("/api/chat/friends/an/read")
        .header("authorization", &format!("Bearer {binh_token}"))
        .json(json!({ "up_to": msg1_id }))
        .await
        .assert_ok()
        .assert_json_path("data.updated", 2);

    app.get("/tin-nhan/du-lieu/unread")
        .acting_as(&binh)
        .await
        .assert_ok()
        .assert_json_path("data.unread", 0);

    Ok(())
}

#[laravel::test]
async fn never_opens_a_conversation_with_a_stranger_and_unfriending_closes_it(
    app: Application,
) -> laravel::Result<()> {
    app.scope(seed_users_and_friendship).await?;
    let la_token = login_token(&app, "nguoi_la", "mat-khau-la", "test").await;

    app.post("/api/chat/friends/an/messages")
        .header("authorization", &format!("Bearer {la_token}"))
        .json(json!({ "body": "spam" }))
        .await
        .assert_not_found();

    app.get("/api/chat/friends/an/messages")
        .header("authorization", &format!("Bearer {la_token}"))
        .await
        .assert_not_found();

    app.get("/api/chat/friends")
        .header("authorization", &format!("Bearer {la_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 0);

    app.scope(async || db::table("friendships").delete().await)
        .await?;

    let an_token = login_token(&app, "an", "mat-khau-an", "test").await;
    app.get("/api/chat/friends/binh/messages")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_not_found();

    let count = app
        .scope(async || ChatMessage::query().count().await)
        .await?;
    assert_eq!(count, 0);

    // Multi-context RouteIndex registered routes from ChatModule automatically
    app.scope(async || {
        let index = laravel::resolve::<RouteIndex>().await?;
        let params = BTreeMap::new();
        assert!(
            index
                .href("api.chat.me", &params, &HrefOptions::default())?
                .ends_with("/api/chat/me")
        );
        assert!(
            index
                .href("web.chat-data.unread", &params, &HrefOptions::default())?
                .ends_with("/tin-nhan/du-lieu/unread")
        );
        Ok::<_, laravel::Error>(())
    })
    .await?;

    Ok(())
}

#[tokio::test]
async fn signs_the_private_socket_channel_only_for_its_owner_with_a_chat_token()
-> laravel::Result<()> {
    let app = app::testing::configure()
        .with_envs([
            ("BROADCAST_CONNECTION", "reverb"),
            ("REVERB_APP_ID", "1"),
            ("REVERB_APP_KEY", "k-test"),
            ("REVERB_APP_SECRET", "s-test"),
            ("REVERB_HOST", "localhost"),
            ("REVERB_PORT", "8080"),
            ("REVERB_SCHEME", "http"),
        ])
        .create();

    let (an, binh, _) = app.scope(seed_users_and_friendship).await?;
    let an_token = login_token(&app, "an", "mat-khau-an", "test").await;

    // `/api/chat/me` now returns populated Reverb socket config
    app.get("/api/chat/me")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.socket.key", "k-test")
        .assert_json_path("data.socket.host", "localhost")
        .assert_json_path("data.socket.port", 8080)
        .assert_json_path("data.socket.scheme", "http");

    // Owner with chat token gets valid Reverb signature
    let res = app
        .post("/broadcasting/auth")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({
            "socket_id": "1.2",
            "channel_name": format!("private-chat.{}", an.id),
        }))
        .await;
    res.assert_ok()
        .assert_json_path_where("auth", |v: String| v.starts_with("k-test:"));

    // Other user's private channel -> 403
    app.post("/broadcasting/auth")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({
            "socket_id": "1.2",
            "channel_name": format!("private-chat.{}", binh.id),
        }))
        .await
        .assert_forbidden();

    // Non-chat token -> 403
    let read_only = app
        .scope(async || {
            TokenStore::create_token("App\\Modules\\User\\Models\\User", an.id, "khac", &["doc"], None)
                .await
        })
        .await?
        .plain_text_token;

    app.post("/broadcasting/auth")
        .header("authorization", &format!("Bearer {read_only}"))
        .json(json!({
            "socket_id": "1.2",
            "channel_name": format!("private-chat.{}", an.id),
        }))
        .await
        .assert_forbidden();

    // Guest without token -> 401
    app.post("/broadcasting/auth")
        .header("accept", "application/json")
        .json(json!({
            "socket_id": "1.2",
            "channel_name": format!("private-chat.{}", an.id),
        }))
        .await
        .assert_unauthorized();

    Ok(())
}

#[laravel::test]
async fn resolves_profile_preferences_and_cache_presence_without_bloating_user(
    app: Application,
) -> laravel::Result<()> {
    let (_an, binh, _) = app.scope(seed_users_and_friendship).await?;

    // Before login and without a user_profiles row: fallback to username + default avatar, offline.
    let an_token = login_token(&app, "an", "mat-khau-an", "desktop").await;
    app.get("/api/chat/me")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.name", "an")
        .assert_json_path("data.status", "");

    app.get("/api/chat/friends")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.0.username", "binh")
        .assert_json_path("data.0.name", "binh")
        .assert_json_path("data.0.online", false);

    // Populate Binh's separate profile row -> visible in friend list.
    app.scope(async || {
        ProfileService::new()
            .upsert_basic(
                binh.id,
                Some("Bình Nguyễn"),
                Some("avatars/binh.webp"),
                Some("Online cả ngày!"),
            )
            .await?;
        Ok::<_, laravel::Error>(())
    })
    .await?;

    let binh_token = login_token(&app, "binh", "mat-khau-binh", "mobile").await;

    let friends_res = app
        .get("/api/chat/friends")
        .header("authorization", &format!("Bearer {an_token}"))
        .await;
    friends_res
        .assert_ok()
        .assert_json_path("data.0.name", "Bình Nguyễn")
        .assert_json_path("data.0.status", "Online cả ngày!")
        .assert_json_path("data.0.online", true);
    let avatar_url = friends_res.json()["data"][0]["avatar_url"]
        .as_str()
        .unwrap()
        .to_owned();
    assert!(avatar_url.ends_with("/storage/avatars/binh.webp"));
    assert_eq!(ProfileService::avatar_url(None), UserProfile::DEFAULT_AVATAR);

    // Hiding online status in user_preferences hides Binh even while cache presence is warm.
    app.scope(async || ProfileService::new().set_show_online(binh.id, false).await)
        .await?;
    app.get("/api/chat/friends")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.0.online", false);

    // Re-enabling show_online exposes active cache presence again.
    app.scope(async || ProfileService::new().set_show_online(binh.id, true).await)
        .await?;
    app.get("/api/chat/friends")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.0.online", true);

    // Logout clears presence in cache immediately.
    app.delete("/api/chat/token")
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok();

    let active = app
        .scope(async || PresenceService::new().is_active(binh.id).await)
        .await?;
    assert!(!active);

    app.get("/api/chat/friends")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.0.online", false);

    Ok(())
}
