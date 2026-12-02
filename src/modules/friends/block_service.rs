use std::collections::{BTreeSet, HashMap};

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

/// Sổ đen (`user_blocks`) và phân nhóm bạn bè (`friend_circles`).
#[derive(Debug, Clone, Default)]
pub struct BlockService;

impl BlockService {
    pub const CIRCLES: &'static [&'static str] = &["family", "close"];

    pub fn new() -> Self {
        Self
    }

    pub async fn block(&self, me_id: i64, other_id: i64) -> laravel::Result<()> {
        if me_id == other_id {
            return Err(InvalidInput::new()
                .with("username", "Không thể tự chặn mình.")
                .into());
        }

        db::transaction(async move |_tx| {
            let already_blocked = db::table("user_blocks")
                .filter(col("blocker_id").eq(me_id) & col("blocked_id").eq(other_id))
                .exists()
                .await?;

            if !already_blocked {
                let now = laravel::now();
                if let Err(err) = db::table("user_blocks")
                    .insert(values! {
                        blocker_id: me_id,
                        blocked_id: other_id,
                        created_at: &now,
                        updated_at: &now,
                    })
                    .await
                {
                    if !db::is_unique_violation(&err) {
                        return Err(err);
                    }
                }
            }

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

    pub async fn unblock(&self, me_id: i64, other_id: i64) -> laravel::Result<()> {
        db::table("user_blocks")
            .filter(col("blocker_id").eq(me_id) & col("blocked_id").eq(other_id))
            .delete()
            .await?;
        Ok(())
    }

    pub async fn has_blocked(&self, blocker_id: i64, blocked_id: i64) -> laravel::Result<bool> {
        db::table("user_blocks")
            .filter(col("blocker_id").eq(blocker_id) & col("blocked_id").eq(blocked_id))
            .exists()
            .await
    }

    pub async fn is_blocked_between(&self, a_id: i64, b_id: i64) -> laravel::Result<bool> {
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

    pub async fn refuse_if_blocked(&self, a_id: i64, b_id: i64) -> laravel::Result<()> {
        if self.is_blocked_between(a_id, b_id).await? {
            return Err(laravel::abort(403));
        }
        Ok(())
    }

    /// Union of user IDs that `me_id` blocked or was blocked by.
    pub async fn hidden_ids(&self, me_id: i64) -> laravel::Result<Vec<i64>> {
        let rows = db::table("user_blocks")
            .select(("blocker_id", "blocked_id"))
            .filter(col("blocker_id").eq(me_id) | col("blocked_id").eq(me_id))
            .get::<(i64, i64)>()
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
    pub async fn blocked_ids(&self, me_id: i64) -> laravel::Result<Vec<i64>> {
        db::table("user_blocks")
            .filter(col("blocker_id").eq(me_id))
            .pluck::<i64>("blocked_id")
            .await
    }

    pub async fn set_circle(
        &self,
        me_id: i64,
        friend_id: i64,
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
        let exists = db::table("friend_circles")
            .filter(col("user_id").eq(me_id) & col("friend_id").eq(friend_id))
            .exists()
            .await?;

        if exists {
            db::table("friend_circles")
                .filter(col("user_id").eq(me_id) & col("friend_id").eq(friend_id))
                .update(values! {
                    circle: value,
                    updated_at: &now,
                })
                .await?;
        } else {
            db::table("friend_circles")
                .insert(values! {
                    user_id: me_id,
                    friend_id: friend_id,
                    circle: value,
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;
        }

        Ok(Some(value.to_owned()))
    }

    pub async fn circles_map(&self, me_id: i64) -> laravel::Result<HashMap<i64, String>> {
        let rows = db::table("friend_circles")
            .select(("friend_id", "circle"))
            .filter(col("user_id").eq(me_id))
            .get::<(i64, String)>()
            .await?;

        Ok(rows.into_iter().collect())
    }

    pub async fn circle_of(&self, owner_id: i64, friend_id: i64) -> laravel::Result<Option<String>> {
        db::table("friend_circles")
            .filter(col("user_id").eq(owner_id) & col("friend_id").eq(friend_id))
            .value::<String>("circle")
            .await
    }
}
