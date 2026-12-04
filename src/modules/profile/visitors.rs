use laravel::str::Uuid;
use std::collections::HashSet;

use laravel::db::{self, col};
use laravel::time::ToSpan;

use crate::modules::friends::BlockService;

use super::models::{ProfileVisit, VisitorDto};
use super::service::ProfileService;

/// "Ai vừa ghé thăm": records the latest visit per (owner, visitor) pair.
/// Records at most one visit per pair every 10 minutes across workers.
#[derive(Debug, Clone, Default)]
pub struct VisitorService {
    blocks: BlockService,
    profiles: ProfileService,
}

impl VisitorService {
    pub const RECENT_LIMIT: usize = 10;

    pub fn new() -> Self {
        Self::default()
    }

    /// Returns whether a row was written (self-visits, blocked pairs and throttled repeats are skipped).
    pub async fn record(&self, visitor_id: Uuid, owner_id: Uuid) -> laravel::Result<bool> {
        if visitor_id == owner_id || self.blocks.is_blocked_between(visitor_id, owner_id).await? {
            return Ok(false);
        }

        let now = laravel::now();
        let cutoff = now.clone() - 10.minutes();
        let changed = db::query!(
            "INSERT INTO profile_visits (profile_user_id, visitor_id, visited_at)
             VALUES ({owner_id}, {visitor_id}, {now})
             ON CONFLICT (profile_user_id, visitor_id) DO UPDATE
                SET visited_at = excluded.visited_at
                WHERE profile_visits.visited_at <= {cutoff}"
        )
        .update()
        .await?;
        Ok(changed == 1)
    }

    /// Most recent visitors, hiding anyone blocked either way with the owner.
    pub async fn recent_for(&self, owner_id: Uuid, origin: &str) -> laravel::Result<Vec<VisitorDto>> {
        let hidden: HashSet<Uuid> = self.blocks.hidden_ids(owner_id).await?.into_iter().collect();

        let visits = db::table("profile_visits")
            .filter(col("profile_user_id").eq(owner_id))
            .order_by(col("visited_at").desc())
            .order_by(col("id").desc())
            .limit((Self::RECENT_LIMIT + hidden.len()) as u64)
            .get::<ProfileVisit>()
            .await?;

        let visible: Vec<ProfileVisit> = visits
            .into_iter()
            .filter(|v| !hidden.contains(&v.visitor_id))
            .take(Self::RECENT_LIMIT)
            .collect();

        let ids: Vec<Uuid> = visible.iter().map(|v| v.visitor_id).collect();
        let members = self.profiles.members_map(&ids, origin).await?;

        Ok(visible
            .into_iter()
            .filter_map(|v| {
                Some(VisitorDto {
                    member: members.get(&v.visitor_id)?.clone(),
                    visited_at: v.visited_at.to_string(),
                })
            })
            .collect())
    }
}
