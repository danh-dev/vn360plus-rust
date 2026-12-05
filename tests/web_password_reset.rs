//! Quên / đặt lại mật khẩu: thư tiếng Việt, câu trả lời không lộ email, liên kết dùng một lần, đổi xong đăng nhập bằng mật khẩu mới.
use app::models::User;
use app::modules::auth::password_reset::ResetYourPassword;
use laravel::db::col;
use laravel::mail;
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

async fn verified(username: &str) -> laravel::Result<bool> {
    let user = User::query().filter(col("username").eq(username)).first().await?.expect("user");
    Ok(user.email_verified_at.is_some())
}

fn query_of(url: &str, key: &str) -> String {
    let q = url.split('?').nth(1).unwrap();
    let raw = q.split('&').find_map(|p| p.strip_prefix(&format!("{key}="))).unwrap();
    raw.replace("%40", "@")
}

#[laravel::test]
async fn quen_mat_khau_gui_thu_va_dat_lai_mot_lan(app: Application) -> laravel::Result<()> {
    let mail = mail::fake();
    register(&app, "qm_nam").await;

    // hai trang hiển thị bằng view gốc
    let forgot = app.get("/quen-mat-khau").header("accept", "text/html").await;
    forgot.assert_ok();
    assert!(forgot.text().contains("data-server-rendered=\"true\"") && forgot.text().contains("Quên mật khẩu"));

    // email có tài khoản và email lạ nhận cùng một câu; chỉ email có tài khoản được gửi thư
    for email in ["qm_nam@example.com", "khong_co@example.com"] {
        let res = app.post("/quen-mat-khau").form([("email", email)]).await;
        res.assert_redirect_to("/quen-mat-khau");
    }
    assert_eq!(mail.queued::<ResetYourPassword>().len(), 1);
    let url = mail.queued::<ResetYourPassword>()[0].mailable().url.clone();
    assert!(url.contains("/dat-lai-mat-khau?token="), "{url}");
    let (token, email) = (query_of(&url, "token"), query_of(&url, "email"));
    assert_eq!(email, "qm_nam@example.com");

    // trang đặt lại mang sẵn token và email
    let page = app.get(format!("/dat-lai-mat-khau?token={token}&email={email}")).header("x-saola-client", "2").await;
    page.assert_json_path("view", "web.modules.auth.reset").assert_json_path("data.token", token.as_str());

    // mật khẩu ngắn / không khớp / token sai: báo lỗi, chưa đổi gì
    for (pw, confirm, tk) in [("ngan", "ngan", token.as_str()), ("matkhau-moi-1", "khac-hoan-toan", token.as_str()), ("matkhau-moi-1", "matkhau-moi-1", "token-sai")] {
        let res = app.post("/dat-lai-mat-khau").form([("token", tk), ("email", email.as_str()), ("password", pw), ("password_confirmation", confirm)]).await;
        res.assert_redirect();
        app.post("/dang-nhap").form([("login", "qm_nam"), ("password", "secret123")]).await.assert_redirect_to("/");
    }

    // đăng ký bằng mật khẩu chưa xác minh email; mở được thư đặt lại thì coi như đã xác minh (để Google cùng email tự liên kết)
    assert!(!verified("qm_nam").await?);

    // đúng: đổi được, về trang đăng nhập; mật khẩu cũ hết dùng, mới dùng được
    let ok = app.post("/dat-lai-mat-khau").form([("token", token.as_str()), ("email", email.as_str()), ("password", "matkhau-moi-1"), ("password_confirmation", "matkhau-moi-1")]).await;
    ok.assert_redirect_to("/dang-nhap");
    let old = app.post("/dang-nhap").form([("login", "qm_nam"), ("password", "secret123")]).await;
    assert_ne!(old.header("location"), Some("/"), "mật khẩu cũ không được vào nữa");
    app.post("/dang-nhap").form([("login", "qm_nam"), ("password", "matkhau-moi-1")]).await.assert_redirect_to("/");
    assert!(verified("qm_nam").await?);

    // liên kết chỉ dùng một lần
    let again = app.post("/dat-lai-mat-khau").form([("token", token.as_str()), ("email", email.as_str()), ("password", "lan-hai-12345"), ("password_confirmation", "lan-hai-12345")]).await;
    again.assert_redirect();
    assert_ne!(app.post("/dang-nhap").form([("login", "qm_nam"), ("password", "lan-hai-12345")]).await.header("location"), Some("/"));
    Ok(())
}
