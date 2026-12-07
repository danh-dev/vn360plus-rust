use laravel::str::Uuid;
use std::collections::HashSet;

use laravel::db::{self, col, values};
use laravel::time::Timestamp;
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::friends::{BlockService, FriendService};
use crate::modules::notifications::{Kind, Notice, notify};

use super::models::{Testimonial, TestimonialDto};
use super::service::ProfileService;

pub const MAX_CONTENT_CHARS: usize = 600;

/// Friends write testimonials about each other; the profile owner approves before they show.
#[derive(Debug, Clone, Default)]
pub struct TestimonialService {
    friends: FriendService,
    blocks: BlockService,
    profiles: ProfileService,
}

impl TestimonialService {
    pub fn new() -> Self {
        Self::default()
    }

    /// One testimonial per (subject, author); rewriting it resets approval.
    pub async fn write(&self, author_id: Uuid, subject_id: Uuid, content: &str) -> laravel::Result<Testimonial> {
        if author_id == subject_id {
            return Err(InvalidInput::new()
                .with("content", "Không thể tự viết lời giới thiệu cho mình.")
                .into());
        }

        let clean = content.trim();
        if clean.is_empty() || clean.chars().count() > MAX_CONTENT_CHARS {
            return Err(InvalidInput::new()
                .with("content", "Lời giới thiệu phải từ 1 đến 600 ký tự.")
                .into());
        }

        if !self.friends.are_friends(author_id, subject_id).await? {
            return Err(laravel::abort(403));
        }

        let now = laravel::now();
        let approved_at = None::<Timestamp>;
        let saved = db::query!(
            "INSERT INTO testimonials
                (subject_id, author_id, content, approved_at, created_at, updated_at)
             VALUES ({subject_id}, {author_id}, {clean}, {approved_at}, {now}, {now})
             ON CONFLICT (subject_id, author_id) DO UPDATE SET
                content = excluded.content,
                approved_at = excluded.approved_at,
                updated_at = excluded.updated_at
             RETURNING *"
        )
        .insert_returning_as::<Testimonial>()
        .await?
        .ok_or_else(|| laravel::abort(500))?;
        // viết lại cũng đưa về «chờ duyệt», nên chủ hồ sơ được báo mỗi lần
        if let (Some(author), Some(owner)) = (User::find(author_id).await?, User::find(subject_id).await?) {
            notify(Notice {
                to: owner.id,
                actor: &author,
                kind: Kind::Testimonial,
                url: format!("/{}/profile#loi-gioi-thieu", owner.username),
                subject: "",
                excerpt: clean,
            })
            .await;
        }
        Ok(saved)
    }

    pub async fn approve(&self, actor_id: Uuid, testimonial_id: Uuid) -> laravel::Result<Testimonial> {
        let Some(item) = Testimonial::find(testimonial_id).await? else {
            return Err(laravel::abort(404));
        };
        if item.subject_id != actor_id {
            return Err(laravel::abort(403));
        }

        let now = laravel::now();
        db::table("testimonials")
            .filter(col("id").eq(item.id))
            .update(values! {
                approved_at: &now,
                updated_at: &now,
            })
            .await?;

        Testimonial::find_or_fail(item.id).await
    }

    /// The owner or the author may remove a testimonial.
    pub async fn delete(&self, actor_id: Uuid, testimonial_id: Uuid) -> laravel::Result<()> {
        let Some(item) = Testimonial::find(testimonial_id).await? else {
            return Err(laravel::abort(404));
        };
        if item.subject_id != actor_id && item.author_id != actor_id {
            return Err(laravel::abort(403));
        }

        db::table("testimonials").filter(col("id").eq(item.id)).delete().await?;
        Ok(())
    }

    /// Approved testimonials shown publicly, hiding authors blocked either way with the owner.
    pub async fn public_for(&self, subject_id: Uuid) -> laravel::Result<Vec<TestimonialDto>> {
        let rows = Testimonial::query()
            .filter(col("subject_id").eq(subject_id))
            .filter(col("approved_at").is_not_null())
            .latest(Testimonial::id)
            .get()
            .await?;
        self.to_dtos(subject_id, rows).await
    }

    /// Everything written about the owner, pending first, for moderation.
    pub async fn for_owner(&self, subject_id: Uuid) -> laravel::Result<Vec<TestimonialDto>> {
        let rows = Testimonial::query()
            .filter(col("subject_id").eq(subject_id))
            .latest(Testimonial::id)
            .get()
            .await?;
        let mut dtos = self.to_dtos(subject_id, rows).await?;
        dtos.sort_by_key(|d| d.approved);
        Ok(dtos)
    }

    async fn to_dtos(&self, subject_id: Uuid, rows: Vec<Testimonial>) -> laravel::Result<Vec<TestimonialDto>> {
        let hidden: HashSet<Uuid> = self.blocks.hidden_ids(subject_id).await?.into_iter().collect();
        let visible: Vec<Testimonial> = rows.into_iter().filter(|t| !hidden.contains(&t.author_id)).collect();

        let author_ids: Vec<Uuid> = visible.iter().map(|t| t.author_id).collect();
        let members = self.profiles.members_map(&author_ids).await?;

        Ok(visible
            .into_iter()
            .filter_map(|t| {
                let author = members.get(&t.author_id)?.clone();
                Some(TestimonialDto {
                    id: t.id,
                    content: t.content,
                    approved: t.approved_at.is_some(),
                    approved_at: t.approved_at.map(|ts| ts.to_string()),
                    created_at: t.created_at.to_string(),
                    author,
                })
            })
            .collect())
    }
}
