use laravel::str::Uuid;
use std::collections::BTreeSet;

use laravel::db::{self, col, values};
use laravel::time::Timestamp;
use laravel::validation::InvalidInput;
use serde_json::{Value, json};

use crate::models::User;
use crate::modules::auth::RESERVED_USERNAMES;
use crate::modules::profile::ProfileService;
use crate::support::html;

use super::models::{Blog, Folder, PostDetail, Tag};
use super::service;

const VALID_VISIBILITIES: [&str; 5] = ["public", "friends", "family", "close", "private"];

#[derive(Debug, Clone)]
pub struct CreatePostData {
    pub title: String,
    pub content_html: String,
    pub content_blocks: Option<Value>,
    pub folder_id: Option<Uuid>,
    pub quoted_post_id: Option<Uuid>,
    pub visibility: String,
    pub mood: Option<String>,
    pub allow_comments: bool,
    pub is_highlighted: bool,
    pub published_at: Option<Timestamp>,
    pub tags: Option<String>,
}

#[derive(Debug, Clone)]
pub struct UpdatePostData {
    pub title: String,
    pub content_html: String,
    pub content_blocks: Option<Value>,
    pub folder_id: Option<Option<Uuid>>,
    pub visibility: String,
    pub mood: Option<String>,
    pub allow_comments: bool,
    pub is_highlighted: Option<bool>,
    pub published_at: Option<Timestamp>,
    pub tags: Option<String>,
    /// Đường dẫn mới; `None` (mặc định) giữ slug đang có.
    pub slug: Option<String>,
}

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

