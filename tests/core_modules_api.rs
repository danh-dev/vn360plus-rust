use std::collections::BTreeMap;
use std::io::Cursor;

use app::models::User;
use app::modules::auth::TOKENABLE_TYPE;
use app::modules::chat::ChatMessage;
use app::modules::friends::Friendship;
use image::{DynamicImage, ImageFormat, RgbImage};
use laravel::db;
use laravel::http::client::Attachment;
use laravel::model::create;
use laravel::storage;
use laravel::testing::prelude::*;
use saola_kit::context::{HrefOptions, RouteIndex};
use saola_kit::tokens::TokenStore;
use saola_permission::{Operation, PermissionManager, PermissionRequirement, RoleRef};
use serde_json::{Value, json};

fn make_png_bytes(width: u32, height: u32) -> Vec<u8> {
    let img = DynamicImage::ImageRgb8(RgbImage::new(width, height));
    let mut buf = Vec::new();
    img.write_to(&mut Cursor::new(&mut buf), ImageFormat::Png)
        .expect("encode synthetic png");
    buf
}

async fn register_user(
    app: &Application,
    username: &str,
    email: &str,
    password: &str,
    display_name: &str,
    device: &str,
) -> (String, String) {
    let res = app
        .post("/api/auth/register")
        .json(json!({
            "username": username,
            "email": email,
            "password": password,
            "display_name": display_name,
            "device": device,
        }))
        .await;
    res.assert_created();
    let payload = res.json();
    let token = payload["data"]["token"]
        .as_str()
        .expect("token returned by /api/auth/register")
        .to_owned();
    let id = payload["data"]["user"]["id"]
        .as_str()
        .expect("user id returned by /api/auth/register")
        .to_owned();
    (token, id)
}

