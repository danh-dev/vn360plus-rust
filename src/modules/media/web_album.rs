//! Album ảnh bằng view .sao gốc: trang album (`media/album`), trang ảnh (`photo`), quản lý album (`album-manage`) và các thao tác ghi
//! (tải nhiều ảnh, quyền xem từng album, xóa ảnh, bình luận ảnh). Album nhận diện theo TÊN trong form (như bản gốc), theo slug trên URL.
use laravel::auth::{Auth, Authenticated};
use laravel::http::{IntoResponse, Query, Redirect, UploadedFile};
use laravel::prelude::*;
use laravel::routing::Params;
use laravel::str::Uuid;
use serde_json::{Value, json};

use crate::http::saola;
use crate::http::viewmodel::{person, text_html, time_label};
use crate::models::User;
use crate::modules::blog::{portal_service, web_vm};

use super::models::{MediaAlbumDto, MediaAssetDto};
use super::{album_service, asset_service, comments};

/// Thể loại album (`config/yahoo360.php` → `album_categories`).
const CATEGORIES: [&str; 6] = ["Gia đình", "Bạn bè", "Du lịch", "Sự kiện", "Phong cảnh", "Khác"];
const DEFAULT_ALBUM: &str = "Ảnh mới";
const MAX_FILES: usize = 10;

#[laravel::query]
#[derive(Default)]
pub struct AlbumQuery {
    /// slug album đang xem
    pub album: Option<String>,
}

/// Ảnh người xem thấy được (mọi album hoặc một album), mới nhất trước.
async fn visible_photos(
    username: &str,
    viewer: Option<Uuid>,
    only: Option<&str>,
    albums: &[MediaAlbumDto],
) -> laravel::Result<Vec<(MediaAlbumDto, MediaAssetDto)>> {
    let mut out = Vec::new();
    for album in albums
        .iter()
        .filter(|a| a.photo_count > 0 && only.is_none_or(|slug| slug == a.slug))
    {
        let (_, assets) = album_service::show_public_album(username, &album.slug, viewer).await?;
        out.extend(assets.into_iter().map(|asset| (album.clone(), asset)));
    }
    out.sort_by_key(|(_, asset)| std::cmp::Reverse(asset.id));
    Ok(out)
}

async fn album_data(
    username: &str,
    only: Option<&str>,
    user: Option<&User>,
) -> laravel::Result<serde_json::Map<String, Value>> {
    let viewer = user.map(|u| u.id);
    let snapshot = portal_service::public_portal_with(username, viewer, false).await?;
    let (_blog, _owner, albums) = album_service::list_public_albums(username, viewer).await?;
    let photos = visible_photos(username, viewer, only, &albums).await?;
    let counts = super::comments::counts_for_assets(&photos.iter().map(|(_, a)| a.id).collect::<Vec<_>>()).await?;
    let home = format!("/{}", snapshot.owner.username);

    let mut data = web_vm::chrome(&snapshot, user, "album");
    data.insert(
        "photos".into(),
        json!(
            photos
                .iter()
                .map(|(album, a)| json!({
                    "id": a.id, "url": a.url, "caption": a.caption.clone().unwrap_or_default(), "album": album.name,
                    "page_url": format!("{home}/album/{}", a.id), "width": a.width, "height": a.height,
                    "comment_count": counts.get(&a.id).copied().unwrap_or(0),
                }))
                .collect::<Vec<_>>()
        ),
    );
    data.insert(
        "albums".into(),
        json!(albums.iter().map(|a| json!({ "name": a.name, "url": format!("{home}/album?album={}", a.slug), "visibility": a.visibility })).collect::<Vec<_>>()),
    );
    data.insert(
        "activeAlbum".into(),
        json!(
            only.and_then(|s| albums.iter().find(|a| a.slug == s))
                .map(|a| a.name.clone())
                .unwrap_or_default()
        ),
    );
    data.insert(
        "albumNames".into(),
        json!(albums.iter().map(|a| a.name.clone()).collect::<Vec<_>>()),
    );
    Ok(data)
}

