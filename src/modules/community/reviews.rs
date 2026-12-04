use laravel::str::Uuid;
use std::collections::HashSet;

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

use crate::models::User;
use crate::modules::friends::BlockService;
use crate::modules::profile::ProfileService;

use super::groups::can_moderate_community;
use super::models::{Review, ReviewDto, ReviewKindDto};

pub const REVIEW_KINDS: [(&str, &str); 5] = [
    ("movie", "Phim"),
    ("book", "Sách"),
    ("music", "Nhạc"),
    ("place", "Quán, địa điểm"),
    ("product", "Sản phẩm"),
];

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

fn kind_label(kind: &str) -> &'static str {
    REVIEW_KINDS
        .into_iter()
        .find(|(k, _)| *k == kind)
        .map_or("", |(_, label)| label)
}

fn format_stars(rating: i16) -> String {
    let clamped = rating.clamp(1, 5) as usize;
    format!("{}{}", "★".repeat(clamped), "☆".repeat(5 - clamped))
}

pub fn kinds_catalog() -> Vec<ReviewKindDto> {
    REVIEW_KINDS
        .into_iter()
        .map(|(key, label)| ReviewKindDto {
            key,
            label,
            url: format!("/danh-gia?loai={key}"),
        })
        .collect()
}

pub async fn list_reviews(
    kind: Option<&str>,
    author_username: Option<&str>,
    viewer: Option<&User>,
    origin: &str,
) -> laravel::Result<(Vec<ReviewKindDto>, Vec<ReviewDto>)> {
    let mut query = Review::query();

    if let Some(k) = kind
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_ascii_lowercase)
        && REVIEW_KINDS.iter().any(|(valid, _)| *valid == k)
    {
        query = query.filter(Review::kind.eq(&k));
    }

    if let Some(username) = author_username
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(str::to_ascii_lowercase)
    {
        let Some(author) = User::query().filter(User::username.eq(&username)).first().await? else {
            return Ok((kinds_catalog(), Vec::new()));
        };
        query = query.filter(Review::author_id.eq(author.id));
    }

    let hidden: HashSet<Uuid> = match viewer {
        Some(v) => BlockService::new()
            .hidden_ids(v.id)
            .await?
            .into_iter()
            .collect(),
        None => HashSet::new(),
    };

    let rows = query.order_by(Review::id.desc()).limit(40).get().await?;
    let visible: Vec<Review> = rows
        .into_iter()
        .filter(|r| !hidden.contains(&r.author_id))
        .collect();

    let author_ids: Vec<Uuid> = visible.iter().map(|r| r.author_id).collect();
    let members = ProfileService::new().members_map(&author_ids, origin).await?;
    let moderates = match viewer {
        Some(v) => can_moderate_community(v).await?,
        None => false,
    };
    let viewer_id = viewer.map(|v| v.id);

    let dtos = visible
        .into_iter()
        .map(|r| ReviewDto {
            id: r.id,
            author_id: r.author_id,
            kind_label: kind_label(&r.kind),
            kind: r.kind,
            title: r.title,
            rating: r.rating,
            stars: format_stars(r.rating),
            body: r.body,
            author: members.get(&r.author_id).cloned(),
            can_delete: moderates || viewer_id == Some(r.author_id),
            created_at: r.created_at,
        })
        .collect();

    Ok((kinds_catalog(), dtos))
}

pub async fn create_review(
    author: &User,
    kind: &str,
    title: &str,
    rating: i16,
    body: &str,
    origin: &str,
) -> laravel::Result<ReviewDto> {
    let clean_kind = kind.trim().to_ascii_lowercase();
    if !REVIEW_KINDS.iter().any(|(valid, _)| *valid == clean_kind) {
        return Err(fail("kind", "Loại đánh giá không hợp lệ."));
    }

    let clean_title = title.trim();
    if clean_title.is_empty() || clean_title.chars().count() > 160 {
        return Err(fail("title", "Tiêu đề đánh giá phải từ 1 đến 160 ký tự."));
    }

    if !(1..=5).contains(&rating) {
        return Err(fail("rating", "Điểm đánh giá phải từ 1 đến 5 sao."));
    }

    let clean_body = body.trim();
    if clean_body.is_empty() || clean_body.chars().count() > 2000 {
        return Err(fail("body", "Nội dung đánh giá phải từ 1 đến 2000 ký tự."));
    }

    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("reviews")
        .insert(
            values! {
            id: id,
                author_id: author.id,
                kind: &clean_kind,
                title: clean_title,
                rating: rating,
                body: clean_body,
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    let review = Review::find_or_fail(id).await?;
    let members = ProfileService::new().members_map(&[author.id], origin).await?;

    Ok(ReviewDto {
        id: review.id,
        author_id: review.author_id,
        kind_label: kind_label(&review.kind),
        kind: review.kind,
        title: review.title,
        rating: review.rating,
        stars: format_stars(review.rating),
        body: review.body,
        author: members.get(&author.id).cloned(),
        can_delete: true,
        created_at: review.created_at,
    })
}

pub async fn delete_review(review_id: Uuid, actor: &User) -> laravel::Result<()> {
    let review = Review::find(review_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    if review.author_id != actor.id && !can_moderate_community(actor).await? {
        return Err(laravel::abort(403));
    }

    db::table("reviews")
        .filter(col("id").eq(review_id))
        .delete()
        .await?;
    Ok(())
}
