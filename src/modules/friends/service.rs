use laravel::str::Uuid;
use std::collections::{BTreeSet, HashMap, HashSet};

use laravel::db::{self, col, values};
use laravel::model::create;
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::friends::block_service::BlockService;
use crate::modules::friends::models::{
    FriendItemDto, FriendsOverviewDto, Friendship, PendingRequestDto, RelationshipStatusDto,
};
use crate::modules::notifications::{Kind, Notice, notify};
use crate::modules::presence::PresenceService;
use crate::modules::profile::ProfileService;

use super::lock_pair;

#[derive(Debug, Clone, Default)]
pub struct FriendService {
    blocks: BlockService,
    profiles: ProfileService,
    presence: PresenceService,
}

impl FriendService {
    pub fn new() -> Self {
        Self::default()
    }

    pub async fn find_user_by_username(&self, username: &str) -> laravel::Result<User> {
        let normalized = username.trim().to_ascii_lowercase();
        if normalized.is_empty() {
            return Err(laravel::abort(404));
        }

        User::query()
            .filter(col("username").eq(&normalized))
            .first()
            .await?
            .ok_or_else(|| laravel::abort(404))
    }

    pub async fn find_between(&self, user_a_id: Uuid, user_b_id: Uuid) -> laravel::Result<Option<Friendship>> {
        Friendship::query()
            .filter(
                (col("requester_id").eq(user_a_id) & col("addressee_id").eq(user_b_id))
                    | (col("requester_id").eq(user_b_id) & col("addressee_id").eq(user_a_id)),
            )
            .first()
            .await
    }

    pub async fn are_friends(&self, user_a_id: Uuid, user_b_id: Uuid) -> laravel::Result<bool> {
        if user_a_id == user_b_id || self.blocks.is_blocked_between(user_a_id, user_b_id).await? {
            return Ok(false);
        }

        Friendship::query()
            .filter(col("status").eq(Friendship::STATUS_ACCEPTED))
            .filter(
                (col("requester_id").eq(user_a_id) & col("addressee_id").eq(user_b_id))
                    | (col("requester_id").eq(user_b_id) & col("addressee_id").eq(user_a_id)),
            )
            .exists()
            .await
    }

    pub async fn friend_ids(&self, user_id: Uuid) -> laravel::Result<Vec<Uuid>> {
        let hidden: HashSet<Uuid> = self.blocks.hidden_ids(user_id).await?.into_iter().collect();

        let rows = db::table("friendships")
            .select(("requester_id", "addressee_id"))
            .filter(col("status").eq(Friendship::STATUS_ACCEPTED))
            .filter(col("requester_id").eq(user_id) | col("addressee_id").eq(user_id))
            .get::<(Uuid, Uuid)>()
            .await?;

        let mut ids = BTreeSet::new();
        for (req_id, addr_id) in rows {
            let other = if req_id == user_id { addr_id } else { req_id };
            if !hidden.contains(&other) {
                ids.insert(other);
            }
        }
        Ok(ids.into_iter().collect())
    }

    pub async fn relationship_status(
        &self,
        viewer_id: Option<Uuid>,
        target_id: Uuid,
    ) -> laravel::Result<RelationshipStatusDto> {
        let Some(me_id) = viewer_id else {
            return Ok(RelationshipStatusDto {
                status: "guest".to_owned(),
                friendship_id: None,
                circle: None,
            });
        };

        if me_id == target_id {
            return Ok(RelationshipStatusDto {
                status: "self".to_owned(),
                friendship_id: None,
                circle: None,
            });
        }

        if self.blocks.has_blocked(me_id, target_id).await? {
            return Ok(RelationshipStatusDto {
                status: "blocked".to_owned(),
                friendship_id: None,
                circle: None,
            });
        }

        if self.blocks.has_blocked(target_id, me_id).await? {
            return Ok(RelationshipStatusDto {
                status: "blocked_by".to_owned(),
                friendship_id: None,
                circle: None,
            });
        }

        let Some(friendship) = self.find_between(me_id, target_id).await? else {
            return Ok(RelationshipStatusDto {
                status: "none".to_owned(),
                friendship_id: None,
                circle: None,
            });
        };

        if friendship.status == Friendship::STATUS_ACCEPTED {
            let circle = self.blocks.circle_of(me_id, target_id).await?;
            return Ok(RelationshipStatusDto {
                status: "accepted".to_owned(),
                friendship_id: Some(friendship.id),
                circle,
            });
        }

        let status = if friendship.requester_id == me_id {
            "pending_sent"
        } else {
            "pending_received"
        };

        Ok(RelationshipStatusDto {
            status: status.to_owned(),
            friendship_id: Some(friendship.id),
            circle: None,
        })
    }

