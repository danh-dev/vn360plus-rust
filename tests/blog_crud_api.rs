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
        .post(format!("/api/friends/{username_b}/request"))
        .header("authorization", format!("Bearer {token_a}"))
        .await;
    req.assert_created();
    let friendship_id = req.json()["data"]["id"].as_str().unwrap().to_owned();

    app.post(format!("/api/friends/requests/{friendship_id}/accept"))
        .header("authorization", format!("Bearer {token_b}"))
        .await
        .assert_ok();
}

#[laravel::test]
async fn blog_folders_posts_sanitization_and_tags_crud_flow(
    app: Application,
) -> laravel::Result<()> {
    let (owner_token, _owner_id) = register_user(&app, "ha_chi", "hachi@example.com").await;
    let (other_token, _other_id) = register_user(&app, "minh_anh", "minhanh@example.com").await;

    // 1. GET /api/blog/me lazily initializes blog; PUT updates it
    app.get("/api/blog/me")
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.blog.slug", "ha_chi");

    app.put("/api/blog/me")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Nhật ký Hà Chi",
            "subtitle": "Góc nhỏ mỗi ngày",
            "posts_per_page": 5,
            "slug": "nhat-ky-ha-chi",
        }))
        .await
        .assert_ok()
        .assert_json_path("data.slug", "nhat-ky-ha-chi")
        .assert_json_path("data.posts_per_page", 5);

    // 2. Folders CRUD and cross-blog ownership protection
    let folder_res = app
        .post("/api/blog/folders")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({ "name": "Đời sống Sài Gòn", "sort_order": 1 }))
        .await;
    folder_res.assert_created();
    let folder_id = folder_res.json()["data"]["id"].as_str().unwrap().to_owned();
    assert_eq!(folder_res.json()["data"]["slug"], "doi-song-sai-gon");

    let other_folder_res = app
        .post("/api/blog/folders")
        .header("authorization", format!("Bearer {other_token}"))
        .json(json!({ "name": "Của người khác" }))
        .await;
    other_folder_res.assert_created();
    let other_folder_id = other_folder_res.json()["data"]["id"].as_str().unwrap().to_owned();

    // Cannot create post referencing another user's folder -> 422
    app.post("/api/blog/posts")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Sai thư mục",
            "content_html": "<p>Test</p>",
            "folder_id": other_folder_id,
        }))
        .await
        .assert_status(422);

    // 3. Create post with dangerous HTML -> ammonia sanitizes, slugifies Vietnamese, computes excerpt, syncs tags
    let dirty_html = r#"<div>Xin chào <b>Sài Gòn</b></div><script>alert(1)</script><a href="javascript:alert(1)">bad</a><img src="https://example.com/a.jpg" onerror="evil()" alt="pic"><span style="color:red;position:fixed">ok</span>"#;
    let post_res = app
        .post("/api/blog/posts")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Ngày nắng đẹp ở Sài Gòn!",
            "content_html": dirty_html,
            "folder_id": folder_id,
            "visibility": "public",
            "mood": "happy",
            "tags": "Sài Gòn, Nhật Ký, sài gòn",
        }))
        .await;
    post_res.assert_created();
    let post_json = post_res.json();
    let post_id = post_json["data"]["id"].as_str().unwrap().to_owned();
    let clean_html = post_json["data"]["content_html"].as_str().unwrap();

    assert_eq!(post_json["data"]["slug"], "ngay-nang-dep-o-sai-gon");
    assert!(!clean_html.contains("<script"));
    assert!(!clean_html.contains("javascript:"));
    assert!(!clean_html.contains("onerror"));
    assert!(!clean_html.contains("position:fixed"));
    assert!(clean_html.contains("<p>Xin chào <b>Sài Gòn</b></p>"));
    assert!(clean_html.contains("<span style=\"color:red\">ok</span>"));
    assert_eq!(post_json["data"]["tags"].as_array().unwrap().len(), 2);

    // Filter blog index by tag slug
    app.get("/nhat-ky-ha-chi/blog?tag=sai-gon")
        .header("accept", "application/json")
        .await
        .assert_ok()
        .assert_json_count_at("data.posts", 1)
        .assert_json_path("data.posts.0.id", post_id.clone());

    app.get("/nhat-ky-ha-chi/blog?tag=khong-co")
        .header("accept", "application/json")
        .await
        .assert_ok()
        .assert_json_count_at("data.posts", 0);

    // Non-owner cannot update or delete -> 403
    app.put(format!("/api/blog/posts/{post_id}"))
        .header("authorization", format!("Bearer {other_token}"))
        .json(json!({ "title": "Hack", "content_html": "<p>Nope</p>" }))
        .await
        .assert_forbidden();

    app.delete(format!("/api/blog/posts/{post_id}"))
        .header("authorization", format!("Bearer {other_token}"))
        .await
        .assert_forbidden();

    // Update post & re-sync tags
    let updated = app
        .put(format!("/api/blog/posts/{post_id}"))
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Ngày mưa Sài Gòn",
            "content_html": "<p>Nội dung mới</p>",
            "folder_id": folder_id,
            "visibility": "public",
            "tags": "Mưa",
        }))
        .await;
    updated.assert_ok();
    // đổi tiêu đề không đổi URL (SEO)
    assert_eq!(updated.json()["data"]["slug"], "ngay-nang-dep-o-sai-gon");
    assert_eq!(updated.json()["data"]["tags"].as_array().unwrap().len(), 1);
    assert_eq!(updated.json()["data"]["tags"][0]["slug"], "mua");

    // Delete folder preserves post with folder_id = null
    app.delete(format!("/api/blog/folders/{folder_id}"))
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.get("/nhat-ky-ha-chi/blog/ngay-nang-dep-o-sai-gon")
        .header("accept", "application/json")
        .await
        .assert_ok()
        .assert_json_path("data.post.folder_name", "")
        .assert_json_path("data.post.tags.0.slug", "mua");

    // Soft-delete post -> public show returns 404
    app.delete(format!("/api/blog/posts/{post_id}"))
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok();
    app.get("/nhat-ky-ha-chi/blog/ngay-nang-dep-o-sai-gon")
        .header("accept", "application/json")
        .await
        .assert_not_found();

    Ok(())
}

