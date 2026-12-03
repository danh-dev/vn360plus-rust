use laravel::config::Section;

#[derive(Debug, Clone, Section)]
pub struct Sentry {
    #[env("SENTRY_DSN")]
    pub dsn: Option<String>,
}

#[derive(Debug, Clone, Section)]
pub struct GoogleOAuth {
    #[env("GOOGLE_CLIENT_ID", default = "")]
    pub client_id: String,
    #[env("GOOGLE_CLIENT_SECRET", default = "")]
    pub client_secret: String,
    #[env("GOOGLE_REDIRECT_URI", default = "")]
    pub redirect_uri: String,
}

impl GoogleOAuth {
    pub fn enabled(&self) -> bool {
        !self.client_id.trim().is_empty() && !self.client_secret.trim().is_empty()
    }

    pub fn effective_redirect_uri(&self, app_url: &str) -> String {
        let configured = self.redirect_uri.trim();
        if !configured.is_empty() {
            return configured.to_owned();
        }
        format!("{}/auth/google/callback", app_url.trim_end_matches('/'))
    }
}
