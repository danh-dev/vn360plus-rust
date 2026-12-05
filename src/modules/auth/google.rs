use laravel::http::client;
use laravel::time::ToSpan;
use serde::{Deserialize, Serialize};
use serde_json::Value;

use crate::config::services::GoogleOAuth;

pub const PROVIDER_GOOGLE: &str = "google";

#[derive(Debug, Clone)]
pub struct GoogleProfile {
    pub sub: String,
    pub email: String,
    pub name: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GooglePendingSignup {
    pub sub: String,
    pub email: String,
    pub name: String,
}

#[derive(Debug, Deserialize)]
struct TokenResponse {
    access_token: Option<String>,
}

/// Google OAuth 2.0 ("authorization code") client service.
pub struct GoogleOAuthService;

impl GoogleOAuthService {
    pub fn config() -> GoogleOAuth {
        laravel::config().section::<GoogleOAuth>().clone()
    }

    pub fn enabled() -> bool {
        Self::config().enabled()
    }

    pub fn redirect_uri() -> String {
        let cfg = Self::config();
        let app_url = &laravel::config().app.url;
        cfg.effective_redirect_uri(app_url)
    }

    pub fn random_state() -> laravel::Result<String> {
        let mut bytes = [0u8; 32];
        getrandom::fill(&mut bytes).map_err(|e| laravel::Error::msg(format!("CSPRNG error: {e}")))?;
        Ok(hex::encode(bytes))
    }

    pub fn constant_time_eq(a: &str, b: &str) -> bool {
        let a_bytes = a.as_bytes();
        let b_bytes = b.as_bytes();
        if a_bytes.len() != b_bytes.len() {
            return false;
        }
        let mut diff = 0u8;
        for (&x, &y) in a_bytes.iter().zip(b_bytes.iter()) {
            diff |= x ^ y;
        }
        diff == 0
    }

    pub fn authorize_url(state: &str) -> String {
        let cfg = Self::config();
        let redirect = Self::redirect_uri();
        let params = [
            ("client_id", cfg.client_id.trim()),
            ("redirect_uri", redirect.as_str()),
            ("response_type", "code"),
            ("scope", "openid email profile"),
            ("state", state),
            ("prompt", "select_account"),
        ];
        let query = params
            .iter()
            .map(|(k, v)| format!("{}={}", percent_encode(k), percent_encode(v)))
            .collect::<Vec<_>>()
            .join("&");

        format!("https://accounts.google.com/o/oauth2/v2/auth?{query}")
    }

    /// Exchanges an authorization `code` for a verified Google OpenID Connect profile.
    /// Returns `Ok(None)` when Google rejects the code, returns an error, or `email_verified` is not `true`.
    pub async fn exchange_code_for_profile(code: &str) -> laravel::Result<Option<GoogleProfile>> {
        let cfg = Self::config();
        let redirect_uri = Self::redirect_uri();

        let token_res = match client::post("https://oauth2.googleapis.com/token")
            .form([
                ("code", code),
                ("client_id", cfg.client_id.trim()),
                ("client_secret", cfg.client_secret.trim()),
                ("redirect_uri", redirect_uri.as_str()),
                ("grant_type", "authorization_code"),
            ])
            .timeout(10.seconds())
            .await
        {
            Ok(res) => res,
            Err(err) => {
                tracing::warn!(error = %err, "Google token exchange request failed");
                return Ok(None);
            }
        };

        if !token_res.successful() {
            tracing::warn!(status = %token_res.status(), "Google token exchange returned non-2xx");
            return Ok(None);
        }

        let token_body: TokenResponse = match token_res.json() {
            Ok(parsed) => parsed,
            Err(err) => {
                tracing::warn!(error = %err, "Invalid Google token response JSON");
                return Ok(None);
            }
        };

        let Some(access_token) = token_body
            .access_token
            .as_deref()
            .map(str::trim)
            .filter(|s| !s.is_empty())
        else {
            return Ok(None);
        };

        let userinfo_res = match client::get("https://openidconnect.googleapis.com/v1/userinfo")
            .token(access_token)
            .timeout(10.seconds())
            .await
        {
            Ok(res) => res,
            Err(err) => {
                tracing::warn!(error = %err, "Google userinfo request failed");
                return Ok(None);
            }
        };

        if !userinfo_res.successful() {
            tracing::warn!(status = %userinfo_res.status(), "Google userinfo returned non-2xx");
            return Ok(None);
        }

        let userinfo: Value = match userinfo_res.json() {
            Ok(parsed) => parsed,
            Err(err) => {
                tracing::warn!(error = %err, "Invalid Google userinfo JSON");
                return Ok(None);
            }
        };

        let email_verified = userinfo
            .get("email_verified")
            .and_then(Value::as_bool)
            .unwrap_or(false);
        if !email_verified {
            return Ok(None);
        }

        let Some(sub) = userinfo
            .get("sub")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(str::to_owned)
        else {
            return Ok(None);
        };

        let Some(email) = userinfo
            .get("email")
            .and_then(Value::as_str)
            .map(|s| s.trim().to_ascii_lowercase())
            .filter(|s| !s.is_empty())
        else {
            return Ok(None);
        };

        let name = userinfo
            .get("name")
            .and_then(Value::as_str)
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(str::to_owned);

        Ok(Some(GoogleProfile { sub, email, name }))
    }
}

fn percent_encode(input: &str) -> String {
    let mut out = String::with_capacity(input.len());
    for byte in input.bytes() {
        match byte {
            b'A'..=b'Z' | b'a'..=b'z' | b'0'..=b'9' | b'-' | b'_' | b'.' | b'~' => {
                out.push(byte as char);
            }
            _ => {
                out.push('%');
                out.push_str(&format!("{byte:02X}"));
            }
        }
    }
    out
}
