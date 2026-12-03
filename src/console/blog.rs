use std::path::PathBuf;

use laravel::console::{Console, command};
use laravel::{Error, Result};

use crate::modules::blog::import::{self, Snapshot};

/// Import a PHP Blog snapshot into the current database, preserving record IDs.
#[command("blog:import")]
async fn import_blog_snapshot(
    /// JSON snapshot generated from the PHP database.
    snapshot: PathBuf,
    console: &mut Console,
) -> Result<()> {
    let bytes = tokio::fs::read(snapshot).await?;
    let snapshot: Snapshot = serde_json::from_slice(&bytes)
        .map_err(|error| Error::msg(format!("Invalid Blog snapshot: {error}")))?;
    let (blogs, folders, posts) = import::insert(snapshot).await?;
    console.success(format!("Imported {blogs} blog(s), {folders} folder(s), {posts} post(s)."));
    Ok(())
}