    pub async fn send_request(&self, requester_id: Uuid, addressee_id: Uuid) -> laravel::Result<Friendship> {
        if requester_id == addressee_id {
            return Err(InvalidInput::new()
                .with("username", "Không thể tự kết bạn với chính mình.")
                .into());
        }

        let (friendship, kind) = db::transaction(async |tx| {
            lock_pair(tx, requester_id, addressee_id).await?;
            self.blocks.refuse_if_blocked(requester_id, addressee_id).await?;

            if let Some(existing) = self.find_between(requester_id, addressee_id).await? {
                // bên kia đã mời mình: gửi lời mời = đồng ý
                return if existing.addressee_id == requester_id && existing.status != Friendship::STATUS_ACCEPTED {
                    Ok((Self::mark_accepted(existing).await?, Some(Kind::FriendAccepted)))
                } else {
                    Ok((existing, None))
                };
            }

            let created = create!(Friendship {
                requester_id: requester_id,
                addressee_id: addressee_id,
                status: Friendship::STATUS_PENDING,
            })
            .await?;
            Ok((created, Some(Kind::FriendRequest)))
        })
        .await?;
        if let Some(kind) = kind {
            Self::notify_friend(requester_id, addressee_id, kind).await?;
        }
        Ok(friendship)
    }

    async fn notify_friend(actor_id: Uuid, to: Uuid, kind: Kind) -> laravel::Result<()> {
        let Some(actor) = User::find(actor_id).await? else {
            return Ok(());
        };
        let url = match kind {
            Kind::FriendRequest => "/ban-be".to_owned(),
            _ => format!("/{}", actor.username),
        };
        notify(Notice {
            to,
            actor: &actor,
            kind,
            url,
            subject: "",
            excerpt: "",
        })
        .await;
        Ok(())
    }

    pub async fn accept_request(&self, actor_id: Uuid, friendship_id: Uuid) -> laravel::Result<Friendship> {
        let friendship = Friendship::find(friendship_id)
            .await?
            .ok_or_else(|| laravel::abort(404))?;
        if friendship.addressee_id != actor_id {
            return Err(laravel::abort(403));
        }

        let requester_id = friendship.requester_id;
        let (accepted, changed) = db::transaction(async |tx| {
            lock_pair(tx, requester_id, actor_id).await?;
            self.blocks.refuse_if_blocked(requester_id, actor_id).await?;
            let current = Friendship::find(friendship_id)
                .await?
                .ok_or_else(|| laravel::abort(404))?;
            let changed = current.status != Friendship::STATUS_ACCEPTED;
            Ok((Self::mark_accepted(current).await?, changed))
        })
        .await?;
        if changed {
            Self::notify_friend(actor_id, requester_id, Kind::FriendAccepted).await?;
        }
        Ok(accepted)
    }

    async fn mark_accepted(friendship: Friendship) -> laravel::Result<Friendship> {
        if friendship.status == Friendship::STATUS_ACCEPTED {
            return Ok(friendship);
        }

        let now = laravel::now();
        db::table("friendships")
            .filter(col("id").eq(friendship.id))
            .update(values! {
                status: Friendship::STATUS_ACCEPTED,
                updated_at: &now,
            })
            .await?;
        Friendship::find_or_fail(friendship.id).await
    }

