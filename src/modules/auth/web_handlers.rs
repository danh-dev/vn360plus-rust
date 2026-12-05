use laravel::auth::{Auth, Authenticated};
use laravel::hash::Password;
use laravel::http::{IntoResponse, Redirect, StatusCode};
use laravel::prelude::*;
use saola_kit::envelope::{Envelope, wants_saola_json};
use serde_json::json;

use crate::http::saola;
use crate::models::User;
use crate::modules::presence::PresenceService;

use super::google::{GoogleOAuthService, GooglePendingSignup, PROVIDER_GOOGLE};
use super::service::AuthService;

const GOOGLE_STATE_KEY: &str = "google_state";
const GOOGLE_SIGNUP_KEY: &str = "google_signup";

#[laravel::input]
#[validate(anyone)]
pub struct WebLoginInput {
    #[validate(required, max_length(200))]
    pub login: String,
    #[validate(required, max_length(255))]
    pub password: Password,
    #[serde(default)]
    pub remember: bool,
}

#[laravel::input]
#[validate(anyone)]
pub struct WebRegisterInput {
    #[validate(required, min_length(3), max_length(30))]
    pub username: String,
    #[validate(required, max_length(255))]
    pub email: String,
    #[validate(required, min_length(8), max_length(72))]
    pub password: Password,
    #[validate(max_length(80))]
    pub display_name: Option<String>,
    /// Ô "Họ và tên" của form web (view gốc đặt tên `name`); client JSON gửi `display_name`.
    #[validate(max_length(80))]
    pub name: Option<String>,
    /// Ô "Nhập lại mật khẩu" của form web; client JSON không gửi thì bỏ qua.
    #[serde(default)]
    pub password_confirmation: Option<Password>,
}

#[laravel::input]
#[validate(anyone)]
pub struct GoogleSignupInput {
    #[validate(required, min_length(3), max_length(30))]
    pub username: String,
    #[validate(required, min_length(8), max_length(72))]
    pub password: Password,
    #[validate(max_length(80))]
    pub display_name: Option<String>,
    /// Ô "Họ và tên" của form web.
    #[validate(max_length(80))]
    pub name: Option<String>,
    #[serde(default)]
    pub password_confirmation: Option<Password>,
}

#[laravel::input]
#[validate(anyone)]
pub struct WebChangePasswordInput {
    #[validate(required, max_length(255))]
    pub current_password: Password,
    #[validate(required, min_length(6), max_length(72))]
    pub password: Password,
    /// Ô "Nhập lại mật khẩu mới" của form web; client JSON không gửi thì bỏ qua.
    #[serde(default)]
    pub password_confirmation: Option<Password>,
}

#[laravel::query]
pub struct GoogleCallbackQuery {
    pub code: Option<String>,
    pub state: Option<String>,
    pub error: Option<String>,
}

#[laravel::auth::page(login)]
pub async fn show_login(
    auth: Auth<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    if auth.user().await?.is_some() {
        return Ok(Redirect::to("/").into_response());
    }

    saola::render_page(
        &request,
        "web",
        "web.modules.auth.login",
        "Đăng nhập",
        // @vars của view gốc `auth/login`: flashNotice/csrfToken/authUser do saola::with_shared cấp
        json!({
            "googleLogin": GoogleOAuthService::enabled(),
            // lỗi đăng nhập Google (callback) nằm ở session `google_error`; lỗi validate form do with_shared cấp
            "formErrors": session.get::<String>("google_error").into_iter().collect::<Vec<_>>(),
        }),
        None,
    )
    .await
}

pub async fn login(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let origin = request.origin();
    let ip = request.ip().to_string();
    let wants_json = wants_saola_json(&request);
    let input = request.validate::<WebLoginInput>().await?;

    let service = AuthService::new();
    let user = service
        .verify_credentials(&input.login, input.password.as_str(), &ip)
        .await?;

    auth.login(&user).remember(input.remember).await?;
    PresenceService::new().touch(user.id).await?;

    if wants_json {
        let me = service.me_payload(&user, &origin).await?;
        return Ok(Envelope::ok(json!({
            "user": me,
            "redirect": "/",
        }))
        .auth(saola::auth_projection(Some(&user)))
        .into_response());
    }

    Ok(Redirect::to("/").into_response())
}

pub async fn show_register(
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    if auth.user().await?.is_some() {
        return Ok(Redirect::to("/").into_response());
    }

    saola::render_page(
        &request,
        "web",
        "web.modules.auth.register",
        "Đăng ký",
        json!({
            "googleLogin": GoogleOAuthService::enabled(),
        }),
        None,
    )
    .await
}

