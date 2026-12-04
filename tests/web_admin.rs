//! Trang quản trị `/admin` theo hợp đồng của gói admin (theme classic): phân quyền theo mô-đun, `management` danh sách/biểu mẫu, ghi qua `_api` có `revision`, thùng rác, cài đặt qua API JSON.
use app::models::User;
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;
use saola_permission::{Operation, PermissionManager, PermissionRequirement, RoleRef};
use serde_json::json;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)])
        .await;
    res.assert_redirect();
    res
}

async fn user_id(username: &str) -> laravel::str::Uuid {
    laravel::db::table("users").select(("id",)).filter(laravel::db::col("username").eq(username)).first::<(laravel::str::Uuid,)>().await.unwrap().unwrap().0
}

/// Đăng ký quyền vào danh mục (nếu chưa có) rồi cấp cho vai trò.
async fn grant(mgr: &PermissionManager, role: laravel::str::Uuid, module: &[&str], ops: &[Operation]) -> laravel::Result<()> {
    for op in ops {
        mgr.register_permission(&PermissionRequirement::new("admin", module.iter().copied(), *op).unwrap(), None).await?;
    }
    mgr.grant_permissions(role, "admin", module, ops).await?;
    Ok(())
}

/// Quản trị viên (mọi quyền) và biên tập viên (chỉ nội dung).
async fn seed_roles(admin: &str, editor: &str) -> laravel::Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let all = [Operation::Read, Operation::Create, Operation::Update, Operation::Delete, Operation::Restore];
    let full = mgr.create_role("Quản trị", None).await?;
    grant(&mgr, full.id, &[], &[Operation::Access]).await?;
    for m in ["users", "posts", "comments", "reports", "community", "settings", "system"] {
        grant(&mgr, full.id, &[m], &all).await?;
    }
    let ed = mgr.create_role("Biên tập viên", None).await?;
    grant(&mgr, ed.id, &[], &[Operation::Access]).await?;
    for m in ["posts", "comments", "reports", "community"] {
        grant(&mgr, ed.id, &[m], &all).await?;
    }
    let a = User::find_or_fail(user_id(admin).await).await?;
    let e = User::find_or_fail(user_id(editor).await).await?;
    mgr.assign_roles(&a, &[RoleRef::from(&full)]).await?;
    mgr.assign_roles(&e, &[RoleRef::from(&ed)]).await?;
    Ok(())
}

fn plain(res: &TestResponse) -> String {
    let t = res.text();
    let (mut out, mut rest) = (String::new(), t.as_str());
    while let Some(i) = rest.find("<!--") {
        out.push_str(&rest[..i]);
        match rest[i..].find("-->") {
            Some(j) => rest = &rest[i + j + 3..],
            None => break,
        }
    }
    out.push_str(rest);
    out
}

/// `data.management` của một trang danh sách/biểu mẫu (envelope JSON của SPA).
async fn management(app: &Application, who: &TestResponse, path: &str) -> serde_json::Value {
    let res = app.get(path).with_cookies_from(who).header("x-saola-client", "2").await;
    res.assert_ok();
    res.json()["data"]["management"].clone()
}

fn row<'a>(m: &'a serde_json::Value, pick: impl Fn(&serde_json::Value) -> bool) -> &'a serde_json::Value {
    m["rows"].as_array().unwrap().iter().find(|r| pick(r)).expect("không thấy dòng cần tìm")
}

async fn make_admin(username: &str, modules: &[&str]) -> laravel::Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let role = mgr.create_role("Quản trị", None).await?;
    let all = [Operation::Read, Operation::Create, Operation::Update, Operation::Delete, Operation::Restore];
    grant(&mgr, role.id, &[], &[Operation::Access]).await?;
    for m in modules {
        grant(&mgr, role.id, &[m], &all).await?;
    }
    let u = User::find_or_fail(user_id(username).await).await?;
    mgr.assign_roles(&u, &[RoleRef::from(&role)]).await?;
    Ok(())
}

