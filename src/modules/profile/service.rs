use laravel::str::Uuid;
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

    pub async fn find_profile(&self, user_id: Uuid) -> laravel::Result<Option<UserProfile>> {
        UserProfile::find(user_id).await
    }

    pub async fn find_preferences(&self, user_id: Uuid) -> laravel::Result<Option<UserPreference>> {
        UserPreference::find(user_id).await
    }

    pub async fn profiles_map(
        &self,
        user_ids: &[Uuid],
    ) -> laravel::Result<HashMap<Uuid, UserProfile>> {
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

    /// Đường dẫn ảnh bìa (`/storage/...`); rỗng nếu chưa có.
    pub fn header_image_url(profile: Option<&UserProfile>) -> String {
        profile
            .and_then(|p| p.header_image_path.as_deref())
            .map(str::trim)
            .filter(|s| !s.is_empty())
            .map(|path| format!("/storage/{}", path.trim_start_matches('/')))
            .unwrap_or_default()
    }

    /// Ba ô ảnh hiển thị phụ (ô trống là chuỗi rỗng).
    pub fn extra_avatar_slots(profile: Option<&UserProfile>) -> [String; 3] {
        let mut slots = [String::new(), String::new(), String::new()];
        if let Some(Value::Array(list)) = profile.and_then(|p| p.extra_avatars.as_ref()) {
            for (i, v) in list.iter().take(3).enumerate() {
                slots[i] = v.as_str().unwrap_or_default().to_owned();
            }
        }
        slots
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
        user_ids: &[Uuid],
        origin: &str,
    ) -> laravel::Result<HashMap<Uuid, MemberSummaryDto>> {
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
        user_id: Uuid,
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
        user_ids: &[Uuid],
    ) -> laravel::Result<HashMap<Uuid, bool>> {
        if user_ids.is_empty() {
            return Ok(HashMap::new());
        }
        let rows = db::table("user_preferences")
            .select(("user_id", "show_online"))
            .filter(col("user_id").is_in(user_ids.to_vec()))
            .get::<(Uuid, bool)>()
            .await?;

        Ok(rows.into_iter().collect())
    }

    /// Đặt mốc "đã xem thông báo" = bây giờ (tạo bản ghi tùy chọn nếu chưa có).
    pub async fn mark_notices_seen(&self, user_id: Uuid) -> laravel::Result<()> {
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

    pub async fn set_show_online(&self, user_id: Uuid, show_online: bool) -> laravel::Result<()> {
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
        user_id: Uuid,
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
        user_id: Uuid,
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
        user_id: Uuid,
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
            header_image_url: Self::header_image_url(profile),
        }
    }
}

fn trim_opt(val: Option<String>) -> Option<String> {
    val.map(|s| s.trim().to_owned()).filter(|s| !s.is_empty())
}

/// Thay đổi ảnh từ form Cài đặt / Cài đặt Blog (mỗi trường là tùy chọn).
#[derive(Debug, Default)]
pub struct ImageChanges {
    pub avatar: Option<Vec<u8>>,
    pub header: Option<Vec<u8>>,
    pub remove_header: bool,
    /// Ảnh tải lên cho từng ô phụ.
    pub extra: [Option<Vec<u8>>; 3],
    /// Gỡ ảnh ở ô phụ.
    pub remove_extra: [bool; 3],
    /// Ô phụ được chọn làm ảnh chính (ảnh chính cũ chuyển vào ô đó).
    pub main_slot: Option<usize>,
}

