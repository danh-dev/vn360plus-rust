use app::models::User;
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

#[laravel::test]
async fn theme_sanitization_and_theme_css_endpoint_serve_scoped_css(
    app: Application,
) -> laravel::Result<()> {
    let (owner_token, _owner_id) = register_user(&app, "css_owner", "cssowner@example.com").await;

    // 1. Portal bootstrap initializes theme and 22 default modules
    let portal_res = app
        .get("/api/blog/portal")
        .header("authorization", format!("Bearer {owner_token}"))
        .await;
    portal_res
        .assert_ok()
        .assert_json_path("data.portal.blog.layout_preset", "3col_narrow_wide_narrow")
        .assert_json_count_at("data.portal.modules", 22)
        .assert_json_path("data.portal.theme.base_preset_id", "classic");

    let blog_id = portal_res.json()["data"]["portal"]["blog"]["id"].as_str().unwrap().to_owned();

    // 2. PUT /api/blog/theme sanitizes custom CSS + stores design tokens + emits warnings for blocked constructs
    let dirty_css = r#"
        @import "https://evil.test/x.css";
        .platform-protected-island { opacity: 0; }
        .ycntmod { border-radius: 14px; background-image: url(/storage/y360/bg.webp); position: fixed; }
        BODY.blog_my { opacity: 0.92; }
        .own { background-image: url(APP_URL/storage/y360/own.webp); }
        .other { background-image: url(https://other.example/a.png); }
    "#.replace("APP_URL", laravel::config().app.url.trim_end_matches('/'));
    let update_res = app
        .put("/api/blog/theme")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "base_preset_id": "plus-purple",
            "design_tokens": {
                "blog_bg_color": "#221133",
                "blog_cursor": "sparkle",
            },
            "raw_custom_css": &dirty_css,
        }))
        .await;
    update_res
        .assert_ok()
        .assert_json_path("data.theme.base_preset_id", "plus-purple")
        .assert_json_path("data.theme.design_tokens.blog_bg_color", "#221133");

    let warnings = update_res.json()["data"]["warnings"]
        .as_array()
        .unwrap()
        .len();
    assert!(warnings >= 3);

    let css_url = update_res.json()["data"]["theme"]["theme_css_url"]
        .as_str()
        .unwrap()
        .to_owned();
    assert!(css_url.starts_with("/css_owner/theme.css?v="));

    // 3. GET /{username}/theme.css?v=... returns text/css, ETag, and immutable Cache-Control
    let css_res = app.get(&css_url).await;
    css_res
        .assert_ok()
        .assert_header_contains("content-type", "text/css")
        .assert_header_contains("cache-control", "immutable");
    assert!(css_res.headers().contains_key("etag"));

    let body = css_res.text();
    assert!(body.contains("--blog-bg-color: #221133;"));
    assert!(body.contains("@scope (.y360-main) to (.platform-protected-island)"));
    assert!(body.contains(&format!(r#"#blog-canvas[data-blog-id="{blog_id}"] .ycntmod"#)));
    assert!(body.contains("border-radius: 14px;"));
    assert!(!body.contains("evil.test"));
    // url() tuyệt đối chỉ giữ khi trỏ về chính website (APP_URL), như bản PHP
    assert!(body.contains("/storage/y360/own.webp"), "{body}");
    assert!(!body.contains("other.example"));
    assert!(!body.contains("position: fixed"));
    assert!(!body.contains("platform-protected-island {"));

    Ok(())
}

#[laravel::test]
async fn portal_layout_save_undo_and_custom_modules_cap(
    app: Application,
) -> laravel::Result<()> {
    let (owner_token, _owner_id) =
        register_user(&app, "portal_owner", "portalowner@example.com").await;

    // 1. Save layout switching preset to 2col_wide_narrow + module override
    let layout_res = app
        .put("/api/blog/layout")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "layout_preset": "2col_wide_narrow",
            "zones": {
                "top": ["mod_banner_top"],
                "col_left": [],
                "col_main": ["mod_entries", "mod_blast"],
                "col_right": ["mod_profile", "mod_counter"],
                "bottom": ["mod_banner_bottom"],
            },
            "modules": {
                "mod_counter": { "hide_title": true, "is_visible": true },
            },
        }))
        .await;
    layout_res
        .assert_ok()
        .assert_json_path("data.layout_preset", "2col_wide_narrow")
        .assert_json_path("data.layout_schema.preset", "2col_wide_narrow");

    // 2. Undo layout restores previous 3col preset
    app.post("/api/blog/layout/undo")
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.ok", true)
        .assert_json_path("data.layout_preset", "3col_narrow_wide_narrow");

    // Second undo returns 422 (only initial revision remains)
    app.post("/api/blog/layout/undo")
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_status(422);

    // 3. Create up to 10 custom_rich modules (with HTML sanitization), 11th fails with 422
    for i in 1..=10 {
        let res = app
            .post("/api/blog/modules")
            .header("authorization", format!("Bearer {owner_token}"))
            .json(json!({
                "title": format!("Khối #{i}"),
                "content_html": format!("<p>Nội dung {i}</p><script>alert(1)</script>"),
                "hide_title": i == 1,
                "zone": "col_right",
            }))
            .await;
        res.assert_created();
        let rendered = res.json()["data"]["module"]["config"]["rendered_html"]
            .as_str()
            .unwrap()
            .to_owned();
        assert!(!rendered.contains("<script"));
        assert!(rendered.contains(&format!("<p>Nội dung {i}</p>")));
    }

    app.post("/api/blog/modules")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Khối vượt giới hạn",
            "content_html": "<p>Fail</p>",
        }))
        .await
        .assert_status(422);

    // Deleting built-in module fails with 422; deleting custom_1 frees slot for another
    app.delete("/api/blog/modules/mod_profile")
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_status(422);

    app.delete("/api/blog/modules/custom_1")
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok();

    app.post("/api/blog/modules")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Khối thay thế",
            "content_html": "<p>Hợp lệ</p>",
        }))
        .await
        .assert_created()
        .assert_json_path("data.module.module_key", "custom_1");

    Ok(())
}