#[laravel::test]
async fn post_url_is_slug_only_unique_per_blog_and_kept_on_edit(app: Application) -> laravel::Result<()> {
    let (token, _) = register_user(&app, "ha_chi", "hachi@example.com").await;
    let (other_token, _) = register_user(&app, "minh_anh", "minhanh@example.com").await;
    let create = |token: String| {
        app.post("/api/blog/posts")
            .header("authorization", format!("Bearer {token}"))
            .json(json!({ "title": "Ngày mưa", "content_html": "<p>Mưa</p>", "visibility": "public" }))
    };
    let first = create(token.clone()).await;
    first.assert_created();
    assert_eq!(first.json()["data"]["slug"], "ngay-mua");
    let second = create(token.clone()).await;
    assert_eq!(second.json()["data"]["slug"], "ngay-mua-2");
    let second_id = second.json()["data"]["id"].as_str().unwrap().to_owned();
    // blog khác không ảnh hưởng
    assert_eq!(create(other_token).await.json()["data"]["slug"], "ngay-mua");

    let put = |slug: Option<&str>| {
        let mut body = json!({ "title": "Tiêu đề mới hẳn", "content_html": "<p>Mưa</p>", "visibility": "public" });
        if let Some(slug) = slug {
            body["slug"] = json!(slug);
        }
        app.put(format!("/api/blog/posts/{second_id}")).header("authorization", format!("Bearer {token}")).json(body)
    };
    put(None).await.assert_ok().assert_json_path("data.slug", "ngay-mua-2");
    put(Some("ngay-mua")).await.assert_unprocessable();
    put(Some("Mưa chiều thứ Bảy")).await.assert_ok().assert_json_path("data.slug", "mua-chieu-thu-bay");

    // URL cũ (slug trước đây, dạng {id}-{slug} của bản trước) → 301 về URL chuẩn, giữ query
    for old in ["ngay-mua-2?trang=2".to_owned(), format!("{second_id}-ngay-mua?trang=2")] {
        let moved = app.get(format!("/ha_chi/blog/{old}")).await;
        assert_eq!(moved.status().as_u16(), 301, "{old}");
        assert_eq!(moved.header("location").unwrap(), "/ha_chi/blog/mua-chieu-thu-bay?trang=2");
    }
    app.get("/ha_chi/blog/mua-chieu-thu-bay").header("accept", "application/json").await.assert_ok().assert_json_path("data.post.id", second_id.as_str());

    // đổi lại slug cũ: không còn chuyển hướng vòng
    put(Some("ngay-mua-2")).await.assert_ok();
    app.get("/ha_chi/blog/ngay-mua-2").header("accept", "application/json").await.assert_ok();
    assert_eq!(app.get("/ha_chi/blog/mua-chieu-thu-bay").await.header("location").unwrap(), "/ha_chi/blog/ngay-mua-2");

    // bài mới trùng tên với slug đã nhường: lấy lại slug, bài cũ không còn bị chuyển hướng tới
    let third = app
        .post("/api/blog/posts")
        .header("authorization", format!("Bearer {token}"))
        .json(json!({ "title": "Mưa chiều thứ Bảy", "content_html": "<p>Khác</p>", "visibility": "public" }))
        .await;
    assert_eq!(third.json()["data"]["slug"], "mua-chieu-thu-bay");
    app.get("/ha_chi/blog/mua-chieu-thu-bay")
        .header("accept", "application/json")
        .await
        .assert_ok()
        .assert_json_path("data.post.id", third.json()["data"]["id"].as_str().unwrap());
    Ok(())
}

