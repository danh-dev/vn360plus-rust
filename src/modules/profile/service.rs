use std::collections::HashMap;

use laravel::db::{self, col, values};
use laravel::time::civil;
use laravel::validation::InvalidInput;
use serde_json::{Value, json};

use crate::models::User;
use crate::modules::presence::PresenceService;
use crate::support::images;

use super::models::{
    MemberSummaryDto, MyProfileDto, PreferencesDto, PublicProfileDto, UserPreference, UserProfile,
};

#[derive(Debug, Clone, Default)]
pub struct ProfileUpdateData {
    pub display_name: Option<String>,
    pub tagline: Option<String>,
    pub about: Option<String>,
    pub location: Option<String>,
    pub birthday: Option<String>,
    pub gender: Option<String>,
    pub intro_video: Option<String>,
    pub interests: Option<Vec<String>>,
}

#[derive(Debug, Clone, Default)]
pub struct ProfileService {
    presence: PresenceService,
}

impl ProfileService {
    pub fn new() -> Self {
        Self::default()
    }

    pub async fn find_profile(&self, user_id: i64) -> laravel::Result<Option<UserProfile>> {
        UserProfile::find(user_id).await
    }

    pub async fn find_preferences(&self, user_id: i64) -> laravel::Result<Option<UserPreference>> {
        UserPreference::find(user_id).await
    }

    pub async fn profiles_map(
        &self,
        user_ids: &[i64],
    ) -> laravel::Result<HashMap<i64, UserProfile>> {
        if user_ids.is_empty() {
            return Ok(HashMap::new());
        }
        let rows = UserProfile::query()
            .filter(col("user_id").is_in(user_ids.to_vec()))
            .get()
            .await?;

        Ok(rows.into_iter().map(|p| (p.user_id, p)).collect())
    }

    pub fn display_name(profile: Option<&UserProfile>, username: &str) -> String {
        if let Some(p) = profile
            && let Some(display) = &p.display_name
            && !display.trim().is_empty()
        {
            return display.clone();
        }
        username.to_owned()
    }

    pub fn avatar_url(profile: Option<&UserProfile>) -> String {
        if let Some(p) = profile
            && let Some(path) = &p.avatar_path
            && !path.trim().is_empty()
        {
            return format!("/storage/{}", path.trim_start_matches('/'));
        }
        UserProfile::DEFAULT_AVATAR.to_owned()
    }

    pub fn full_avatar_url(profile: Option<&UserProfile>, origin: &str) -> String {
        let base = origin.trim_end_matches('/');
        let rel = Self::avatar_url(profile);
        format!("{base}/{}", rel.trim_start_matches('/'))
    }

    pub fn tagline(profile: Option<&UserProfile>) -> String {
        profile
            .and_then(|p| p.tagline.clone())
            .unwrap_or_default()
    }

    pub fn member_summary(
        user: &User,
        profile: Option<&UserProfile>,
        origin: &str,
    ) -> MemberSummaryDto {
        let base = origin.trim_end_matches('/');
        MemberSummaryDto {
            id: user.id,
            username: user.username.clone(),
            display_name: Self::display_name(profile, &user.username),
            avatar_url: Self::full_avatar_url(profile, origin),
            tagline: Self::tagline(profile),
            profile_url: format!("{base}/{}", user.username),
        }
    }

    /// Batch-loads member cards (users + profiles) in two queries.
    pub async fn members_map(
        &self,
        user_ids: &[i64],
        origin: &str,
    ) -> laravel::Result<HashMap<i64, MemberSummaryDto>> {
        if user_ids.is_empty() {
            return Ok(HashMap::new());
        }
        let users = User::query()
            .filter(col("id").is_in(user_ids.to_vec()))
            .get()
            .await?;
        let profiles = self.profiles_map(user_ids).await?;

        Ok(users
            .iter()
            .map(|u| (u.id, Self::member_summary(u, profiles.get(&u.id), origin)))
            .collect())
    }

