use laravel::str::Uuid;
use std::collections::{BTreeSet, HashMap};

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

use super::lock_pair;

/// Sổ đen (`user_blocks`) và phân nhóm bạn bè (`friend_circles`).
#[derive(Debug, Clone, Default)]
pub struct BlockService;

impl BlockService {
    pub const CIRCLES: &'static [&'static str] = &["family", "close"];

    pub fn new() -> Self {
        Self
    }

    pub async fn block(&self, me_id: Uuid, other_id: Uuid) -> laravel::Result<()> {
        if me_id == other_id {
            return Err(InvalidInput::new()
                .with("username", "Không thể tự chặn mình.")
                .into());
        }

        db::transaction(async move |tx| {
            lock_pair(tx, me_id, other_id).await?;
            let now = laravel::now();
            db::table("user_blocks")
                .insert_or_ignore(values! {
                    blocker_id: me_id,
                    blocked_id: other_id,
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;

            db::table("friendships")
                .filter(
                    (col("requester_id").eq(me_id) & col("addressee_id").eq(other_id))
                        | (col("requester_id").eq(other_id) & col("addressee_id").eq(me_id)),
                )
                .delete()
                .await?;

            db::table("friend_circles")
                .filter(
                    (col("user_id").eq(me_id) & col("friend_id").eq(other_id))
                        | (col("user_id").eq(other_id) & col("friend_id").eq(me_id)),
                )
                .delete()
                .await?;

            Ok(())
        })
        .await
    }

    pub async fn unblock(&self, me_id: Uuid, other_id: Uuid) -> laravel::Result<()> {
        db::transaction(async move |tx| {
            lock_pair(tx, me_id, other_id).await?;
            db::table("user_blocks")
                .filter(col("blocker_id").eq(me_id) & col("blocked_id").eq(other_id))
                .delete()
                .await?;
            Ok(())
        })
        .await
    }

    pub async fn has_blocked(&self, blocker_id: Uuid, blocked_id: Uuid) -> laravel::Result<bool> {
        db::table("user_blocks")
            .filter(col("blocker_id").eq(blocker_id) & col("blocked_id").eq(blocked_id))
            .exists()
            .await
    }

    pub async fn is_blocked_between(&self, a_id: Uuid, b_id: Uuid) -> laravel::Result<bool> {
        if a_id == b_id {
            return Ok(false);
        }

        db::table("user_blocks")
            .filter(
                (col("blocker_id").eq(a_id) & col("blocked_id").eq(b_id))
                    | (col("blocker_id").eq(b_id) & col("blocked_id").eq(a_id)),
            )
            .exists()
            .await
    }

    pub async fn refuse_if_blocked(&self, a_id: Uuid, b_id: Uuid) -> laravel::Result<()> {
        if self.is_blocked_between(a_id, b_id).await? {
            return Err(laravel::abort(403));
        }
        Ok(())
    }

    /// Union of user IDs that `me_id` blocked or was blocked by.
    pub async fn hidden_ids(&self, me_id: Uuid) -> laravel::Result<Vec<Uuid>> {
        let rows = db::table("user_blocks")
            .select(("blocker_id", "blocked_id"))
            .filter(col("blocker_id").eq(me_id) | col("blocked_id").eq(me_id))
            .get::<(Uuid, Uuid)>()
            .await?;

        let mut ids = BTreeSet::new();
        for (blocker, blocked) in rows {
            if blocker == me_id {
                ids.insert(blocked);
            } else {
                ids.insert(blocker);
            }
        }
        Ok(ids.into_iter().collect())
    }

    /// User IDs blocked by `me_id`.
    pub async fn blocked_ids(&self, me_id: Uuid) -> laravel::Result<Vec<Uuid>> {
        db::table("user_blocks")
            .filter(col("blocker_id").eq(me_id))
            .pluck::<Uuid>("blocked_id")
            .await
    }

    pub(super) async fn set_circle(
        &self,
        me_id: Uuid,
        friend_id: Uuid,
        circle: Option<&str>,
    ) -> laravel::Result<Option<String>> {
        let clean = circle.map(str::trim).filter(|s| !s.is_empty());
        let Some(value) = clean else {
            db::table("friend_circles")
                .filter(col("user_id").eq(me_id) & col("friend_id").eq(friend_id))
                .delete()
                .await?;
            return Ok(None);
        };

        if !Self::CIRCLES.contains(&value) {
            return Err(InvalidInput::new()
                .with("circle", "Nhóm bạn không hợp lệ (chỉ hỗ trợ family hoặc close).")
                .into());
        }

        let now = laravel::now();
        db::table("friend_circles")
            .upsert(
                values! {
                    user_id: me_id,
                    friend_id: friend_id,
                    circle: value,
                    created_at: &now,
                    updated_at: &now,
                },
                ["user_id", "friend_id"],
                ["circle", "updated_at"],
            )
            .await?;

        Ok(Some(value.to_owned()))
    }

    pub async fn circles_map(&self, me_id: Uuid) -> laravel::Result<HashMap<Uuid, String>> {
        let rows = db::table("friend_circles")
            .select(("friend_id", "circle"))
            .filter(col("user_id").eq(me_id))
            .get::<(Uuid, String)>()
            .await?;

        Ok(rows.into_iter().collect())
    }

    pub async fn circle_of(&self, owner_id: Uuid, friend_id: Uuid) -> laravel::Result<Option<String>> {
        db::table("friend_circles")
            .filter(col("user_id").eq(owner_id) & col("friend_id").eq(friend_id))
            .value::<String>("circle")
            .await
    }
}