#[laravel::test]
async fn comments_enforce_visibility_threading_allow_comments_and_blocks(
    app: Application,
) -> laravel::Result<()> {
    let (owner_token, _owner_id) = register_user(&app, "chu_blog", "chublog@example.com").await;
    let (friend_token, _friend_id) = register_user(&app, "ban_than", "banthan@example.com").await;
    let (stranger_token, _stranger_id) = register_user(&app, "nguoi_la", "nguoila@example.com").await;

    make_friends(&app, &owner_token, "ban_than", &friend_token).await;

    // Create a friends-only post
    let post_res = app
        .post("/api/blog/posts")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Bài riêng cho bạn bè",
            "content_html": "<p>Chia sẻ nội bộ</p>",
            "visibility": "friends",
            "allow_comments": true,
        }))
        .await;
    post_res.assert_created();
    let post_id = post_res.json()["data"]["id"].as_str().unwrap().to_owned();

    // Stranger cannot read or comment on friends-only post -> 404
    app.get(format!("/api/blog/posts/{post_id}/comments"))
        .await
        .assert_not_found();
    app.get(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {stranger_token}"))
        .await
        .assert_not_found();
    app.post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {stranger_token}"))
        .json(json!({ "body": "Lén bình luận" }))
        .await
        .assert_not_found();

    // Friend posts root comment, owner replies, friend replies to owner's reply -> flattened to root parent_id!
    let c1 = app
        .post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {friend_token}"))
        .json(json!({ "body": "Bình luận gốc" }))
        .await;
    c1.assert_created();
    let c1_id = c1.json()["data"]["id"].as_str().unwrap().to_owned();
    assert_eq!(c1.json()["data"]["parent_id"], Value::Null);

    let c2 = app
        .post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({ "body": "Trả lời cấp 1", "parent_id": c1_id }))
        .await;
    c2.assert_created();
    let c2_id = c2.json()["data"]["id"].as_str().unwrap().to_owned();
    assert_eq!(c2.json()["data"]["parent_id"], c1_id);

    let c3 = app
        .post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {friend_token}"))
        .json(json!({ "body": "Trả lời vào trả lời", "parent_id": c2_id }))
        .await;
    c3.assert_created();
    let c3_id = c3.json()["data"]["id"].as_str().unwrap().to_owned();
    assert_eq!(c3.json()["data"]["parent_id"], c1_id);

    app.get(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {friend_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 3);

    // Turning off allow_comments blocks friend (403) while owner can still comment
    app.put(format!("/api/blog/posts/{post_id}"))
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Bài riêng cho bạn bè",
            "content_html": "<p>Chia sẻ nội bộ</p>",
            "visibility": "friends",
            "allow_comments": false,
        }))
        .await
        .assert_ok();

    app.post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {friend_token}"))
        .json(json!({ "body": "Không được phép nữa" }))
        .await
        .assert_forbidden();

    app.post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({ "body": "Chủ blog vẫn ghi chú được" }))
        .await
        .assert_created();

    // Stranger cannot delete; author can delete own comment; blog owner can delete friend's comment
    app.delete(format!("/api/blog/comments/{c1_id}"))
        .header("authorization", format!("Bearer {stranger_token}"))
        .await
        .assert_forbidden();

    app.delete(format!("/api/blog/comments/{c3_id}"))
        .header("authorization", format!("Bearer {friend_token}"))
        .await
        .assert_ok();

    app.delete(format!("/api/blog/comments/{c1_id}"))
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    // Make post public, then stranger blocks friend -> stranger no longer sees friend's comments
    app.put(format!("/api/blog/posts/{post_id}"))
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Bài công khai",
            "content_html": "<p>Công khai</p>",
            "visibility": "public",
            "allow_comments": true,
        }))
        .await
        .assert_ok();

    let c4 = app
        .post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {friend_token}"))
        .json(json!({ "body": "Bình luận công khai của bạn thân" }))
        .await;
    c4.assert_created();

    app.post("/api/friends/ban_than/block")
        .header("authorization", format!("Bearer {stranger_token}"))
        .await
        .assert_ok();

    let list_for_stranger = app
        .get(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", format!("Bearer {stranger_token}"))
        .await;
    list_for_stranger.assert_ok();
    assert!(
        list_for_stranger.json()["data"]
            .as_array()
            .unwrap()
            .iter()
            .all(|c| c["body"] != "Bình luận công khai của bạn thân")
    );

    Ok(())
}

