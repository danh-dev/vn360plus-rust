use app::models::User;
use app::modules::friends::{BlockService, FriendService};
use laravel::db::{self, col, values};
use laravel::testing::prelude::*;
use laravel::time::ToSpan;
use serde_json::json;

#[laravel::test]
async fn imports_blog_and_serves_legacy_urls_with_visibility_rules(app: Application) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let other = User::factory().create().await?;
    let friend = User::factory().create().await?;
    let friends = FriendService::new();
    friends.send_request(owner.id, friend.id).await?;
    friends.send_request(friend.id, owner.id).await?;
    friends.set_circle(owner.id, friend.id, Some("family")).await?;

    let now = laravel::now();
    let published = (now.clone() - 1.days()).timestamp().to_string();
    let scheduled = (now.clone() + 1.days()).timestamp().to_string();
    let stamp = now.timestamp().to_string();
    let mut posts = Vec::new();
    for (id, visibility, publication, deleted) in [
        (1001, "public", published.as_str(), None),
        (1002, "friends", published.as_str(), None),
        (1003, "family", published.as_str(), None),
        (1004, "close", published.as_str(), None),
        (1005, "private", published.as_str(), None),
        (1006, "public", scheduled.as_str(), None),
        (1007, "public", published.as_str(), Some(stamp.as_str())),
    ] {
        posts.push(json!({
            "id": id, "blog_id": 501, "author_id": owner.id, "folder_id": 601,
            "quoted_post_id": null, "title": "Bài viết cũ", "slug": "bai-cu",
            "content_html": "<p>Nội dung mẫu</p>", "content_blocks": null,
            "excerpt": "Nội dung mẫu", "visibility": visibility, "mood": null,
            "allow_comments": true, "is_highlighted": id == 1001, "view_count": 0,
            "published_at": publication, "created_at": stamp, "updated_at": stamp,
            "deleted_at": deleted,
        }));
    }
    let snapshot = json!({
        "blogs": [
            {"id": 501, "user_id": owner.id, "slug": "nhat-ky-cu", "title": "Nhật ký",
             "subtitle": null, "posts_per_page": 10, "pageview_count": 0,
             "created_at": stamp, "updated_at": stamp},
            {"id": 502, "user_id": other.id, "slug": "blog-khac", "title": "Blog khác",
             "subtitle": null, "posts_per_page": 10, "pageview_count": 0,
             "created_at": stamp, "updated_at": stamp}
        ],
        "folders": [
            {"id": 601, "blog_id": 501, "name": "Đi học", "slug": "di-hoc",
             "description": null, "sort_order": 0, "created_at": stamp, "updated_at": stamp},
            {"id": 602, "blog_id": 502, "name": "Khác", "slug": "khac",
             "description": null, "sort_order": 0, "created_at": stamp, "updated_at": stamp}
        ],
        "posts": posts,
    });

    let path = std::env::temp_dir().join(format!("vn360plus-blog-fixture-{}-{}.json", std::process::id(), owner.id));
    let path_arg = path.to_str().expect("UTF-8 temp path");
    let mut mismatched = snapshot.clone();
    mismatched["posts"][0]["folder_id"] = json!(602);
    tokio::fs::write(&path, mismatched.to_string()).await?;
    app.command_args(["blog:import", path_arg]).await.assert_failed();
    assert_eq!(db::table("blogs").count().await?, 0);

    tokio::fs::write(&path, snapshot.to_string()).await?;
    let imported = app.command_args(["blog:import", path_arg]).await;
    tokio::fs::remove_file(&path).await?;
    imported.assert_successful();

    let legacy = |n: u64| app::modules::blog::import::legacy_uuid(n);
    // cùng slug trong một blog: bài sau nhận hậu tố theo id cũ
    let canonical = format!("/{}/blog/bai-cu", owner.username);
    app.get("/nhat-ky-cu/blog?folder=di-hoc")
        .header("accept", "application/json")
        .await
        .assert_ok()
        .assert_json_count_at("data.posts", 1)
        .assert_json_path("data.posts.0.url", canonical.as_str());
    app.get(&canonical).header("accept", "application/json").await.assert_ok().assert_json_path("data.post.id", legacy(1001).to_string());
    let moved = app.get("/nhat-ky-cu/blog/1001-slug-truoc-day").await;
    assert_eq!(moved.status().as_u16(), 301);
    assert_eq!(moved.header("location").unwrap(), canonical.as_str());
    app.get("/blog-khac/blog/1001-bai-cu").header("accept", "application/json").await.assert_not_found();
    for id in 1002..=1007 {
        app.get(format!("/nhat-ky-cu/blog/{id}")).await.assert_not_found();
    }

    app.get("/nhat-ky-cu/blog")
        .header("accept", "application/json")
        .acting_as(&friend)
        .await
        .assert_ok()
        .assert_json_count_at("data.posts", 3);
    app.get("/nhat-ky-cu/blog/bai-cu-3")
        .acting_as(&friend)
        .await
        .assert_ok();
    app.get("/nhat-ky-cu/blog/1004-bai-cu")
        .acting_as(&friend)
        .await
        .assert_not_found();
    app.get("/nhat-ky-cu/blog/bai-cu-6")
        .acting_as(&owner)
        .await
        .assert_ok();

    BlockService::new().block(owner.id, friend.id).await?;
    app.get("/nhat-ky-cu/blog/1002-bai-cu")
        .acting_as(&friend)
        .await
        .assert_not_found();

    db::table("folders")
        .insert(values! { id: laravel::str::uuid7(), blog_id: legacy(501), name: "Mới", slug: "moi", created_at: &now, updated_at: &now })
        .await?;

    db::table("folders").filter(col("id").eq(legacy(601))).delete().await?;
    app.get(&canonical).header("accept", "application/json").await.assert_ok().assert_json_path("data.post.folder_name", "");
    Ok(())
}