    pub async fn remove_friendship(&self, actor_id: Uuid, friendship_id: Uuid) -> laravel::Result<()> {
        let Some(friendship) = Friendship::find(friendship_id).await? else {
            return Err(laravel::abort(404));
        };

        if friendship.requester_id != actor_id && friendship.addressee_id != actor_id {
            return Err(laravel::abort(403));
        }

        let a = friendship.requester_id;
        let b = friendship.addressee_id;

        db::transaction(async move |tx| {
            lock_pair(tx, a, b).await?;
            let removed = db::table("friendships")
                .filter(col("id").eq(friendship_id))
                .delete()
                .await?;
            if removed == 0 {
                return Err(laravel::abort(404));
            }

            db::table("friend_circles")
                .filter(
                    (col("user_id").eq(a) & col("friend_id").eq(b)) | (col("user_id").eq(b) & col("friend_id").eq(a)),
                )
                .delete()
                .await?;

            Ok(())
        })
        .await
    }

    pub async fn set_circle(
        &self,
        user_id: Uuid,
        friend_id: Uuid,
        circle: Option<&str>,
    ) -> laravel::Result<Option<String>> {
        db::transaction(async |tx| {
            lock_pair(tx, user_id, friend_id).await?;
            if !self.are_friends(user_id, friend_id).await? {
                return Err(laravel::abort(404));
            }
            self.blocks.set_circle(user_id, friend_id, circle).await
        })
        .await
    }

    pub async fn overview(&self, me: &User) -> laravel::Result<FriendsOverviewDto> {
        let friendships = Friendship::query()
            .filter(col("requester_id").eq(me.id) | col("addressee_id").eq(me.id))
            .latest(Friendship::updated_at)
            .get()
            .await?;

        let blocked_ids = self.blocks.blocked_ids(me.id).await?;
        let hidden: HashSet<Uuid> = self.blocks.hidden_ids(me.id).await?.into_iter().collect();
        let circles = self.blocks.circles_map(me.id).await?;

        let mut needed_ids = BTreeSet::new();
        for f in &friendships {
            let other_id = if f.requester_id == me.id {
                f.addressee_id
            } else {
                f.requester_id
            };
            if !hidden.contains(&other_id) {
                needed_ids.insert(other_id);
            }
        }
        for id in &blocked_ids {
            needed_ids.insert(*id);
        }

        let all_ids: Vec<Uuid> = needed_ids.into_iter().collect();
        let users_map: HashMap<Uuid, User> = if all_ids.is_empty() {
            HashMap::new()
        } else {
            User::query()
                .filter(col("id").is_in(all_ids.clone()))
                .get()
                .await?
                .into_iter()
                .map(|u| (u.id, u))
                .collect()
        };

        let profiles_map = self.profiles.profiles_map(&all_ids).await?;
        let show_online_map = self.profiles.show_online_map(&all_ids).await?;

        let mut friends = Vec::new();
        let mut incoming = Vec::new();
        let mut outgoing = Vec::new();

        for f in friendships {
            let other_id = if f.requester_id == me.id {
                f.addressee_id
            } else {
                f.requester_id
            };
            if hidden.contains(&other_id) {
                continue;
            }
            let Some(other) = users_map.get(&other_id) else {
                continue;
            };
            let member = ProfileService::member_summary(other, profiles_map.get(&other_id));

            if f.status == Friendship::STATUS_ACCEPTED {
                let show_online = show_online_map.get(&other_id).copied().unwrap_or(true);
                let online = self.presence.is_online(other_id, show_online).await?;
                friends.push(FriendItemDto {
                    friendship_id: f.id,
                    circle: circles.get(&other_id).cloned(),
                    online,
                    member,
                });
            } else if f.addressee_id == me.id {
                incoming.push(PendingRequestDto {
                    id: f.id,
                    friendship_id: f.id,
                    member,
                });
            } else {
                outgoing.push(PendingRequestDto {
                    id: f.id,
                    friendship_id: f.id,
                    member,
                });
            }
        }

        let mut blocked = Vec::new();
        for blocked_id in blocked_ids {
            if let Some(other) = users_map.get(&blocked_id) {
                blocked.push(ProfileService::member_summary(other, profiles_map.get(&blocked_id)));
            }
        }
        blocked.sort_by(|a, b| a.username.cmp(&b.username));

        Ok(FriendsOverviewDto {
            friends,
            incoming,
            outgoing,
            blocked,
        })
    }
}
