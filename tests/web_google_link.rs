//! Liên kết Google ở Cài đặt: trạng thái đã liên kết, nút chỉ hiện khi bật Google, lỗi từ callback hiển thị ở trang Cài đặt.
use app::modules::auth::service::AuthService;
use laravel::testing::prelude::*;

#[laravel::test]
async fn cai_dat_khong_co_muc_google_khi_tat(app: Application) {
    let res = app
        .post("/dang-ky")
        .form([("username", "gl_tat"), ("email", "gl_tat@example.com"), ("password", "secret123"), ("display_name", "gl")])
        .await;
    let env = app.get("/cai-dat").with_cookies_from(&res).header("x-saola-client", "2").await;
    env.assert_json_path("data.googleLogin", false);
    let html = app.get("/cai-dat").with_cookies_from(&res).header("accept", "text/html").await;
    assert!(!html.text().contains("Liên kết tài khoản Google"));
}

#[laravel::test]
async fn cai_dat_hien_trang_thai_va_loi_lien_ket_google() -> laravel::Result<()> {
    let app = app::testing::configure()
        .with_envs([("GOOGLE_CLIENT_ID", "test-google-client-id"), ("GOOGLE_CLIENT_SECRET", "test-google-secret")])
        .create();
    app.scope(async || {
        let res = app
            .post("/dang-ky")
            .form([("username", "gl_bat"), ("email", "gl_bat@example.com"), ("password", "secret123"), ("display_name", "gl")])
            .await;

        // chưa liên kết: có nút liên kết, trỏ tới /auth/google
        let html = app.get("/cai-dat").with_cookies_from(&res).header("accept", "text/html").await;
        assert!(html.text().contains("Liên kết tài khoản Google") && html.text().contains("href=\"/auth/google\""));
        app.get("/cai-dat").with_cookies_from(&res).header("x-saola-client", "2").await.assert_json_path("data.googleLinked", false);

        // người dùng huỷ ở Google: về Cài đặt (không phải trang đăng nhập) kèm thông báo lỗi
        let huy = app.get("/auth/google/callback?error=access_denied").with_cookies_from(&res).await;
        huy.assert_redirect_to("/cai-dat");
        let trang = app.get("/cai-dat").with_cookies_from(&huy).header("accept", "text/html").await;
        assert!(trang.text().contains("Đăng nhập Google đã bị huỷ"), "{}", trang.text().chars().take(1500).collect::<String>());
        // state sai cũng báo lỗi, không liên kết gì
        let sai = app.get("/auth/google/callback?state=sai&code=abc").with_cookies_from(&res).await;
        sai.assert_redirect_to("/cai-dat");

        // đã liên kết: hiện "đã liên kết", không còn nút
        let user = laravel::db::table("users").filter(laravel::db::col("username").eq("gl_bat")).first::<app::models::User>().await?.unwrap();
        AuthService::new().link_identity(user.id, "google", "g-sub-gl-bat", Some("gl_bat@example.com")).await?;
        let xong = app.get("/cai-dat").with_cookies_from(&res).header("accept", "text/html").await;
        assert!(xong.text().contains("Tài khoản đã liên kết với Google") && !xong.text().contains("Liên kết tài khoản Google"));
        Ok(())
    })
    .await
}