pub async fn ensure_blog_for_user(user: &User) -> laravel::Result<Blog> {
    if let Some(blog) = Blog::query().filter(Blog::user_id.eq(user.id)).first().await? {
        return Ok(blog);
    }

    let profile = ProfileService::new().find_profile(user.id).await?;
    let title: String = ProfileService::display_name(profile.as_ref(), &user.username)
        .chars()
        .take(120)
        .collect();
    let slug = user.username.clone();
    let now = laravel::now();

    let id = laravel::str::uuid7();
    db::table("blogs")
        .insert(
            values! {
            id: id,
                user_id: user.id,
                slug: slug.as_str(),
                title: title.as_str(),
                subtitle: None::<&str>,
                posts_per_page: 10_i32,
                pageview_count: 0_i64,
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    Blog::find_or_fail(id).await
}

pub async fn update_blog(
    user: &User,
    title: &str,
    subtitle: Option<&str>,
    posts_per_page: Option<i32>,
    slug: Option<&str>,
) -> laravel::Result<Blog> {
    let blog = ensure_blog_for_user(user).await?;

    let clean_title = title.trim();
    if clean_title.is_empty() || clean_title.chars().count() > 120 {
        return Err(fail("title", "Tiêu đề blog phải từ 1 đến 120 ký tự."));
    }

    let clean_subtitle = subtitle
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| s.chars().take(255).collect::<String>());

    let per_page = posts_per_page.unwrap_or(blog.posts_per_page);
    if !(1..=100).contains(&per_page) {
        return Err(fail("posts_per_page", "Số bài mỗi trang phải từ 1 đến 100."));
    }

    let next_slug = match slug.map(str::trim).filter(|s| !s.is_empty()) {
        Some(raw) => {
            let candidate = raw.to_ascii_lowercase();
            if candidate.len() < 3
                || candidate.len() > 64
                || !candidate
                    .bytes()
                    .all(|b| b.is_ascii_lowercase() || b.is_ascii_digit() || b == b'-' || b == b'_')
                || RESERVED_USERNAMES.contains(&candidate.as_str())
            {
                return Err(fail("slug", "Đường dẫn blog không hợp lệ hoặc thuộc hệ thống."));
            }
            let taken = Blog::query()
                .filter(col("slug").eq(&candidate) & col("id").ne(blog.id))
                .exists()
                .await?;
            if taken {
                return Err(fail("slug", "Đường dẫn blog này đã được sử dụng."));
            }
            candidate
        }
        None => blog.slug.clone(),
    };

    let now = laravel::now();
    db::table("blogs")
        .filter(col("id").eq(blog.id))
        .update(values! {
            title: clean_title,
            subtitle: clean_subtitle.as_deref(),
            posts_per_page: per_page,
            slug: next_slug.as_str(),
            updated_at: &now,
        })
        .await?;

    Blog::find_or_fail(blog.id).await
}

// ---------------------------------------------------------------------------
// Folders
// ---------------------------------------------------------------------------

pub async fn list_folders(blog_id: Uuid) -> laravel::Result<Vec<Folder>> {
    db::table("folders")
        .filter(col("blog_id").eq(blog_id))
        .order_by(col("sort_order").asc())
        .order_by(col("id").asc())
        .get::<Folder>()
        .await
}

pub async fn create_folder(
    blog_id: Uuid,
    name: &str,
    description: Option<&str>,
    sort_order: Option<i32>,
) -> laravel::Result<Folder> {
    let clean_name = name.trim();
    if clean_name.is_empty() || clean_name.chars().count() > 80 {
        return Err(fail("name", "Tên thư mục phải từ 1 đến 80 ký tự."));
    }
    let clean_desc = description
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| s.chars().take(255).collect::<String>());

    let base_slug = html::slugify(clean_name, 88, "thu-muc");
    let slug = unique_slug("folders", blog_id, &base_slug, 96, None).await?;
    let now = laravel::now();

    let id = laravel::str::uuid7();
    db::table("folders")
        .insert(
            values! {
            id: id,
                blog_id: blog_id,
                name: clean_name,
                slug: slug.as_str(),
                description: clean_desc.as_deref(),
                sort_order: sort_order.unwrap_or(0),
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;

    db::table("folders")
        .filter(col("id").eq(id))
        .first::<Folder>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted folder could not be loaded"))
}

pub async fn update_folder(
    blog_id: Uuid,
    folder_id: Uuid,
    name: &str,
    description: Option<&str>,
    sort_order: Option<i32>,
) -> laravel::Result<Folder> {
    let existing = db::table("folders")
        .filter(col("id").eq(folder_id) & col("blog_id").eq(blog_id))
        .first::<Folder>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let clean_name = name.trim();
    if clean_name.is_empty() || clean_name.chars().count() > 80 {
        return Err(fail("name", "Tên thư mục phải từ 1 đến 80 ký tự."));
    }
    let clean_desc = description
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| s.chars().take(255).collect::<String>());

    let base_slug = html::slugify(clean_name, 88, "thu-muc");
    let slug = unique_slug("folders", blog_id, &base_slug, 96, Some(folder_id)).await?;
    let now = laravel::now();

    db::table("folders")
        .filter(col("id").eq(folder_id) & col("blog_id").eq(blog_id))
        .update(values! {
            name: clean_name,
            slug: slug.as_str(),
            description: clean_desc.as_deref(),
            sort_order: sort_order.unwrap_or(existing.sort_order),
            updated_at: &now,
        })
        .await?;

    db::table("folders")
        .filter(col("id").eq(folder_id))
        .first::<Folder>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Updated folder could not be loaded"))
}

pub async fn delete_folder(blog_id: Uuid, folder_id: Uuid) -> laravel::Result<()> {
    let deleted = db::table("folders")
        .filter(col("id").eq(folder_id) & col("blog_id").eq(blog_id))
        .delete()
        .await?;
    if deleted == 0 {
        return Err(laravel::abort(404));
    }
    Ok(())
}

/// Slug chưa có trong blog (bản ghi đã xoá mềm vẫn giữ slug): trùng thì thêm `-2`, `-3`… và cắt bớt để vừa `max_len`.
async fn unique_slug(
    table: &str,
    blog_id: Uuid,
    base_slug: &str,
    max_len: usize,
    exclude_id: Option<Uuid>,
) -> laravel::Result<String> {
    let mut suffix = 1usize;
    loop {
        let candidate = if suffix == 1 {
            base_slug.to_owned()
        } else {
            let tail = format!("-{suffix}");
            let prefix_max = max_len.saturating_sub(tail.len());
            format!("{}{tail}", base_slug.chars().take(prefix_max).collect::<String>())
        };

        let mut q = db::table(table)
            .filter(col("blog_id").eq(blog_id) & col("slug").eq(&candidate));
        if let Some(id) = exclude_id {
            q = q.filter(col("id").ne(id));
        }
        if !q.exists().await? {
            return Ok(candidate);
        }
        suffix += 1;
    }
}

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

pub async fn create_post(
    author: &User,
    input: CreatePostData,
) -> laravel::Result<(Blog, PostDetail, Vec<Tag>)> {
    let blog = ensure_blog_for_user(author).await?;
    let clean_title = validate_title(&input.title)?;
    let visibility = validate_visibility(&input.visibility)?;
    let folder_id = resolve_owned_folder_id(blog.id, input.folder_id).await?;

    if let Some(quoted_id) = input.quoted_post_id
        && service::visible_post_by_id(quoted_id, Some(author.id))
            .await
            .is_err()
    {
        return Err(fail("quoted_post_id", "Bài viết trích dẫn không tồn tại hoặc không khả dụng."));
    }

    let clean_html = html::sanitize_post_html(&input.content_html);
    let excerpt = html::excerpt(&clean_html, 220);
    let slug = unique_slug("posts", blog.id, &html::slugify(clean_title, 200, "bai-viet"), 220, None).await?;
    let mood = input
        .mood
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| s.chars().take(40).collect::<String>());
    let published_at = input
        .published_at
        .unwrap_or_else(|| laravel::now().timestamp());
    let content_blocks = input.content_blocks.clone();
    let tags_raw = input.tags.clone();

    let blog_id = blog.id;
    let author_id = author.id;
    let title_owned = clean_title.to_owned();

    let post_id = db::transaction(async move |_tx| {
        let now = laravel::now();
        let id = laravel::str::uuid7();
        // slug từng là slug cũ của bài khác thì nay thuộc bài này: bỏ lối chuyển hướng cũ
        db::table("post_slug_redirects").filter(col("blog_id").eq(blog_id) & col("slug").eq(&slug)).delete().await?;
        db::table("posts")
            .insert(
                values! {
                id: id,
                    blog_id: blog_id,
                    author_id: author_id,
                    folder_id: folder_id,
                    quoted_post_id: input.quoted_post_id,
                    title: title_owned.as_str(),
                    slug: slug.as_str(),
                    content_html: clean_html.as_str(),
                    content_blocks: content_blocks.as_ref(),
                    excerpt: excerpt.as_str(),
                    visibility: visibility,
                    mood: mood.as_deref(),
                    allow_comments: input.allow_comments,
                    is_highlighted: input.is_highlighted,
                    view_count: 0_i64,
                    published_at: &published_at,
                    created_at: &now,
                    updated_at: &now,
                },
            )
            .await?;

        if let Some(raw_tags) = tags_raw.as_deref() {
            sync_post_tags(id, raw_tags).await?;
        }
        Ok(id)
    })
    .await?;

    let post = db::table("posts")
        .filter(col("id").eq(post_id))
        .first::<PostDetail>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Inserted post could not be loaded"))?;
    let tags = service::load_post_tags(post.id).await?;

    Ok((blog, post, tags))
}