#[laravel::test]
async fn phan_quyen_trang_quan_tri(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "ad_chu").await;
    let editor = register(&app, "ad_bt").await;
    let member = register(&app, "ad_tv").await;
    app.scope(async || seed_roles("ad_chu", "ad_bt").await).await?;

    // khách → đăng nhập; thành viên thường 403; quản trị vào được và SSR đủ khung theme classic; biên tập viên không thấy người dùng/cài đặt
    app.get("/admin/users").header("accept", "text/html").await.assert_redirect_to("/dang-nhap");
    app.get("/admin/users").with_cookies_from(&member).header("accept", "text/html").await.assert_forbidden();
    let trang = app.get("/admin/users").with_cookies_from(&admin).header("accept", "text/html").await;
    trang.assert_ok();
    let t = trang.text();
    assert!(t.contains("data-server-rendered=\"true\"") && t.contains("saola-admin") && t.contains("sa-admin-sidebar"), "{}", t.chars().take(800).collect::<String>());
    assert!(t.contains("Người dùng") && t.contains("Bài viết") && t.contains("/admin/settings/general"), "menu đủ mục");
    for path in ["/admin/users", "/admin/settings/general"] {
        app.get(path).with_cookies_from(&editor).header("accept", "text/html").await.assert_forbidden();
        app.get(path).with_cookies_from(&admin).header("accept", "text/html").await.assert_ok();
    }
    app.get("/admin/khong-co").with_cookies_from(&admin).header("accept", "text/html").await.assert_not_found();
    let menu_bt = app.get("/admin/posts").with_cookies_from(&editor).header("accept", "text/html").await.text();
    assert!(menu_bt.contains("/admin/posts") && !menu_bt.contains("/admin/settings/general") && !menu_bt.contains("href=\"/admin/users\""));
    // /admin chuyển tới mục đầu tiên được vào
    app.get("/admin").with_cookies_from(&admin).await.assert_redirect_to("/admin/users");
    // ghi cũng bị chặn theo quyền
    let m = management(&app, &admin, "/admin/users").await;
    let id = row(&m, |_| true)["id"].as_str().unwrap().to_owned();
    app.put(&format!("/admin/users/_api/{id}")).with_cookies_from(&editor).json(json!({ "values": { "name": "x" }, "revision": "x" })).await.assert_forbidden();
    Ok(())
}

#[laravel::test]
async fn danh_sach_tim_kiem_sap_xep_phan_trang(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "ds_chu").await;
    register(&app, "ds_ba").await;
    register(&app, "ds_ca").await;
    app.scope(async || make_admin("ds_chu", &["users"]).await).await?;

    let m = management(&app, &admin, "/admin/users?sort=username&direction=desc").await;
    assert_eq!(m["mode"], "list");
    assert_eq!(m["listing"]["total"], 3);
    let names: Vec<String> = m["rows"].as_array().unwrap().iter().map(|r| r["values"]["username"].as_str().unwrap().to_owned()).collect();
    assert_eq!(names, ["ds_chu", "ds_ca", "ds_ba"], "giảm dần theo tài khoản");
    let tim = management(&app, &admin, "/admin/users?q=ds_ba").await;
    assert_eq!(tim["rows"].as_array().unwrap().len(), 1);
    assert!(tim["listing"]["filtered"].as_bool().unwrap());
    let trang = management(&app, &admin, "/admin/users?per_page=10&page=9").await;
    assert_eq!(trang["listing"]["page"], 1, "trang quá giới hạn lùi về trang cuối");
    // cột không sắp xếp được bị bỏ qua, không lộ SQL
    app.get("/admin/users?sort=password").with_cookies_from(&admin).header("x-saola-client", "2").await.assert_ok();
    Ok(())
}