pub async fn album_page(
    Params(username): Params<String>,
    Query(query): Query<AlbumQuery>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let data = album_data(
        &username,
        query.album.as_deref().filter(|s| !s.is_empty()),
        user.as_ref(),
    )
    .await?;
    let title = format!(
        "Album ảnh - {}",
        data["blogSettings"]["blog_title"].as_str().unwrap_or_default()
    );
    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.media.album",
        &title,
        Value::Object(data),
        user.as_ref(),
    )
    .await
}

/// `/{username}/album/{key}`: trang một ảnh (theo UUID) hoặc chuyển sang trang album lọc theo slug.
pub async fn album_or_photo(
    Params((username, key)): Params<(String, String)>,
    auth: Auth<User>,
    request: Request,
) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let viewer = user.as_ref().map(|u| u.id);
    let Ok(photo_id) = key.parse::<Uuid>() else {
        let (_blog, owner, albums) = album_service::list_public_albums(&username, viewer).await?;
        let album = albums
            .into_iter()
            .find(|a| a.slug == key)
            .ok_or_else(|| laravel::abort(404))?;
        return Ok(Redirect::to(format!("/{}/album?album={}", owner.username, album.slug)).into_response());
    };
    let snapshot = portal_service::public_portal_with(&username, viewer, false).await?;
    // ảnh phải thuộc blog này và người xem được phép thấy (kể cả quyền album)
    let (asset, _public) = asset_service::visible_asset(photo_id, viewer).await?;
    if asset.blog_id != Some(snapshot.blog.id) {
        return Err(laravel::abort(404));
    }
    let (_, _, albums) = album_service::list_public_albums(&username, viewer).await?;
    let album = albums
        .iter()
        .find(|a| Some(a.id) == asset.album_id)
        .cloned()
        .ok_or_else(|| laravel::abort(404))?;
    let (_, siblings) = album_service::show_public_album(&username, &album.slug, viewer).await?;
    let home = format!("/{}", snapshot.owner.username);
    let at = siblings.iter().position(|a| a.id == photo_id).unwrap_or(0);
    // danh sách xếp mới nhất trước: "ảnh trước" = ảnh mới hơn nằm liền trước trong danh sách
    let nav = |i: Option<usize>| {
        i.and_then(|i| siblings.get(i))
            .map(|a| format!("{home}/album/{}", a.id))
            .unwrap_or_default()
    };
    let dto = asset.to_dto();
    let photo = json!({
        "id": dto.id, "url": dto.url, "caption": dto.caption.clone().unwrap_or_default(), "album": album.name,
        "album_url": format!("{home}/album?album={}", album.slug),
        "prev_url": nav(at.checked_sub(1)), "next_url": nav(Some(at + 1)),
    });
    let list = comments::list_comments(photo_id, viewer).await?;
    let rows: Vec<Value> = list
        .iter()
        .map(|c| {
            let (name, url, avatar) = person(c.author.as_ref().map(|m| json!(m)).as_ref());
            let can_delete = user.as_ref().is_some_and(|u| u.id == c.author_id || u.id == snapshot.blog.user_id);
            json!({ "id": c.id, "name": name, "url": url, "avatar": avatar, "content_html": text_html(&c.body), "time_label": time_label(&json!(c.created_at)), "can_delete": can_delete })
        })
        .collect();
    let mut data = web_vm::chrome(&snapshot, user.as_ref(), "album");
    data.insert("photo".into(), photo);
    data.insert("photoComments".into(), json!(rows));
    data.insert("canComment".into(), json!(user.is_some()));
    let title = format!("{} - Album ảnh", album.name);
    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.media.photo",
        &title,
        Value::Object(data),
        user.as_ref(),
    )
    .await
}

// ---------------------------------------------------------------------------
// Thao tác ghi
// ---------------------------------------------------------------------------

fn go(session: &Session, message: &str, to: &str) -> laravel::Result<Response> {
    session.flash("status", message);
    Ok(Redirect::to(to).into_response())
}

