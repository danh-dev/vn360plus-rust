use laravel::auth::Auth;
use laravel::http::Query;
use laravel::prelude::*;
use laravel::routing::Params;
use serde_json::json;

use crate::http::saola;
use crate::models::User;

use super::{groups, home, reviews};

#[laravel::query]
#[derive(Default)]
pub struct SearchQuery {
    pub q: Option<String>,
    #[serde(rename = "type")]
    pub search_type: Option<String>,
}

#[laravel::query]
#[derive(Default)]
pub struct GroupSearchQuery {
    pub q: Option<String>,
}

#[laravel::query]
#[derive(Default)]
pub struct ReviewFilterQuery {
    pub loai: Option<String>,
    pub cua: Option<String>,
}

pub async fn community_home(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let app_name = laravel::config().app.name.clone();
    let community_data = home::community_home(&request.origin()).await?;
    let title = format!("Cộng đồng - {app_name}");

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.home.community",
        &title,
        json!({
            "app_name": app_name,
            "laravel_version": laravel::VERSION,
            "community": community_data,
        }),
        user.as_ref(),
    )
    .await
}

pub async fn search(
    Query(query): Query<SearchQuery>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let q = query.q.unwrap_or_default();
    let search_type = query
        .search_type
        .as_deref()
        .filter(|s| !s.trim().is_empty())
        .unwrap_or("post")
        .to_owned();
    let results = home::search(&q, &search_type, &request.origin()).await?;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.home.community",
        "Tìm kiếm cộng đồng",
        json!({
            "query": q,
            "search_type": search_type,
            "results": results,
        }),
        user.as_ref(),
    )
    .await
}

pub async fn groups_index(
    Query(query): Query<GroupSearchQuery>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let q = query.q.unwrap_or_default();
    let (all_groups, my_groups) =
        groups::list_groups(Some(&q), user.as_ref().map(|u| u.id)).await?;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.groups.index",
        "Nhóm sở thích",
        json!({
            "query": q,
            "groups": all_groups,
            "my_groups": my_groups,
        }),
        user.as_ref(),
    )
    .await
}

pub async fn groups_show(
    Params(slug): Params<String>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let detail = groups::show_group(&slug, user.as_ref(), &request.origin()).await?;
    let title = format!("{} - Nhóm sở thích", detail.group.name);

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.groups.show",
        &title,
        detail,
        user.as_ref(),
    )
    .await
}

pub async fn groups_topic(
    Params((slug, id)): Params<(String, i64)>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let detail = groups::show_topic(&slug, id, user.as_ref(), &request.origin()).await?;
    let title = format!("{} - {}", detail.topic.title, detail.group.name);

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.groups.topic",
        &title,
        detail,
        user.as_ref(),
    )
    .await
}

pub async fn reviews_index(
    Query(query): Query<ReviewFilterQuery>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let (kinds, rows) = reviews::list_reviews(
        query.loai.as_deref(),
        query.cua.as_deref(),
        user.as_ref(),
        &request.origin(),
    )
    .await?;

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.reviews.index",
        "Đánh giá cộng đồng",
        json!({
            "active_kind": query.loai.unwrap_or_default(),
            "author_filter": query.cua.unwrap_or_default(),
            "kinds": kinds,
            "reviews": rows,
        }),
        user.as_ref(),
    )
    .await
}
