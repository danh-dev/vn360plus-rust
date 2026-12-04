//! Thư viện media của admin: tải lên (kiểm theo chữ ký nhị phân), sửa metadata có revision, thùng rác, phục vụ tệp công khai, phân quyền.
use app::models::User;
use image::{DynamicImage, ImageFormat, RgbImage};
use laravel::http::client::Attachment;
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;
use saola_permission::{Operation, PermissionManager, PermissionRequirement, RoleRef};
use serde_json::json;
use std::io::Cursor;

fn png(w: u32, h: u32) -> Vec<u8> {
    let mut buf = Vec::new();
    DynamicImage::ImageRgb8(RgbImage::new(w, h)).write_to(&mut Cursor::new(&mut buf), ImageFormat::Png).unwrap();
    buf
}

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app.post("/dang-ky").form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)]).await;
    res.assert_redirect();
    res
}

async fn make_admin(username: &str, ops: &[Operation]) -> laravel::Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let role = mgr.create_role("Quản trị", None).await?;
    for (module, list) in [(vec![], vec![Operation::Access]), (vec!["media"], ops.to_vec())] {
        for op in &list {
            mgr.register_permission(&PermissionRequirement::new("admin", module.iter().copied(), *op).unwrap(), None).await?;
        }
        mgr.grant_permissions(role.id, "admin", &module, &list).await?;
    }
    let id = laravel::db::table("users").select(("id",)).filter(laravel::db::col("username").eq(username)).first::<(laravel::str::Uuid,)>().await?.unwrap().0;
    mgr.assign_roles(&User::find_or_fail(id).await?, &[RoleRef::from(&role)]).await?;
    Ok(())
}

#[laravel::test]
async fn thu_vien_media_tai_sua_thung_rac(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "md_chu").await;
    let viewer = register(&app, "md_xem").await;
    app.scope(async || {
        make_admin("md_chu", &[Operation::Read, Operation::Create, Operation::Update, Operation::Delete]).await?;
        Ok::<_, laravel::Error>(())
    })
    .await?;
    // người chỉ có quyền vào admin nhưng không có media → 403
    app.scope(async || {
        let mgr = laravel::resolve::<PermissionManager>().await?;
        let role = mgr.create_role("Chỉ vào", None).await?;
        mgr.register_permission(&PermissionRequirement::new("admin", [] as [&str; 0], Operation::Access).unwrap(), None).await?;
        mgr.grant_permissions(role.id, "admin", &[], &[Operation::Access]).await?;
        let id = laravel::db::table("users").select(("id",)).filter(laravel::db::col("username").eq("md_xem")).first::<(laravel::str::Uuid,)>().await?.unwrap().0;
        mgr.assign_roles(&User::find_or_fail(id).await?, &[RoleRef::from(&role)]).await?;
        Ok::<_, laravel::Error>(())
    })
    .await?;
    app.get("/admin/_api/media").with_cookies_from(&viewer).header("accept", "application/json").await.assert_forbidden();

    // trang media dựng editor; ảnh PNG hợp lệ được nhận, có kích thước
    let trang = app.get("/admin/media").with_cookies_from(&admin).header("x-saola-client", "2").await;
    trang.assert_ok();
    assert_eq!(trang.json()["data"]["mediaEditor"]["endpoint"], "/admin/_api/media");
    let up = app.post("/admin/_api/media").with_cookies_from(&admin).attach("file", Attachment::from_data(png(40, 30), "anh-dep.png")).await;
    up.assert_created();
    let item = up.json()["item"].clone();
    assert_eq!((item["kind"].as_str(), item["width"].as_i64(), item["height"].as_i64()), (Some("image"), Some(40), Some(30)));
    assert_eq!(item["title"], "anh-dep");
    let id = item["id"].as_str().unwrap().to_owned();

    // tệp giả (HTML đổi đuôi .png) và đuôi sai bị từ chối
    app.post("/admin/_api/media").with_cookies_from(&admin).header("accept", "application/json").attach("file", Attachment::from_data(b"<script>alert(1)</script>".to_vec(), "x.png")).await.assert_status(422);
    app.post("/admin/_api/media").with_cookies_from(&admin).header("accept", "application/json").attach("file", Attachment::from_data(png(5, 5), "x.pdf")).await.assert_status(422);

    // phục vụ công khai, không cần đăng nhập, an toàn
    let file = app.get(&format!("/saola/media/{id}")).await;
    file.assert_ok().assert_header("content-type", "image/png").assert_header("x-content-type-options", "nosniff");
    app.get("/saola/media/khong-phai-uuid").await.assert_not_found();

    // sửa metadata: đúng revision → lưu, revision tăng; dùng lại revision cũ → 409; khóa lạ → 422
    let url = format!("/admin/_api/media/{id}");
    let ok = app.put(&url).with_cookies_from(&admin).json(json!({ "revision": 1, "changes": { "title": "Ảnh đẹp", "alt": "mô tả" } })).await;
    ok.assert_ok();
    assert_eq!(ok.json()["item"]["revision"], 2);
    app.put(&url).with_cookies_from(&admin).json(json!({ "revision": 1, "changes": { "title": "Cũ" } })).await.assert_status(409);
    app.put(&url).with_cookies_from(&admin).json(json!({ "revision": 2, "changes": { "path": "../x" } })).await.assert_status(422);
    app.put(&url).with_cookies_from(&admin).json(json!({ "revision": 2, "changes": { "title": "  " } })).await.assert_status(422);

    // tìm kiếm, thùng rác (ẩn khỏi danh sách, tệp vẫn phục vụ), khôi phục
    let ds = |q: &str| format!("/admin/_api/media?q={q}");
    assert_eq!(app.get(&ds("%C4%91%E1%BA%B9p")).with_cookies_from(&admin).await.json()["data"]["total"], 1);
    assert_eq!(app.get(&ds("khongco")).with_cookies_from(&admin).await.json()["data"]["total"], 0);
    app.post(&format!("{url}/trash")).with_cookies_from(&admin).json(json!({ "revision": 2 })).await.assert_ok();
    assert_eq!(app.get("/admin/_api/media").with_cookies_from(&admin).await.json()["data"]["total"], 0);
    assert_eq!(app.get("/admin/_api/media?status=trash").with_cookies_from(&admin).await.json()["data"]["total"], 1);
    app.get(&format!("/saola/media/{id}")).await.assert_ok();
    app.post(&format!("{url}/restore")).with_cookies_from(&admin).json(json!({ "revision": 3 })).await.assert_ok();
    assert_eq!(app.get("/admin/_api/media").with_cookies_from(&admin).await.json()["data"]["total"], 1);
    Ok(())
}
