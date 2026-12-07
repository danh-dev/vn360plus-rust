use laravel::db::{self, col, values};
use laravel::hash;
use laravel::model::create;
use laravel::prelude::Dates;
use laravel::rate_limit::{self, Limit};
use laravel::str::Uuid;
use laravel::time::ToSpan;
use laravel::validation::InvalidInput;
use saola_kit::tokens::{NewAccessToken, TokenStore};
use saola_permission::PermissionManager;
use serde_json::{Value, json};
use sha2::{Digest, Sha256};

use super::google::{GooglePendingSignup, PROVIDER_GOOGLE};
use crate::models::User;
use crate::modules::presence::PresenceService;
use crate::modules::profile::ProfileService;

pub const TOKENABLE_TYPE: &str = "App\\Modules\\User\\Models\\User";

pub const RESERVED_USERNAMES: &[&str] = &[
    "cong-dong",
    "tai-ve",
    "gioi-thieu",
    "install.sh",
    "install.ps1",
    "thong-bao",
    "blast-tra-loi",
    "anh-binh-luan",
    "nhom",
    "nhom-chu-de",
    "nhom-tra-loi",
    "danh-gia",
    "loi-gioi-thieu",
    "dieu-khoan",
    "chinh-sach-bao-mat",
    "quen-mat-khau",
    "dat-lai-mat-khau",
    "broadcasting",
    "kho-giao-dien",
    "huong-dan-css",
    "_saola",
    "sanctum",
    "saola",
    "sw.js",
    "manifest.webmanifest",
    "favicon.ico",
    "favicon.svg",
    "apple-touch-icon.png",
    "robots.txt",
    "sitemap.xml",
    "index.php",
    "landing.html",
    "brand-preview.html",
    "reload-dev.js",
    "hot",
    "build",
    "vendor",
    "docs",
    "admin",
    "api",
    "app",
    "auth",
    "ban-be",
    "bao-cao",
    "binh-luan",
    "blast",
    "blog",
    "cai-dat",
    "cai-dat-blog",
    "dang-ky",
    "dang-ky-google",
    "dang-nhap",
    "dang-xuat",
    "feed",
    "friends",
    "guestbook",
    "home",
    "login",
    "logout",
    "media",
    "profile",
    "register",
    "rss",
    "settings",
    "static",
    "storage",
    "system",
    "theme.css",
    "u",
    "up",
    "user",
    "users",
    "tim-kiem",
    "tin-nhan",
    "viet-bai",
    "yeu-thich",
];

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

#[derive(Debug, Clone, Default)]
pub struct AuthService {
    profiles: ProfileService,
    presence: PresenceService,
}