pub async fn register(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let origin = request.origin();
    let wants_json = wants_saola_json(&request);
    let input = request.validate::<WebRegisterInput>().await?;
    if let Some(confirm) = &input.password_confirmation
        && confirm.as_str() != input.password.as_str()
    {
        return Err(laravel::validation::InvalidInput::new().with("password", "Mật khẩu nhập lại không khớp.").into());
    }
    let display_name = input.name.clone().or(input.display_name.clone());

    let service = AuthService::new();
    let user = service
        .create_account(
            &input.username,
            &input.email,
            input.password.as_str(),
            display_name.as_deref(),
            None,
        )
        .await?;

    auth.login(&user).await?;
    PresenceService::new().touch(user.id).await?;

    let redirect_to = format!("/{}", user.username);
    if wants_json {
        let me = service.me_payload(&user, &origin).await?;
        return Ok(Envelope::created(json!({
            "user": me,
            "redirect": redirect_to,
        }))
        .auth(saola::auth_projection(Some(&user)))
        .into_response());
    }

    let app_name = saola::site_name().await;
    Ok(Redirect::to(redirect_to)
        .with("status", format!("Chào mừng bạn đến với {app_name}!"))
        .into_response())
}

pub async fn logout(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let wants_json = wants_saola_json(&request);
    if let Some(user) = auth.user().await? {
        PresenceService::new().clear(user.id).await?;
    }
    auth.logout().await?;

    if wants_json {
        return Ok(Envelope::ok(json!(true))
            .auth(saola::auth_projection(None))
            .into_response());
    }

    Ok(Redirect::to("/").into_response())
}

pub async fn change_password(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let wants_json = wants_saola_json(&request);
    let input = request.validate::<WebChangePasswordInput>().await?;
    if let Some(confirm) = &input.password_confirmation
        && confirm.as_str() != input.password.as_str()
    {
        return Err(laravel::validation::InvalidInput::new().with("password_confirmation", "Nhập lại mật khẩu mới không khớp.").into());
    }

    AuthService::new()
        .change_password(
            &user,
            input.current_password.as_str(),
            input.password.as_str(),
            None,
        )
        .await?;
    session.regenerate()?;

    if wants_json {
        return Ok(Envelope::ok(json!(true)).into_response());
    }

    Ok(Redirect::to("/cai-dat")
        .with("status", "Đã đổi mật khẩu.")
        .into_response())
}

pub async fn google_redirect(session: Session) -> laravel::Result<Response> {
    if !GoogleOAuthService::enabled() {
        return Err(laravel::abort(404));
    }
    let state = GoogleOAuthService::random_state()?;
    session.put(GOOGLE_STATE_KEY, &state);
    Ok(Redirect::to(GoogleOAuthService::authorize_url(&state)).into_response())
}

