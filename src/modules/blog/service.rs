use laravel::db::{self, Builder, col};
use laravel::pagination::Paginator;
use laravel::{Result, abort};

use crate::models::User;
use crate::modules::friends::{BlockService, FriendService};

use super::models::{Blog, LinkedPost, PostDetail, PostSummary, Tag};

const POST_SUMMARY: [&str; 9] = [
    "id", "author_id", "folder_id", "title", "slug", "excerpt",
    "visibility", "is_highlighted", "published_at",
];

pub async fn resolve_blog(slug_or_username: &str) -> Result<(Blog, User)> {
    let slug = slug_or_username.trim().to_ascii_lowercase();
    if let Some(blog) = Blog::query().filter(Blog::slug.eq(&slug)).first().await? {
        let owner = User::find_or_fail(blog.user_id).await?;
        return Ok((blog, owner));
    }

    let owner = User::query()
        .filter(User::username.eq(&slug))
        .first()
        .await?
        .ok_or_else(|| abort(404))?;
    let blog = match Blog::query().filter(Blog::user_id.eq(owner.id)).first().await? {
        Some(blog) => blog,
        None => super::write_service::ensure_blog_for_user(&owner).await?,
    };
    Ok((blog, owner))
}

pub async fn index(
    blog: &Blog,
    owner: &User,
    viewer: Option<i64>,
    folder: Option<&str>,
    tag: Option<&str>,
) -> Result<Paginator<LinkedPost>> {
    let mut posts = visible_posts(blog, viewer).await?;
    if let Some(slug) = folder.map(str::trim).filter(|slug| !slug.is_empty()) {
        let folders = db::table("folders")
            .select(["id"])
            .filter(col("blog_id").eq(blog.id) & col("slug").eq(slug));
        posts = posts.filter(col("folder_id").is_in(folders));
    }

    if let Some(tag_slug) = tag.map(str::trim).filter(|s| !s.is_empty()) {
        let normalized_tag = tag_slug.to_ascii_lowercase();
        let matching_tags = db::table("tags")
            .select(["id"])
            .filter(col("slug").eq(normalized_tag));
        let post_ids = db::table("post_tag")
            .select(["post_id"])
            .filter(col("tag_id").is_in(matching_tags));
        posts = posts.filter(col("id").is_in(post_ids));
    }

    let per_page = blog.posts_per_page.clamp(1, 100) as u64;
    let page = posts
        .select(POST_SUMMARY)
        .order_by(col("is_highlighted").desc())
        .order_by(col("published_at").desc())
        .order_by(col("id").desc())
        .paginate::<PostSummary>(per_page)
        .await?
        .with_query_string();

    Ok(page.map(|post| LinkedPost {
        url: post_url(owner, post.id, &post.slug),
        post,
    }))
}

pub async fn show(blog: &Blog, viewer: Option<i64>, post_param: &str) -> Result<PostDetail> {
    let id = post_param.split_once('-').map_or(post_param, |(id, _)| id);
    let id = id
        .parse::<i64>()
        .ok()
        .filter(|number| *number > 0 && id.bytes().all(|byte| byte.is_ascii_digit()))
        .ok_or_else(|| abort(404))?;

    visible_posts(blog, viewer)
        .await?
        .filter(col("id").eq(id))
        .first()
        .await?
        .ok_or_else(|| abort(404))
}

pub async fn visible_post_by_id(post_id: i64, viewer: Option<i64>) -> Result<(Blog, PostDetail)> {
    let blog_id: Option<i64> = db::table("posts")
        .filter(col("id").eq(post_id) & col("deleted_at").is_null())
        .value("blog_id")
        .await?;
    let Some(blog_id) = blog_id else {
        return Err(abort(404));
    };

    let blog = Blog::find(blog_id).await?.ok_or_else(|| abort(404))?;
    let post = visible_posts(&blog, viewer)
        .await?
        .filter(col("id").eq(post_id))
        .first::<PostDetail>()
        .await?
        .ok_or_else(|| abort(404))?;

    Ok((blog, post))
}

pub async fn load_post_tags(post_id: i64) -> Result<Vec<Tag>> {
    db::table("tags")
        .select(["tags.id", "tags.name", "tags.slug"])
        .join("post_tag", col("tags.id").eq(col("post_tag.tag_id")))
        .filter(col("post_tag.post_id").eq(post_id))
        .order_by(col("tags.name").asc())
        .get::<Tag>()
        .await
}

pub fn post_url(owner: &User, id: i64, slug: &str) -> String {
    format!("/{}/blog/{id}-{slug}", owner.username)
}

pub(super) async fn visible_posts(blog: &Blog, viewer: Option<i64>) -> Result<Builder> {
    let posts = db::table("posts")
        .filter(col("blog_id").eq(blog.id) & col("deleted_at").is_null());

    if viewer == Some(blog.user_id) {
        return Ok(posts);
    }

    let mut audience = vec!["public"];
    if let Some(viewer_id) = viewer {
        let blocks = BlockService::new();
        if blocks.is_blocked_between(blog.user_id, viewer_id).await? {
            return Err(abort(404));
        }
        if FriendService::new().are_friends(blog.user_id, viewer_id).await? {
            audience.push("friends");
            match blocks.circle_of(blog.user_id, viewer_id).await?.as_deref() {
                Some("family") => audience.push("family"),
                Some("close") => audience.push("close"),
                _ => {}
            }
        }
    }

    Ok(posts.filter(
        col("visibility").is_in(audience)
            & col("published_at").le(laravel::now().timestamp()),
    ))
}
