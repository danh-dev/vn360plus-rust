//! Phần của **project** trong quản lý ngôn ngữ: nguồn từ điển runtime (`HybridStore`: DB trước, rơi về `lang/<locale>.json`), nạp hạt giống
//! từ `lang/*.json` vào DB và bộ nhớ đệm. Chính sách ngôn ngữ, vòng xuất/nhập/xuất bản và các trang do gói `saola_admin::language` sở hữu;
//! ở đây chỉ còn lớp bọc HTTP.
use std::collections::{BTreeMap, BTreeSet};
use std::sync::atomic::{AtomicBool, Ordering};
use std::sync::{Arc, OnceLock, RwLock};

use laravel::auth::Authenticated;
use laravel::db::{self, col, values};
use laravel::prelude::*;
use laravel::routing::Params;
use saola_admin::language::sha;
use saola_kit::i18n::{FileLanguageStore, LanguageSnapshot, LanguageStore, LanguageTree};

use super::host::VnAdmin;
use crate::models::User;

/// Ngôn ngữ gốc của từ điển (văn bản chuẩn để so khi nhập/xuất): ngôn ngữ chính của website.
pub const SOURCE: &str = "vi";
pub const UI_LOCALE_KEY: &str = "saola.ui_locale";

// ---------------------------------------------------------------------------
// Kho từ điển cho runtime
// ---------------------------------------------------------------------------

/// DB trước, tệp `lang/*.json` sau. Bộ nhớ đệm DB nạp bằng `refresh()` (sau xuất bản, sau `lang:sync`, lần đầu có yêu cầu).
pub struct HybridStore {
    files: FileLanguageStore,
    db: RwLock<BTreeMap<String, LanguageSnapshot>>,
    loaded: AtomicBool,
}

impl LanguageStore for HybridStore {
    fn snapshot(&self, locale: &str) -> LanguageSnapshot {
        if let Some(s) = self.db.read().ok().and_then(|m| m.get(locale).filter(|s| s.revision > 0).cloned()) {
            return s;
        }
        self.files.snapshot(locale)
    }
}

pub fn store() -> Arc<HybridStore> {
    static STORE: OnceLock<Arc<HybridStore>> = OnceLock::new();
    STORE.get_or_init(|| Arc::new(HybridStore { files: FileLanguageStore::new("lang"), db: RwLock::new(BTreeMap::new()), loaded: AtomicBool::new(false) })).clone()
}

/// Xoá bộ nhớ đệm DB (dùng khi đổi DB, vd giữa các test).
pub fn reset() {
    let s = store();
    if let Ok(mut m) = s.db.write() {
        m.clear();
    }
    s.loaded.store(false, Ordering::SeqCst);
}

/// Nạp từ điển đã xuất bản từ DB vào bộ nhớ đệm.
pub async fn refresh() -> laravel::Result<()> {
    let locales = db::table("saola_locales").select(("code", "published_revision")).get::<(String, i64)>().await?;
    let mut loaded = BTreeMap::new();
    for (code, revision) in locales {
        let rows = db::table("saola_translation_values as v")
            .join("saola_translation_keys as k", col("k.id").eq(col("v.key_id")))
            .select(("k.path", "v.published_value"))
            .filter(col("v.locale").eq(code.as_str()) & col("v.published_value").is_not_null())
            .get::<(String, Option<String>)>()
            .await?;
        let flat: BTreeMap<String, String> = rows.into_iter().filter_map(|(p, v)| v.map(|v| (p, v))).collect();
        if let Ok(messages) = LanguageTree::nest(&flat) {
            loaded.insert(code, LanguageSnapshot { revision, messages });
        }
    }
    let s = store();
    if let Ok(mut m) = s.db.write() {
        *m = loaded;
    }
    s.loaded.store(true, Ordering::SeqCst);
    Ok(())
}

/// Lần đầu có yêu cầu: nạp từ điển từ DB (không đụng DB nữa sau đó).
pub async fn ensure_loaded() {
    if !store().loaded.load(Ordering::SeqCst) {
        let _ = refresh().await;
        store().loaded.store(true, Ordering::SeqCst);
    }
}

// ---------------------------------------------------------------------------
// Đồng bộ hạt giống từ lang/*.json
// ---------------------------------------------------------------------------

fn default_name(code: &str) -> &str {
    match code { "vi" => "Tiếng Việt", "en" => "English", other => other }
}

