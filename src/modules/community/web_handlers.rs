use laravel::str::Uuid;
use laravel::auth::{Auth, Authenticated};
use laravel::http::Query;
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::http::Redirect;
use serde_json::json;

use crate::http::{saola, viewmodel};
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
        "web.modules.community.index",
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
        "web.modules.community.index",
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
        "web.modules.community.groups",
        "Nhóm sở thích",
        viewmodel::groups_index(&q, &json!(all_groups), &json!(my_groups)),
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
        "web.modules.community.group",
        &title,
        viewmodel::groups_show(&json!(detail)),
        user.as_ref(),
    )
    .await
}

pub async fn groups_topic(
    Params((slug, id)): Params<(String, Uuid)>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let detail = groups::show_topic(&slug, id, user.as_ref(), &request.origin()).await?;
    let title = format!("{} - {}", detail.topic.title, detail.group.name);

    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.community.topic",
        &title,
        viewmodel::groups_topic(&json!(detail)),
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
        "web.modules.community.reviews",
        "Đánh giá cộng đồng",
        viewmodel::reviews_index(&query.loai.unwrap_or_default(), &json!(kinds), &json!(rows)),
        user.as_ref(),
    )
    .await
}

// ---------------------------------------------------------------------------
// Thao tác ghi từ form web. Theo cách của Laravel Rust: input được validate (hỏng → quay lại form kèm lỗi + dữ liệu cũ, do framework),
// service trả lỗi nghiệp vụ bằng `fail(trường, thông báo)` (cũng quay lại form), thành công → redirect kèm flash `status`.
// ---------------------------------------------------------------------------

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebTopicInput {
    #[validate(required, max_length(160))]
    pub title: String,
    #[validate(required, max_length(5000))]
    pub content: String,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebReplyInput {
    #[validate(required, max_length(2000))]
    pub content: String,
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct WebReviewInput {
    #[validate(required, max_length(16))]
    pub kind: String,
    #[validate(required, max_length(160))]
    pub title: String,
    pub rating: i16,
    #[validate(required, max_length(2000))]
    pub content: String,
}

fn done(session: &Session, message: &str, to: &str) -> laravel::Result<Response> {
    session.flash("status", message);
    Ok(Redirect::to(to).into_response())
}

pub async fn group_create(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let input = request.validate::<super::handlers::CreateGroupInput>().await?;
    let card = groups::create_group(&user, &input.name, input.description.as_deref()).await?;
    done(&session, "Đã lập nhóm.", &card.url)
}

pub async fn group_join(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
    session: Session,
) -> laravel::Result<Response> {
    groups::join_group(&slug, &user).await?;
    done(&session, "Đã vào nhóm.", &format!("/nhom/{slug}"))
}

pub async fn group_leave(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
    session: Session,
) -> laravel::Result<Response> {
    groups::leave_group(&slug, &user).await?;
    done(&session, "Đã rời nhóm.", &format!("/nhom/{slug}"))
}

pub async fn group_delete(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
    session: Session,
) -> laravel::Result<Response> {
    groups::delete_group(&slug, &user).await?;
    done(&session, "Đã giải tán nhóm.", "/nhom")
}

pub async fn topic_create(
    Authenticated(user): Authenticated<User>,
    Params(slug): Params<String>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let origin = request.origin();
    let input = request.validate::<WebTopicInput>().await?;
    let topic = groups::create_topic(&slug, &user, &input.title, &input.content, &origin).await?;
    done(&session, "Đã đăng chủ đề.", &topic.url)
}

pub async fn topic_reply(
    Authenticated(user): Authenticated<User>,
    Params((slug, id)): Params<(String, Uuid)>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let origin = request.origin();
    let input = request.validate::<WebReplyInput>().await?;
    groups::reply_topic(&slug, id, &user, &input.content, &origin).await?;
    done(&session, "Đã gửi trả lời.", &format!("/nhom/{slug}/chu-de/{id}"))
}

pub async fn topic_delete(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    groups::delete_topic(id, &user).await?;
    session.flash("status", "Đã xóa chủ đề.");
    Ok(Redirect::back().into_response())
}

pub async fn reply_delete(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    groups::delete_reply(id, &user).await?;
    session.flash("status", "Đã xóa trả lời.");
    Ok(Redirect::back().into_response())
}

pub async fn review_create(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let origin = request.origin();
    let input = request.validate::<WebReviewInput>().await?;
    reviews::create_review(&user, &input.kind, &input.title, input.rating, &input.content, &origin).await?;
    done(&session, "Đã đăng đánh giá.", "/danh-gia")
}

pub async fn review_delete(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    reviews::delete_review(id, &user).await?;
    session.flash("status", "Đã xóa đánh giá.");
    Ok(Redirect::back().into_response())
}