#[laravel::test]
#[ignore = "requires an export of a local PHP source database"]
async fn rehearses_exported_php_blog_snapshot(app: Application) -> laravel::Result<()> {
    let path = std::env::var("VN360PLUS_BLOG_SNAPSHOT").expect("path to a PHP Blog export");
    let snapshot: serde_json::Value = serde_json::from_slice(&tokio::fs::read(&path).await?)
        .expect("valid Blog export");
    let blogs = snapshot["blogs"].as_array().expect("blogs array");
    let posts = snapshot["posts"].as_array().expect("posts array");
    let folders = snapshot["folders"].as_array().expect("folders array");

    let user_ids: std::collections::BTreeSet<String> = blogs
        .iter()
        .map(|blog| app::modules::blog::import::legacy_uuid(blog["user_id"].as_u64().unwrap()).to_string())
        .chain(posts.iter().map(|post| app::modules::blog::import::legacy_uuid(post["author_id"].as_u64().unwrap()).to_string()))
        .collect();
    let now = laravel::now();
    let password = laravel::hash::make("unused-test-password").await?;
    for id in user_ids {
        let username = format!("snapshot_{id}");
        let email = format!("{username}@example.test");
        db::table("users")
            .insert(values! {
                id: id.parse::<laravel::str::Uuid>().unwrap(), username: username.as_str(), email: email.as_str(),
                password: password.as_str(), created_at: &now, updated_at: &now,
            })
            .await?;
    }

    app.command_args(["blog:import", path.as_str()])
        .await
        .assert_successful();
    assert_eq!(db::table("blogs").count().await?, blogs.len() as u64);
    assert_eq!(db::table("folders").count().await?, folders.len() as u64);
    assert_eq!(db::table("posts").count().await?, posts.len() as u64);

    let (blog_slug, post_id, post_slug) = db::query!(
        "SELECT blogs.slug, posts.id, posts.slug FROM blogs JOIN posts ON posts.blog_id = blogs.id
         WHERE posts.visibility = 'public' AND posts.deleted_at IS NULL
           AND posts.published_at <= {now}
         ORDER BY posts.id LIMIT 1"
    )
    .select_one_as::<(String, laravel::str::Uuid, String)>()
    .await?
    .expect("snapshot contains a published public post");
    app.get(format!("/{blog_slug}/blog")).await.assert_ok();
    app.get(format!("/{blog_slug}/blog/{post_slug}"))
        .header("accept", "application/json")
        .await
        .assert_ok()
        .assert_json_path("data.post.id", post_id);
    Ok(())
}
