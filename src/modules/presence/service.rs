use laravel::str::Uuid;
use laravel::cache;
use laravel::time::ToSpan;

/// Cache-backed live presence tracker (avoids continuous write amplification on `users`).
#[derive(Debug, Clone, Default)]
pub struct PresenceService;

impl PresenceService {
    pub fn new() -> Self {
        Self
    }

    fn key(user_id: Uuid) -> String {
        format!("presence:user:{user_id}")
    }

    /// Marks the user as recently active for the next 5 minutes.
    pub async fn touch(&self, user_id: Uuid) -> laravel::Result<()> {
        let now = laravel::now().timestamp().as_second();
        cache::put(&Self::key(user_id), now, 5.minutes()).await
    }

    /// Clears presence immediately (e.g. on logout).
    pub async fn clear(&self, user_id: Uuid) -> laravel::Result<()> {
        let _ = cache::forget(&Self::key(user_id)).await?;
        Ok(())
    }

    /// Whether the user has been active within the presence TTL window.
    pub async fn is_active(&self, user_id: Uuid) -> laravel::Result<bool> {
        cache::has(&Self::key(user_id)).await
    }

    /// Effective online indicator respecting the user's `show_online` preference.
    pub async fn is_online(&self, user_id: Uuid, show_online: bool) -> laravel::Result<bool> {
        if !show_online {
            return Ok(false);
        }
        self.is_active(user_id).await
    }
}