    pub async fn upsert_basic(
        &self,
        user_id: i64,
        display_name: Option<&str>,
        avatar_path: Option<&str>,
        tagline: Option<&str>,
    ) -> laravel::Result<UserProfile> {
        let now = laravel::now();
        let exists = db::table("user_profiles")
            .filter(col("user_id").eq(user_id))
            .exists()
            .await?;

        if exists {
            db::table("user_profiles")
                .filter(col("user_id").eq(user_id))
                .update(values! {
                    display_name: display_name,
                    avatar_path: avatar_path,
                    tagline: tagline,
                    updated_at: &now,
                })
                .await?;
        } else {
            db::table("user_profiles")
                .insert(values! {
                    user_id: user_id,
                    display_name: display_name,
                    avatar_path: avatar_path,
                    tagline: tagline,
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;
        }

        UserProfile::find_or_fail(user_id).await
    }

    pub async fn show_online_map(
        &self,
        user_ids: &[i64],
    ) -> laravel::Result<HashMap<i64, bool>> {
        if user_ids.is_empty() {
            return Ok(HashMap::new());
        }
        let rows = db::table("user_preferences")
            .select(("user_id", "show_online"))
            .filter(col("user_id").is_in(user_ids.to_vec()))
            .get::<(i64, bool)>()
            .await?;

        Ok(rows.into_iter().collect())
    }

    /// Đặt mốc "đã xem thông báo" = bây giờ (tạo bản ghi tùy chọn nếu chưa có).
    pub async fn mark_notices_seen(&self, user_id: i64) -> laravel::Result<()> {
        let now = laravel::now();
        let updated = db::table("user_preferences")
            .filter(col("user_id").eq(user_id))
            .update(values! { notices_seen_at: &now, updated_at: &now })
            .await?;
        if updated == 0 {
            db::table("user_preferences")
                .insert(values! { user_id: user_id, show_online: true, locale: "vi", notices_seen_at: &now, created_at: &now, updated_at: &now })
                .await?;
        }
        Ok(())
    }

    pub async fn set_show_online(&self, user_id: i64, show_online: bool) -> laravel::Result<()> {
        let now = laravel::now();
        let exists = db::table("user_preferences")
            .filter(col("user_id").eq(user_id))
            .exists()
            .await?;

        if exists {
            db::table("user_preferences")
                .filter(col("user_id").eq(user_id))
                .update(values! {
                    show_online: show_online,
                    updated_at: &now,
                })
                .await?;
        } else {
            db::table("user_preferences")
                .insert(values! {
                    user_id: user_id,
                    show_online: show_online,
                    locale: "vi",
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;
        }
        Ok(())
    }

    pub async fn public_profile(
        &self,
        user: &User,
        origin: &str,
    ) -> laravel::Result<PublicProfileDto> {
        let profile = self.find_profile(user.id).await?;
        let prefs = self.find_preferences(user.id).await?;
        let show_online = prefs.as_ref().map_or(true, |p| p.show_online);
        let online = self.presence.is_online(user.id, show_online).await?;

        Ok(self.build_public_dto(user, profile.as_ref(), online, origin))
    }

    pub async fn my_profile(&self, user: &User, origin: &str) -> laravel::Result<MyProfileDto> {
        let profile = self.find_profile(user.id).await?;
        let prefs = self.find_preferences(user.id).await?;
        let show_online = prefs.as_ref().map_or(true, |p| p.show_online);
        let online = self.presence.is_online(user.id, show_online).await?;

        Ok(MyProfileDto {
            profile: self.build_public_dto(user, profile.as_ref(), online, origin),
            email: user.email.clone(),
            extra_avatars: profile.as_ref().and_then(|p| p.extra_avatars.clone()),
            preferences: PreferencesDto {
                show_online,
                locale: prefs
                    .as_ref()
                    .map(|p| p.locale.clone())
                    .filter(|s| !s.is_empty())
                    .unwrap_or_else(|| "vi".to_owned()),
                notices_seen_at: prefs
                    .as_ref()
                    .and_then(|p| p.notices_seen_at)
                    .map(|ts| ts.to_string()),
                settings: prefs.as_ref().and_then(|p| p.settings.clone()),
            },
        })
    }

    pub async fn update_profile(
        &self,
        user_id: i64,
        data: ProfileUpdateData,
    ) -> laravel::Result<UserProfile> {
        let clean_gender = match data.gender.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
            None => None,
            Some(g @ ("nam" | "nu" | "khac")) => Some(g.to_owned()),
            Some(_) => {
                return Err(InvalidInput::new()
                    .with("gender", "Giới tính không hợp lệ (nam, nu, khac).")
                    .into());
            }
        };

        let parsed_birthday = match data
            .birthday
            .as_deref()
            .map(str::trim)
            .filter(|s| !s.is_empty())
        {
            None => None,
            Some(raw) => match raw.parse::<civil::Date>() {
                Ok(d) => Some(d),
                Err(_) => {
                    return Err(InvalidInput::new()
                        .with("birthday", "Ngày sinh phải đúng định dạng YYYY-MM-DD.")
                        .into());
                }
            },
        };

        let clean_interests: Option<Value> = match data.interests {
            None => None,
            Some(list) => {
                let items: Vec<String> = list
                    .into_iter()
                    .map(|s| s.trim().to_owned())
                    .filter(|s| !s.is_empty())
                    .collect();
                if items.len() > 10 {
                    return Err(InvalidInput::new()
                        .with("interests", "Chọn tối đa 10 sở thích.")
                        .into());
                }
                Some(json!(items))
            }
        };

        let display_name = trim_opt(data.display_name);
        let tagline = trim_opt(data.tagline);
        let about = trim_opt(data.about);
        let location = trim_opt(data.location);
        let intro_video = trim_opt(data.intro_video);

        let now = laravel::now();
        let exists = db::table("user_profiles")
            .filter(col("user_id").eq(user_id))
            .exists()
            .await?;

        if exists {
            db::table("user_profiles")
                .filter(col("user_id").eq(user_id))
                .update(values! {
                    display_name: display_name.as_deref(),
                    tagline: tagline.as_deref(),
                    about: about.as_deref(),
                    location: location.as_deref(),
                    birthday: parsed_birthday,
                    gender: clean_gender.as_deref(),
                    intro_video: intro_video.as_deref(),
                    interests: clean_interests.as_ref(),
                    updated_at: &now,
                })
                .await?;
        } else {
            db::table("user_profiles")
                .insert(values! {
                    user_id: user_id,
                    display_name: display_name.as_deref(),
                    tagline: tagline.as_deref(),
                    about: about.as_deref(),
                    location: location.as_deref(),
                    birthday: parsed_birthday,
                    gender: clean_gender.as_deref(),
                    intro_video: intro_video.as_deref(),
                    interests: clean_interests.as_ref(),
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;
        }

        UserProfile::find_or_fail(user_id).await
    }

    pub async fn update_preferences(
        &self,
        user_id: i64,
        show_online: Option<bool>,
        locale: Option<&str>,
        settings: Option<Value>,
    ) -> laravel::Result<UserPreference> {
        let existing = self.find_preferences(user_id).await?;
        let next_show = show_online.unwrap_or_else(|| existing.as_ref().map_or(true, |p| p.show_online));
        let next_locale = match locale.map(str::trim).filter(|s| !s.is_empty()) {
            None => existing
                .as_ref()
                .map(|p| p.locale.clone())
                .filter(|s| !s.is_empty())
                .unwrap_or_else(|| "vi".to_owned()),
            Some(l @ ("vi" | "en")) => l.to_owned(),
            Some(_) => {
                return Err(InvalidInput::new()
                    .with("locale", "Ngôn ngữ chỉ hỗ trợ vi hoặc en.")
                    .into());
            }
        };
        let next_settings = match settings {
            Some(v) => Some(v),
            None => existing.as_ref().and_then(|p| p.settings.clone()),
        };

        let now = laravel::now();
        if existing.is_some() {
            db::table("user_preferences")
                .filter(col("user_id").eq(user_id))
                .update(values! {
                    show_online: next_show,
                    locale: &next_locale,
                    settings: next_settings.as_ref(),
                    updated_at: &now,
                })
                .await?;
        } else {
            db::table("user_preferences")
                .insert(values! {
                    user_id: user_id,
                    show_online: next_show,
                    locale: &next_locale,
                    settings: next_settings.as_ref(),
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;
        }

        UserPreference::find_or_fail(user_id).await
    }

    pub async fn update_avatar(
        &self,
        user_id: i64,
        raw_bytes: &[u8],
    ) -> laravel::Result<UserProfile> {
        let previous = self
            .find_profile(user_id)
            .await?
            .and_then(|p| p.avatar_path)
            .filter(|s| !s.trim().is_empty());

        let stored = images::store_bytes(
            raw_bytes,
            &format!("avatars/{user_id}"),
            images::AVATAR_SIDE,
            "avatar",
            UserProfile::AVATAR_DISK,
        )
        .await?;

        let now = laravel::now();
        let exists = db::table("user_profiles")
            .filter(col("user_id").eq(user_id))
            .exists()
            .await?;

        let db_res = if exists {
            db::table("user_profiles")
                .filter(col("user_id").eq(user_id))
                .update(values! {
                    avatar_path: &stored.path,
                    updated_at: &now,
                })
                .await
                .map(|_| ())
        } else {
            db::table("user_profiles")
                .insert(values! {
                    user_id: user_id,
                    avatar_path: &stored.path,
                    created_at: &now,
                    updated_at: &now,
                })
                .await
                .map(|_| ())
        };

        if let Err(err) = db_res {
            let _ = laravel::storage::disk(UserProfile::AVATAR_DISK)?
                .delete(&stored.path)
                .await;
            return Err(err);
        }

        if let Some(old_path) = previous
            && old_path != stored.path
        {
            let _ = laravel::storage::disk(UserProfile::AVATAR_DISK)?
                .delete(&old_path)
                .await;
        }

        UserProfile::find_or_fail(user_id).await
    }

    fn build_public_dto(
        &self,
        user: &User,
        profile: Option<&UserProfile>,
        online: bool,
        origin: &str,
    ) -> PublicProfileDto {
        let base = origin.trim_end_matches('/');
        let interests = profile
            .and_then(|p| p.interests.as_ref())
            .and_then(|v| serde_json::from_value::<Vec<String>>(v.clone()).ok())
            .unwrap_or_default();

        PublicProfileDto {
            id: user.id,
            username: user.username.clone(),
            display_name: Self::display_name(profile, &user.username),
            avatar_url: Self::full_avatar_url(profile, origin),
            tagline: Self::tagline(profile),
            about: profile.and_then(|p| p.about.clone()),
            location: profile.and_then(|p| p.location.clone()),
            birthday: profile
                .and_then(|p| p.birthday)
                .map(|d| d.to_string()),
            gender: profile.and_then(|p| p.gender.clone()),
            intro_video: profile.and_then(|p| p.intro_video.clone()),
            interests,
            blog_url: format!("{base}/{}", user.username),
            online,
        }
    }
}

fn trim_opt(val: Option<String>) -> Option<String> {
    val.map(|s| s.trim().to_owned()).filter(|s| !s.is_empty())
}