pub async fn google_callback(
    Query(query): Query<GoogleCallbackQuery>,
    auth: Auth<User>,
    session: Session,
) -> laravel::Result<Response> {
    if !GoogleOAuthService::enabled() {
        return Err(laravel::abort(404));
    }

    let viewer = auth.user().await?;
    let fail_target = if viewer.is_some() {
        "/cai-dat"
    } else {
        "/dang-nhap"
    };
    let fail = |message: &str| -> Response {
        Redirect::to(fail_target)
            .with("google_error", message)
            .into_response()
    };

    if query.error.as_deref().is_some_and(|e| !e.trim().is_empty()) {
        return Ok(fail("Đăng nhập Google đã bị huỷ. Mời bạn thử lại."));
    }

    let expected_state = session.pull::<String>(GOOGLE_STATE_KEY).unwrap_or_default();
    let incoming_state = query.state.as_deref().unwrap_or("");
    let code = query.code.as_deref().unwrap_or("").trim();

    if expected_state.is_empty()
        || !GoogleOAuthService::constant_time_eq(&expected_state, incoming_state)
        || code.is_empty()
    {
        return Ok(fail("Đăng nhập Google chưa hoàn tất. Mời bạn thử lại."));
    }

    let Some(profile) = GoogleOAuthService::exchange_code_for_profile(code).await? else {
        return Ok(fail("Không xác minh được tài khoản Google. Mời bạn thử lại."));
    };

    let service = AuthService::new();
    let linked = service
        .find_user_by_identity(PROVIDER_GOOGLE, &profile.sub)
        .await?;

    if let Some(viewer) = viewer {
        if linked.as_ref().is_some_and(|u| u.id != viewer.id) {
            return Ok(fail(
                "Tài khoản Google này đã liên kết với một tài khoản khác.",
            ));
        }
        service
            .link_identity(
                viewer.id,
                PROVIDER_GOOGLE,
                &profile.sub,
                Some(&profile.email),
            )
            .await?;

        return Ok(Redirect::to("/cai-dat")
            .with("status", "Đã liên kết tài khoản Google.")
            .into_response());
    }

    let user = match linked {
        Some(user) => user,
        None => {
            if let Some(existing) = service.find_user_by_email(&profile.email).await?
            {
                // Security invariant: never auto-link to an unverified account or one that already has a Google identity.
                if existing.email_verified_at.is_none() {
                    return Ok(fail(
                        "Email này đã có tài khoản nhưng chưa xác minh. Hãy đăng nhập bằng mật khẩu rồi liên kết Google trong Thông tin tài khoản. Quên mật khẩu thì đặt lại qua email, sau đó đăng nhập Google được ngay.",
                    ));
                }
                if service.has_identity(existing.id, PROVIDER_GOOGLE).await? {
                    return Ok(fail(
                        "Email này đã có tài khoản liên kết với một tài khoản Google khác. Hãy đăng nhập bằng mật khẩu.",
                    ));
                }
                service
                    .link_identity(
                        existing.id,
                        PROVIDER_GOOGLE,
                        &profile.sub,
                        Some(&profile.email),
                    )
                    .await?;
                existing
            } else {
                let pending = GooglePendingSignup {
                    sub: profile.sub,
                    email: profile.email,
                    name: profile.name.unwrap_or_default(),
                };
                session.put(GOOGLE_SIGNUP_KEY, &pending);
                return Ok(Redirect::to("/dang-ky-google").into_response());
            }
        }
    };

    auth.login(&user).await?;
    PresenceService::new().touch(user.id).await?;

    Ok(Redirect::to("/").into_response())
}

pub async fn show_google_signup(
    auth: Auth<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    if auth.user().await?.is_some() {
        return Ok(Redirect::to("/").into_response());
    }

    let Some(pending) = session.get::<GooglePendingSignup>(GOOGLE_SIGNUP_KEY) else {
        return Ok(Redirect::to("/dang-ky").into_response());
    };

    let suggested_username = AuthService::suggest_username(&pending.email);
    saola::render_page(
        &request,
        "web",
        "web.modules.auth.google",
        "Hoàn tất đăng ký Google",
        json!({
            "googleEmail": pending.email,
            "oldName": pending.name,
            "oldUsername": suggested_username,
        }),
        None,
    )
    .await
}

pub async fn google_signup(
    auth: Auth<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let origin = request.origin();
    let wants_json = wants_saola_json(&request);

    if auth.user().await?.is_some() {
        return Ok(if wants_json {
            Envelope::ok(json!({ "redirect": "/" })).into_response()
        } else {
            Redirect::to("/").into_response()
        });
    }

    let Some(pending) = session.get::<GooglePendingSignup>(GOOGLE_SIGNUP_KEY) else {
        return Ok(if wants_json {
            Envelope::new(json!({ "redirect": "/dang-ky" }))
                .status(StatusCode::CONFLICT)
                .into_response()
        } else {
            Redirect::to("/dang-ky").into_response()
        });
    };

    let input = request.validate::<GoogleSignupInput>().await?;
    if let Some(confirm) = &input.password_confirmation
        && confirm.as_str() != input.password.as_str()
    {
        return Err(laravel::validation::InvalidInput::new().with("password", "Mật khẩu nhập lại không khớp.").into());
    }
    let display_name = input.name.clone().or(input.display_name.clone());
    let service = AuthService::new();
    let user = service
        .register_from_google(
            &pending,
            &input.username,
            input.password.as_str(),
            display_name.as_deref(),
        )
        .await?;

    session.forget(GOOGLE_SIGNUP_KEY);
    auth.login(&user).await?;
    PresenceService::new().touch(user.id).await?;

    let redirect_to = format!("/{}", user.username);
    if wants_json {
        let me = service.me_payload(&user, &origin).await?;
        return Ok(Envelope::created(json!({
            "user": me,
            "redirect": redirect_to,
        }))
        .auth(saola::auth_projection(Some(&user)))
        .into_response());
    }

    let app_name = laravel::config().app.name.clone();
    Ok(Redirect::to(redirect_to)
        .with("status", format!("Chào mừng bạn đến với {app_name}!"))
        .into_response())
}