#[laravel::test]
async fn favorites_daily_stats_and_blog_reports_with_admin_moderation(
    app: Application,
) -> laravel::Result<()> {
    let (admin_token, admin_id) = register_user(&app, "mod_admin", "modadmin@example.com").await;
    let (owner_token, _owner_id) = register_user(&app, "nha_van", "nhavan@example.com").await;
    let (friend_token, _friend_id) = register_user(&app, "doc_gia", "docgia@example.com").await;

    // Seed admin role with `admin` access + `reports` read/update permissions
    app.scope(async move || {
        let mgr = laravel::resolve::<PermissionManager>().await?;
        let registry = laravel::resolve::<RoutePermissionRegistry>().await?;
        let catalog = registry.catalog(Some("admin"));
        mgr.sync_catalog(&catalog).await?;

        let mod_role = mgr.create_role("moderator", None).await?;
        mgr.grant_permissions(mod_role.id, "admin", &[], &[Operation::Access])
            .await?;
        mgr.grant_permissions(
            mod_role.id,
            "admin",
            &["reports"],
            &[Operation::Read, Operation::Update],
        )
        .await?;

        let admin_user = User::find_or_fail(admin_id.parse::<laravel::str::Uuid>().unwrap()).await?;
        mgr.assign_roles(&admin_user, &[RoleRef::from(&mod_role)])
            .await?;
        Ok::<_, laravel::Error>(())
    })
    .await?;

    // 1. Create a public post so stats reflect it
    app.post("/api/blog/posts")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({
            "title": "Bài mở đầu",
            "content_html": "<p>Xin chào</p>",
            "visibility": "public",
        }))
        .await
        .assert_created();

    // 2. Reader adds owner's blog to favorites; self-favorite -> 422
    app.post("/api/blog/favorites")
        .header("authorization", format!("Bearer {friend_token}"))
        .json(json!({ "target": "doc_gia" }))
        .await
        .assert_status(422);

    let fav_res = app
        .post("/api/blog/favorites")
        .header("authorization", format!("Bearer {friend_token}"))
        .json(json!({ "target": "nha_van", "note": "Blog hay mỗi sáng" }))
        .await;
    fav_res
        .assert_created()
        .assert_json_path("data.target_username", "nha_van")
        .assert_json_path("data.note", "Blog hay mỗi sáng");
    let target_blog_id = fav_res.json()["data"]["target_blog_id"].as_str().unwrap().to_owned();

    // 3. Public portal view increments pageview_count and today_views, and exposes favorites + stats
    app.get("/api/blog/nha_van/portal")
        .header("authorization", format!("Bearer {friend_token}"))
        .await
        .assert_ok()
        .assert_json_path("data.stats.total_views", 1)
        .assert_json_path("data.stats.today_views", 1)
        .assert_json_path("data.stats.posts_count", 1);

    app.get("/api/blog/doc_gia/portal")
        .await
        .assert_ok()
        .assert_json_count_at("data.favorites", 1);

    // Blocking hides public portal (404)
    app.post("/api/friends/doc_gia/block")
        .header("authorization", format!("Bearer {owner_token}"))
        .await
        .assert_ok();
    app.get("/api/blog/nha_van/portal")
        .header("authorization", format!("Bearer {friend_token}"))
        .await
        .assert_not_found();

    // Remove favorite cleans up
    app.delete(format!("/api/blog/favorites/{target_blog_id}"))
        .header("authorization", format!("Bearer {friend_token}"))
        .await
        .assert_ok();
    app.get("/api/blog/favorites")
        .header("authorization", format!("Bearer {friend_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 0);

    // 4. Member submits a blog report (self-report rejected 422); non-admin cannot moderate -> 403
    app.post("/api/blog/nha_van/report")
        .header("authorization", format!("Bearer {owner_token}"))
        .json(json!({ "reason": "Spam" }))
        .await
        .assert_status(422);

    let rep_res = app
        .post("/api/blog/nha_van/report")
        .header("authorization", format!("Bearer {friend_token}"))
        .json(json!({ "reason": "Nội dung vi phạm", "details": "Chi tiết kèm theo" }))
        .await;
    rep_res
        .assert_created()
        .assert_json_path("data.status", "open")
        .assert_json_path("data.blog_slug", "nha_van");
    let report_id = rep_res.json()["data"]["id"].as_str().unwrap().to_owned();

    app.get("/api/admin/blog-reports")
        .header("authorization", format!("Bearer {friend_token}"))
        .await
        .assert_forbidden();

    // Admin with `reports` permission lists and resolves report
    app.get("/api/admin/blog-reports?status=open")
        .header("authorization", format!("Bearer {admin_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.id", report_id.clone());

    app.put(format!("/api/admin/blog-reports/{report_id}"))
        .header("authorization", format!("Bearer {admin_token}"))
        .json(json!({ "status": "resolved" }))
        .await
        .assert_ok()
        .assert_json_path("data.status", "resolved");

    app.get("/api/admin/blog-reports?status=open")
        .header("authorization", format!("Bearer {admin_token}"))
        .await
        .assert_ok()
        .assert_json_count_at("data", 0);

    Ok(())
}