#[laravel::test]
async fn registers_logs_in_assigns_permissions_changes_password_and_logs_out(
    app: Application,
) -> laravel::Result<()> {
    // Reserved username and duplicate constraints rejected with 422
    app.post("/api/auth/register")
        .json(json!({
            "username": "admin",
            "email": "a@example.com",
            "password": "secret-password",
        }))
        .await
        .assert_status(422);

    let (token1, user_id) = register_user(
        &app,
        "linh_nga",
        "linh@example.com",
        "mat-khau-123",
        "Linh Nga",
        "web-chrome",
    )
    .await;

    // Duplicate username & duplicate email rejected with 422
    app.post("/api/auth/register")
        .json(json!({
            "username": "linh_nga",
            "email": "khac@example.com",
            "password": "secret-password",
        }))
        .await
        .assert_status(422);

    app.post("/api/auth/register")
        .json(json!({
            "username": "linh_khac",
            "email": "linh@example.com",
            "password": "secret-password",
        }))
        .await
        .assert_status(422);

    // Assign role + permission via PermissionManager and verify `/api/auth/me` exposes them
    let user = app.scope(async || User::find_or_fail(user_id.parse::<laravel::str::Uuid>().unwrap()).await).await?;
    let expected_scope_key = app
        .scope(async || {
            let mgr = laravel::resolve::<PermissionManager>().await?;
            let req = PermissionRequirement::new("admin", ["posts"], Operation::Read)?;
            mgr.register_permission(&req, Some("Read posts in admin"))
                .await?;
            let role = mgr.create_role("moderator", Some("Community moderator")).await?;
            mgr.grant_permissions(role.id, "admin", &["posts"], &[Operation::Read])
                .await?;
            mgr.assign_roles(&user, &[RoleRef::from(&role)]).await?;
            Ok::<_, laravel::Error>(req.scope_key())
        })
        .await?;

    let me_res = app
        .get("/api/auth/me")
        .header("authorization", &format!("Bearer {token1}"))
        .await;
    me_res
        .assert_ok()
        .assert_json_path("data.username", "linh_nga")
        .assert_json_path("data.display_name", "Linh Nga")
        .assert_json_path("data.email", "linh@example.com")
        .assert_json_path("data.online", true)
        .assert_json_path("data.roles.0", "moderator")
        .assert_json_path("data.permissions.0", expected_scope_key);

    // Chat-only token must be rejected with 403 on auth/profile/friends APIs
    let chat_token = app
        .scope(async || {
            TokenStore::create_token(TOKENABLE_TYPE, user_id.parse().unwrap(), "buzz", &["chat"], None).await
        })
        .await?
        .plain_text_token;

    app.get("/api/auth/me")
        .header("authorization", &format!("Bearer {chat_token}"))
        .await
        .assert_forbidden();

    app.get("/api/profile/me")
        .header("authorization", &format!("Bearer {chat_token}"))
        .await
        .assert_forbidden();

    app.get("/api/friends")
        .header("authorization", &format!("Bearer {chat_token}"))
        .await
        .assert_forbidden();

    // Login via email creates a second session token on another device
    let login_res = app
        .post("/api/auth/login")
        .json(json!({
            "login": "LINH@EXAMPLE.COM",
            "password": "mat-khau-123",
            "device": "mobile",
        }))
        .await;
    login_res.assert_created();
    let token2 = login_res.json()["data"]["token"].as_str().unwrap().to_owned();

    // Wrong current password returns 422
    app.put("/api/auth/password")
        .header("authorization", &format!("Bearer {token2}"))
        .json(json!({
            "current_password": "sai-mat-khau",
            "password": "mat-khau-moi",
        }))
        .await
        .assert_status(422);

    // Changing password keeps current token2 and revokes token1 & chat_token
    app.put("/api/auth/password")
        .header("authorization", &format!("Bearer {token2}"))
        .json(json!({
            "current_password": "mat-khau-123",
            "password": "mat-khau-moi",
        }))
        .await
        .assert_ok()
        .assert_json_path("data", true);

    app.get("/api/auth/me")
        .header("authorization", &format!("Bearer {token2}"))
        .await
        .assert_ok();

    app.get("/api/auth/me")
        .header("authorization", &format!("Bearer {token1}"))
        .await
        .assert_unauthorized();

    // Logout revokes token2
    app.delete("/api/auth/logout")
        .header("authorization", &format!("Bearer {token2}"))
        .await
        .assert_ok()
        .assert_json_path("data", true);

    app.get("/api/auth/me")
        .header("authorization", &format!("Bearer {token2}"))
        .await
        .assert_unauthorized();

    // 5 failed login attempts trigger throttle on 6th
    for _ in 0..5 {
        app.post("/api/auth/login")
            .json(json!({
                "login": "linh_nga",
                "password": "wrong",
                "device": "brute",
            }))
            .await
            .assert_status(422);
    }
    let throttled = app
        .post("/api/auth/login")
        .json(json!({
            "login": "linh_nga",
            "password": "mat-khau-moi",
            "device": "brute",
        }))
        .await;
    throttled.assert_status(422);
    assert!(throttled.json()["errors"]["login"].is_array());

    Ok(())
}

