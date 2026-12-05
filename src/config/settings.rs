use saola_admin::settings::{FieldKind, SettingsError, SettingsField, SettingsGroup, SettingsRegistry};

pub fn registry() -> Result<SettingsRegistry, SettingsError> {
    let mut registry = SettingsRegistry::default();
    let embed = || SettingsField::new(FieldKind::Text { max_length: 16_384 }, "");
    registry.register(SettingsGroup::new(
        "embed-code",
        1,
        [("head", embed()), ("top", embed()), ("bottom", embed())],
    )?)?;

    registry.register(SettingsGroup::new(
        "system-display",
        1,
        [
            ("date_format", select("d/m/Y", &["Y-m-d", "d/m/Y", "m/d/Y"])),
            ("time_format", select("H:i", &["H:i", "h:i A"])),
            (
                "items_per_page",
                SettingsField::new(FieldKind::Integer { min: 1, max: 100 }, 20),
            ),
        ],
    )?)?;
    // Công tắc bảo trì (Admin → Hệ thống): người vào được khu quản trị vẫn dùng bình thường, còn lại nhận trang 503 (middleware `maintenance`).
    let mut message = SettingsField::new(FieldKind::Text { max_length: 1000 }, "");
    message.public = false;
    registry.register(SettingsGroup::new(
        "system",
        1,
        [("maintenance_mode", SettingsField::new(FieldKind::Boolean, false)), ("maintenance_message", message)],
    )?)?;
    registry.register(crate::modules::system::mail::group()?)?;
    register_site(&mut registry)?;
    Ok(registry)
}

fn text(max: usize, localized: bool) -> SettingsField {
    let mut field = SettingsField::new(FieldKind::Text { max_length: max }, "");
    field.localized = localized;
    field.public = true;
    field
}

fn flag(default: bool) -> SettingsField {
    let mut field = SettingsField::new(FieldKind::Boolean, default);
    field.public = true;
    field
}

/// Thông tin công khai của website (cùng nhóm/khoá với `Saola\Admin\Settings\DefaultSettings` của bản PHP): đọc ra thành `__site` cho mọi view.
fn register_site(registry: &mut SettingsRegistry) -> Result<(), SettingsError> {
    // mặc định rỗng: tên ứng dụng (cấu hình chỉ có sau khi khởi động xong) được điền lúc đọc, ở `saola::site_object`
    let website_name = text(200, true);
    registry.register(SettingsGroup::new(
        "general",
        1,
        [
            ("website_name", website_name),
            ("description", text(2048, true)),
            ("tagline", text(200, true)),
            ("short_name", text(60, true)),
            ("website_url", text(2048, false)),
            ("about_url", text(2048, false)),
            ("privacy_policy_url", text(2048, false)),
            ("terms_url", text(2048, false)),
            ("copyright", text(4000, true)),
        ],
    )?)?;
    registry.register(SettingsGroup::new(
        "company",
        1,
        [
            ("company_name", text(200, true)),
            ("company_legal_name", text(300, false)),
            ("tax_code", text(50, false)),
            ("business_registration_number", text(100, false)),
            ("legal_representative", text(200, false)),
            ("company_url", text(2048, false)),
        ],
    )?)?;
    registry.register(SettingsGroup::new(
        "contact",
        1,
        [
            ("contact_email", text(200, false)),
            ("support_email", text(200, false)),
            ("contact_phone", text(50, false)),
            ("address", text(500, true)),
            ("business_hours", text(200, true)),
            ("facebook_url", text(2048, false)),
            ("x_url", text(2048, false)),
            ("youtube_url", text(2048, false)),
            ("linkedin_url", text(2048, false)),
            ("tiktok_url", text(2048, false)),
        ],
    )?)?;
    let mut logo_text = text(60, true);
    // chữ cạnh logo của ngôn ngữ nào dùng của ngôn ngữ đó, không mượn chữ của ngôn ngữ mặc định
    logo_text.locale_fallback = false;
    registry.register(SettingsGroup::new(
        "branding",
        1,
        [
            ("logo_url", text(2048, false)),
            ("logo_dark_url", text(2048, false)),
            ("logo_text", logo_text),
            ("show_logo_text", flag(true)),
            ("favicon_url", text(2048, false)),
        ],
    )?)?;
    registry.register(SettingsGroup::new(
        "seo",
        1,
        [
            ("meta_title", text(200, true)),
            ("meta_description", text(500, true)),
            ("meta_keywords", text(500, true)),
            ("og_title", text(200, true)),
            ("og_description", text(500, true)),
            ("og_image_url", text(2048, false)),
            ("indexable", flag(true)),
        ],
    )?)?;
    // Cài website như ứng dụng (khoá như `pwa` của gói admin PHP); tắt thì /manifest.webmanifest và /sw.js trả 404.
    let mut display = select("standalone", &["standalone", "minimal-ui", "fullscreen", "browser"]);
    display.public = true;
    let color = || {
        let mut field = text(7, false);
        field.default = "#ffffff".into();
        field
    };
    let mut start_url = text(2048, false);
    start_url.default = "/".into();
    registry.register(SettingsGroup::new(
        "pwa",
        1,
        [
            ("enabled", flag(false)),
            ("name", text(100, true)),
            ("short_name", text(30, true)),
            ("description", text(300, true)),
            ("theme_color", color()),
            ("background_color", color()),
            ("display", display),
            ("start_url", start_url),
            ("icon_192_url", text(2048, false)),
            ("icon_512_url", text(2048, false)),
            ("icon_maskable_url", text(2048, false)),
        ],
    )?)?;
    Ok(())
}

fn select(default: &str, options: &[&str]) -> SettingsField {
    let options = options.iter().map(|option| (*option).into()).collect();
    SettingsField::new(FieldKind::Select { options }, default)
}