/// Album của chủ blog theo tên (không phân biệt hoa thường).
async fn owned_album(user: &User, name: &str) -> laravel::Result<Option<MediaAlbumDto>> {
    let wanted = name.trim().to_lowercase();
    Ok(album_service::list_owner_albums(user)
        .await?
        .into_iter()
        .find(|a| a.name.to_lowercase() == wanted))
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct UploadPhotosInput {
    #[serde(rename = "photos")]
    pub photos: Option<Vec<UploadedFile>>,
    #[validate(max_length(80))]
    pub album: Option<String>,
    #[validate(max_length(200))]
    pub caption: Option<String>,
}

/// POST /cai-dat-blog/album — tải tối đa 10 ảnh vào album theo tên (chưa có thì tạo; để trống = album mặc định).
pub async fn upload(
    Authenticated(user): Authenticated<User>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let input = request.validate::<UploadPhotosInput>().await?;
    let files: Vec<UploadedFile> = input
        .photos
        .unwrap_or_default()
        .into_iter()
        .filter(|f| f.size() > 0)
        .collect();
    if files.is_empty() {
        return Err(laravel::validation::InvalidInput::new()
            .with("photos", "Vui lòng chọn ít nhất một ảnh.")
            .into());
    }
    if files.len() > MAX_FILES {
        return Err(laravel::validation::InvalidInput::new()
            .with("photos", format!("Mỗi lần tải tối đa {MAX_FILES} ảnh."))
            .into());
    }
    let name = input
        .album
        .as_deref()
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or(DEFAULT_ALBUM);
    let album = match owned_album(&user, name).await? {
        Some(a) => a,
        None => album_service::create_album(&user, name, None, None, None, None).await?,
    };
    for file in &files {
        let bytes = file.bytes().await?;
        asset_service::upload_asset(
            &user,
            &bytes,
            file.client_name(),
            Some("photo"),
            Some(album.id),
            input.caption.as_deref(),
        )
        .await?;
    }
    go(
        &session,
        &format!("Đã tải lên {} ảnh.", files.len()),
        &format!("/{}/album?album={}", user.username, album.slug),
    )
}

/// POST /cai-dat-blog/media — ảnh chèn vào bài từ trình soạn khối (`BlockEditor.ts`): trả JSON để chèn ngay, không chuyển trang.
pub async fn media_store(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    let input = request.validate::<super::handlers::UploadAssetInput>().await?;
    let file = input
        .file
        .filter(|f| f.size() > 0)
        .ok_or_else(|| laravel::validation::InvalidInput::new().with("file", "Vui lòng chọn tệp tải lên."))?;
    let bytes = file.bytes().await?;
    let dto = asset_service::upload_asset(&user, &bytes, file.client_name(), input.kind.as_deref(), None, None).await?;
    Ok((
        laravel::http::StatusCode::CREATED,
        Json(json!({ "ok": true, "id": dto.id, "url": dto.url, "width": dto.width, "height": dto.height, "mime_type": dto.mime_type })),
    )
        .into_response())
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct AlbumAccessInput {
    #[validate(required, max_length(80))]
    pub album: String,
    #[validate(required)]
    pub visibility: String,
}

/// PUT /cai-dat-blog/album-quyen — đổi quyền xem của một album.
pub async fn access(
    Authenticated(user): Authenticated<User>,
    session: Session,
    Valid(input): Valid<AlbumAccessInput>,
) -> laravel::Result<Response> {
    let album = owned_album(&user, &input.album)
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    album_service::update_album(
        &user,
        album.id,
        &album.name,
        album.category.as_deref(),
        album.description.as_deref(),
        Some(&input.visibility),
        Some(album.sort_order),
    )
    .await?;
    go(
        &session,
        "Đã đổi quyền xem album.",
        &format!("/{}/album", user.username),
    )
}

/// DELETE /cai-dat-blog/album/{id} — xóa một ảnh của mình.
pub async fn delete_photo(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    asset_service::delete_asset(&user, id).await?;
    session.flash("status", "Đã xóa ảnh.");
    Ok(Redirect::back().into_response())
}

pub async fn manage_page(Authenticated(user): Authenticated<User>, request: Request) -> laravel::Result<Response> {
    let albums = album_service::list_owner_albums(&user).await?;
    let rows: Vec<Value> = albums
        .iter()
        .map(|a| json!({ "key": a.slug, "name": a.name, "category": a.category.clone().unwrap_or_default(), "visibility": a.visibility, "position": a.sort_order, "photo_count": a.photo_count }))
        .collect();
    saola::render_hybrid_page(
        &request,
        "web",
        "web.modules.media.album-manage",
        "Quản lý album",
        json!({ "albums": rows, "categories": CATEGORIES, "albumUrl": format!("/{}/album", user.username) }),
        Some(&user),
    )
    .await
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct ManageAlbumInput {
    #[validate(max_length(80))]
    pub name: Option<String>,
    /// tên album hiện tại (khi sửa/xóa)
    #[validate(max_length(80))]
    pub album: Option<String>,
    #[validate(max_length(40))]
    pub category: Option<String>,
    pub visibility: Option<String>,
    pub position: Option<String>,
}

const MANAGE: &str = "/cai-dat-blog/quan-ly-album";

pub async fn manage_create(
    Authenticated(user): Authenticated<User>,
    session: Session,
    Valid(input): Valid<ManageAlbumInput>,
) -> laravel::Result<Response> {
    let name = input.name.as_deref().unwrap_or_default();
    album_service::create_album(
        &user,
        name,
        input.category.as_deref().filter(|c| !c.is_empty()),
        None,
        None,
        None,
    )
    .await?;
    go(&session, "Đã thêm album.", MANAGE)
}

pub async fn manage_update(
    Authenticated(user): Authenticated<User>,
    session: Session,
    Valid(input): Valid<ManageAlbumInput>,
) -> laravel::Result<Response> {
    let album = owned_album(&user, input.album.as_deref().unwrap_or_default())
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    let position = input
        .position
        .as_deref()
        .and_then(|p| p.trim().parse::<i32>().ok())
        .unwrap_or(album.sort_order);
    album_service::update_album(
        &user,
        album.id,
        input
            .name
            .as_deref()
            .filter(|n| !n.trim().is_empty())
            .unwrap_or(&album.name),
        input.category.as_deref().filter(|c| !c.is_empty()).or(None),
        album.description.as_deref(),
        input.visibility.as_deref().or(Some(album.visibility.as_str())),
        Some(position),
    )
    .await?;
    go(&session, "Đã lưu album.", MANAGE)
}

pub async fn manage_delete(
    Authenticated(user): Authenticated<User>,
    session: Session,
    Valid(input): Valid<ManageAlbumInput>,
) -> laravel::Result<Response> {
    let album = owned_album(&user, input.album.as_deref().unwrap_or_default())
        .await?
        .ok_or_else(|| laravel::abort(404))?;
    if album.photo_count > 0 {
        return Err(laravel::validation::InvalidInput::new()
            .with("album", "Chỉ xóa được album trống.")
            .into());
    }
    album_service::delete_album(&user, album.id).await?;
    go(&session, "Đã xóa album.", MANAGE)
}

#[laravel::input]
#[serde(default)]
#[validate(anyone)]
#[derive(Default)]
pub struct PhotoCommentInput {
    #[validate(required, max_length(600))]
    pub content: String,
}

pub async fn comment_create(
    Authenticated(user): Authenticated<User>,
    Params((username, photo_id)): Params<(String, Uuid)>,
    session: Session,
    request: Request,
) -> laravel::Result<Response> {
    let input = request.validate::<PhotoCommentInput>().await?;
    comments::add_comment(photo_id, &user, &input.content).await?;
    go(&session, "Đã gửi lời bình.", &format!("/{username}/album/{photo_id}"))
}

pub async fn comment_delete(
    Authenticated(user): Authenticated<User>,
    Params(id): Params<Uuid>,
    session: Session,
) -> laravel::Result<Response> {
    comments::delete_comment(id, &user).await?;
    session.flash("status", "Đã xóa lời bình.");
    Ok(Redirect::back().into_response())
}