pub async fn update_post(
    actor: &User,
    post_id: Uuid,
    input: UpdatePostData,
) -> laravel::Result<(Blog, PostDetail, Vec<Tag>)> {
    let existing = db::table("posts")
        .filter(col("id").eq(post_id) & col("deleted_at").is_null())
        .first::<PostDetail>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let blog = Blog::find(existing.blog_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    if blog.user_id != actor.id {
        return Err(laravel::abort(403));
    }

    let clean_title = validate_title(&input.title)?;
    let visibility = validate_visibility(&input.visibility)?;
    let folder_id = match input.folder_id {
        Some(next_folder) => resolve_owned_folder_id(blog.id, next_folder).await?,
        None => existing.folder_id,
    };

    let clean_html = html::sanitize_post_html(&input.content_html);
    let excerpt = html::excerpt(&clean_html, 220);
    // Giữ slug cũ (URL đã được chia sẻ, máy tìm kiếm đã ghi): chỉ đổi khi người viết chủ động sửa đường dẫn.
    let slug = match input.slug.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
        Some(wanted) => {
            let base = html::slugify(wanted, 200, "");
            if base.is_empty() {
                return Err(fail("slug", "Đường dẫn phải có chữ hoặc số."));
            }
            if base == existing.slug {
                base
            } else if unique_slug("posts", blog.id, &base, 220, Some(post_id)).await? != base {
                return Err(fail("slug", "Đường dẫn này đã dùng cho bài khác trong blog."));
            } else {
                base
            }
        }
        None => existing.slug.clone(),
    };
    let old_slug = (slug != existing.slug).then(|| existing.slug.clone());
    let blog_id = blog.id;
    let mood = input
        .mood
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .map(|s| s.chars().take(40).collect::<String>());
    let published_at = input
        .published_at
        .or(existing.published_at)
        .unwrap_or_else(|| laravel::now().timestamp());
    let is_highlighted = input.is_highlighted.unwrap_or(existing.is_highlighted);
    let content_blocks = input.content_blocks.or(existing.content_blocks);
    let tags_raw = input.tags.clone();
    let title_owned = clean_title.to_owned();

    db::transaction(async move |_tx| {
        let now = laravel::now();
        if let Some(old) = old_slug.as_deref() {
            // URL cũ chuyển 301 sang slug mới; slug mới nếu từng là lối chuyển hướng thì nay là URL thật
            db::table("post_slug_redirects").filter(col("blog_id").eq(blog_id) & col("slug").eq(slug.as_str())).delete().await?;
            db::table("post_slug_redirects").filter(col("blog_id").eq(blog_id) & col("slug").eq(old)).delete().await?;
            db::table("post_slug_redirects")
                .insert(values! { blog_id: blog_id, slug: old, post_id: post_id, created_at: &now, updated_at: &now })
                .await?;
        }
        db::table("posts")
            .filter(col("id").eq(post_id))
            .update(values! {
                folder_id: folder_id,
                title: title_owned.as_str(),
                slug: slug.as_str(),
                content_html: clean_html.as_str(),
                content_blocks: content_blocks.as_ref(),
                excerpt: excerpt.as_str(),
                visibility: visibility,
                mood: mood.as_deref(),
                allow_comments: input.allow_comments,
                is_highlighted: is_highlighted,
                published_at: &published_at,
                updated_at: &now,
            })
            .await?;

        if let Some(raw_tags) = tags_raw.as_deref() {
            sync_post_tags(post_id, raw_tags).await?;
        }
        Ok(())
    })
    .await?;

    let post = db::table("posts")
        .filter(col("id").eq(post_id))
        .first::<PostDetail>()
        .await?
        .ok_or_else(|| laravel::Error::msg("Updated post could not be loaded"))?;
    let tags = service::load_post_tags(post.id).await?;

    Ok((blog, post, tags))
}