#[laravel::test]
async fn updates_profile_preferences_and_replaces_avatar_cleanly(
    app: Application,
) -> laravel::Result<()> {
    let public_disk = storage::fake("public")?;
    let (token, user_id) = register_user(
        &app,
        "minh_anh",
        "minhanh@example.com",
        "secret-123",
        "Minh Anh",
        "web",
    )
    .await;

    // Update profile fields
    app.put("/api/profile/me")
        .header("authorization", &format!("Bearer {token}"))
        .json(json!({
            "display_name": "Minh Anh 360",
            "tagline": "Viết nhật ký mỗi ngày",
            "about": "Chào mừng tới blog của mình",
            "location": "Hà Nội",
            "birthday": "1998-05-12",
            "gender": "nu",
            "intro_video": "https://youtu.be/dQw4w9WgXcQ",
            "interests": ["Âm nhạc", "Đọc sách"],
        }))
        .await
        .assert_ok()
        .assert_json_path("data.display_name", "Minh Anh 360")
        .assert_json_path("data.tagline", "Viết nhật ký mỗi ngày")
        .assert_json_path("data.birthday", "1998-05-12")
        .assert_json_path("data.gender", "nu")
        .assert_json_path("data.interests.0", "Âm nhạc");

    // Upload first avatar then second avatar; old file should be cleaned up
    let first_res = app
        .post("/api/profile/avatar")
        .header("authorization", &format!("Bearer {token}"))
        .header("accept", "application/json")
        .attach("avatar", Attachment::from_data(make_png_bytes(600, 600), "a.png"))
        .await;
    first_res.assert_ok();
    let first_url = first_res.json()["data"]["avatar_url"]
        .as_str()
        .unwrap()
        .to_owned();
    let first_path = first_url.split("/storage/").nth(1).unwrap().to_owned();
    assert!(first_path.starts_with(&format!("avatars/{user_id}/")));
    public_disk.assert_exists(&first_path).await;

    let second_res = app
        .post("/api/profile/avatar")
        .header("authorization", &format!("Bearer {token}"))
        .header("accept", "application/json")
        .attach("avatar", Attachment::from_data(make_png_bytes(300, 300), "b.png"))
        .await;
    second_res.assert_ok();
    let second_url = second_res.json()["data"]["avatar_url"]
        .as_str()
        .unwrap()
        .to_owned();
    let second_path = second_url.split("/storage/").nth(1).unwrap().to_owned();
    public_disk.assert_exists(&second_path).await;
    public_disk.assert_missing(&first_path).await;

    // Public profile hides email & preferences and shows online=true initially
    let public_res = app.get("/api/profile/minh_anh").await;
    public_res
        .assert_ok()
        .assert_json_path("data.display_name", "Minh Anh 360")
        .assert_json_path("data.online", true);
    let public_json = public_res.json();
    assert!(public_json["data"].get("email").is_none());
    assert!(public_json["data"].get("preferences").is_none());

    // Hide online status via preferences -> public profile reflects online=false
    app.put("/api/profile/preferences")
        .header("authorization", &format!("Bearer {token}"))
        .json(json!({
            "show_online": false,
            "locale": "en",
            "settings": { "compact": true },
        }))
        .await
        .assert_ok()
        .assert_json_path("data.preferences.show_online", false)
        .assert_json_path("data.preferences.locale", "en")
        .assert_json_path("data.online", false);

    app.get("/api/profile/minh_anh")
        .await
        .assert_ok()
        .assert_json_path("data.online", false);

    Ok(())
}

