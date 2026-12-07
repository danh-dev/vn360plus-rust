use laravel::str::Uuid;
use std::collections::HashMap;

use laravel::db::{self, col, values};
use laravel::model::create;
use laravel::rate_limit::{self, Limit};
use laravel::time::ToSpan;

use crate::models::User;
use crate::modules::friends::{BlockService, FriendService};
use crate::modules::presence::PresenceService;
use crate::modules::profile::ProfileService;
use crate::support::images;

use super::events::{ChatMessageSent, ChatMessagesRead};
use super::models::{ChatFriendDto, ChatMessage, ChatMessageDto, ChatMessageImageMeta, ChatPersonDto, person_dto};
use crate::modules::notifications::MailUnreadMessages;

#[derive(Debug, Clone, Default)]
pub struct ChatService {
    friends: FriendService,
    blocks: BlockService,
    profiles: ProfileService,
    presence: PresenceService,
}

impl ChatService {
    pub fn new() -> Self {
        Self::default()
    }

    pub async fn person(&self, user: &User) -> laravel::Result<ChatPersonDto> {
        let profile = self.profiles.find_profile(user.id).await?;
        Ok(person_dto(user, profile.as_ref()))
    }

    pub async fn friend(&self, me: &User, username: &str) -> laravel::Result<User> {
        let normalized = username.trim().to_ascii_lowercase();
        let Some(other) = User::query().filter(col("username").eq(&normalized)).first().await? else {
            return Err(laravel::abort(404));
        };

        if self.blocks.is_blocked_between(me.id, other.id).await? || !self.friends.are_friends(me.id, other.id).await? {
            return Err(laravel::abort(404));
        }

        Ok(other)
    }

    pub async fn friend_list(&self, me: &User) -> laravel::Result<Vec<ChatFriendDto>> {
        let ids = self.friends.friend_ids(me.id).await?;
        if ids.is_empty() {
            return Ok(Vec::new());
        }

        let unread_rows = db::table("chat_messages")
            .select(("sender_id", col("*").count().alias("total")))
            .filter(col("recipient_id").eq(me.id))
            .filter(col("read_at").is_null())
            .filter(col("sender_id").is_in(ids.clone()))
            .group_by(["sender_id"])
            .get::<(Uuid, i64)>()
            .await?;

        let unread_map: HashMap<Uuid, i64> = unread_rows.into_iter().collect();

        let users = User::query().filter(col("id").is_in(ids.clone())).get().await?;

        let profiles = self.profiles.profiles_map(&ids).await?;
        let show_online_prefs = self.profiles.show_online_map(&ids).await?;

        let mut rows = Vec::with_capacity(users.len());
        for friend in users {
            let last = self
                .between_query(me.id, friend.id)
                .latest(ChatMessage::id)
                .first()
                .await?;

            let last_dto = last.map(|m| {
                let (from, to) = if m.sender_id == me.id {
                    (&me.username, &friend.username)
                } else {
                    (&friend.username, &me.username)
                };
                m.to_chat_dto(from, to)
            });

            let unread = unread_map.get(&friend.id).copied().unwrap_or(0);
            let show_online = show_online_prefs.get(&friend.id).copied().unwrap_or(true);
            let online = self.presence.is_online(friend.id, show_online).await?;
            rows.push(ChatFriendDto {
                id: friend.id,
                person: person_dto(&friend, profiles.get(&friend.id)),
                online,
                unread,
                last_message: last_dto,
            });
        }

        rows.sort_by(|a, b| {
            let a_id = a.last_message.as_ref().map(|m| m.id);
            let b_id = b.last_message.as_ref().map(|m| m.id);
            b_id.cmp(&a_id)
        });

        Ok(rows)
    }

    pub async fn unread_count(&self, me: &User) -> laravel::Result<u64> {
        let ids = self.friends.friend_ids(me.id).await?;
        if ids.is_empty() {
            return Ok(0);
        }

        ChatMessage::query()
            .filter(col("recipient_id").eq(me.id))
            .filter(col("read_at").is_null())
            .filter(col("sender_id").is_in(ids))
            .count()
            .await
    }

    pub async fn history(
        &self,
        me: &User,
        friend: &User,
        before: Option<Uuid>,
        after: Option<Uuid>,
        limit: u64,
    ) -> laravel::Result<Vec<ChatMessageDto>> {
        let mut messages = if let Some(after_id) = after {
            self.between_query(me.id, friend.id)
                .filter(col("id").gt(after_id))
                .oldest(ChatMessage::id)
                .limit(limit)
                .get()
                .await?
        } else {
            let mut q = self.between_query(me.id, friend.id);
            if let Some(before_id) = before {
                q = q.filter(col("id").lt(before_id));
            }
            let mut rows = q.latest(ChatMessage::id).limit(limit).get().await?;
            rows.reverse();
            rows
        };

        Ok(messages
            .drain(..)
            .map(|m| self.format_pair_message(&m, me, friend))
            .collect())
    }

