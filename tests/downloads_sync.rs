use laravel::http::client;
use laravel::storage;
use laravel::testing::prelude::*;
use serde_json::{Value, json};

const BODY: &str = "hello";
const SHA: &str = "2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824";

fn release(tag: &str, name: &str, sha: &str) -> Value {
    json!({ "tag_name": tag, "assets": [
        { "name": name, "size": BODY.len(), "digest": format!("sha256:{sha}"), "browser_download_url": format!("https://github.com/dl/{name}") },
        { "name": "khong-dung.txt", "size": 1, "digest": format!("sha256:{sha}"), "browser_download_url": "https://github.com/dl/khong-dung.txt" },
    ]})
}

#[laravel::test]
async fn dong_bo_bo_cai_chi_giu_ban_moi_va_tu_choi_tep_sai_ma_bam(app: Application) -> laravel::Result<()> {
    let disk = storage::fake("public")?;
    disk.put("downloads/buzz-messenger/v1.0.0/cu.dmg", "cu").await?;
    let _http = client::fake()
        .with("api.github.com/repos/saolabs/buzz-messenger/*", release("v1.2.0", "Buzz-1.2.0-mac-arm64.dmg", SHA))
        // mã băm công bố khác nội dung tải về: phải bỏ, không ghi release.json
        .with("api.github.com/repos/saolabs/retro-browser/*", release("v2.0.0", "Retro_2.0.0_aarch64.dmg", &"0".repeat(64)))
        .with("github.com/dl/*", client::response().body(BODY));

    app.command("y360:downloads:sync").await.assert_failed().assert_error_output_contains("không khớp mã SHA-256");

    assert_eq!(disk.get("downloads/buzz-messenger/v1.2.0/Buzz-1.2.0-mac-arm64.dmg").await?, BODY.as_bytes());
    assert!(!disk.exists("downloads/buzz-messenger/v1.0.0/cu.dmg").await?, "bản cũ phải bị xoá");
    let rel: Value = disk.json("downloads/buzz-messenger/release.json").await?;
    assert_eq!(rel["tag"], "v1.2.0");
    assert_eq!(rel["files"].as_array().unwrap().len(), 1);
    assert_eq!(rel["files"][0]["label"], "macOS (Apple Silicon), bản DMG");
    let sums = disk.get("downloads/buzz-messenger/SHA256SUMS").await?;
    assert_eq!(String::from_utf8_lossy(&sums), format!("{SHA}  v1.2.0/Buzz-1.2.0-mac-arm64.dmg\n"));

    assert!(!disk.exists("downloads/retro-browser/release.json").await?);
    assert!(!disk.exists("downloads/retro-browser/v2.0.0/Retro_2.0.0_aarch64.dmg").await?);
    Ok(())
}