/// Đưa toàn bộ `lang/<locale>.json` vào DB: khoá mới được thêm, giá trị hạt giống chỉ cập nhật khi chưa ai sửa tay.
/// Trả `(khoá thay đổi, giá trị thay đổi)`.
pub async fn sync_from_files() -> laravel::Result<(usize, usize)> {
    let files = FileLanguageStore::new("lang");
    let mut catalog: BTreeMap<String, BTreeMap<String, String>> = BTreeMap::new();
    for locale in ["vi", "en"] {
        let snap = files.snapshot(locale);
        if snap.revision > 0 {
            catalog.insert(locale.to_owned(), LanguageTree::flatten(&snap.messages).map_err(|e| laravel::Error::msg(e.to_string()))?);
        }
    }
    let source = catalog.get(SOURCE).cloned().unwrap_or_default();
    let (mut keys_changed, mut values_changed) = (0, 0);
    let existing_locales: BTreeSet<String> = db::table("saola_locales").select(("code",)).get::<(String,)>().await?.into_iter().map(|r| r.0).collect();
    for locale in catalog.keys() {
        if !existing_locales.contains(locale) {
            db::table("saola_locales").insert(values! { code: locale.as_str(), published_revision: 0, name: default_name(locale) }).await?;
        }
    }
    let mut ids: BTreeMap<String, (i64, String)> = db::table("saola_translation_keys").select(("id", "path", "source_hash")).get::<(i64, String, String)>().await?.into_iter().map(|(i, p, h)| (p, (i, h))).collect();
    for (path, text) in &source {
        let hash = sha(text);
        match ids.get(path) {
            None => {
                let owner = path.split('.').next().unwrap_or("app");
                db::table("saola_translation_keys").insert(values! { path: path.as_str(), owner: owner, source_file: "lang", source_locale: SOURCE, source_text: text.as_str(), source_hash: hash.as_str() }).await?;
                keys_changed += 1;
            }
            Some((id, old)) if *old != hash => {
                db::table("saola_translation_keys").filter(col("id").eq(*id)).update(values! { source_text: text.as_str(), source_hash: hash.as_str() }).await?;
                db::table("saola_translation_values").filter(col("key_id").eq(*id) & col("origin").ne("seed")).update(values! { needs_review: true }).await?;
                keys_changed += 1;
            }
            _ => {}
        }
    }
    ids = db::table("saola_translation_keys").select(("id", "path", "source_hash")).get::<(i64, String, String)>().await?.into_iter().map(|(i, p, h)| (p, (i, h))).collect();
    for (locale, entries) in &catalog {
        let mut have: BTreeMap<i64, (String, Option<String>, Option<String>)> = BTreeMap::new();
        for (key_id, origin, seed_hash, value) in db::table("saola_translation_values").select(("key_id", "origin", "seed_hash", "published_value")).filter(col("locale").eq(locale.as_str())).get::<(i64, String, Option<String>, Option<String>)>().await? {
            have.insert(key_id, (origin, seed_hash, value));
        }
        let mut changed = false;
        for (path, text) in entries {
            let Some((id, _)) = ids.get(path) else { continue };
            let hash = sha(text);
            match have.get(id) {
                None => {
                    db::table("saola_translation_values").insert(values! { key_id: *id, locale: locale.as_str(), published_value: text.as_str(), origin: "seed", seed_hash: hash.as_str(), needs_review: false }).await?;
                }
                Some((origin, Some(seed), Some(value))) if origin == "seed" && *seed == sha(value) && *seed != hash => {
                    db::table("saola_translation_values").filter(col("key_id").eq(*id) & col("locale").eq(locale.as_str())).update(values! { published_value: text.as_str(), seed_hash: hash.as_str(), needs_review: false }).await?;
                }
                _ => continue,
            }
            changed = true;
            values_changed += 1;
        }
        if changed {
            let rev = db::table("saola_locales").select(("published_revision",)).filter(col("code").eq(locale.as_str())).first::<(i64,)>().await?.map(|r| r.0).unwrap_or(0);
            db::table("saola_locales").filter(col("code").eq(locale.as_str())).update(values! { published_revision: rev + 1 }).await?;
        }
    }
    refresh().await?;
    Ok((keys_changed, values_changed))
}


// ---------------------------------------------------------------------------
// HTTP: bọc `saola_admin::language` (xác thực + trích tham số)
// ---------------------------------------------------------------------------

pub async fn page(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    saola_admin::language::page(&VnAdmin, &request, &user).await
}

pub async fn index(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    saola_admin::language::index(&VnAdmin, &user, &request).await
}

pub async fn exchange(Authenticated(user): Authenticated<User>, Params((locale, operation)): Params<(String, String)>, request: Request) -> laravel::Result<Response> {
    saola_admin::language::exchange(&VnAdmin, &user, &locale, &operation, &request).await
}

pub async fn batch(Authenticated(user): Authenticated<User>, Params(id): Params<String>, request: Request) -> laravel::Result<Response> {
    saola_admin::language::batch(&VnAdmin, &user, &id, &request).await
}

pub async fn dictionary(Authenticated(user): Authenticated<User>, Params(locale): Params<String>, request: Request) -> laravel::Result<Response> {
    saola_admin::language::dictionary(&VnAdmin, &user, &locale, &request).await
}
