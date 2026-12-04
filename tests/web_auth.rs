use app::models::User;
use laravel::db::{self, col};
use laravel::http::client;
use laravel::model::create;
use laravel::testing::prelude::*;
use serde_json::json;

#[laravel::test]
async fn web_session_register_login_change_password_and_logout_flow(
    app: Application,
) -> laravel::Result<()> {
    // 1. Login and register pages render Saola shell and JSON envelope
    app.get("/dang-nhap")
        .await
        .assert_ok()
        .assert_see("web.modules.auth.login")
        .assert_dont_see("inertia");

    app.get("/dang-ky")
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("view", "web.modules.auth.register")
        .assert_json_path("data.google_login", false);

    // 2. Register via web session route -> redirects to /{username} and sets session cookie
    let reg = app
        .post("/dang-ky")
        .form([
            ("username", "mai_linh"),
            ("email", "mai_linh@example.com"),
            ("password", "secret123"),
            ("display_name", "Mai Linh"),
        ])
        .await;
    reg.assert_redirect_to("/mai_linh");

    // Subsequent request carrying session cookie is authenticated in web guard
    app.get("/")
        .with_cookies_from(&reg)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("auth.guards.web.user.username", "mai_linh");

    // Authenticated user visiting /dang-nhap redirects to /
    app.get("/dang-nhap")
        .with_cookies_from(&reg)
        .await
        .assert_redirect_to("/");

    // 3. Logout invalidates session
    let logout_res = app.post("/dang-xuat").with_cookies_from(&reg).await;
    logout_res.assert_redirect_to("/");

    app.get("/")
        .with_cookies_from(&logout_res)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("auth.guards.web.user", serde_json::Value::Null);

    // 4. Wrong password rejected (422 for JSON client)
    app.post("/dang-nhap")
        .header("x-saola-client", "2")
        .json(json!({
            "login": "mai_linh",
            "password": "wrong-password",
        }))
        .await
        .assert_status(422);

    // 5. Login with email + remember=true succeeds and sets session (form -> 302 redirect)
    let login_res = app
        .post("/dang-nhap")
        .form([
            ("login", "MAI_LINH@EXAMPLE.COM"),
            ("password", "secret123"),
            ("remember", "true"),
        ])
        .await;
    login_res.assert_redirect_to("/");

    app.get("/")
        .with_cookies_from(&login_res)
        .header("x-saola-client", "2")
        .await
        .assert_ok()
        .assert_json_path("auth.guards.web.user.username", "mai_linh");

    // 6. Change password via web session route (form -> 302 redirect)
    let pw_res = app
        .put("/cai-dat/mat-khau")
        .with_cookies_from(&login_res)
        .form([
            ("current_password", "secret123"),
            ("password", "new-password-456"),
        ])
        .await;
    pw_res.assert_redirect_to("/cai-dat");

    // Old password no longer logs in; new password succeeds
    app.post("/dang-nhap")
        .header("x-saola-client", "2")
        .json(json!({
            "login": "mai_linh",
            "password": "secret123",
        }))
        .await
        .assert_status(422);

    app.post("/dang-nhap")
        .header("x-saola-client", "2")
        .json(json!({
            "login": "mai_linh",
            "password": "new-password-456",
        }))
        .await
        .assert_ok()
        .assert_json_path("auth.guards.web.user.username", "mai_linh");

    Ok(())
}

#[laravel::test]
async fn google_oauth_returns_404_when_disabled(app: Application) {
    app.get("/auth/google").await.assert_not_found();
    app.get("/auth/google/callback").await.assert_not_found();
}