#[laravel::test]
async fn nguoi_dung_tao_sua_voi_revision(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "nu_chu").await;
    register(&app, "nu_tv").await;
    app.scope(async || make_admin("nu_chu", &["users"]).await).await?;
    let tv = user_id("nu_tv").await;

    // tạo: mật khẩu ngắn bị từ chối (422), hợp lệ thì đăng nhập được; yêu cầu lặp cùng requestId không nhân đôi
    let create = management(&app, &admin, "/admin/users/create").await;
    assert_eq!(create["mode"], "create");
    let rid = "9b2f6c1e-0d8a-4f6e-9a55-3f1c2b7d4e10";
    app.post("/admin/users/_api").with_cookies_from(&admin).json(json!({ "values": { "username": "nu_moi", "email": "nu_moi@example.com", "name": "Người Mới", "password": "ngan", "password_confirmation": "ngan" }, "requestId": rid })).await.assert_status(422);
    let ok = json!({ "values": { "username": "nu_moi", "email": "nu_moi@example.com", "name": "Người Mới", "password": "mat-khau-manh-12345", "password_confirmation": "mat-khau-manh-12345" }, "requestId": rid });
    app.post("/admin/users/_api").with_cookies_from(&admin).json(ok).await.assert_created();
    app.post("/dang-nhap").form([("login", "nu_moi"), ("password", "mat-khau-manh-12345")]).await.assert_redirect_to("/");

    // sửa: revision đúng → lưu, dùng lại revision cũ → 409; email trùng → 422; đổi mật khẩu có hiệu lực
    let edit = management(&app, &admin, &format!("/admin/users/{tv}/edit")).await;
    assert_eq!(edit["mode"], "edit");
    let revision = edit["revision"].as_str().unwrap().to_owned();
    assert!(edit["fields"].as_array().unwrap().iter().any(|f| f["key"] == "username" && f["readOnly"] == true), "tên đăng nhập chỉ đọc khi sửa");
    let url = format!("/admin/users/_api/{tv}");
    app.put(&url).with_cookies_from(&admin).json(json!({ "values": { "name": "Thành Viên Mới", "email": "Moi@Example.com" }, "revision": revision })).await.assert_ok();
    app.put(&url).with_cookies_from(&admin).json(json!({ "values": { "name": "Bản cũ" }, "revision": revision })).await.assert_status(409);
    let sau = management(&app, &admin, &format!("/admin/users/{tv}/edit")).await;
    let rev2 = sau["revision"].as_str().unwrap().to_owned();
    app.put(&url).with_cookies_from(&admin).json(json!({ "values": { "email": "nu_chu@example.com" }, "revision": rev2 })).await.assert_status(422);
    app.put(&url).with_cookies_from(&admin).json(json!({ "values": { "password": "mat-khau-moi-12345", "password_confirmation": "mat-khau-moi-12345" }, "revision": rev2 })).await.assert_ok();
    app.post("/dang-nhap").form([("login", "nu_tv"), ("password", "mat-khau-moi-12345")]).await.assert_redirect_to("/");
    let ds = management(&app, &admin, "/admin/users?q=Th%C3%A0nh").await;
    let r = row(&ds, |r| r["values"]["username"] == "nu_tv");
    assert_eq!(r["values"]["name"], "Thành Viên Mới");
    assert_eq!(r["values"]["email"], "moi@example.com");
    // trường lạ bị từ chối
    app.put(&url).with_cookies_from(&admin).json(json!({ "values": { "name": "x" }, "revision": "sai", "lam_gi": 1 })).await.assert_status(422);
    Ok(())
}