impl ProfileService {
    /// Áp dụng thay đổi ảnh như bản PHP: ảnh mới thay ảnh cũ (tệp cũ bị xóa khỏi đĩa); chọn ô phụ làm ảnh chính thì hoán đổi với ảnh chính.
    pub async fn apply_images(&self, user_id: Uuid, changes: ImageChanges) -> laravel::Result<()> {
        let profile = self.find_profile(user_id).await?;
        let mut old_files: Vec<String> = Vec::new();
        let disk = UserProfile::AVATAR_DISK;

        let mut avatar_path = profile.as_ref().and_then(|p| p.avatar_path.clone()).filter(|s| !s.trim().is_empty());
        let mut header_path = profile.as_ref().and_then(|p| p.header_image_path.clone()).filter(|s| !s.trim().is_empty());
        let mut slots = Self::extra_avatar_slots(profile.as_ref());
        let (before_avatar, before_header, before_slots) = (avatar_path.clone(), header_path.clone(), slots.clone());
        let mut stored_now: Vec<String> = Vec::new();

        let result: laravel::Result<()> = async {
            if let Some(bytes) = &changes.avatar {
                let s = images::store_bytes(bytes, &format!("avatars/{user_id}"), images::AVATAR_SIDE, "avatar", disk).await?;
                stored_now.push(s.path.clone());
                old_files.extend(avatar_path.replace(s.path));
            }
            if changes.remove_header {
                old_files.extend(header_path.take());
            }
            if let Some(bytes) = &changes.header {
                let s = images::store_bytes(bytes, &format!("headers/{user_id}"), images::SIDE, "header_image", disk).await?;
                stored_now.push(s.path.clone());
                old_files.extend(header_path.replace(s.path));
            }
            for i in 0..3 {
                if let Some(bytes) = &changes.extra[i] {
                    let field = format!("extra_avatars.{i}");
                    let s = images::store_bytes(bytes, &format!("avatars/{user_id}"), images::AVATAR_SIDE, &field, disk).await?;
                    stored_now.push(s.path.clone());
                    let old = std::mem::replace(&mut slots[i], s.path);
                    if !old.is_empty() {
                        old_files.push(old);
                    }
                } else if changes.remove_extra[i] {
                    let old = std::mem::take(&mut slots[i]);
                    if !old.is_empty() {
                        old_files.push(old);
                    }
                }
            }
            if let Some(i) = changes.main_slot.filter(|i| *i < 3 && !slots[*i].is_empty()) {
                let main = avatar_path.clone().unwrap_or_default();
                let picked = std::mem::replace(&mut slots[i], main);
                avatar_path = Some(picked);
            }
            Ok(())
        }
        .await;

        if let Err(error) = result {
            for path in stored_now {
                let _ = laravel::storage::disk(disk)?.delete(&path).await;
            }
            return Err(error);
        }
        if avatar_path == before_avatar && header_path == before_header && slots == before_slots {
            return Ok(());
        }

        let now = laravel::now();
        let extra = json!(slots);
        let exists = db::table("user_profiles").filter(col("user_id").eq(user_id)).exists().await?;
        if exists {
            db::table("user_profiles")
                .filter(col("user_id").eq(user_id))
                .update(values! { avatar_path: avatar_path.as_deref(), header_image_path: header_path.as_deref(), extra_avatars: Some(&extra), updated_at: &now })
                .await?;
        } else {
            db::table("user_profiles")
                .insert(values! { user_id: user_id, avatar_path: avatar_path.as_deref(), header_image_path: header_path.as_deref(), extra_avatars: Some(&extra), created_at: &now, updated_at: &now })
                .await?;
        }
        // tệp cũ chỉ bị xóa sau khi dữ liệu đã lưu; còn dùng ở chỗ khác (ảnh chính vừa hoán đổi) thì giữ
        let keep: Vec<&str> = [avatar_path.as_deref(), header_path.as_deref()].into_iter().flatten().chain(slots.iter().map(String::as_str)).collect();
        for path in old_files.into_iter().filter(|p| !keep.contains(&p.as_str())) {
            let _ = laravel::storage::disk(disk)?.delete(&path).await;
        }
        Ok(())
    }
}

impl ProfileService {
    /// Đổi email và/hoặc tên hiển thị của chính mình (giữ nguyên phần còn lại của hồ sơ).
    pub async fn update_account(&self, user: &User, name: Option<&str>, email: Option<&str>) -> laravel::Result<()> {
        let now = laravel::now();
        if let Some(email) = email {
            let clean = crate::modules::auth::service::AuthService::validate_email(email)?;
            if clean != user.email {
                let taken = db::table("users").filter(col("email").eq(&clean) & col("id").ne(user.id)).exists().await?;
                if taken {
                    return Err(InvalidInput::new().with("email", "Email đã được sử dụng.").into());
                }
                db::table("users").filter(col("id").eq(user.id)).update(values! { email: clean.as_str(), updated_at: &now }).await?;
            }
        }
        if let Some(name) = name {
            let name = name.trim();
            if name.is_empty() {
                return Err(InvalidInput::new().with("name", "Tên hiển thị không được để trống.").into());
            }
            let exists = db::table("user_profiles").filter(col("user_id").eq(user.id)).exists().await?;
            if exists {
                db::table("user_profiles").filter(col("user_id").eq(user.id)).update(values! { display_name: name, updated_at: &now }).await?;
            } else {
                db::table("user_profiles").insert(values! { user_id: user.id, display_name: name, created_at: &now, updated_at: &now }).await?;
            }
        }
        Ok(())
    }

    /// Thành viên theo tên đăng nhập (không phân biệt hoa thường).
    pub async fn find_user_by_username(&self, username: &str) -> laravel::Result<Option<User>> {
        Ok(User::query().filter(col("username").eq(&username.trim().to_ascii_lowercase())).first().await?)
    }
}
