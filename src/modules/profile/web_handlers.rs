use laravel::auth::Authenticated;
use laravel::http::{IntoResponse, Redirect};
use laravel::prelude::*;
use laravel::str::Uuid;
use saola_kit::envelope::{Envelope, wants_saola_json};

use crate::http::saola;
use crate::models::User;

use super::service::{ProfileService, ProfileUpdateData};

use laravel::http::UploadedFile;
use serde_json::{Value, json};

use crate::modules::auth::GoogleOAuthService;
use crate::modules::auth::service::AuthService;
use crate::modules::blog::portal_service;

use super::lists::ListService;

/// Danh mục sở thích để chọn (tối đa 10) — `config/yahoo360.php` → `interests`.
const INTERESTS: [&str; 20] = [
    "Máy tính/Internet",
    "Âm nhạc",
    "Điện ảnh",
    "Đọc sách",
    "Du lịch",
    "Thể thao",
    "Game",
    "Nhiếp ảnh",
    "Hội họa",
    "Thời trang",
    "Ẩm thực",
    "Mua sắm",
    "Thú cưng",
    "Cây cảnh",
    "Khiêu vũ",
    "Ô tô/Xe máy",
    "Sưu tầm",
    "Học ngoại ngữ",
    "Hoạt động ngoài trời",
    "Tán gẫu",
];

/// Giao diện của tài khoản (`pageTheme` của khung trang): mẫu trong `user_preferences.settings.theme`, mặc định `classic`.
pub async fn account_theme(user_id: Uuid) -> String {
    ProfileService::new()
        .find_preferences(user_id)
        .await
        .ok()
        .flatten()
        .and_then(|p| p.settings)
        .and_then(|s| s.get("theme").and_then(Value::as_str).map(str::to_owned))
        .filter(|t| portal_service::built_in_presets().iter().any(|p| p["id"] == json!(t)))
        .unwrap_or_else(|| "classic".to_owned())
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebUpdateProfileInput {
    #[validate(required, max_length(80))]
    pub display_name: Option<String>,
    #[validate(max_length(160))]
    pub tagline: Option<String>,
    #[validate(max_length(3000))]
    pub about: Option<String>,
    #[validate(max_length(100))]
    pub location: Option<String>,
    #[validate(max_length(20))]
    pub birthday: Option<String>,
    #[validate(max_length(20))]
    pub gender: Option<String>,
    #[validate(max_length(200))]
    pub intro_video: Option<String>,
    /// Ô "Cho bạn bè thấy khi tôi đang trực tuyến": trường ẩn `0` rồi checkbox `1` — nhận cả hai, giá trị cuối cùng thắng.
    pub show_online: Option<String>,
    pub theme: Option<String>,
    /// Có mặt khi form gửi nhóm "Sở thích" (để phân biệt "bỏ hết" với "không gửi").
    pub has_interests: Option<String>,
    pub interests: Option<Vec<String>>,
    /// `{ books: { title, items_text }, … }`
    pub lists: Option<Value>,
    pub avatar: Option<UploadedFile>,
    pub header_image: Option<UploadedFile>,
    /// `extra_avatars[0..2]`: ảnh tải lên cho ba ô ảnh hiển thị phụ.
    pub extra_avatars: Option<std::collections::HashMap<String, UploadedFile>>,
    /// `remove_avatars[i]=1`: gỡ ảnh ở ô i.
    pub remove_avatars: Option<std::collections::HashMap<String, String>>,
    /// Ô phụ được đặt làm ảnh chính.
    pub main_avatar: Option<String>,
}

async fn file_bytes(file: Option<&UploadedFile>) -> laravel::Result<Option<Vec<u8>>> {
    match file.filter(|f| f.size() > 0) {
        Some(f) => Ok(Some(f.bytes().await?)),
        None => Ok(None),
    }
}

fn checked(v: &Option<String>) -> Option<bool> {
    v.as_deref().map(|v| !v.is_empty() && v != "0" && v != "false")
}

pub async fn settings_page(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    let service = ProfileService::new();
    let me = service.my_profile(&user).await?;
    let theme = account_theme(user.id).await;
    let stored = service.find_profile(user.id).await?;
    let slots: Vec<Value> = ProfileService::extra_avatar_slots(stored.as_ref())
        .iter()
        .enumerate()
        .map(|(slot, path)| json!({ "slot": slot, "url": if path.is_empty() { String::new() } else { format!("/storage/{}", path.trim_start_matches('/')) } }))
        .collect();
    let lists: Vec<Value> = ListService::new()
        .editable_lists(user.id)
        .await?
        .iter()
        .map(|l| json!({ "type": l.kind, "title": l.title, "items_text": l.items.join("\n") }))
        .collect();
    let chosen: std::collections::HashSet<&str> = me.profile.interests.iter().map(String::as_str).collect();
    let interests: Vec<Value> = INTERESTS
        .iter()
        .enumerate()
        .map(|(i, name)| json!({ "id": i + 1, "name": name, "checked": chosen.contains(name) }))
        .collect();
    let themes: Vec<Value> = portal_service::built_in_presets()
        .iter()
        .map(|p| json!({ "key": p["id"], "label": p["label"], "locked": false }))
        .collect();

    let profile = json!({
        "avatar_url": me.profile.avatar_url, "extra_avatars": slots, "theme": theme,
        "display_name": me.profile.display_name, "tagline": me.profile.tagline,
        "show_online": me.preferences.show_online, "intro_video": me.profile.intro_video.clone().unwrap_or_default(),
        "about": me.profile.about.clone().unwrap_or_default(), "location": me.profile.location.clone().unwrap_or_default(),
        "birthday": me.profile.birthday.clone().unwrap_or_default(), "gender": me.profile.gender.clone().unwrap_or_default(),
        "is_plus": false,
    });
    let google_linked = AuthService::new()
        .has_identity(user.id, "google")
        .await
        .unwrap_or(false);
    let mail_topics: Vec<Value> = crate::modules::notifications::service::mail_settings(user.id)
        .await?
        .into_iter()
        .map(|(topic, on)| json!({ "key": topic.key(), "label": topic.label(), "on": on }))
        .collect();

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.profile.settings",
        "Cài đặt tài khoản",
        json!({
            "profile": profile, "themes": themes, "lists": lists, "interests": interests, "mailTopics": mail_topics,
            "googleLogin": GoogleOAuthService::enabled(), "googleLinked": google_linked,
            // lỗi khi liên kết Google (callback chuyển về đây kèm `google_error`); lỗi validate của form do with_shared cấp
            "formErrors": request.session().ok().and_then(|s| s.get::<String>("google_error")).into_iter().collect::<Vec<_>>(),
        }),
        Some(&user),
    )
    .await
}

