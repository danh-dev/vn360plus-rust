//! Góp ý / liên hệ: khách và thành viên gửi ở `/lien-he`, bot bị chặn bằng ô bẫy, quản trị xử lý ở Admin → Góp ý.
use app::models::User;
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;
use saola_permission::{Operation, PermissionManager, PermissionRequirement, RoleRef};
use serde_json::json;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app.post("/dang-ky").form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)]).await;
    res.assert_redirect();
    res
}

async fn make_admin(username: &str) -> laravel::Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let role = mgr.create_role("Quản trị", None).await?;
    for (module, ops) in [(vec![], vec![Operation::Access]), (vec!["feedback"], vec![Operation::Read, Operation::Update])] {
        for op in &ops {
            mgr.register_permission(&PermissionRequirement::new("admin", module.iter().copied(), *op).unwrap(), None).await?;
        }
        mgr.grant_permissions(role.id, "admin", &module, &ops).await?;
    }
    let id = laravel::db::table("users").select(("id",)).filter(laravel::db::col("username").eq(username)).first::<(laravel::str::Uuid,)>().await?.unwrap().0;
    mgr.assign_roles(&User::find_or_fail(id).await?, &[RoleRef::from(&role)]).await?;
    Ok(())
}

async fn count() -> i64 {
    laravel::db::table("feedback").count().await.unwrap() as i64
}

#[laravel::test]
async fn gop_y_lien_he(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "gy_chu").await;
    let tv = register(&app, "gy_tv").await;
    app.scope(async || make_admin("gy_chu").await).await?;

    // trang mở cho khách
    app.get("/lien-he").await.assert_ok();

    // khách: thiếu email hợp lệ / nội dung quá ngắn bị từ chối, không lưu
    let hop_le = [("name", "Khách"), ("email", "khach@example.com"), ("category", "idea"), ("subject", "Thêm chế độ tối"), ("message", "Mong có giao diện nền tối cho ban đêm.")];
    app.post("/lien-he").form([("name", "Khách"), ("email", "sai"), ("subject", "x"), ("message", "Nội dung đủ dài để qua.")]).await.assert_redirect();
    app.post("/lien-he").form([("name", "Khách"), ("email", "khach@example.com"), ("subject", "x"), ("message", "ngắn")]).await.assert_redirect();
    app.post("/lien-he").form([("name", "Khách"), ("email", "khach@example.com"), ("category", "khac"), ("subject", "x"), ("message", "Nội dung đủ dài để qua.")]).await.assert_redirect();
    assert_eq!(count().await, 0);

    // bot điền ô bẫy: giả vờ thành công nhưng không lưu
    app.post("/lien-he").form([hop_le[0], hop_le[1], hop_le[2], hop_le[3], hop_le[4], ("website", "http://spam.example")]).await.assert_redirect_to("/lien-he");
    assert_eq!(count().await, 0);

    // khách gửi được; thành viên không cần nhập tên/email (lấy từ tài khoản)
    // trình duyệt luôn gửi ô bẫy rỗng: vẫn lưu bình thường
    app.post("/lien-he").form([hop_le[0], hop_le[1], hop_le[2], hop_le[3], hop_le[4], ("website", "")]).await.assert_redirect_to("/lien-he");
    app.post("/lien-he").with_cookies_from(&tv).form([("name", ""), ("email", ""), ("category", "bug"), ("subject", "Lỗi tải ảnh"), ("message", "Tải ảnh lên báo lỗi 500 ở album."), ("website", "")]).await.assert_redirect_to("/lien-he");
    assert_eq!(count().await, 2);
    let (email, user_id) = laravel::db::table("feedback").select(("email", "user_id")).filter(laravel::db::col("category").eq("bug")).first::<(String, Option<laravel::str::Uuid>)>().await?.unwrap();
    assert_eq!(email, "gy_tv@example.com");
    assert!(user_id.is_some());

    // context API (app di động) dùng cùng service: khách phải để email hợp lệ; ô bẫy không lưu
    let api = "/api/community/feedback";
    app.post(api).json(json!({ "name": "Di động", "email": "sai", "subject": "Từ app", "message": "Góp ý gửi từ ứng dụng di động." })).await.assert_status(422);
    app.post(api).json(json!({ "name": "Bot", "email": "bot@example.com", "subject": "Spam", "message": "Nội dung spam đủ dài.", "website": "x" })).await.assert_created();
    assert_eq!(count().await, 2);
    app.post(api).json(json!({ "name": "Di động", "email": "mobile@example.com", "category": "bug", "subject": "Từ app", "message": "Góp ý gửi từ ứng dụng di động." })).await.assert_created();
    assert_eq!(count().await, 3);

    // quản trị: người thường không vào được; quản trị thấy danh sách, tìm theo nội dung, đổi trạng thái có revision
    app.get("/admin/feedback").with_cookies_from(&tv).header("x-saola-client", "2").await.assert_forbidden();
    let list = app.get("/admin/feedback?q=n%E1%BB%81n%20t%E1%BB%91i").with_cookies_from(&admin).header("x-saola-client", "2").await;
    list.assert_ok();
    let rows = list.json()["data"]["management"]["rows"].as_array().unwrap().clone();
    assert_eq!(rows.len(), 1);
    assert_eq!(rows[0]["values"]["subject"], "Thêm chế độ tối");
    assert!(rows[0]["detail"]["message"].as_str().unwrap().contains("nền tối"), "mỗi dòng mang nội dung đầy đủ cho hộp chi tiết");
    assert!(rows[0]["actions"].as_array().unwrap().is_empty(), "không có nút sửa: xem chi tiết bằng hộp thoại");
    let id = rows[0]["id"].as_str().unwrap().to_owned();
    let edit = app.get(&format!("/admin/feedback/{id}/edit")).with_cookies_from(&admin).header("x-saola-client", "2").await;
    edit.assert_ok();
    let revision = edit.json()["data"]["management"]["revision"].clone();
    let url = format!("/admin/feedback/_api/{id}");
    app.put(&url).with_cookies_from(&admin).json(json!({ "values": { "status": "hoan-tat" }, "revision": revision })).await.assert_status(422);
    app.put(&url).with_cookies_from(&admin).json(json!({ "values": { "status": "resolved" }, "revision": revision })).await.assert_ok();
    app.put(&url).with_cookies_from(&admin).json(json!({ "values": { "status": "read" }, "revision": revision })).await.assert_status(409);
    let status = laravel::db::table("feedback").select(("status",)).filter(laravel::db::col("subject").eq("Thêm chế độ tối")).first::<(String,)>().await?.unwrap().0;
    assert_eq!(status, "resolved");
    Ok(())
}
