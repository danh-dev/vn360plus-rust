//! Trang tài khoản `/users/profile` bằng view .sao gốc: tên hiển thị, email, đổi mật khẩu (form fetch JSON và form thường).
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)])
        .await;
    res.assert_redirect();
    res
}

#[laravel::test]
async fn trang_tai_khoan_doi_ten_email_mat_khau(app: Application) -> laravel::Result<()> {
    app.get("/users/profile").header("accept", "application/json").await.assert_unauthorized();
    let toi = register(&app, "tk_toi").await;
    register(&app, "tk_khac").await;

    let trang = app.get("/users/profile").with_cookies_from(&toi).header("accept", "text/html").await;
    trang.assert_ok();
    assert!(trang.text().contains("data-server-rendered=\"true\"") && trang.text().contains("tk_toi@example.com"));

    // đổi tên + email (JSON như UserForms.ts)
    let ok = app.put("/users/profile").with_cookies_from(&toi).header("accept", "application/json").form([("name", "Tôi Mới"), ("email", "Moi@Example.com")]).await;
    ok.assert_ok();
    let env = app.get("/users/profile").with_cookies_from(&toi).header("x-saola-client", "2").await;
    env.assert_json_path("view", "web.modules.profile.account").assert_json_path("data.user.name", "Tôi Mới").assert_json_path("data.user.email", "moi@example.com").assert_json_path("data.authUser.display_name", "Tôi Mới");

    // email trùng / sai → 422, không đổi
    app.put("/users/profile").with_cookies_from(&toi).header("accept", "application/json").form([("email", "tk_khac@example.com")]).await.assert_status(422);
    app.put("/users/profile").with_cookies_from(&toi).header("accept", "application/json").form([("email", "khong-phai-email")]).await.assert_status(422);
    app.put("/users/profile").with_cookies_from(&toi).header("accept", "application/json").form([("name", "  ")]).await.assert_status(422);
    // form thường: chuyển hướng về trang kèm thông báo
    app.put("/users/profile").with_cookies_from(&toi).form([("name", "Tên Khác")]).await.assert_redirect_to("/users/profile");

    // mật khẩu: sai hiện tại / ngắn / không khớp / trùng cũ đều 422
    for (cur, new, confirm) in [("sai-mat-khau", "mat-khau-moi-12345", "mat-khau-moi-12345"), ("secret123", "ngan", "ngan"), ("secret123", "mat-khau-moi-12345", "khac-xa-lam-123"), ("secret123", "secret123", "secret123")] {
        app.put("/users/password").with_cookies_from(&toi).header("accept", "application/json").form([("current_password", cur), ("password", new), ("password_confirmation", confirm)]).await.assert_status(422);
    }
    app.put("/users/password").with_cookies_from(&toi).header("accept", "application/json").form([("current_password", "secret123"), ("password", "mat-khau-moi-12345"), ("password_confirmation", "mat-khau-moi-12345")]).await.assert_ok();
    app.post("/dang-nhap").form([("login", "tk_toi"), ("password", "mat-khau-moi-12345")]).await.assert_redirect_to("/");
    Ok(())
}
