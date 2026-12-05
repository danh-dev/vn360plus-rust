//! Phần của **project** trong khu quản trị: ai là người dùng, quyền, menu nào, nhóm Settings nào, ngôn ngữ nào bật, trang được dựng
//! và render ra sao. Khung, theme và trang Settings do gói `saola-admin` sở hữu (`saola_admin::panel`).
use laravel::prelude::*;
use saola_admin::panel::{Account, AdminHost, Locales, MenuEntry, SettingsEntry};
use saola_admin::resource::Op;
use saola_permission::Operation;
use serde_json::{Value, json};

use super::web::can;
use crate::http::saola;
use crate::models::User;

#[derive(Clone, Copy, Default)]
pub struct VnAdmin;

const fn item(key: &'static str, title_key: &'static str, url: &'static str, icon: &'static str, module: &'static [&'static str]) -> MenuEntry {
    MenuEntry { key, title_key, url, icon, module }
}

/// Menu của VN360Plus, theo thứ tự hiển thị (mục «Cài đặt» do gói thêm từ [`SETTINGS`]).
const MENU: [MenuEntry; 9] = [
    item("users", "admin.users.title", "/admin/users", "users", &["users"]),
    item("posts", "admin.posts.title", "/admin/posts", "file-text", &["posts"]),
    item("comments", "admin.comments.title", "/admin/comments", "message-circle", &["comments"]),
    item("reports", "admin.reports.title", "/admin/reports", "flag", &["reports"]),
    item("community", "admin.community.title", "/admin/community", "star", &["community"]),
    item("feedback", "admin.feedback.title", "/admin/feedback", "mail", &["feedback"]),
    item("roles", "admin.roles.title", "/admin/roles", "shield", &["roles"]),
    item("media", "admin.media.title", "/admin/media", "media", &["media"]),
    item("languages", "admin.languages.title", "/admin/languages", "language", &["languages"]),
];

const fn group(group: &'static str, category: &'static str, category_title_key: &'static str, module: &'static str) -> SettingsEntry {
    SettingsEntry { group, category, category_title_key, module }
}

const GENERAL: &str = "admin.settings.categories.general";
const COMPANY: &str = "admin.settings.categories.company";
const SYSTEM: &str = "admin.settings.categories.system";

/// Nhóm cài đặt theo danh mục (nhóm đầu tiên của mỗi danh mục là đích của mục menu con).
const SETTINGS: [SettingsEntry; 10] = [
    group("general", "general", GENERAL, "settings"),
    group("branding", "general", GENERAL, "settings"),
    group("seo", "general", GENERAL, "settings"),
    group("pwa", "general", GENERAL, "settings"),
    group("contact", "company", COMPANY, "settings"),
    group("company", "company", COMPANY, "settings"),
    group("system-display", "system", SYSTEM, "system"),
    group("embed-code", "system", SYSTEM, "system"),
    group("mail", "system", SYSTEM, "system"),
    group("system", "system", SYSTEM, "system"),
];

fn operation(op: Op) -> Operation {
    match op {
        Op::Read => Operation::Read,
        Op::Create => Operation::Create,
        Op::Update => Operation::Update,
        Op::Delete => Operation::Delete,
        Op::Restore => Operation::Restore,
        Op::Purge => Operation::ForceDelete,
    }
}

impl AdminHost for VnAdmin {
    type User = User;

    async fn can_access(&self, user: &User) -> laravel::Result<bool> {
        can(user, &[], Operation::Access).await
    }

    async fn can(&self, user: &User, module: &[&str], op: Op) -> laravel::Result<bool> {
        can(user, module, operation(op)).await
    }

    fn menu(&self) -> Vec<MenuEntry> {
        MENU.to_vec()
    }

    fn settings_entries(&self) -> Vec<SettingsEntry> {
        SETTINGS.to_vec()
    }

    async fn account(&self, user: &User) -> laravel::Result<Account> {
        let name = crate::modules::profile::ProfileService::new()
            .find_profile(user.id)
            .await?
            .and_then(|p| p.display_name)
            .filter(|n| !n.trim().is_empty())
            .unwrap_or_else(|| user.username.clone());
        Ok(Account {
            name,
            email: user.email.clone(),
            links: vec![json!({ "key": "profile", "titleKey": "admin.shell.profile", "url": "/cai-dat" })],
            logout_url: "/dang-xuat".into(),
            ..Account::default()
        })
    }

    async fn locales(&self) -> laravel::Result<Locales> {
        let state = saola_admin::language::state().await.unwrap_or(Value::Null);
        let list = saola_admin::language::ui_locales().await.into_iter().filter_map(|l| Some((l["code"].as_str()?.to_owned(), l["name"].as_str().unwrap_or_default().to_owned()))).collect();
        Ok(Locales { default: state["uiDefault"].as_str().unwrap_or("vi").to_owned(), list })
    }

    async fn render(&self, request: &Request, user: &User, view: &str, title: &str, data: Value) -> laravel::Result<Response> {
        saola::render_hybrid_page(request, "admin", view, title, data, Some(user)).await
    }

    fn actor(&self, user: &User) -> String {
        format!("web:{}", saola_admin::language::sha(&format!("web\0User\0{}", user.id)))
    }

    async fn dictionary_changed(&self) -> laravel::Result<()> {
        super::language::refresh().await
    }

    async fn seed_languages(&self) -> laravel::Result<()> {
        super::language::sync_from_files().await.map(|_| ())
    }

    fn ui_locale_key(&self) -> &'static str {
        super::language::UI_LOCALE_KEY
    }

    async fn media_editor(&self, user: &User, token: &str) -> laravel::Result<Value> {
        saola_admin::media::editor(self, user, token, false).await
    }

    fn option_label(&self, field: &str, value: &str) -> Option<String> {
        super::mail::option_label(field, value).map(str::to_owned)
    }

    fn test_endpoint(&self, group: &str) -> Option<String> {
        (group == crate::modules::system::mail::GROUP).then(|| "/admin/settings/mail/test".to_owned())
    }

    fn resource(&self, key: &str) -> Option<saola_admin::manager::Def> {
        super::resource::def(key)
    }

    fn translate(&self, key: &str, locale: &str) -> String {
        super::resource::tr(key, locale)
    }

    async fn field_options(&self, field: &saola_admin::manager::Fld) -> laravel::Result<Vec<Value>> {
        super::resource::source_options(field).await
    }

    async fn record_values(&self, def: &saola_admin::manager::Def, row: &serde_json::Map<String, Value>, id: laravel::str::Uuid) -> laravel::Result<serde_json::Map<String, Value>> {
        super::resource::values_of(def, row, id).await
    }

    async fn field_matrix(&self, selected: &Value, locale: &str) -> laravel::Result<Value> {
        super::resource::permissions_matrix(selected, locale).await
    }

    async fn row_details(&self, def: &saola_admin::manager::Def, ids: &[laravel::str::Uuid], ctx: &saola_admin::manager::RowDetailCtx) -> laravel::Result<std::collections::BTreeMap<String, Value>> {
        super::resource::row_details(def, ids, ctx).await
    }

    async fn save_record(&self, def: &saola_admin::manager::Def, user: &User, id: Option<laravel::str::Uuid>, values: &serde_json::Map<String, Value>) -> laravel::Result<laravel::str::Uuid> {
        super::resource::save(def, user, id, values).await
    }

    async fn remove_record(&self, def: &saola_admin::manager::Def, id: laravel::str::Uuid) -> laravel::Result<()> {
        super::resource::remove(def, id).await
    }
}