#[laravel::test]
async fn noi_dung_thung_rac_bao_cao_cong_dong(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "nd_chu").await;
    let tac_gia = register(&app, "nd_tg").await;
    app.scope(async || make_admin("nd_chu", &["posts", "comments", "reports", "community"]).await).await?;

    app.post("/viet-bai").with_cookies_from(&tac_gia).form([("title", "Bài để kiểm duyệt"), ("content_html", "<p>Nội dung</p>"), ("tags", ""), ("visibility", "public"), ("allow_comments", "1")]).await.assert_redirect();
    let post_id = laravel::db::table("posts").select(("id",)).first::<(laravel::str::Uuid,)>().await?.unwrap().0;
    app.post(&format!("/blog/{post_id}/binh-luan")).with_cookies_from(&admin).form([("content", "Bình luận cần xóa")]).await.assert_redirect();

    // bài viết: tìm kiếm, nổi bật qua biểu mẫu, chuyển vào thùng rác (mất khỏi blog) rồi khôi phục hàng loạt
    let ds = management(&app, &admin, "/admin/posts?q=ki%E1%BB%83m").await;
    let bai = row(&ds, |r| r["values"]["title"] == "Bài để kiểm duyệt");
    assert_eq!(bai["values"]["visibility"], "Công khai");
    assert!(management(&app, &admin, "/admin/posts?q=khongco").await["rows"].as_array().unwrap().is_empty());
    let edit = management(&app, &admin, &format!("/admin/posts/{post_id}/edit")).await;
    app.put(&format!("/admin/posts/_api/{post_id}")).with_cookies_from(&admin).json(json!({ "values": { "is_highlighted": true }, "revision": edit["revision"] })).await.assert_ok();
    assert!(laravel::db::table("posts").select(("is_highlighted",)).filter(laravel::db::col("id").eq(post_id)).first::<(bool,)>().await?.unwrap().0);

    let bai = row(&management(&app, &admin, "/admin/posts").await, |r| r["id"] == post_id.to_string()).clone();
    app.post(&format!("/admin/posts/_api/{post_id}/trash")).with_cookies_from(&admin).json(json!({ "revision": "sai" })).await.assert_status(409);
    app.post(&format!("/admin/posts/_api/{post_id}/trash")).with_cookies_from(&admin).json(json!({ "revision": bai["revision"] })).await.assert_ok();
    assert!(management(&app, &admin, "/admin/posts").await["rows"].as_array().unwrap().is_empty());
    let thung = management(&app, &admin, "/admin/posts?status=trash").await;
    assert_eq!(thung["counts"]["trash"], 1);
    app.get("/nd_tg/blog").header("x-saola-client", "2").await.assert_json_count_at("data.posts", 0);
    let da_xoa = row(&thung, |r| r["id"] == post_id.to_string());
    app.post("/admin/posts/_api/bulk").with_cookies_from(&admin).json(json!({ "operation": "restore", "items": [{ "id": post_id.to_string(), "revision": da_xoa["revision"] }] })).await.assert_ok();
    app.get("/nd_tg/blog").header("x-saola-client", "2").await.assert_json_count_at("data.posts", 1);

    // bình luận: thùng rác
    let cid = laravel::db::table("comments").select(("id",)).first::<(laravel::str::Uuid,)>().await?.unwrap().0;
    let c = row(&management(&app, &admin, "/admin/comments").await, |r| r["id"] == cid.to_string()).clone();
    assert_eq!(c["values"]["content"], "Bình luận cần xóa");
    app.post(&format!("/admin/comments/_api/{cid}/trash")).with_cookies_from(&admin).json(json!({ "revision": c["revision"] })).await.assert_ok();
    assert!(management(&app, &admin, "/admin/comments").await["rows"].as_array().unwrap().is_empty());

    // báo cáo: đổi trạng thái; giá trị sai bị từ chối
    app.post("/nd_tg/bao-cao").with_cookies_from(&admin).form([("reason", "quảng cáo rác")]).await.assert_redirect();
    let rid = laravel::db::table("blog_reports").select(("id",)).first::<(laravel::str::Uuid,)>().await?.unwrap().0;
    let rep = management(&app, &admin, &format!("/admin/reports/{rid}/edit")).await;
    app.put(&format!("/admin/reports/_api/{rid}")).with_cookies_from(&admin).json(json!({ "values": { "status": "bậy" }, "revision": rep["revision"] })).await.assert_status(422);
    app.put(&format!("/admin/reports/_api/{rid}")).with_cookies_from(&admin).json(json!({ "values": { "status": "resolved" }, "revision": rep["revision"] })).await.assert_ok();
    let sau = management(&app, &admin, "/admin/reports").await;
    assert_eq!(row(&sau, |r| r["id"] == rid.to_string())["values"]["status"], "Đã xử lý");

    // cộng đồng: thêm thông báo (thiếu tiêu đề → 422) → hiện ở trang Cộng đồng → sửa (liên kết nguy hiểm bị chặn) → thùng rác
    let create = management(&app, &admin, "/admin/community/create").await;
    app.post("/admin/community/_api").with_cookies_from(&admin).json(json!({ "values": { "kind": "notice" }, "requestId": "0a3d7e52-6b1c-4d3a-8e29-5c4b9f1a7d60" })).await.assert_status(422);
    app.post("/admin/community/_api").with_cookies_from(&admin).json(json!({ "values": { "kind": "notice", "title": "Chào mừng thành viên mới", "body": "Hãy viết bài đầu tiên" }, "requestId": "1b4e8f63-7c2d-4e4b-9f3a-6d5c0a2b8e71" })).await.assert_created();
    let _ = create;
    assert!(app.get("/cong-dong").header("accept", "text/html").await.text().contains("Chào mừng thành viên mới"));
    let pid = laravel::db::table("community_picks").select(("id",)).first::<(laravel::str::Uuid,)>().await?.unwrap().0;
    let e = management(&app, &admin, &format!("/admin/community/{pid}/edit")).await;
    app.put(&format!("/admin/community/_api/{pid}")).with_cookies_from(&admin).json(json!({ "values": { "title": "Mới", "url": "javascript:alert(1)" }, "revision": e["revision"] })).await.assert_status(422);
    app.put(&format!("/admin/community/_api/{pid}")).with_cookies_from(&admin).json(json!({ "values": { "title": "Tiêu đề mới", "url": "/nhom" }, "revision": e["revision"] })).await.assert_ok();
    let p = row(&management(&app, &admin, "/admin/community").await, |r| r["id"] == pid.to_string()).clone();
    assert_eq!(p["values"]["title"], "Tiêu đề mới");
    app.post(&format!("/admin/community/_api/{pid}/trash")).with_cookies_from(&admin).json(json!({ "revision": p["revision"] })).await.assert_ok();
    assert!(!app.get("/cong-dong").header("accept", "text/html").await.text().contains("Tiêu đề mới"));
    Ok(())
}