pub async fn delete_post(actor: &User, post_id: Uuid) -> laravel::Result<()> {
    let existing = db::table("posts")
        .filter(col("id").eq(post_id) & col("deleted_at").is_null())
        .first::<PostDetail>()
        .await?
        .ok_or_else(|| laravel::abort(404))?;

    let blog = Blog::find(existing.blog_id)
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    if blog.user_id != actor.id {
        return Err(laravel::abort(403));
    }

    let now = laravel::now();
    db::table("posts")
        .filter(col("id").eq(post_id))
        .update(values! {
            deleted_at: &now,
            updated_at: &now,
        })
        .await?;
    Ok(())
}

async fn resolve_owned_folder_id(
    blog_id: Uuid,
    folder_id: Option<Uuid>,
) -> laravel::Result<Option<Uuid>> {
    let Some(fid) = folder_id else {
        return Ok(None);
    };
    let exists = db::table("folders")
        .filter(col("id").eq(fid) & col("blog_id").eq(blog_id))
        .exists()
        .await?;
    if !exists {
        return Err(fail("folder_id", "Thư mục không tồn tại hoặc không thuộc blog này."));
    }
    Ok(Some(fid))
}

async fn sync_post_tags(post_id: Uuid, raw_tags: &str) -> laravel::Result<()> {
    let mut seen_slugs = BTreeSet::new();
    let mut tag_ids = Vec::new();

    for raw in raw_tags.split(',').map(str::trim).filter(|s| !s.is_empty()) {
        if tag_ids.len() >= 10 {
            break;
        }
        let name: String = raw.chars().take(50).collect();
        let slug = html::slugify(&name, 60, "");
        if slug.is_empty() || !seen_slugs.insert(slug.clone()) {
            continue;
        }

        let tag_id = if let Some(existing_id) = db::table("tags")
            .filter(col("slug").eq(&slug))
            .value::<Uuid>("id")
            .await?
        {
            existing_id
        } else {
            let now = laravel::now();
            db::table("tags")
                .insert_or_ignore(values! {
                    name: name.as_str(),
                    slug: slug.as_str(),
                    created_at: &now,
                    updated_at: &now,
                })
                .await?;
            db::table("tags")
                .filter(col("slug").eq(&slug))
                .value::<Uuid>("id")
                .await?
                .ok_or_else(|| laravel::Error::msg("Failed to resolve created tag"))?
        };
        tag_ids.push(tag_id);
    }

    db::table("post_tag")
        .filter(col("post_id").eq(post_id))
        .delete()
        .await?;

    if !tag_ids.is_empty() {
        let rows: Vec<_> = tag_ids
            .into_iter()
            .map(|tag_id| values! { post_id: post_id, tag_id: tag_id })
            .collect();
        db::table("post_tag").insert_or_ignore(rows).await?;
    }

    Ok(())
}

