use laravel::testing::prelude::*;
use serde_json::json;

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

#[laravel::test]
async fn blast_crud_validation_options_and_friend_feed(app: Application) -> laravel::Result<()> {
    let (owner_token, _owner_id) = register_user(&app, "tu_hao", "tuhao@example.com").await;
    let (friend_token, _friend_id) = register_user(&app, "hong_ha", "hongha@example.com").await;
    let (stranger_token, _stranger_id) =
        register_user(&app, "nguoi_la", "nguoila@example.com").await;

    make_friends(&app, &owner_token, "hong_ha", &friend_token).await;

    // 1. Options catalog returns 10 emoticons and 6 moods
    app.get("/api/blasts/options")
        .await
        .assert_ok()
        .assert_json_count_at("data.emoticons", 10)
        .assert_json_count_at("data.mood_types", 6);

    // Chat-only token cannot access /api/blasts/feed -> 403
    let chat_login = app
        .post("/api/chat/token")
        .json(json!({ "login": "tu_hao", "password": "mat-khau-123", "device": "buzz" }))
        .await;
    chat_login.assert_created();
    let chat_token = chat_login.json()["data"]["token"].as_str().unwrap().to_owned();

    app.get("/api/blasts/feed")
        .header("authorization", &format!("Bearer {chat_token}"))
        .await
        .assert_forbidden();

    // 2. Validation guards (>150 chars, bad icon, bad mood_type, javascript: link)
    app.post("/api/blasts")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "content": "a".repeat(151), "icon": "smile" }))
        .await
        .assert_status(422);

    app.post("/api/blasts")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "content": "Hợp lệ", "icon": "nonexistent" }))
        .await
        .assert_status(422);

    app.post("/api/blasts")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "content": "Hợp lệ", "mood_type": "invalid" }))
        .await
        .assert_status(422);

    app.post("/api/blasts")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "content": "Hợp lệ", "link": "javascript:alert(1)" }))
        .await
        .assert_status(422);

    // 3. Create blasts for owner, friend, and stranger
    let b1 = app
        .post("/api/blasts")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({
            "content": "Hôm nay trời Sài Gòn nắng đẹp!",
            "icon": "coffee",
            "mood_type": "spoken",
            "link": "https://vn360plus.com/tu_hao",
        }))
        .await;
    b1.assert_created()
        .assert_json_path("data.icon_symbol", "☕")
        .assert_json_path("data.mood_symbol", "💬");
    let b1_id = b1.json()["data"]["id"].as_str().unwrap().to_owned();

    app.post("/api/blasts")
        .header("authorization", &format!("Bearer {friend_token}"))
        .json(json!({
            "content": "Đang nghe nhạc Lofi",
            "icon": "music",
            "mood_type": "thought",
        }))
        .await
        .assert_created();

    app.post("/api/blasts")
        .header("authorization", &format!("Bearer {stranger_token}"))
        .json(json!({ "content": "Tin của người lạ" }))
        .await
        .assert_created();

    // User list and friend feed
    app.get("/api/blasts/user/tu_hao")
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.id", b1_id.clone());

    app.get("/api/blasts/feed")
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 2);

    // Other user cannot delete owner's blast -> 403; owner deletes -> 200
    app.delete(&format!("/api/blasts/{b1_id}"))
        .header("authorization", &format!("Bearer {friend_token}"))
        .await
        .assert_forbidden();

    app.delete(&format!("/api/blasts/{b1_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.get(&format!("/api/blasts/{b1_id}"))
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn blast_replies_enforce_blocks_and_deletion_permissions(
    app: Application,
) -> laravel::Result<()> {
    let (owner_token, _owner_id) = register_user(&app, "chu_blast", "chublast@example.com").await;
    let (friend_a_token, _a_id) = register_user(&app, "ban_mot", "banmot@example.com").await;
    let (friend_b_token, _b_id) = register_user(&app, "ban_hai", "banhai@example.com").await;
    let (stranger_token, _s_id) = register_user(&app, "nguoi_la2", "la2@example.com").await;

    make_friends(&app, &owner_token, "ban_mot", &friend_a_token).await;
    make_friends(&app, &owner_token, "ban_hai", &friend_b_token).await;

    let blast_res = app
        .post("/api/blasts")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "content": "Ai đi cà phê tối nay không?", "icon": "coffee" }))
        .await;
    blast_res.assert_created();
    let blast_id = blast_res.json()["data"]["id"].as_str().unwrap().to_owned();

    // >300-char reply rejected -> 422
    app.post(&format!("/api/blasts/{blast_id}/replies"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .json(json!({ "body": "b".repeat(301) }))
        .await
        .assert_status(422);

    // Both friends reply
    let r1 = app
        .post(&format!("/api/blasts/{blast_id}/replies"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .json(json!({ "body": "Cho mình một slot!" }))
        .await;
    r1.assert_created().assert_json_path("data.can_delete", true);
    let r1_id = r1.json()["data"]["id"].as_str().unwrap().to_owned();

    let r2 = app
        .post(&format!("/api/blasts/{blast_id}/replies"))
        .header("authorization", &format!("Bearer {friend_b_token}"))
        .json(json!({ "body": "Mấy giờ tập trung?" }))
        .await;
    r2.assert_created();
    let r2_id = r2.json()["data"]["id"].as_str().unwrap().to_owned();

    // Friend A blocks Friend B -> Friend A only sees their own reply
    app.post("/api/friends/ban_hai/block")
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .await
        .assert_ok();

    app.get(&format!("/api/blasts/{blast_id}"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data.replies", 1)
        .assert_json_path("data.replies.0.id", r1_id.clone());

    // Owner blocks Stranger -> Stranger gets 404 on blast detail, user blasts, and reply creation
    app.post("/api/friends/nguoi_la2/block")
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.get(&format!("/api/blasts/{blast_id}"))
        .header("authorization", &format!("Bearer {stranger_token}"))
        .await
        .assert_not_found();
    app.get("/api/blasts/user/chu_blast")
        .header("authorization", &format!("Bearer {stranger_token}"))
        .await
        .assert_not_found();
    app.post(&format!("/api/blasts/{blast_id}/replies"))
        .header("authorization", &format!("Bearer {stranger_token}"))
        .json(json!({ "body": "Bị chặn" }))
        .await
        .assert_not_found();

    // Friend A cannot delete Friend B's reply -> 403
    app.delete(&format!("/api/blasts/replies/{r2_id}"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .await
        .assert_forbidden();

    // Friend A deletes own reply; blast owner deletes Friend B's reply
    app.delete(&format!("/api/blasts/replies/{r1_id}"))
        .header("authorization", &format!("Bearer {friend_a_token}"))
        .await
        .assert_ok();
    app.delete(&format!("/api/blasts/replies/{r2_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.get(&format!("/api/blasts/{blast_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data.replies", 0);

    Ok(())
}