#[laravel::test]
async fn cai_dat_qua_api_va_bao_tri(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "bt_chu").await;
    let khach = register(&app, "bt_khach").await;
    app.scope(async || make_admin("bt_chu", &["settings", "system"]).await).await?;
    let get = async |group: &str| {
        let r = app.get(&format!("/admin/settings/{group}/_api")).with_cookies_from(&admin).header("accept", "application/json").await;
        r.assert_ok();
        r.json()
    };

    // trang cài đặt dựng editor đúng hợp đồng: nhóm cùng danh mục, endpoint API, tài liệu có revision
    let trang = app.get("/admin/settings/general").with_cookies_from(&admin).header("x-saola-client", "2").await;
    trang.assert_ok();
    let editor = trang.json()["data"]["editor"].clone();
    assert_eq!(editor["group"], "general");
    assert_eq!(editor["endpoint"], "/admin/settings/general/_api");
    assert!(editor["tabs"].as_array().unwrap().len() >= 3 && editor["localizedGroup"] == true);
    assert!(editor["fields"].as_array().unwrap().iter().any(|f| f["key"] == "website_name" && f["labelKey"] == "admin.settings.fields.website_name"));

    // lưu tên website theo ngôn ngữ → hiện ở trang công khai; lưu với revision cũ → 409
    let revision = get("general").await["data"]["revision"].as_i64().unwrap();
    let url = "/admin/settings/general/_api";
    app.put(url).with_cookies_from(&admin).json(json!({ "revision": revision, "patch": { "localized": { "vi": { "website_name": "Nhà Sao Admin" } } } })).await.assert_ok();
    assert!(app.get("/gioi-thieu").header("accept", "text/html").await.text().contains("Nhà Sao Admin"));
    app.put(url).with_cookies_from(&admin).json(json!({ "revision": revision, "patch": { "localized": { "vi": { "website_name": "Bản cũ" } } } })).await.assert_status(409);
    assert!(app.get("/gioi-thieu").header("accept", "text/html").await.text().contains("Nhà Sao Admin"), "bản cũ không được ghi đè");
    // giá trị ngoài khoảng bị từ chối, phiên bản không tăng
    let rev2 = get("system-display").await["data"]["revision"].as_i64().unwrap();
    app.put("/admin/settings/system-display/_api").with_cookies_from(&admin).json(json!({ "revision": rev2, "patch": { "values": { "items_per_page": 9999 } } })).await.assert_status(422);
    assert_eq!(get("system-display").await["data"]["revision"].as_i64().unwrap(), rev2);
    // quyền: thành viên thường không đọc được
    app.get(url).with_cookies_from(&khach).header("accept", "application/json").await.assert_forbidden();

    // bảo trì: bật → khách nhận 503, quản trị viên vẫn dùng bình thường, đăng nhập vẫn mở; tắt thì khôi phục
    let rev = get("system").await["data"]["revision"].as_i64().unwrap();
    app.put("/admin/settings/system/_api").with_cookies_from(&admin).json(json!({ "revision": rev, "patch": { "values": { "maintenance_mode": true, "maintenance_message": "Đang nâng cấp hệ thống" } } })).await.assert_ok();
    let chan = app.get("/").with_cookies_from(&khach).header("accept", "text/html").await;
    chan.assert_status(503);
    assert!(chan.text().contains("Đang nâng cấp hệ thống"));
    app.get("/").header("accept", "application/json").await.assert_status(503);
    app.get("/").with_cookies_from(&admin).header("accept", "text/html").await.assert_ok();
    app.get("/dang-nhap").header("accept", "text/html").await.assert_ok();
    let rev3 = get("system").await["data"]["revision"].as_i64().unwrap();
    app.put("/admin/settings/system/_api").with_cookies_from(&admin).json(json!({ "revision": rev3, "patch": { "values": { "maintenance_mode": false } } })).await.assert_ok();
    app.get("/").with_cookies_from(&khach).header("accept", "text/html").await.assert_ok();
    Ok(())
}
