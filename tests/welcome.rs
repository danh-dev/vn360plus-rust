use app::models::User;
use laravel::db::{self, values};
use laravel::testing::prelude::*;
use saola_kit::envelope::{HEADER_ENVELOPE, HEADER_VIEW_REVISION};

#[laravel::test]
async fn the_welcome_page_renders_saola_shell_and_json_envelope(app: Application) {
    let html_res = app.get("/").header("accept", "text/html").await;
    html_res
        .assert_ok()
        .assert_header(HEADER_VIEW_REVISION, "vn360plus-rust-v1")
        .assert_see("id=\"app-root\"")
        .assert_see("window.APP_CONFIGS")
        .assert_see("saola-initial-envelope")
        .assert_see("web.modules.community.index")
        .assert_dont_see("inertia");

    let json_res = app.get("/").header("x-saola-client", "2").await;
    json_res
        .assert_ok()
        .assert_header(HEADER_ENVELOPE, "1")
        .assert_header(HEADER_VIEW_REVISION, "vn360plus-rust-v1")
        .assert_json_path("view", "web.modules.community.index")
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
        .get(format!("/{}/blog", owner.username))
        .header("accept", "text/html")
        .await;
    html.assert_ok()
        .assert_header(HEADER_VIEW_REVISION, "vn360plus-rust-v1")
        .assert_see("id=\"app-root\"")
        .assert_see("saola-initial-envelope")
        .assert_see("web.modules.blog.index");

    // Ensure JSON clients continue receiving the Saola envelope unchanged.
    let envelope = app
        .get(format!("/{}/blog", owner.username))
        .header("accept", "application/json")
        .await;
    envelope
        .assert_ok()
        .assert_header(HEADER_ENVELOPE, "1")
        // phong bì mang view-model của view .sao gốc: khung blog, danh sách bài (rỗng) và phân trang
        .assert_json_path("view", "web.modules.blog.index")
        .assert_json_path("data.blog.slug", owner.username.as_str())
        .assert_json_path("data.blogSettings.blog_title", "Nhật ký")
        .assert_json_count_at("data.posts", 0)
        .assert_json_path("data.lastPage", 1)
        .assert_json_path("auth.guards.web.user", serde_json::Value::Null);

    Ok(())
}

/// `PAGES` của các module là nguồn duy nhất của bảng route client: mỗi trang phải trỏ tới một route có tên và một view đã biên dịch
/// (JS cho client + Jinja cho SSR), nếu không router client điều hướng tới trang trắng.
#[laravel::test]
async fn bang_trang_cua_module_khop_route_va_view(app: Application) {
    let mut routes = std::collections::BTreeMap::new();
    for context in ["web", "admin"] {
        let state = app.get(format!("/_saola/context/{context}")).await.json();
        for r in state["routes"].as_array().expect("routes") {
            routes.insert(r["name"].as_str().unwrap().to_owned(), r.clone());
        }
    }
    for page in app::modules::PAGES.iter().flat_map(|p| p.iter()) {
        let route = routes.get(page.route).unwrap_or_else(|| panic!("{}: không có route có tên này", page.route));
        assert_eq!(route["component"], page.view, "{}", page.route);
        let (ctx, rest) = page.view.split_once('.').unwrap();
        let path = rest.replace('.', "/");
        let root = env!("CARGO_MANIFEST_DIR");
        assert!(std::path::Path::new(&format!("{root}/resources/js/saola/{ctx}/views/{path}.ts")).exists(), "{}: thiếu JS của view {}", page.route, page.view);
        assert!(std::path::Path::new(&format!("{root}/resources/views/{ctx}/{path}.html")).exists(), "{}: thiếu Jinja của view {}", page.route, page.view);
        assert_eq!(route["meta"]["middleware"][0].as_str(), page.middleware, "{}", page.route);
        // `.auth()` phải khớp nhóm `Authenticate` thật của route (chỉ thử được đường dẫn không tham số)
        let path = route["path"].as_str().unwrap();
        if !path.contains('{') {
            let res = app.get(path).header("accept", "text/html").await;
            let to_login = res.header("location").is_some_and(|l| l.ends_with("/dang-nhap"));
            assert_eq!(to_login, page.middleware == Some("auth"), "{} ({path}): status {}", page.route, res.status());
        }
    }
    assert_eq!(routes["web.community.index"]["path"], "/");
}