fn validate_title(raw: &str) -> laravel::Result<&str> {
    let clean = raw.trim();
    if clean.is_empty() || clean.chars().count() > 200 {
        return Err(fail("title", "Tiêu đề bài viết phải từ 1 đến 200 ký tự."));
    }
    Ok(clean)
}

fn validate_visibility(raw: &str) -> laravel::Result<&'static str> {
    let clean = raw.trim().to_ascii_lowercase();
    VALID_VISIBILITIES
        .into_iter()
        .find(|&v| v == clean)
        .ok_or_else(|| fail("visibility", "Phạm vi hiển thị không hợp lệ."))
}

/// Chữ ký blog, quyền xem mặc định và mặc định bật bình luận của bài mới (Blog Studio → Nhận dạng & mặc định).
pub async fn update_blog_defaults(
    user: &User,
    signature: Option<&str>,
    default_visibility: &str,
    default_allow_comments: bool,
) -> laravel::Result<Blog> {
    let blog = ensure_blog_for_user(user).await?;
    let visibility = validate_visibility(default_visibility)?;
    let clean_signature = signature.map(str::trim).filter(|s| !s.is_empty());
    if clean_signature.is_some_and(|s| s.chars().count() > 300) {
        return Err(fail("blog_signature", "Chữ ký tối đa 300 ký tự."));
    }
    let now = laravel::now();
    db::table("blogs")
        .filter(col("id").eq(blog.id))
        .update(values! {
            signature: clean_signature,
            default_visibility: visibility,
            default_allow_comments: default_allow_comments,
            updated_at: &now,
        })
        .await?;
    Blog::find_or_fail(blog.id).await
}