#[tokio::test]
async fn google_oauth_signup_auto_link_unverified_guard_and_account_linking() -> laravel::Result<()>
{
    let app = app::testing::configure()
        .with_envs([
            ("GOOGLE_CLIENT_ID", "test-google-client-id"),
            ("GOOGLE_CLIENT_SECRET", "test-google-secret"),
        ])
        .create();

    app.scope(async || {
        // 1. Redirect generates state in session and points to Google OAuth
        let redirect_res = app.get("/auth/google").await;
        redirect_res.assert_redirect();
        assert!(
            redirect_res
                .header("location")
                .is_some_and(|loc| loc.starts_with("https://accounts.google.com/o/oauth2/v2/auth?"))
        );
        let _state = redirect_res
            .session("google_state")
            .and_then(|v| v.as_str())
            .expect("google_state stored in session")
            .to_owned();

        // 2. State mismatch fails safely back to /dang-nhap
        let bad_state = app
            .get("/auth/google/callback?state=wrong&code=abc")
            .with_cookies_from(&redirect_res)
            .await;
        bad_state.assert_redirect_to("/dang-nhap");

        // 3. New Google user -> stores google_signup in session -> /dang-ky-google -> completes signup
        let _fake = client::fake()
            .with(
                "https://oauth2.googleapis.com/token",
                client::response().json(json!({ "access_token": "tok-new" })),
            )
            .with(
                "https://openidconnect.googleapis.com/userinfo",
                client::response().json(json!({
                    "sub": "g-sub-100",
                    "email": "An.Nguyen@example.com",
                    "email_verified": true,
                    "name": "An Nguyen",
                })),
            )
            .prevent_stray_requests();

        let redirect_new = app.get("/auth/google").await;
        let state_new = redirect_new
            .session("google_state")
            .and_then(|v| v.as_str())
            .unwrap()
            .to_owned();

        let cb_new = app
            .get(&format!("/auth/google/callback?state={state_new}&code=code-1"))
            .with_cookies_from(&redirect_new)
            .await;
        cb_new.assert_redirect_to("/dang-ky-google");

        app.get("/dang-ky-google")
            .with_cookies_from(&cb_new)
            .header("x-saola-client", "2")
            .await
            .assert_ok()
            .assert_json_path("view", "web.modules.auth.google")
            .assert_json_path("data.google_email", "an.nguyen@example.com")
            .assert_json_path("data.suggested_username", "an.nguyen");

        let complete = app
            .post("/dang-ky-google")
            .with_cookies_from(&cb_new)
            .form([
                ("username", "an_nguyen"),
                ("password", "google-user-pass"),
                ("display_name", "An Nguyen"),
            ])
            .await;
        complete.assert_redirect_to("/an_nguyen");

        // User is logged in, email_verified_at is populated, and user_identities row exists
        app.get("/")
            .with_cookies_from(&complete)
            .header("x-saola-client", "2")
            .await
            .assert_ok()
            .assert_json_path("auth.guards.web.user.username", "an_nguyen");

        let created_user = User::query()
            .filter(col("username").eq("an_nguyen"))
            .first()
            .await?
            .expect("user created");
        assert!(created_user.email_verified_at.is_some());
        assert_eq!(
            db::table("user_identities")
                .filter(col("user_id").eq(created_user.id) & col("provider").eq("google"))
                .value::<String>("provider_id")
                .await?,
            Some("g-sub-100".to_owned())
        );

        // Subsequent Google login signs straight in and redirects to /
        let redirect_again = app.get("/auth/google").await;
        let state_again = redirect_again
            .session("google_state")
            .and_then(|v| v.as_str())
            .unwrap()
            .to_owned();
        let cb_again = app
            .get(&format!("/auth/google/callback?state={state_again}&code=code-2"))
            .with_cookies_from(&redirect_again)
            .await;
        cb_again.assert_redirect_to("/");

        // 4. Existing UNVERIFIED email user -> refuses auto-link (prevents account takeover)
        let unverified = create!(User {
            username: "unverified_user",
            email: "unverified@example.com",
            email_verified_at: None::<laravel::time::Timestamp>,
            password: "secret",
        })
        .await?;

        let _fake_unverified = client::fake()
            .with(
                "https://oauth2.googleapis.com/token",
                client::response().json(json!({ "access_token": "tok-unv" })),
            )
            .with(
                "https://openidconnect.googleapis.com/userinfo",
                client::response().json(json!({
                    "sub": "g-sub-unverified",
                    "email": "unverified@example.com",
                    "email_verified": true,
                    "name": "Attacker",
                })),
            )
            .prevent_stray_requests();

        let redirect_unv = app.get("/auth/google").await;
        let state_unv = redirect_unv
            .session("google_state")
            .and_then(|v| v.as_str())
            .unwrap()
            .to_owned();
        let cb_unv = app
            .get(&format!("/auth/google/callback?state={state_unv}&code=code-unv"))
            .with_cookies_from(&redirect_unv)
            .await;
        cb_unv.assert_redirect_to("/dang-nhap");
        assert!(
            !db::table("user_identities")
                .filter(col("user_id").eq(unverified.id))
                .exists()
                .await?
        );

        // 5. Existing VERIFIED email user -> auto-links Google identity and logs in
        let verified = create!(User {
            username: "verified_user",
            email: "verified@example.com",
            email_verified_at: laravel::now(),
            password: "secret",
        })
        .await?;

        let _fake_verified = client::fake()
            .with(
                "https://oauth2.googleapis.com/token",
                client::response().json(json!({ "access_token": "tok-ver" })),
            )
            .with(
                "https://openidconnect.googleapis.com/userinfo",
                client::response().json(json!({
                    "sub": "g-sub-verified",
                    "email": "verified@example.com",
                    "email_verified": true,
                    "name": "Verified User",
                })),
            )
            .prevent_stray_requests();

        let redirect_ver = app.get("/auth/google").await;
        let state_ver = redirect_ver
            .session("google_state")
            .and_then(|v| v.as_str())
            .unwrap()
            .to_owned();
        let cb_ver = app
            .get(&format!("/auth/google/callback?state={state_ver}&code=code-ver"))
            .with_cookies_from(&redirect_ver)
            .await;
        cb_ver.assert_redirect_to("/");
        assert_eq!(
            db::table("user_identities")
                .filter(col("user_id").eq(verified.id) & col("provider").eq("google"))
                .value::<String>("provider_id")
                .await?,
            Some("g-sub-verified".to_owned())
        );

        // 6. Authenticated user linking another Google account succeeds, while stealing an already-linked sub fails
        let manual = create!(User {
            username: "manual_user",
            email: "manual@example.com",
            email_verified_at: laravel::now(),
            password: "secret",
        })
        .await?;

        let _fake_steal = client::fake()
            .with(
                "https://oauth2.googleapis.com/token",
                client::response().json(json!({ "access_token": "tok-steal" })),
            )
            .with(
                "https://openidconnect.googleapis.com/userinfo",
                client::response().json(json!({
                    "sub": "g-sub-100",
                    "email": "an.nguyen@example.com",
                    "email_verified": true,
                })),
            )
            .prevent_stray_requests();

        let steal_redirect = app.get("/auth/google").acting_as(&manual).await;
        let steal_state = steal_redirect
            .session("google_state")
            .and_then(|v| v.as_str())
            .unwrap()
            .to_owned();
        let steal_cb = app
            .get(&format!("/auth/google/callback?state={steal_state}&code=code-steal"))
            .with_cookies_from(&steal_redirect)
            .acting_as(&manual)
            .await;
        steal_cb.assert_redirect_to("/cai-dat");
        assert!(
            !db::table("user_identities")
                .filter(col("user_id").eq(manual.id))
                .exists()
                .await?
        );

        let _fake_link = client::fake()
            .with(
                "https://oauth2.googleapis.com/token",
                client::response().json(json!({ "access_token": "tok-link" })),
            )
            .with(
                "https://openidconnect.googleapis.com/userinfo",
                client::response().json(json!({
                    "sub": "g-sub-manual",
                    "email": "manual-google@example.com",
                    "email_verified": true,
                })),
            )
            .prevent_stray_requests();

        let link_redirect = app.get("/auth/google").acting_as(&manual).await;
        let link_state = link_redirect
            .session("google_state")
            .and_then(|v| v.as_str())
            .unwrap()
            .to_owned();
        let link_cb = app
            .get(&format!("/auth/google/callback?state={link_state}&code=code-link"))
            .with_cookies_from(&link_redirect)
            .acting_as(&manual)
            .await;
        link_cb.assert_redirect_to("/cai-dat");
        assert_eq!(
            db::table("user_identities")
                .filter(col("user_id").eq(manual.id) & col("provider").eq("google"))
                .value::<String>("provider_id")
                .await?,
            Some("g-sub-manual".to_owned())
        );

        Ok::<_, laravel::Error>(())
    })
    .await
}
