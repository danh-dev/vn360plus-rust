//! Nguồn cấp RSS 2.0 của blog (`/{username}/rss`): 20 bài công khai mới nhất, ai cũng đọc được.
use laravel::db::col;
use laravel::http::{IntoResponse, StatusCode};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::time::{Dates, Timestamp};

use crate::http::viewmodel::text_html;

use super::models::PostSummary;
use super::service::{self, POST_SUMMARY};

const LIMIT: u64 = 20;

/// RFC 822 (UTC) cho `<pubDate>`.
fn rss_date(ts: Timestamp) -> String {
    ts.in_tz("UTC").map(|t| t.format("%a, %d %b %Y %H:%M:%S +0000")).unwrap_or_default()
}

pub async fn feed(Params(username): Params<String>, request: Request) -> laravel::Result<Response> {
    let (blog, owner) = service::resolve_blog(&username).await?;
    let site = request.origin();
    let site = site.trim_end_matches('/');

    // chỉ bài công khai đã đăng (người xem ẩn danh)
    let posts = service::visible_posts(&blog, None)
        .await?
        .select(POST_SUMMARY)
        .order_by(col("published_at").desc())
        .order_by(col("id").desc())
        .limit(LIMIT)
        .get::<PostSummary>()
        .await?;

    let mut items = String::new();
    for p in &posts {
        let link = format!("{site}{}", service::post_url(&owner, p.id, &p.slug));
        items.push_str(&format!(
            "    <item>\n      <title>{}</title>\n      <link>{}</link>\n      <guid isPermaLink=\"true\">{}</guid>\n      <pubDate>{}</pubDate>\n      <description>{}</description>\n    </item>\n",
            text_html(&p.title),
            text_html(&link),
            text_html(&link),
            p.published_at.map(rss_date).unwrap_or_default(),
            text_html(&p.excerpt),
        ));
    }
    let site_name = crate::http::saola::site_name().await;
    let description = blog.subtitle.clone().filter(|s| !s.trim().is_empty()).unwrap_or_else(|| format!("Nhật ký blog cá nhân của {}", owner.username));
    let xml = format!(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<rss version=\"2.0\">\n  <channel>\n    <title>{} — {}</title>\n    <link>{}</link>\n    <description>{}</description>\n    <language>vi</language>\n{items}  </channel>\n</rss>\n",
        text_html(&blog.title),
        text_html(&site_name),
        text_html(&format!("{site}/{}/blog", blog.slug)),
        text_html(&description),
    );
    Ok((StatusCode::OK, xml).into_response().with_header("content-type", "application/rss+xml; charset=utf-8"))
}