/// Nhạc nền của blog. `provider`: none | spotify | soundcloud | youtube | upload; liên kết phải là https, mã nhúng do server dựng
/// (không bao giờ nhận HTML/iframe từ người dùng).
pub async fn update_audio(
    user: &User,
    enabled: bool,
    provider: &str,
    source_url: &str,
    title: &str,
    artist: &str,
    autoplay_opt_in: bool,
) -> laravel::Result<Blog> {
    let blog = ensure_blog_for_user(user).await?;
    let provider = match provider.trim() {
        p @ ("none" | "spotify" | "soundcloud" | "youtube" | "upload") => p,
        _ => return Err(fail("audio_provider", "Nguồn nhạc không hợp lệ.")),
    };
    let source = source_url.trim();
    let embed_url = if provider == "none" || provider == "upload" || source.is_empty() {
        String::new()
    } else {
        embed_for(provider, source).ok_or_else(|| fail("audio_url", "Liên kết nhạc không hợp lệ cho nguồn đã chọn (cần https)."))?
    };
    if title.chars().count() > 120 || artist.chars().count() > 80 {
        return Err(fail("audio_title", "Tên bài tối đa 120 ký tự, nghệ sĩ tối đa 80 ký tự."));
    }
    let config = json!({
        "enabled": enabled && provider != "none", "provider": provider, "source_url": source,
        "embed_url": embed_url, "title": title.trim(), "artist": artist.trim(), "autoplay_opt_in": autoplay_opt_in,
    });
    let now = laravel::now();
    db::table("blogs")
        .filter(col("id").eq(blog.id))
        .update(values! { audio_config: Some(&config), updated_at: &now })
        .await?;
    Blog::find_or_fail(blog.id).await
}

/// Mã nhúng an toàn cho liên kết nhạc: chỉ https, đúng máy chủ của nguồn, ký tự mã/đường dẫn bị lọc.
fn embed_for(provider: &str, url: &str) -> Option<String> {
    let rest = url.strip_prefix("https://")?;
    let (host, path) = rest.split_once('/').unwrap_or((rest, ""));
    let clean_id = |raw: &str| -> String { raw.chars().take_while(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_').collect() };
    match provider {
        "youtube" => {
            let id = if host.ends_with("youtu.be") {
                clean_id(path)
            } else if host.ends_with("youtube.com") {
                path.split_once("v=").map(|(_, r)| clean_id(r)).or_else(|| path.strip_prefix("embed/").map(clean_id))?
            } else {
                return None;
            };
            (id.len() == 11).then(|| format!("https://www.youtube-nocookie.com/embed/{id}"))
        }
        "spotify" if host.ends_with("spotify.com") => {
            let mut parts = path.split('/').filter(|p| !p.is_empty());
            let kind = parts.next()?;
            let id = clean_id(parts.next()?);
            (matches!(kind, "track" | "album" | "playlist" | "episode") && !id.is_empty()).then(|| format!("https://open.spotify.com/embed/{kind}/{id}"))
        }
        "soundcloud" if host.ends_with("soundcloud.com") => {
            let safe: String = url.chars().filter(|c| c.is_ascii_alphanumeric() || ":/._-?=&%".contains(*c)).collect();
            Some(format!("https://w.soundcloud.com/player/?url={}", safe.replace('&', "%26")))
        }
        _ => None,
    }
}

/// Mã và slug blog của một thành viên (chưa có blog thì `None`; không tự tạo).
pub async fn blog_slug_of(user_id: Uuid) -> laravel::Result<Option<(Uuid, String)>> {
    laravel::db::table("blogs").select(("id", "slug")).filter(laravel::db::col("user_id").eq(user_id)).first::<(Uuid, String)>().await
}
