use std::sync::{Arc, Mutex};

use laravel::console::{Console, command};
use laravel::http::client;
use laravel::prelude::*;
use laravel::stream::TryStreamExt;
use laravel::{Error, Result};
use serde_json::{Value, json};
use sha2::{Digest, Sha256};

const UA: &str = "vn360plus-downloads";

/// Chép bộ cài mới nhất từ GitHub về trang Tải về: `downloads/<app>/<tag>/<tệp>` trên đĩa public, kèm `release.json` (trang web) và `SHA256SUMS` (script cài); chỉ giữ bản mới nhất.
#[command("y360:downloads:sync")]
async fn sync_downloads(console: &mut Console) -> Result<()> {
    let mut failed = false;
    for slug in crate::modules::community::web_static::app_slugs() {
        match sync(&slug).await {
            Ok(tag) => console.success(format!("{slug}: {tag}")),
            // Bản đã chép trước đó vẫn dùng được.
            Err(error) => {
                console.error(format!("{slug}: {error}"));
                failed = true;
            }
        }
    }
    if failed { Err(Error::msg("Có ứng dụng chưa đồng bộ được.")) } else { Ok(()) }
}

fn safe_name(s: &str) -> bool {
    let mut chars = s.chars();
    chars.next().is_some_and(|c| c.is_ascii_alphanumeric()) && chars.all(|c| c.is_ascii_alphanumeric() || matches!(c, '.' | '_' | '-'))
}

async fn sync(slug: &str) -> Result<String> {
    let app = crate::modules::community::web_static::app_entry(slug).ok_or_else(|| Error::msg("Không có trong danh mục."))?;
    let repo = app["repo"].as_str().unwrap_or_default();
    let release: Value = client::get(format!("https://api.github.com/repos/{repo}/releases/latest"))
        .header("user-agent", UA)
        .ensure_successful()
        .await?
        .json()?;
    let tag = release["tag_name"].as_str().unwrap_or_default().to_owned();
    if !safe_name(&tag) {
        return Err(Error::msg("Tên phiên bản không hợp lệ."));
    }

    let disk = laravel::storage::disk("public")?;
    let old: Value = disk.json(&format!("downloads/{slug}/release.json")).await.unwrap_or(Value::Null);
    let assets = release["assets"].as_array().cloned().unwrap_or_default();
    let mut files = Vec::new();
    for (suffix, label) in app["files"].as_object().into_iter().flatten() {
        let Some(asset) = assets.iter().find(|a| a["name"].as_str().is_some_and(|n| n.ends_with(suffix.as_str()))) else { continue };
        let name = asset["name"].as_str().unwrap_or_default();
        let sha = asset["digest"].as_str().unwrap_or_default().trim_start_matches("sha256:");
        if !safe_name(name) || sha.len() != 64 || !sha.bytes().all(|b| b.is_ascii_hexdigit() && !b.is_ascii_uppercase()) {
            return Err(Error::msg(format!("Tệp {name}: tên hoặc mã SHA-256 không hợp lệ.")));
        }
        let path = format!("downloads/{slug}/{tag}/{name}");
        let size = asset["size"].as_u64().unwrap_or(0);
        // Lần trước đã tải đúng tệp này (cùng phiên bản, cùng mã băm, đủ kích thước) thì khỏi tải lại.
        let have = old["tag"] == tag.as_str()
            && old["files"].as_array().is_some_and(|fs| fs.iter().any(|f| f["name"] == name && f["sha256"] == sha))
            && disk.size(&path).await.is_ok_and(|s| s == size);
        if !have {
            let url = asset["browser_download_url"].as_str().unwrap_or_default();
            let part = format!("{path}.part");
            let hasher = Arc::new(Mutex::new(Sha256::new()));
            let h = Arc::clone(&hasher);
            let body = client::get(url).header("user-agent", UA).timeout(15.minutes()).ensure_successful().stream().await?;
            disk.write_stream(&part, body.chunks().inspect_ok(move |chunk| h.lock().expect("hasher").update(chunk))).await?;
            let got = hex::encode(hasher.lock().expect("hasher").clone().finalize());
            if got != sha {
                let _ = disk.delete(&part).await;
                return Err(Error::msg(format!("Tệp {name} tải về không khớp mã SHA-256.")));
            }
            disk.move_to(&part, &path).await?;
        }
        files.push(json!({ "name": name, "label": label, "size": size, "sha256": sha }));
    }
    if files.is_empty() {
        return Err(Error::msg("Bản phát hành không có tệp nào dùng được."));
    }

    let sums: String = files.iter().map(|f| format!("{}  {tag}/{}\n", f["sha256"].as_str().unwrap_or_default(), f["name"].as_str().unwrap_or_default())).collect();
    disk.put(&format!("downloads/{slug}/SHA256SUMS"), sums).await?;
    disk.put(&format!("downloads/{slug}/release.json"), serde_json::to_string_pretty(&json!({ "tag": tag, "files": files }))?).await?;
    let dirs: Vec<String> = disk.directories(&format!("downloads/{slug}")).try_collect().await?;
    for dir in dirs.iter().filter(|d| d.rsplit('/').next() != Some(tag.as_str())) {
        disk.delete_directory(dir).await?;
    }
    Ok(tag)
}