#[laravel::test]
async fn manages_friendships_circles_and_enforces_blocks_across_friends_and_chat(
    app: Application,
) -> laravel::Result<()> {
    let (an_token, an_id) = register_user(&app, "an_social", "an.s@example.com", "pw-an123", "An", "web").await;
    let (binh_token, binh_id) = register_user(&app, "binh_social", "binh.s@example.com", "pw-binh123", "Bình", "web").await;

    // Self request rejected with 422
    app.post("/api/friends/an_social/request")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_status(422);

    // An sends request to Binh
    let req_res = app
        .post("/api/friends/binh_social/request")
        .header("authorization", &format!("Bearer {an_token}"))
        .await;
    req_res
        .assert_created()
        .assert_json_path("data.status", "pending");
    let friendship_id = req_res.json()["data"]["id"].as_str().unwrap().to_owned();

    let reversed = app
        .scope(async || {
            db::transaction(async |_| {
                create!(Friendship {
                    requester_id: binh_id.parse::<laravel::str::Uuid>().unwrap(),
                    addressee_id: an_id.parse::<laravel::str::Uuid>().unwrap(),
                    status: Friendship::STATUS_PENDING,
                })
                .await
            })
            .await
        })
        .await
        .expect_err("PostgreSQL must reject a reversed pair");
    assert!(db::is_unique_violation(&reversed));

    // Status reflects perspective
    app.get("/api/friends/binh_social/status")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.status", "pending_sent");

    app.get("/api/friends/an_social/status")
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.status", "pending_received");

    // Overview lists outgoing for An and incoming for Binh
    app.get("/api/friends")
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data.incoming", 1)
        .assert_json_path("data.incoming.0.username", "an_social");

    // An cannot accept own outgoing request -> 403
    app.post(&format!("/api/friends/requests/{friendship_id}/accept"))
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_forbidden();

    // Binh accepts
    app.post(&format!("/api/friends/requests/{friendship_id}/accept"))
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.status", "accepted");

    // Assign circle "close", reject invalid circle, then clear circle
    app.put("/api/friends/binh_social/circle")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({ "circle": "close" }))
        .await
        .assert_ok()
        .assert_json_path("data.circle", "close");

    app.put("/api/friends/binh_social/circle")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({ "circle": "vip" }))
        .await
        .assert_status(422);

    app.get("/api/friends")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data.friends", 1)
        .assert_json_path("data.friends.0.circle", "close");

    // Seed a chat message while they are friends
    app.scope(async || {
        create!(ChatMessage {
            sender_id: an_id.parse::<laravel::str::Uuid>().unwrap(),
            recipient_id: binh_id.parse::<laravel::str::Uuid>().unwrap(),
            kind: ChatMessage::TEXT,
            body: "xin chào",
            client_id: None::<String>,
            read_at: None::<laravel::time::Timestamp>,
        })
        .await
    })
    .await?;

    // Binh blocks An -> tears down friendship, clears circles, hides from friends, closes chat
    app.post("/api/friends/an_social/block")
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.blocked", true);

    app.get("/api/friends/binh_social/status")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.status", "blocked_by");

    app.get("/api/friends")
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data.friends", 0)
        .assert_json_count_at("data.blocked", 1)
        .assert_json_path("data.blocked.0.username", "an_social");

    // Blocked user cannot send friend request (403)
    app.post("/api/friends/binh_social/request")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_forbidden();

    // Chat endpoints treat blocked pair as inaccessible (404)
    let an_chat = app
        .scope(async || {
            TokenStore::create_token(TOKENABLE_TYPE, an_id.parse::<laravel::str::Uuid>().unwrap(), "chat", &["chat"], None).await
        })
        .await?
        .plain_text_token;

    app.get("/api/chat/friends/binh_social/messages")
        .header("authorization", &format!("Bearer {an_chat}"))
        .await
        .assert_not_found();

    // Unblock -> allow auto-accept flow when both sides request
    app.delete("/api/friends/an_social/block")
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.blocked", false);

    let r1 = app
        .post("/api/friends/binh_social/request")
        .header("authorization", &format!("Bearer {an_token}"))
        .await;
    r1.assert_created().assert_json_path("data.status", "pending");
    let new_friendship_id = r1.json()["data"]["id"].as_str().unwrap().to_owned();

    // Mutual request auto-accepts
    app.post("/api/friends/an_social/request")
        .header("authorization", &format!("Bearer {binh_token}"))
        .await
        .assert_created()
        .assert_json_path("data.status", "accepted")
        .assert_json_path("data.id", new_friendship_id.clone())
        .assert_json_path("data.requester_id", an_id.clone());

    app.post("/api/friends/binh_social/request")
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_created()
        .assert_json_path("data.id", new_friendship_id.clone())
        .assert_json_path("data.status", "accepted");

    // Removing friendship cleans up friendships & circles
    app.put("/api/friends/binh_social/circle")
        .header("authorization", &format!("Bearer {an_token}"))
        .json(json!({ "circle": "family" }))
        .await
        .assert_ok();

    app.delete(&format!("/api/friends/{new_friendship_id}"))
        .header("authorization", &format!("Bearer {an_token}"))
        .await
        .assert_ok()
        .assert_json_path("data", true);

    let remaining_circles = app
        .scope(async || db::table("friend_circles").count().await)
        .await?;
    assert_eq!(remaining_circles, 0);

    // Multi-context RouteIndex exposes all 4 registered module route groups
    app.scope(async || {
        let index = laravel::resolve::<RouteIndex>().await?;
        let params = BTreeMap::new();
        assert!(
            index
                .href("api.auth.login", &params, &HrefOptions::default())?
                .ends_with("/api/auth/login")
        );
        assert!(
            index
                .href("api.profile.me", &params, &HrefOptions::default())?
                .ends_with("/api/profile/me")
        );
        assert!(
            index
                .href("api.friends.index", &params, &HrefOptions::default())?
                .ends_with("/api/friends")
        );
        assert!(
            index
                .href("api.chat.me", &params, &HrefOptions::default())?
                .ends_with("/api/chat/me")
        );
        Ok::<_, laravel::Error>(())
    })
    .await?;

    let _ = Value::Null;
    Ok(())
}