pub async fn update_settings(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let wants_json = wants_saola_json(&request);
    let input = request.validate::<WebUpdateProfileInput>().await?;
    let service = ProfileService::new();

    // sở thích: chỉ cập nhật khi form có nhóm này; "bỏ hết" = nhóm có mặt nhưng không chọn ô nào
    let interests = if input.has_interests.is_some() || input.interests.is_some() {
        Some(input.interests.clone().unwrap_or_default())
    } else {
        None
    };
    service
        .update_profile(
            user.id,
            ProfileUpdateData {
                display_name: input.display_name.clone(),
                tagline: input.tagline.clone(),
                about: input.about.clone(),
                location: input.location.clone(),
                birthday: input.birthday.clone(),
                gender: input.gender.clone(),
                intro_video: input.intro_video.clone(),
                interests,
            },
        )
        .await?;

    // tuỳ chọn tài khoản: hiện trạng thái trực tuyến + giao diện
    let prefs = service.find_preferences(user.id).await?;
    let mut settings = prefs
        .as_ref()
        .and_then(|p| p.settings.clone())
        .unwrap_or_else(|| json!({}));
    if let Some(theme) = input.theme.as_deref().filter(|t| !t.is_empty()) {
        if !portal_service::built_in_presets()
            .iter()
            .any(|p| p["id"] == json!(theme))
        {
            return Err(laravel::validation::InvalidInput::new()
                .with("theme", "Giao diện không hợp lệ.")
                .into());
        }
        settings["theme"] = json!(theme);
    }
    service
        .update_preferences(user.id, checked(&input.show_online), None, Some(settings))
        .await?;

    // danh sách sở thích: mỗi dòng một mục
    if let Some(Value::Object(lists)) = &input.lists {
        let mut raw = serde_json::Map::new();
        for (kind, entry) in lists {
            let items: Vec<String> = entry
                .get("items_text")
                .and_then(Value::as_str)
                .unwrap_or_default()
                .lines()
                .map(str::to_owned)
                .collect();
            raw.insert(
                kind.clone(),
                json!({ "title": entry.get("title").cloned().unwrap_or(Value::Null), "items": items }),
            );
        }
        ListService::new().save(user.id, &Value::Object(raw)).await?;
    }

    // ảnh: ảnh chính, ảnh bìa, ba ô ảnh phụ (tải lên / gỡ / đặt làm ảnh chính)
    let mut changes = super::service::ImageChanges {
        avatar: file_bytes(input.avatar.as_ref()).await?,
        header: file_bytes(input.header_image.as_ref()).await?,
        main_slot: input
            .main_avatar
            .as_deref()
            .and_then(|v| v.trim().parse::<usize>().ok()),
        ..Default::default()
    };
    for i in 0..3 {
        let key = i.to_string();
        changes.extra[i] = file_bytes(input.extra_avatars.as_ref().and_then(|m| m.get(&key))).await?;
        changes.remove_extra[i] = input
            .remove_avatars
            .as_ref()
            .and_then(|m| m.get(&key))
            .is_some_and(|v| !v.is_empty() && v != "0");
    }
    service.apply_images(user.id, changes).await?;

    if wants_json {
        let dto = service.my_profile(&user).await?;
        return Ok(Envelope::ok(json!({
            "profile": dto,
            "message": "Đã cập nhật hồ sơ.",
        }))
        .auth(saola::auth_projection(Some(&user)))
        .into_response());
    }

    session.flash("status", "Đã cập nhật hồ sơ cá nhân.");
    Ok(Redirect::to("/cai-dat").into_response())
}