impl AuthService {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn validate_username(raw: &str) -> laravel::Result<String> {
        let clean = raw.trim().to_ascii_lowercase();
        if clean.len() < 3 || clean.len() > 30 {
            return Err(fail("username", "Tên đăng nhập phải từ 3 đến 30 ký tự."));
        }
        if !clean
            .chars()
            .all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '_' || c == '.')
        {
            return Err(fail(
                "username",
                "Tên đăng nhập chỉ được dùng chữ thường a-z, số 0-9, dấu gạch dưới (_) và dấu chấm (.).",
            ));
        }
        if clean.starts_with('.') || clean.ends_with('.') || clean.contains("..") {
            return Err(fail(
                "username",
                "Tên đăng nhập không được bắt đầu, kết thúc bằng dấu chấm hoặc có hai dấu chấm liền nhau.",
            ));
        }
        if RESERVED_USERNAMES.contains(&clean.as_str()) {
            return Err(fail(
                "username",
                "Tên đăng nhập này thuộc hệ thống, vui lòng chọn tên khác.",
            ));
        }
        Ok(clean)
    }

    pub fn validate_email(raw: &str) -> laravel::Result<String> {
        let clean = raw.trim().to_ascii_lowercase();
        let valid = !clean.is_empty()
            && clean.len() <= 255
            && !clean.chars().any(char::is_whitespace)
            && clean.split_once('@').is_some_and(|(local, domain)| {
                !local.is_empty()
                    && !domain.is_empty()
                    && !domain.contains('@')
                    && domain.contains('.')
                    && !domain.starts_with('.')
                    && !domain.ends_with('.')
            });

        if !valid {
            return Err(fail("email", "Địa chỉ email không hợp lệ."));
        }
        Ok(clean)
    }

    pub async fn create_account(
        &self,
        username: &str,
        email: &str,
        password: &str,
        display_name: Option<&str>,
        email_verified_at: Option<laravel::time::Timestamp>,
    ) -> laravel::Result<User> {
        let clean_username = Self::validate_username(username)?;
        let clean_email = Self::validate_email(email)?;

        if password.len() < 6 {
            return Err(fail("password", "Mật khẩu phải có ít nhất 6 ký tự."));
        }

        if User::query()
            .filter(col("username").eq(&clean_username))
            .exists()
            .await?
        {
            return Err(fail("username", "Tên đăng nhập đã tồn tại."));
        }

        if User::query().filter(col("email").eq(&clean_email)).exists().await? {
            return Err(fail("email", "Email đã được sử dụng."));
        }

        let hashed = hash::make(password).await?;
        let clean_display = display_name
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or(&clean_username)
            .to_owned();

        let username_for_tx = clean_username.clone();
        let email_for_tx = clean_email.clone();
        let hashed_for_tx = hashed.clone();
        let display_for_tx = clean_display.clone();

        db::transaction(async move |_tx| {
            let user = create!(User {
                username: username_for_tx,
                email: email_for_tx,
                email_verified_at: email_verified_at,
                password: hashed_for_tx,
            })
            .await?;

            let now = laravel::now();
            db::table("user_profiles")
                .insert(values! {
                    user_id: user.id,
                    display_name: &display_for_tx,
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;

            db::table("user_preferences")
                .insert(values! {
                    user_id: user.id,
                    show_online: true,
                    locale: "vi",
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;

            Ok(user)
        })
        .await
    }

    pub async fn register(
        &self,
        username: &str,
        email: &str,
        password: &str,
        display_name: Option<&str>,
        device: &str,
    ) -> laravel::Result<(NewAccessToken, Value)> {
        let user = self
            .create_account(username, email, password, display_name, None)
            .await?;

        let expires_at = laravel::now().plus(90.days()).timestamp();
        let issued = TokenStore::create_token(TOKENABLE_TYPE, user.id, device, &["*"], Some(expires_at)).await?;

        self.presence.touch(user.id).await?;
        let me = self.me_payload(&user).await?;

        Ok((issued, me))
    }

    pub async fn verify_credentials(&self, login: &str, password: &str, ip: &str) -> laravel::Result<User> {
        let normalized = login.trim().to_ascii_lowercase();
        let throttle_hash = hex::encode(Sha256::digest(format!("{normalized}|{ip}").as_bytes()));
        let key = format!("auth-login:{throttle_hash}");
        let limit = Limit::per_minute(5);

        if rate_limit::check(&key, limit).await?.is_err() {
            return Err(fail("login", "Bạn thử đăng nhập quá nhiều lần, vui lòng thử lại sau."));
        }

        let lookup_col = if normalized.contains('@') { "email" } else { "username" };

        let user = User::query().filter(col(lookup_col).eq(&normalized)).first().await?;

        let valid_pw = match &user {
            Some(u) => hash::check(password, &u.password).await,
            None => false,
        };

        let Some(user) = user.filter(|_| valid_pw) else {
            rate_limit::hit(&key, limit).await?;
            return Err(fail("login", "Sai tài khoản hoặc mật khẩu."));
        };

        rate_limit::clear(&key).await?;
        Ok(user)
    }

    pub async fn login(
        &self,
        login: &str,
        password: &str,
        device: &str,
        ip: &str,
    ) -> laravel::Result<(NewAccessToken, Value)> {
        let user = self.verify_credentials(login, password, ip).await?;

        TokenStore::revoke_by_name(TOKENABLE_TYPE, user.id, device).await?;

        let expires_at = laravel::now().plus(90.days()).timestamp();
        let issued = TokenStore::create_token(TOKENABLE_TYPE, user.id, device, &["*"], Some(expires_at)).await?;

        self.presence.touch(user.id).await?;
        let me = self.me_payload(&user).await?;

        Ok((issued, me))
    }

    pub fn suggest_username(email: &str) -> String {
        let local = email
            .trim()
            .split_once('@')
            .map_or(email, |(left, _)| left)
            .to_ascii_lowercase();

        let mut cleaned = String::with_capacity(local.len());
        let mut prev_dot = false;
        for ch in local.chars() {
            if ch.is_ascii_lowercase() || ch.is_ascii_digit() || ch == '_' {
                cleaned.push(ch);
                prev_dot = false;
            } else if ch == '.' && !prev_dot {
                cleaned.push('.');
                prev_dot = true;
            }
        }
        let trimmed = cleaned.trim_matches('.').to_owned();
        let mut candidate: String = trimmed.chars().take(30).collect();
        candidate = candidate.trim_matches('.').to_owned();

        if candidate.len() < 3 {
            candidate = if candidate.is_empty() {
                "member".to_owned()
            } else {
                format!("member_{candidate}")
            };
        }
        if RESERVED_USERNAMES.contains(&candidate.as_str()) {
            let suffix = "_user";
            let max_prefix = 30usize.saturating_sub(suffix.len());
            let prefix: String = candidate.chars().take(max_prefix).collect();
            candidate = format!("{}{suffix}", prefix.trim_end_matches('.'));
        }
        candidate
    }

    pub async fn find_user_by_identity(&self, provider: &str, provider_id: &str) -> laravel::Result<Option<User>> {
        let user_id: Option<Uuid> = db::table("user_identities")
            .filter(col("provider").eq(provider) & col("provider_id").eq(provider_id))
            .value("user_id")
            .await?;

        let Some(uid) = user_id else {
            return Ok(None);
        };
        User::find(uid).await
    }

    pub async fn linked_providers(&self, user_id: Uuid) -> laravel::Result<Vec<String>> {
        db::table("user_identities")
            .filter(col("user_id").eq(user_id))
            .order_by(col("provider").asc())
            .pluck::<String>("provider")
            .await
    }

    pub async fn has_identity(&self, user_id: Uuid, provider: &str) -> laravel::Result<bool> {
        db::table("user_identities")
            .filter(col("user_id").eq(user_id) & col("provider").eq(provider))
            .exists()
            .await
    }

    pub async fn link_identity(
        &self,
        user_id: Uuid,
        provider: &str,
        provider_id: &str,
        email: Option<&str>,
    ) -> laravel::Result<()> {
        let existing_owner: Option<Uuid> = db::table("user_identities")
            .filter(col("provider").eq(provider) & col("provider_id").eq(provider_id))
            .value("user_id")
            .await?;

        if let Some(owner_id) = existing_owner {
            if owner_id != user_id {
                return Err(fail(
                    "google",
                    "Tài khoản Google này đã liên kết với một tài khoản khác.",
                ));
            }
            return Ok(());
        }

        let now = laravel::now();
        db::table("user_identities")
            .insert(values! {
                user_id: user_id,
                provider: provider,
                provider_id: provider_id,
                email: email,
                created_at: &now,
                updated_at: &now,
            })
            .await?;

        Ok(())
    }

    pub async fn register_from_google(
        &self,
        google: &GooglePendingSignup,
        username: &str,
        password: &str,
        display_name: Option<&str>,
    ) -> laravel::Result<User> {
        let clean_username = Self::validate_username(username)?;
        let clean_email = Self::validate_email(&google.email)?;

        if password.len() < 6 {
            return Err(fail("password", "Mật khẩu phải có ít nhất 6 ký tự."));
        }

        if User::query()
            .filter(col("username").eq(&clean_username))
            .exists()
            .await?
        {
            return Err(fail("username", "Tên đăng nhập đã tồn tại."));
        }

        if User::query().filter(col("email").eq(&clean_email)).exists().await? {
            return Err(fail("email", "Email đã được sử dụng."));
        }

        if db::table("user_identities")
            .filter(col("provider").eq(PROVIDER_GOOGLE) & col("provider_id").eq(&google.sub))
            .exists()
            .await?
        {
            return Err(fail(
                "google",
                "Tài khoản Google này đã liên kết với một tài khoản khác.",
            ));
        }

        let hashed = hash::make(password).await?;
        let fallback_name = if google.name.trim().is_empty() {
            clean_username.as_str()
        } else {
            google.name.trim()
        };
        let clean_display = display_name
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .unwrap_or(fallback_name)
            .to_owned();

        let sub = google.sub.clone();
        db::transaction(async move |_tx| {
            let now = laravel::now();
            let user = create!(User {
                username: clean_username,
                email: clean_email.clone(),
                email_verified_at: Some(now.clone()),
                password: hashed,
            })
            .await?;

            db::table("user_profiles")
                .insert(values! {
                    user_id: user.id,
                    display_name: &clean_display,
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;

            db::table("user_preferences")
                .insert(values! {
                    user_id: user.id,
                    show_online: true,
                    locale: "vi",
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;

            db::table("user_identities")
                .insert(values! {
                    user_id: user.id,
                    provider: PROVIDER_GOOGLE,
                    provider_id: &sub,
                    email: Some(clean_email.as_str()),
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;

            Ok(user)
        })
        .await
    }

    pub async fn logout(&self, user_id: Uuid, current_token_id: Option<i64>) -> laravel::Result<()> {
        if let Some(id) = current_token_id {
            TokenStore::revoke_by_id(id).await?;
        }
        self.presence.clear(user_id).await?;
        Ok(())
    }

    /// Thu hồi mọi token API của người dùng (sau khi đặt lại mật khẩu).
    pub async fn revoke_tokens(&self, user_id: Uuid) -> laravel::Result<()> {
        db::table("personal_access_tokens")
            .filter(col("tokenable_type").eq(TOKENABLE_TYPE) & col("tokenable_id").eq(user_id))
            .delete()
            .await?;
        Ok(())
    }

    /// Quản trị viên đặt mật khẩu mới cho thành viên; mọi token cũ bị thu hồi.
    pub async fn set_password(&self, user_id: Uuid, password: &str) -> laravel::Result<()> {
        let hashed = hash::make(password).await?;
        db::table("users")
            .filter(col("id").eq(user_id))
            .update(values! { password: hashed.as_str(), updated_at: laravel::now() })
            .await?;
        self.revoke_tokens(user_id).await
    }

    /// Mở được thư đặt lại mật khẩu là đã chứng minh sở hữu email; nhờ đó Google cùng email được tự liên kết.
    pub async fn mark_email_verified(&self, user_id: Uuid) -> laravel::Result<()> {
        db::table("users")
            .filter(col("id").eq(user_id) & col("email_verified_at").is_null())
            .update(values! { email_verified_at: laravel::now() })
            .await?;
        Ok(())
    }

    pub async fn change_password(
        &self,
        user: &User,
        current_password: &str,
        new_password: &str,
        keep_token_id: Option<i64>,
    ) -> laravel::Result<()> {
        if !hash::check(current_password, &user.password).await {
            return Err(fail("current_password", "Mật khẩu hiện tại không đúng."));
        }
        if new_password.len() < 6 {
            return Err(fail("password", "Mật khẩu mới phải có ít nhất 6 ký tự."));
        }

        let hashed = hash::make(new_password).await?;
        let now = laravel::now();
        db::table("users")
            .filter(col("id").eq(user.id))
            .update(values! {
                password: hashed.as_str(),
                updated_at: &now,
            })
            .await?;

        let mut tokens_query = db::table("personal_access_tokens")
            .filter(col("tokenable_type").eq(TOKENABLE_TYPE) & col("tokenable_id").eq(user.id));
        if let Some(keep_id) = keep_token_id {
            tokens_query = tokens_query.filter(col("id").ne(keep_id));
        }
        tokens_query.delete().await?;

        Ok(())
    }

    pub async fn me_payload(&self, user: &User) -> laravel::Result<Value> {
        let profile = self.profiles.find_profile(user.id).await?;
        let prefs = self.profiles.find_preferences(user.id).await?;

        let show_online = prefs.as_ref().is_none_or(|p| p.show_online);
        let locale = prefs
            .as_ref()
            .map(|p| p.locale.as_str())
            .filter(|s| !s.is_empty())
            .unwrap_or("vi");
        let online = self.presence.is_online(user.id, show_online).await?;

        let avatar_url = ProfileService::full_avatar_url(profile.as_ref());

        let mgr = laravel::resolve::<PermissionManager>().await?;
        let roles: Vec<String> = mgr.subject_roles(user).await?.into_iter().map(|r| r.name).collect();
        let permissions: Vec<String> = mgr.granted_scopes(user).await?.into_iter().collect();
        let providers = self.linked_providers(user.id).await?;

        Ok(json!({
            "id": user.id,
            "username": user.username,
            "email": user.email,
            "email_verified_at": user.email_verified_at.map(|ts| ts.to_string()),
            "display_name": ProfileService::display_name(profile.as_ref(), &user.username),
            "avatar_url": avatar_url,
            "tagline": ProfileService::tagline(profile.as_ref()),
            "blog_url": laravel::url::to(&user.username),
            "online": online,
            "preferences": {
                "show_online": show_online,
                "locale": locale,
                "notices_seen_at": prefs.as_ref().and_then(|p| p.notices_seen_at).map(|ts| ts.to_string()),
                "settings": prefs.as_ref().and_then(|p| p.settings.clone()),
            },
            "providers": providers,
            "roles": roles,
            "permissions": permissions,
            "created_at": user.created_at.to_string(),
        }))
    }
}

impl AuthService {
    /// Thành viên theo email (dùng khi liên kết đăng nhập Google).
    pub async fn find_user_by_email(&self, email: &str) -> laravel::Result<Option<User>> {
        User::query().filter(col("email").eq(email)).first().await
    }

    /// Tên đăng nhập theo thứ tự chữ cái (ô chọn thành viên của khu quản trị).
    pub async fn usernames(&self, limit: u64) -> laravel::Result<Vec<String>> {
        Ok(db::table("users")
            .select(("username",))
            .order_by("username")
            .limit(limit)
            .get::<(String,)>()
            .await?
            .into_iter()
            .map(|(u,)| u)
            .collect())
    }

    /// Thành viên theo tên đăng nhập hoặc email (có `@` thì tra email), đã chuẩn hoá chữ thường.
    pub async fn find_user_by_login(&self, normalized: &str) -> laravel::Result<Option<User>> {
        let column = if normalized.contains('@') { "email" } else { "username" };
        User::query().filter(col(column).eq(normalized)).first().await
    }
}
