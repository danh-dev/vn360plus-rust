//! `/robots.txt` và `/sitemap.xml`: chỉ liệt kê bài blog công khai đã đăng (cùng URL với RSS).
use laravel::db::{self, col};
use laravel::http::{IntoResponse, StatusCode};
use laravel::prelude::*;
use laravel::time::{Dates, Timestamp};
use laravel::str::Uuid;

use crate::http::viewmodel::text_html;

/// Giới hạn của giao thức sitemap là 50.000 URL; dừng ở 5.000 bài mới nhất cho đến khi cần chia tệp.
const LIMIT: u64 = 5000;

pub async fn robots(request: Request) -> Response {
    let origin = request.origin();
    let body = format!(
        "User-agent: *\nDisallow: /admin\nDisallow: /api/\nDisallow: /tin-nhan\nDisallow: /cai-dat-blog\nDisallow: /_saola/\n\nSitemap: {}/sitemap.xml\n",
        origin.trim_end_matches('/')
    );
    (StatusCode::OK, body).into_response().with_header("content-type", "text/plain; charset=utf-8")
}

pub async fn sitemap(request: Request) -> laravel::Result<Response> {
    #[derive(db::FromRow)]
    struct Post {
        author_id: Uuid,
        slug: String,
        published_at: Option<Timestamp>,
    }
    #[derive(db::FromRow)]
    struct Author {
        id: Uuid,
        username: String,
    }
    let posts = db::table("posts")
        .filter(col("visibility").eq("public") & col("deleted_at").is_null() & col("published_at").is_not_null())
        .select(["author_id", "slug", "published_at"])
        .order_by(col("published_at").desc())
        .limit(LIMIT)
        .get::<Post>()
        .await?;
    let ids: Vec<Uuid> = posts.iter().map(|p| p.author_id).collect();
    let authors = if ids.is_empty() { Vec::new() } else { db::table("users").select(["id", "username"]).filter(col("id").is_in(ids)).get::<Author>().await? };
    let origin = request.origin();
    let origin = origin.trim_end_matches('/');

    let mut urls = format!("  <url><loc>{}/</loc></url>\n", text_html(origin));
    for p in &posts {
        let Some(author) = authors.iter().find(|a| a.id == p.author_id) else { continue };
        let loc = format!("{origin}{}", super::super::blog::service::post_url_of(&author.username, &p.slug));
        let lastmod = p.published_at.and_then(|t| t.in_tz("UTC").ok()).map(|t| t.format("%Y-%m-%d").to_string()).unwrap_or_default();
        urls.push_str(&format!("  <url><loc>{}</loc>{}</url>\n", text_html(&loc), if lastmod.is_empty() { String::new() } else { format!("<lastmod>{lastmod}</lastmod>") }));
    }
    let xml = format!("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n{urls}</urlset>\n");
    Ok((StatusCode::OK, xml).into_response().with_header("content-type", "application/xml; charset=utf-8"))
}
