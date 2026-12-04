//! Cấu hình email trong Admin → Hệ thống: nhóm `mail`, mật khẩu SMTP không trả về trình duyệt, thư thử theo chế độ gửi.
use app::models::User;
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;
use saola_kit::smtp::MailMode;
use saola_permission::{Operation, PermissionManager, PermissionRequirement, RoleRef};
use serde_json::json;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app.post("/dang-ky").form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)]).await;
    res.assert_redirect();
    res
}

async fn make_admin(username: &str) -> laravel::Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let role = mgr.create_role("Quản trị", None).await?;
    for (module, ops) in [(vec![], vec![Operation::Access]), (vec!["settings"], vec![Operation::Read, Operation::Update]), (vec!["system"], vec![Operation::Read, Operation::Update])] {
        for op in &ops {
            mgr.register_permission(&PermissionRequirement::new("admin", module.iter().copied(), *op).unwrap(), None).await?;
        }
        mgr.grant_permissions(role.id, "admin", &module, &ops).await?;
    }
    let id = laravel::db::table("users").select(("id",)).filter(laravel::db::col("username").eq(username)).first::<(laravel::str::Uuid,)>().await?.unwrap().0;
    mgr.assign_roles(&User::find_or_fail(id).await?, &[RoleRef::from(&role)]).await?;
    Ok(())
}

#[laravel::test]
async fn cau_hinh_email(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "ml_chu").await;
    register(&app, "ml_xem").await;
    app.scope(async || make_admin("ml_chu").await).await?;

    let page = app.get("/admin/settings/mail").with_cookies_from(&admin).header("x-saola-client", "2").await;
    page.assert_ok();
    let data = page.json()["data"]["editor"].clone();
    assert_eq!(data["mailTestEndpoint"], "/admin/settings/mail/test");
    assert!(data["fields"].as_array().unwrap().iter().any(|f| f["key"] == "password" && f["type"] == "secret"));
    let revision = data["document"]["revision"].as_i64().unwrap();

    // chế độ mặc định = .env; thư thử không dùng được khi .env không phải SMTP
    assert!(matches!(app.scope(async || Ok::<_, laravel::Error>(app::modules::system::mail::mode().await)).await?, MailMode::Env));
    let test = |who: &TestResponse| app.post("/admin/settings/mail/test").with_cookies_from(who).json(json!({ "recipient": "a@example.com" }));
    test(&admin).await.assert_status(422);

    // lưu SMTP: mật khẩu mã hoá, không trả lại; chế độ gửi đổi ngay
    let body = json!({ "revision": revision, "patch": { "values": { "driver": "smtp", "host": "smtp.example.com", "port": 587, "encryption": "tls", "username": "u", "password": "bí-mật-123", "from_address": "no-reply@example.com", "from_name": "VN" } } });
    let saved = app.put("/admin/settings/mail/_api").with_cookies_from(&admin).json(body).await;
    saved.assert_ok();
    assert_eq!(saved.json()["data"]["values"]["password"], "");
    assert!(!saved.json().to_string().contains("bí-mật-123"));
    match app.scope(async || Ok::<_, laravel::Error>(app::modules::system::mail::mode().await)).await? {
        MailMode::Smtp(s) => assert_eq!((s.host.as_str(), s.password.as_deref(), s.port), ("smtp.example.com", Some("bí-mật-123"), Some(587))),
        other => panic!("{other:?}"),
    }
    let raw = laravel::db::table("saola_settings").select(("document",)).filter(laravel::db::col("group_key").eq("mail")).first::<(String,)>().await?.unwrap().0;
    assert!(!raw.contains("bí-mật-123"));

    // đầu vào sai và người không có quyền
    app.post("/admin/settings/mail/test").with_cookies_from(&admin).json(json!({ "recipient": "không-phải-email" })).await.assert_status(422);
    let xem = app.post("/dang-nhap").form([("login", "ml_xem"), ("password", "secret123")]).await;
    test(&xem).await.assert_forbidden();
    Ok(())
}
