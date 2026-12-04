use laravel::console::{Console, command};
use laravel::Result;

/// Đưa `lang/*.json` vào từ điển trong DB (khoá mới, giá trị hạt giống chưa ai sửa tay); chạy sau khi sửa `lang/` hoặc deploy.
#[command("lang:sync")]
async fn sync_language(console: &mut Console) -> Result<()> {
    let (keys, values) = crate::modules::admin::language::sync_from_files().await?;
    console.success(format!("Đã đồng bộ từ điển: {keys} khoá, {values} giá trị thay đổi."));
    Ok(())
}