#[laravel::test]
async fn guestbook_enforces_private_entries_blocks_and_deletion(
    app: Application,
) -> laravel::Result<()> {
    let (owner_token, _) = register_user(&app, "chu_nha", "chunha@example.com").await;
    let (guest_author_token, _) = register_user(&app, "khach_viet", "khach@example.com").await;
    let (other_token, _) = register_user(&app, "nguoi_xem", "nguoixem@example.com").await;

    // Ensure blog exists
    app.get("/api/blog/me")
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    // Public entry & private entry written by guest_author
    let pub_res = app
        .post("/api/blog/chu_nha/guestbook")
        .header("authorization", format!("Bearer {guest_author_token}"))
        .json(json!({ "body": "Chúc blog vui vẻ!", "is_private": false }))
        .await;
    pub_res.assert_created();
    let pub_id = pub_res.json()["data"]["id"].as_str().unwrap().to_owned();

    let priv_res = app
        .post("/api/blog/chu_nha/guestbook")
        .header("authorization", format!("Bearer {guest_author_token}"))
        .json(json!({ "body": "Nhắn riêng cho chủ nhà", "is_private": true }))
        .await;
    priv_res.assert_created();
    let priv_id = priv_res.json()["data"]["id"].as_str().unwrap().to_owned();

    // Anonymous and third-party see only public entry (1); owner and author see both (2)
    app.get("/api/blog/chu_nha/guestbook")
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.id", pub_id.clone());

    app.get("/api/blog/chu_nha/guestbook")
        .header("authorization", format!("Bearer {other_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 1);

    app.get("/api/blog/chu_nha/guestbook")
        .header("authorization", format!("Bearer {guest_author_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 2);

    app.get("/api/blog/chu_nha/guestbook")
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 2);

    // Third party cannot delete -> 403; author deletes private entry; owner deletes public entry
    app.delete(format!("/api/blog/guestbook/{priv_id}"))
        .header("authorization", format!("Bearer {other_token}"))
        .await
        .assert_forbidden();

    app.delete(format!("/api/blog/guestbook/{priv_id}"))
        .header("authorization", format!("Bearer {guest_author_token}"))
        .await
        .assert_ok();

    app.delete(format!("/api/blog/guestbook/{pub_id}"))
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    // Owner blocks guest_author -> guest_author gets 403 on write and 404 on read
    app.post("/api/friends/khach_viet/block")
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.post("/api/blog/chu_nha/guestbook")
        .header("authorization", format!("Bearer {guest_author_token}"))
        .json(json!({ "body": "Bị chặn rồi" }))
        .await
        .assert_forbidden();

    app.get("/api/blog/chu_nha/guestbook")
        .header("authorization", format!("Bearer {guest_author_token}"))
        .await
        .assert_not_found();

    Ok(())
}
