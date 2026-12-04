use app::modules::auth::TOKENABLE_TYPE;
use app::modules::friends::Friendship;
use laravel::model::create;
use laravel::testing::prelude::*;
use laravel::time::ToSpan;
use saola_kit::tokens::TokenStore;
use serde_json::json;

async fn register_user(app: &Application, username: &str, display_name: &str) -> (String, String) {
    let res = app
        .post("/api/auth/register")
        .json(json!({
            "username": username,
            "email": format!("{username}@example.com"),
            "password": "secret-123",
            "display_name": display_name,
            "device": "web",
        }))
        .await;
    res.assert_created();
    let payload = res.json();
    (
        payload["data"]["token"].as_str().unwrap().to_owned(),
        payload["data"]["user"]["id"].as_str().unwrap().to_owned(),
    )
}

fn bearer(token: &str) -> String {
    format!("Bearer {token}")
}

#[laravel::test]
async fn saves_favourite_lists_and_exposes_only_non_empty_ones(
    app: Application,
) -> laravel::Result<()> {
    let (token, user_id) = register_user(&app, "hoa_list", "Hoa").await;

    // All four types are editable, with default titles
    app.get("/api/profile/me/lists")
        .header("authorization", &bearer(&token))
        .await
        .assert_ok()
        .assert_json_count_at("data", 4)
        .assert_json_path("data.0.type", "books")
        .assert_json_path("data.0.title", "Sách yêu thích")
        .assert_json_count_at("data.0.items", 0);

    // Save books (blank lines dropped) and an empty music list
    app.put("/api/profile/me/lists")
        .header("authorization", &bearer(&token))
        .json(json!({
            "lists": {
                "books": { "title": "Sách gối đầu", "items": ["Dế Mèn", "  ", "Tắt đèn "] },
                "music": { "items": [] },
            }
        }))
        .await
        .assert_ok()
        .assert_json_path("data.0.title", "Sách gối đầu")
        .assert_json_count_at("data.0.items", 2)
        .assert_json_path("data.0.items.1", "Tắt đèn");

    // Unknown type and too many items are rejected
    app.put("/api/profile/me/lists")
        .header("authorization", &bearer(&token))
        .json(json!({ "lists": { "games": { "items": ["x"] } } }))
        .await
        .assert_status(422);

    let too_many: Vec<String> = (0..21).map(|i| format!("Mục {i}")).collect();
    app.put("/api/profile/me/lists")
        .header("authorization", &bearer(&token))
        .json(json!({ "lists": { "movies": { "items": too_many } } }))
        .await
        .assert_status(422);

    // Public view only shows the non-empty list
    app.get("/api/profile/hoa_list/lists")
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.type", "books");

    app.put("/api/profile/me/lists")
        .header("authorization", &bearer(&token))
        .json(json!({ "lists": { "books": { "items": ["Số đỏ"] } } }))
        .await
        .assert_ok()
        .assert_json_path("data.0.items.0", "Số đỏ");

    // Clearing books removes it
    app.put("/api/profile/me/lists")
        .header("authorization", &bearer(&token))
        .json(json!({ "lists": { "books": { "items": [] } } }))
        .await
        .assert_ok();

    app.get("/api/profile/hoa_list/lists")
        .await
        .assert_ok()
        .assert_json_count_at("data", 0);

    // Chat-only token cannot touch profile extensions
    let chat_token = app
        .scope(async || TokenStore::create_token(TOKENABLE_TYPE, user_id.parse::<laravel::str::Uuid>().unwrap(), "buzz", &["chat"], None).await)
        .await?
        .plain_text_token;
    app.get("/api/profile/me/lists")
        .header("authorization", &bearer(&chat_token))
        .await
        .assert_forbidden();

    Ok(())
}

