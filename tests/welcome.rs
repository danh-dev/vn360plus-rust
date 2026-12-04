use app::models::User;
use laravel::db::{self, values};
use laravel::testing::prelude::*;
use saola_kit::envelope::{HEADER_ENVELOPE, HEADER_VIEW_REVISION};
use serde_json::json;

#[laravel::test]
async fn the_welcome_page_renders_saola_shell_and_json_envelope(app: Application) {
    let html_res = app.get("/").await;
    html_res
        .assert_ok()
        .assert_header(HEADER_VIEW_REVISION, "vn360plus-rust-v1")
        .assert_see("id=\"app-root\"")
        .assert_see("window.APP_CONFIGS")
        .assert_see("saola-initial-envelope")
        .assert_see("web.modules.home.community")
        .assert_dont_see("inertia");

    let json_res = app.get("/").header("x-saola-client", "2").await;
    json_res
        .assert_ok()
        .assert_header(HEADER_ENVELOPE, "1")
        .assert_header(HEADER_VIEW_REVISION, "vn360plus-rust-v1")
        .assert_json_path("view", "web.modules.home.community")
        .assert_json_path("auth.version", 1);
}

#[laravel::test]
async fn context_state_endpoint_returns_view_context_and_rejects_unknown(app: Application) {
    let res = app.get("/_saola/context/web").await;
    res.assert_ok()
        .assert_header(HEADER_VIEW_REVISION, "vn360plus-rust-v1")
        .assert_header("cache-control", "private, no-cache")
        .assert_json_path("context", "web")
        .assert_json_path("views", "web")
        .assert_json_path("systemData.__context__", "web");

    app.get("/_saola/context/unknown").await.assert_not_found();
}

#[laravel::test]
async fn blog_index_serves_saola_html_shell_for_browser_accept(
    app: Application,
) -> laravel::Result<()> {
    let owner = User::factory().create().await?;
    let now = laravel::now();
    app.scope(async || {
        db::table("blogs")
            .insert(values! {
                user_id: owner.id,
                slug: owner.username.as_str(),
                title: "Nhật ký",
                posts_per_page: 10,
                pageview_count: 0,
                created_at: &now,
                updated_at: &now,
            })
            .await
    })
    .await?;

    let html = app
        .get(&format!("/{}/blog", owner.username))
        .header("accept", "text/html")
        .await;
    html.assert_ok()
        .assert_header(HEADER_VIEW_REVISION, "vn360plus-rust-v1")
        .assert_see("id=\"app-root\"")
        .assert_see("saola-initial-envelope")
        .assert_see("web.modules.blog.index");

    // Ensure JSON clients continue receiving the Saola envelope unchanged.
    let envelope = app
        .get(&format!("/{}/blog", owner.username))
        .header("accept", "application/json")
        .await;
    envelope
        .assert_ok()
        .assert_header(HEADER_ENVELOPE, "1")
        .assert_json(json!({
            "data": {
                "blog": { "slug": owner.username, "title": "Nhật ký", "subtitle": null },
                "posts": {
                    "current_page": 1,
                    "per_page": 10,
                    "total": 0,
                    "last_page": 1,
                    "data": []
                }
            },
            "view": "web.modules.blog.index",
            "auth": {
                "version": 1,
                "defaultGuard": "web",
                "guards": { "web": { "user": null } }
            }
        }));

    Ok(())
}