    pub async fn send(
        &self,
        me: &User,
        friend: &User,
        kind: &str,
        body: &str,
        client_id: Option<&str>,
    ) -> laravel::Result<(ChatMessageDto, bool)> {
        if let Some(existing) = self.find_sent_by_client_id(me.id, client_id).await? {
            return Ok((self.format_pair_message(&existing, me, friend), false));
        }

        let clean_body = if kind == ChatMessage::BUZZ { "" } else { body };
        let insert_res = create!(ChatMessage {
            sender_id: me.id,
            recipient_id: friend.id,
            kind: kind,
            body: clean_body,
            client_id: client_id.map(str::to_owned),
            read_at: None::<laravel::time::Timestamp>,
        })
        .await;

        let saved = match insert_res {
            Ok(saved) => saved,
            Err(err) if db::is_unique_violation(&err) => {
                if let Some(existing) = self.find_sent_by_client_id(me.id, client_id).await? {
                    return Ok((self.format_pair_message(&existing, me, friend), false));
                }
                return Err(err);
            }
            Err(err) => return Err(err),
        };
        let dto = self.format_pair_message(&saved, me, friend);

        let event = ChatMessageSent {
            message: dto.clone(),
            recipient_id: friend.id,
            sender_id: me.id,
        };
        if let Err(err) = event.dispatch().await {
            tracing::warn!(error = %err, "Failed to dispatch ChatMessageSent broadcast");
        }
        let mail_check = MailUnreadMessages {
            recipient_id: friend.id,
            sender_id: me.id,
        };
        if let Err(err) = mail_check.dispatch().await {
            tracing::warn!(error = %err, "Failed to queue unread-message mail check");
        }

        Ok((dto, true))
    }

    pub async fn send_image(
        &self,
        me: &User,
        friend: &User,
        raw_bytes: &[u8],
        client_id: Option<&str>,
    ) -> laravel::Result<ChatMessageDto> {
        if let Some(existing) = self.find_sent_by_client_id(me.id, client_id).await? {
            return Ok(self.format_pair_message(&existing, me, friend));
        }

        let key = format!("chat-image:{}", me.id);
        let day_key = format!("{key}:day");
        rate_limit::check(&key, Limit::per_minute(10)).await??;
        rate_limit::check(&day_key, Limit::per(100, 1.days())).await??;

        let stored = images::store_bytes(
            raw_bytes,
            &format!("chat/{}", me.id),
            images::SIDE,
            "image",
            ChatMessage::IMAGE_DISK,
        )
        .await?;

        rate_limit::hit(&key, Limit::per_minute(10)).await?;
        rate_limit::hit(&day_key, Limit::per(100, 1.days())).await?;

        let meta_json = serde_json::to_string(&ChatMessageImageMeta {
            path: stored.path.clone(),
            width: stored.width,
            height: stored.height,
        })?;

        match self.send(me, friend, ChatMessage::IMAGE, &meta_json, client_id).await {
            Ok((dto, created)) => {
                if !created {
                    let _ = laravel::storage::disk(ChatMessage::IMAGE_DISK)?
                        .delete(&stored.path)
                        .await;
                }
                Ok(dto)
            }
            Err(err) => {
                let _ = laravel::storage::disk(ChatMessage::IMAGE_DISK)?
                    .delete(&stored.path)
                    .await;
                Err(err)
            }
        }
    }

    pub async fn image_path(&self, me: &User, message_id: Uuid) -> laravel::Result<String> {
        let Some(message) = ChatMessage::find(message_id).await? else {
            return Err(laravel::abort(404));
        };

        let other_id = if me.id == message.sender_id {
            message.recipient_id
        } else if me.id == message.recipient_id {
            message.sender_id
        } else {
            return Err(laravel::abort(404));
        };

        let Some(meta) = message.image_meta() else {
            return Err(laravel::abort(404));
        };

        if self.blocks.is_blocked_between(me.id, other_id).await? || !self.friends.are_friends(me.id, other_id).await? {
            return Err(laravel::abort(404));
        }

        if !laravel::storage::disk(ChatMessage::IMAGE_DISK)?
            .exists(&meta.path)
            .await?
        {
            return Err(laravel::abort(404));
        }

        Ok(meta.path)
    }

    pub async fn mark_read(&self, me: &User, friend: &User, up_to: Uuid) -> laravel::Result<u64> {
        let now = laravel::now();
        let updated = db::table("chat_messages")
            .filter(col("recipient_id").eq(me.id))
            .filter(col("sender_id").eq(friend.id))
            .filter(col("id").le(up_to))
            .filter(col("read_at").is_null())
            .update(values! { read_at: &now, updated_at: &now })
            .await?;
        if updated > 0 {
            let event = ChatMessagesRead {
                by: me.username.clone(),
                from: friend.username.clone(),
                up_to,
                read_at: now.to_string(),
                reader_id: me.id,
                sender_id: friend.id,
            };
            if let Err(err) = event.dispatch().await {
                tracing::warn!(error = %err, "Failed to dispatch ChatMessagesRead broadcast");
            }
        }
        Ok(updated)
    }

    fn between_query(&self, a: Uuid, b: Uuid) -> laravel::db::Builder<ChatMessage> {
        ChatMessage::query().filter(
            (col("sender_id").eq(a) & col("recipient_id").eq(b)) | (col("sender_id").eq(b) & col("recipient_id").eq(a)),
        )
    }

    async fn find_sent_by_client_id(
        &self,
        sender_id: Uuid,
        client_id: Option<&str>,
    ) -> laravel::Result<Option<ChatMessage>> {
        let Some(cid) = client_id.filter(|s| !s.is_empty()) else {
            return Ok(None);
        };
        ChatMessage::query()
            .filter(col("sender_id").eq(sender_id))
            .filter(col("client_id").eq(cid))
            .first()
            .await
    }

    fn format_pair_message(&self, msg: &ChatMessage, me: &User, friend: &User) -> ChatMessageDto {
        let (from, to) = if msg.sender_id == me.id {
            (&me.username, &friend.username)
        } else {
            (&friend.username, &me.username)
        };
        msg.to_chat_dto(from, to)
    }
}