#[laravel::test]
async fn friends_write_testimonials_that_show_only_after_approval(
    app: Application,
) -> laravel::Result<()> {
    let (owner_token, owner_id) = register_user(&app, "chu_nha", "Chủ Nhà").await;
    let (friend_token, friend_id) = register_user(&app, "ban_than", "Bạn Thân").await;
    let (stranger_token, _) = register_user(&app, "nguoi_la", "Người Lạ").await;

    // Strangers cannot write testimonials
    app.post("/api/profile/chu_nha/testimonials")
        .header("authorization", &bearer(&stranger_token))
        .json(json!({ "content": "Xin chào" }))
        .await
        .assert_forbidden();

    app.scope(async || {
        create!(Friendship {
            requester_id: owner_id.parse::<laravel::str::Uuid>().unwrap(),
            addressee_id: friend_id.parse::<laravel::str::Uuid>().unwrap(),
            status: Friendship::STATUS_ACCEPTED,
        })
        .await
    })
    .await?;

    // Friend writes a testimonial: pending, not public yet
    let written = app
        .post("/api/profile/chu_nha/testimonials")
        .header("authorization", &bearer(&friend_token))
        .json(json!({ "content": "Người bạn tuyệt vời nhất!" }))
        .await;
    written
        .assert_created()
        .assert_json_path("data.approved", false);
    let testimonial_id = written.json()["data"]["id"].as_str().unwrap().to_owned();

    app.get("/api/profile/chu_nha/testimonials")
        .await
        .assert_ok()
        .assert_json_count_at("data", 0);

    app.get("/api/profile/me/testimonials")
        .header("authorization", &bearer(&owner_token))
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.approved", false)
        .assert_json_path("data.0.author.username", "ban_than");

    // Only the owner can approve
    app.post(&format!("/api/profile/me/testimonials/{testimonial_id}/approve"))
        .header("authorization", &bearer(&friend_token))
        .await
        .assert_forbidden();

    app.post(&format!("/api/profile/me/testimonials/{testimonial_id}/approve"))
        .header("authorization", &bearer(&owner_token))
        .await
        .assert_ok()
        .assert_json_path("data.approved", true);

    app.get("/api/profile/chu_nha/testimonials")
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.content", "Người bạn tuyệt vời nhất!")
        .assert_json_path("data.0.author.display_name", "Bạn Thân");

    // Rewriting resets approval (same row, hidden again)
    app.post("/api/profile/chu_nha/testimonials")
        .header("authorization", &bearer(&friend_token))
        .json(json!({ "content": "Viết lại nè" }))
        .await
        .assert_created()
        .assert_json_path("data.id", testimonial_id.clone())
        .assert_json_path("data.approved", false);

    app.get("/api/profile/chu_nha/testimonials")
        .await
        .assert_ok()
        .assert_json_count_at("data", 0);

    // Approve again, then blocking the author hides it publicly
    app.post(&format!("/api/profile/me/testimonials/{testimonial_id}/approve"))
        .header("authorization", &bearer(&owner_token))
        .await
        .assert_ok();

    app.post("/api/friends/ban_than/block")
        .header("authorization", &bearer(&owner_token))
        .await
        .assert_ok();

    app.get("/api/profile/chu_nha/testimonials")
        .await
        .assert_ok()
        .assert_json_count_at("data", 0);

    // The author can still delete their own testimonial; strangers cannot
    app.delete(&format!("/api/profile/me/testimonials/{testimonial_id}"))
        .header("authorization", &bearer(&stranger_token))
        .await
        .assert_forbidden();

    app.delete(&format!("/api/profile/me/testimonials/{testimonial_id}"))
        .header("authorization", &bearer(&friend_token))
        .await
        .assert_ok()
        .assert_json_path("data", true);

    app.delete(&format!("/api/profile/me/testimonials/{testimonial_id}"))
        .header("authorization", &bearer(&owner_token))
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn records_recent_visitors_with_throttling_and_block_filtering(
    app: Application,
) -> laravel::Result<()> {
    let (owner_token, _) = register_user(&app, "nha_an", "An").await;
    let (binh_token, _) = register_user(&app, "khach_binh", "Bình").await;
    let (chi_token, _) = register_user(&app, "khach_chi", "Chi").await;

    app.post("/api/profile/nha_an/visit")
        .header("accept", "application/json")
        .await
        .assert_unauthorized();

    // Self-visits are ignored
    app.post("/api/profile/nha_an/visit")
        .header("authorization", &bearer(&owner_token))
        .await
        .assert_ok()
        .assert_json_path("data.recorded", false);

    app.post("/api/profile/nha_an/visit")
        .header("authorization", &bearer(&binh_token))
        .await
        .assert_ok()
        .assert_json_path("data.recorded", true);

    // A repeat visit within the throttle window is skipped
    app.post("/api/profile/nha_an/visit")
        .header("authorization", &bearer(&binh_token))
        .await
        .assert_ok()
        .assert_json_path("data.recorded", false);

    app.travel(10.minutes());
    app.post("/api/profile/nha_an/visit")
        .header("authorization", &bearer(&binh_token))
        .await
        .assert_ok()
        .assert_json_path("data.recorded", true);

    app.post("/api/profile/nha_an/visit")
        .header("authorization", &bearer(&chi_token))
        .await
        .assert_ok()
        .assert_json_path("data.recorded", true);

    let visitors = app
        .get("/api/profile/me/visitors")
        .header("authorization", &bearer(&owner_token))
        .await;
    visitors.assert_ok().assert_json_count_at("data", 2);
    let usernames: Vec<String> = visitors.json()["data"]
        .as_array()
        .unwrap()
        .iter()
        .map(|v| v["username"].as_str().unwrap().to_owned())
        .collect();
    assert!(usernames.contains(&"khach_binh".to_owned()));
    assert!(usernames.contains(&"khach_chi".to_owned()));

    // Blocking a visitor hides them from the list and stops new visits being recorded
    app.post("/api/friends/khach_binh/block")
        .header("authorization", &bearer(&owner_token))
        .await
        .assert_ok();

    app.get("/api/profile/me/visitors")
        .header("authorization", &bearer(&owner_token))
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.username", "khach_chi");

    app.post("/api/profile/nha_an/visit")
        .header("authorization", &bearer(&binh_token))
        .await
        .assert_ok()
        .assert_json_path("data.recorded", false);

    // Unknown profile -> 404
    app.post("/api/profile/khong_ton_tai/visit")
        .header("authorization", &bearer(&binh_token))
        .await
        .assert_not_found();

    Ok(())
}
