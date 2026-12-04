use std::io::Cursor;

use app::models::User;
use image::{DynamicImage, ImageFormat, RgbImage};
use laravel::http::client::Attachment;
use laravel::storage;
use laravel::testing::prelude::*;
use saola_permission::{Operation, PermissionManager, RoleRef, RoutePermissionRegistry};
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

fn make_jpeg_bytes(width: u32, height: u32) -> Vec<u8> {
    let img = DynamicImage::ImageRgb8(RgbImage::new(width, height));
    let mut buf = Vec::new();
    img.write_to(&mut Cursor::new(&mut buf), ImageFormat::Jpeg)
        .expect("encode synthetic jpeg");
    buf
}

#[laravel::test]
async fn groups_membership_topics_replies_blocks_and_owner_moderation(
    app: Application,
) -> laravel::Result<()> {
    let (owner_token, _owner_id) = register_user(&app, "chu_nhom", "chunhom@example.com").await;
    let (member_token, _member_id) = register_user(&app, "thanh_vien", "tv@example.com").await;
    let (other_token, _other_id) = register_user(&app, "nguoi_ngoai", "ngoai@example.com").await;

    // 1. Create two groups with same Vietnamese name -> auto slug suffix (`-2`)
    let g1 = app
        .post("/api/community/groups")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "name": "Hội Mê Cà Phê", "description": "Góc chia sẻ quán ngon" }))
        .await;
    g1.assert_created()
        .assert_json_path("data.slug", "hoi-me-ca-phe")
        .assert_json_path("data.member_count", 1);

    let g2 = app
        .post("/api/community/groups")
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "name": "Hội mê cà phê" }))
        .await;
    g2.assert_created()
        .assert_json_path("data.slug", "hoi-me-ca-phe-2");

    // 2. Non-member cannot post a topic -> 403; joins -> 200 -> creates topic -> 201
    app.post("/api/community/groups/hoi-me-ca-phe/topics")
        .header("authorization", &format!("Bearer {member_token}"))
        .json(json!({ "title": "Quán nào ngon", "body": "Chỉ mình với" }))
        .await
        .assert_forbidden();

    app.post("/api/community/groups/hoi-me-ca-phe/join")
        .header("authorization", &format!("Bearer {member_token}"))
        .await
        .assert_ok();

    let topic_res = app
        .post("/api/community/groups/hoi-me-ca-phe/topics")
        .header("authorization", &format!("Bearer {member_token}"))
        .json(json!({ "title": "Quán nào ngon", "body": "Chỉ mình với :D" }))
        .await;
    topic_res.assert_created();
    let topic_id = topic_res.json()["data"]["id"].as_str().unwrap().to_owned();

    // Owner replies to topic -> 201
    let reply_res = app
        .post(&format!("/api/community/groups/hoi-me-ca-phe/topics/{topic_id}/replies"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .json(json!({ "body": "Quán đầu hẻm nhé!" }))
        .await;
    reply_res.assert_created();

    app.get(&format!("/api/community/groups/hoi-me-ca-phe/topics/{topic_id}"))
        .await
        .assert_ok()
        .assert_json_count_at("data.replies", 1)
        .assert_json_path("data.replies.0.body", "Quán đầu hẻm nhé!");

    // 3. Blocking: owner blocks outsider -> outsider cannot join or delete topic
    app.delete(&format!("/api/community/topics/{topic_id}"))
        .header("authorization", &format!("Bearer {other_token}"))
        .await
        .assert_forbidden();

    app.delete("/api/community/groups/hoi-me-ca-phe")
        .header("authorization", &format!("Bearer {other_token}"))
        .await
        .assert_forbidden();

    app.post("/api/friends/nguoi_ngoai/block")
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.post("/api/community/groups/hoi-me-ca-phe/join")
        .header("authorization", &format!("Bearer {other_token}"))
        .await
        .assert_forbidden();

    // Owner cannot leave own group -> 422; member can leave
    app.delete("/api/community/groups/hoi-me-ca-phe/join")
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_status(422);

    app.delete("/api/community/groups/hoi-me-ca-phe/join")
        .header("authorization", &format!("Bearer {member_token}"))
        .await
        .assert_ok();

    // Owner deletes topic -> 200; groups search filters with ILIKE
    app.delete(&format!("/api/community/topics/{topic_id}"))
        .header("authorization", &format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.get("/api/community/groups?q=Cà+Phê")
        .await
        .assert_ok()
        .assert_json_count_at("data.groups", 2);

    Ok(())
}

#[laravel::test]
async fn reviews_validation_filtering_stars_and_deletion(app: Application) -> laravel::Result<()> {
    let (author_token, _author_id) = register_user(&app, "nguoi_viet", "viet@example.com").await;
    let (other_token, _other_id) = register_user(&app, "ban_doc", "bandoc@example.com").await;

    // Invalid rating (6) and unknown kind rejected -> 422
    app.post("/api/community/reviews")
        .header("authorization", &format!("Bearer {author_token}"))
        .json(json!({
            "kind": "movie",
            "title": "Phim hay",
            "rating": 6,
            "body": "Quá ổn",
        }))
        .await
        .assert_status(422);

    app.post("/api/community/reviews")
        .header("authorization", &format!("Bearer {author_token}"))
        .json(json!({
            "kind": "invalid",
            "title": "Sai loại",
            "rating": 4,
            "body": "Test",
        }))
        .await
        .assert_status(422);

    // Valid review -> 201 with 4 stars
    let rev = app
        .post("/api/community/reviews")
        .header("authorization", &format!("Bearer {author_token}"))
        .json(json!({
            "kind": "movie",
            "title": "Mùa Len Trâu",
            "rating": 4,
            "body": "Rất đáng xem!",
        }))
        .await;
    rev.assert_created().assert_json_path("data.stars", "★★★★☆");
    let review_id = rev.json()["data"]["id"].as_str().unwrap().to_owned();

    // Filter by kind and author
    app.get("/api/community/reviews?kind=movie")
        .await
        .assert_ok()
        .assert_json_count_at("data.reviews", 1)
        .assert_json_path("data.reviews.0.stars", "★★★★☆");

    app.get("/api/community/reviews?kind=book")
        .await
        .assert_ok()
        .assert_json_count_at("data.reviews", 0);

    app.get("/api/community/reviews?author=nguoi_viet")
        .await
        .assert_ok()
        .assert_json_count_at("data.reviews", 1);

    // Other user cannot delete -> 403; author deletes -> 200
    app.delete(&format!("/api/community/reviews/{review_id}"))
        .header("authorization", &format!("Bearer {other_token}"))
        .await
        .assert_forbidden();

    app.delete(&format!("/api/community/reviews/{review_id}"))
        .header("authorization", &format!("Bearer {author_token}"))
        .await
        .assert_ok();

    Ok(())
}

#[laravel::test]
async fn community_home_editorial_picks_and_public_search(
    app: Application,
) -> laravel::Result<()> {
    let _local_disk = storage::fake("local")?;

    let (admin_token, admin_id) = register_user(&app, "bien_tap", "bientap@example.com").await;
    let (blogger_token, _blogger_id) = register_user(&app, "ha_noi", "hanoi@example.com").await;
    let (friend_token, _friend_id) = register_user(&app, "sai_gon", "saigon@example.com").await;

    // Grant admin `community` Read/Create/Delete permissions
    app.scope(async move || {
        let mgr = laravel::resolve::<PermissionManager>().await?;
        let registry = laravel::resolve::<RoutePermissionRegistry>().await?;
        let catalog = registry.catalog(Some("admin"));
        mgr.sync_catalog(&catalog).await?;

        let editor_role = mgr.create_role("community-editor", None).await?;
        mgr.grant_permissions(editor_role.id, "admin", &[], &[Operation::Access])
            .await?;
        mgr.grant_permissions(
            editor_role.id,
            "admin",
            &["community"],
            &[Operation::Read, Operation::Create, Operation::Delete],
        )
        .await?;

        let admin_user = User::find_or_fail(admin_id.parse::<laravel::str::Uuid>().unwrap()).await?;
        mgr.assign_roles(&admin_user, &[RoleRef::from(&editor_role)])
            .await?;
        Ok::<_, laravel::Error>(())
    })
    .await?;

    // 1. Blogger creates 1 public tagged post + 1 friends-only post (must NEVER leak to community home/search)
    app.post("/api/blog/posts")
        .header("authorization", &format!("Bearer {blogger_token}"))
        .json(json!({
            "title": "Mùa thu Hà Nội",
            "content_html": "<p>Hoa sữa thơm góc phố</p>",
            "visibility": "public",
            "tags": "Mùa Thu, Hà Nội",
        }))
        .await
        .assert_created();

    app.post("/api/blog/posts")
        .header("authorization", &format!("Bearer {blogger_token}"))
        .json(json!({
            "title": "Bí mật nội bộ",
            "content_html": "<p>Chỉ bạn bè đọc</p>",
            "visibility": "friends",
            "tags": "Bí Mật",
        }))
        .await
        .assert_created();

    // 2. Upload 1 public photo and 1 private-album photo (search type=image must exclude private album!)
    app.post("/api/media/assets")
        .header("authorization", &format!("Bearer {blogger_token}"))
        .header("accept", "application/json")
        .attach("file", Attachment::from_data(make_jpeg_bytes(400, 300), "ho_guom.jpg"))
        .form([("kind", "photo"), ("caption", "Hồ Gươm sáng sớm")])
        .await
        .assert_created();

    let priv_album = app
        .post("/api/media/albums")
        .header("authorization", &format!("Bearer {blogger_token}"))
        .json(json!({ "name": "Album Kín", "visibility": "private" }))
        .await;
    priv_album.assert_created();
    let priv_album_id = priv_album.json()["data"]["id"].as_str().unwrap().to_owned();

    let priv_id_str = priv_album_id.to_string();
    app.post("/api/media/assets")
        .header("authorization", &format!("Bearer {blogger_token}"))
        .header("accept", "application/json")
        .attach("file", Attachment::from_data(make_jpeg_bytes(400, 300), "secret.jpg"))
        .form([
            ("kind", "photo"),
            ("album_id", priv_id_str.as_str()),
            ("caption", "Hồ Gươm bí mật"),
        ])
        .await
        .assert_created();

    // 3. Regular member cannot create editorial pick -> 403; admin creates notice + featured blogger
    app.post("/api/admin/community-picks")
        .header("authorization", &format!("Bearer {friend_token}"))
        .json(json!({ "kind": "notice", "title": "Chào mừng" }))
        .await
        .assert_forbidden();

    let notice = app
        .post("/api/admin/community-picks")
        .header("authorization", &format!("Bearer {admin_token}"))
        .json(json!({
            "kind": "notice",
            "title": "Sự kiện Blog cuối năm",
            "body": "Tham gia viết nhật ký nhận quà",
            "url": "/cong-dong",
        }))
        .await;
    notice.assert_created();
    let notice_id = notice.json()["data"]["id"].as_str().unwrap().to_owned();

    app.post("/api/admin/community-picks")
        .header("authorization", &format!("Bearer {admin_token}"))
        .json(json!({
            "kind": "featured",
            "username": "ha_noi",
        }))
        .await
        .assert_created();

    // 4. Community home returns daily_blogs, notices, hot_topics (<=2), featured_bloggers, latest_posts (excludes friends-only!)
    let home = app.get("/api/community/home").await;
    home.assert_ok()
        .assert_json_count_at("data.notices", 1)
        .assert_json_count_at("data.featured_bloggers", 1)
        .assert_json_count_at("data.daily_blogs", 1)
        .assert_json_count_at("data.latest_posts", 1)
        .assert_json_path("data.latest_posts.0.title", "Mùa thu Hà Nội");

    let hot_count = home.json()["data"]["hot_topics"].as_array().unwrap().len();
    assert!(hot_count >= 1 && hot_count <= 2);

    // 5. Public search across post, nickname, blog, image
    app.get("/api/community/search?type=post&q=Bí+mật")
        .await
        .assert_ok()
        .assert_json_count_at("data", 0);

    app.get("/api/community/search?type=post&q=Hà+Nội")
        .await
        .assert_ok()
        .assert_json_count_at("data", 1);

    app.get("/api/community/search?type=image&q=Hồ+Gươm")
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.title", "Hồ Gươm sáng sớm");

    app.get("/api/community/search?type=nickname&q=sai_gon")
        .await
        .assert_ok()
        .assert_json_count_at("data", 1);

    // Deleting pick soft-deletes it from home
    app.delete(&format!("/api/admin/community-picks/{notice_id}"))
        .header("authorization", &format!("Bearer {admin_token}"))
        .await
        .assert_ok();

    app.get("/api/community/home")
        .await
        .assert_ok()
        .assert_json_count_at("data.notices", 0);

    Ok(())
}
