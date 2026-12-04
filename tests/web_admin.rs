//! Trang quản trị `/admin`: phân quyền theo mô-đun, danh sách có tìm kiếm/phân trang, thao tác ghi (xóa mềm/khôi phục, báo cáo, cộng đồng, cài đặt, vai trò, người dùng).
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

async fn user_id(username: &str) -> i64 {
    laravel::db::table("users").select(("id",)).filter(laravel::db::col("username").eq(username)).first::<(i64,)>().await.unwrap().unwrap().0
}

/// Đăng ký quyền vào danh mục (nếu chưa có) rồi cấp cho vai trò.
async fn grant(mgr: &PermissionManager, role: i64, module: &[&str], ops: &[Operation]) -> laravel::Result<()> {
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

#[laravel::test]
async fn phan_quyen_trang_quan_tri(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "ad_chu").await;
    let editor = register(&app, "ad_bt").await;
    let member = register(&app, "ad_tv").await;
    app.scope(async || seed_roles("ad_chu", "ad_bt").await).await?;

    // khách → đăng nhập; thành viên thường 403; quản trị vào được và SSR đủ; biên tập viên thấy nội dung nhưng không thấy người dùng/cài đặt
    app.get("/admin").header("accept", "text/html").await.assert_redirect_to("/dang-nhap");
    app.get("/admin").with_cookies_from(&member).header("accept", "text/html").await.assert_forbidden();
    let trang = app.get("/admin").with_cookies_from(&admin).header("accept", "text/html").await;
    trang.assert_ok();
    assert!(trang.text().contains("data-server-rendered=\"true\""));
    let p = plain(&trang);
    assert!(p.contains("Tổng quan") && p.contains("Người dùng") && p.contains("Cài đặt website"), "{}", p.chars().take(1500).collect::<String>());
    for path in ["/admin/users", "/admin/settings/general", "/admin/roles"] {
        app.get(path).with_cookies_from(&editor).header("accept", "text/html").await.assert_forbidden();
        app.get(path).with_cookies_from(&admin).header("accept", "text/html").await.assert_ok();
    }
    let menu_bt = plain(&app.get("/admin").with_cookies_from(&editor).header("accept", "text/html").await);
    assert!(menu_bt.contains("Bài viết") && !menu_bt.contains("Cài đặt website") && !menu_bt.contains("Vai trò"));
    // ghi cũng bị chặn theo quyền
    app.put(&format!("/admin/users/{}", user_id("ad_tv").await)).with_cookies_from(&editor).form([("name", "x")]).await.assert_forbidden();
    Ok(())
}

#[laravel::test]
async fn noi_dung_xoa_mem_khoi_phuc_bao_cao_cong_dong(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "nd_chu").await;
    let tac_gia = register(&app, "nd_tg").await;
    Ok(admin_and_author_flow(&app, &admin, &tac_gia).await?)
}

async fn admin_and_author_flow(app: &Application, admin: &TestResponse, tac_gia: &TestResponse) -> laravel::Result<()> {
    // quản trị viên: cấp mọi quyền cần dùng
    app.scope(async || {
        let mgr = laravel::resolve::<PermissionManager>().await?;
        let role = match mgr.find_role_by_name("Quản trị").await? {
            Some(r) => r,
            None => mgr.create_role("Quản trị", None).await?,
        };
        let all = [Operation::Read, Operation::Create, Operation::Update, Operation::Delete, Operation::Restore];
        grant(&mgr, role.id, &[], &[Operation::Access]).await?;
        for m in ["users", "posts", "comments", "reports", "community"] {
            grant(&mgr, role.id, &[m], &all).await?;
        }
        let a = User::find_or_fail(user_id("nd_chu").await).await?;
        mgr.sync_roles(&a, &[RoleRef::from(&role)]).await?;
        Ok::<_, laravel::Error>(())
    })
    .await?;

    // bài + bình luận để quản trị
    app.post("/viet-bai").with_cookies_from(tac_gia).form([("title", "Bài để kiểm duyệt"), ("content_html", "<p>Nội dung</p>"), ("tags", ""), ("visibility", "public"), ("allow_comments", "1")]).await.assert_redirect();
    let post_id = laravel::db::table("posts").select(("id",)).first::<(i64,)>().await?.unwrap().0;
    app.post(&format!("/blog/{post_id}/binh-luan")).with_cookies_from(admin).form([("content", "Bình luận cần xóa")]).await.assert_redirect();

    // danh sách + tìm kiếm
    let ds = app.get("/admin/posts?q=ki%E1%BB%83m").with_cookies_from(admin).header("accept", "text/html").await;
    assert!(plain(&ds).contains("Bài để kiểm duyệt"));
    assert!(!plain(&app.get("/admin/posts?q=khongco").with_cookies_from(admin).header("accept", "text/html").await).contains("Bài để kiểm duyệt"));

    // nổi bật → xóa mềm (biến khỏi danh sách và khỏi blog) → khôi phục
    app.put(&format!("/admin/posts/{post_id}/noi-bat")).with_cookies_from(admin).await.assert_redirect_to("/admin/posts");
    assert!(plain(&app.get("/admin/posts").with_cookies_from(admin).header("accept", "text/html").await).contains("Nổi bật"));
    app.delete(&format!("/admin/posts/{post_id}")).with_cookies_from(admin).await.assert_redirect_to("/admin/posts");
    assert!(!plain(&app.get("/admin/posts").with_cookies_from(admin).header("accept", "text/html").await).contains("Bài để kiểm duyệt"));
    assert!(plain(&app.get("/admin/posts?trash=1").with_cookies_from(admin).header("accept", "text/html").await).contains("Bài để kiểm duyệt"));
    app.get("/nd_tg/blog").header("x-saola-client", "2").await.assert_json_count_at("data.posts", 0);
    app.put(&format!("/admin/posts/{post_id}/khoi-phuc")).with_cookies_from(admin).await.assert_redirect();
    app.get("/nd_tg/blog").header("x-saola-client", "2").await.assert_json_count_at("data.posts", 1);

    // bình luận: xóa mềm rồi khôi phục
    let cid = laravel::db::table("comments").select(("id",)).first::<(i64,)>().await?.unwrap().0;
    assert!(plain(&app.get("/admin/comments").with_cookies_from(admin).header("accept", "text/html").await).contains("Bình luận cần xóa"));
    app.delete(&format!("/admin/comments/{cid}")).with_cookies_from(admin).await.assert_redirect();
    assert!(!plain(&app.get("/admin/comments").with_cookies_from(admin).header("accept", "text/html").await).contains("Bình luận cần xóa"));
    app.put(&format!("/admin/comments/{cid}/khoi-phuc")).with_cookies_from(admin).await.assert_redirect();
    assert!(plain(&app.get("/admin/comments").with_cookies_from(admin).header("accept", "text/html").await).contains("Bình luận cần xóa"));

    // báo cáo: người dùng báo blog → quản trị đổi trạng thái
    app.post("/nd_tg/bao-cao").with_cookies_from(admin).form([("reason", "quảng cáo rác")]).await.assert_redirect();
    let rid = laravel::db::table("blog_reports").select(("id",)).first::<(i64,)>().await?.unwrap().0;
    assert!(plain(&app.get("/admin/reports?status=open").with_cookies_from(admin).header("accept", "text/html").await).contains("quảng cáo rác"));
    app.put(&format!("/admin/reports/{rid}")).with_cookies_from(admin).form([("status", "resolved")]).await.assert_redirect_to("/admin/reports");
    assert!(!plain(&app.get("/admin/reports?status=open").with_cookies_from(admin).header("accept", "text/html").await).contains("quảng cáo rác"));
    app.put(&format!("/admin/reports/{rid}")).with_cookies_from(admin).form([("status", "bậy")]).await.assert_redirect();

    // cộng đồng: thêm thông báo biên tập → hiện ở trang Cộng đồng → xóa
    app.post("/admin/community").with_cookies_from(admin).form([("kind", "notice"), ("title", "Chào mừng thành viên mới"), ("body", "Hãy viết bài đầu tiên")]).await.assert_redirect_to("/admin/community");
    assert!(plain(&app.get("/cong-dong").header("accept", "text/html").await).contains("Chào mừng thành viên mới"));
    let pid = laravel::db::table("community_picks").select(("id",)).first::<(i64,)>().await?.unwrap().0;
    app.delete(&format!("/admin/community/{pid}")).with_cookies_from(admin).await.assert_redirect();
    assert!(!plain(&app.get("/cong-dong").header("accept", "text/html").await).contains("Chào mừng thành viên mới"));
    Ok(())
}

#[laravel::test]
async fn cai_dat_vai_tro_va_nguoi_dung(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "cd_chu").await;
    register(&app, "cd_tv").await;
    app.scope(async || {
        let mgr = laravel::resolve::<PermissionManager>().await?;
        let role = mgr.create_role("Quản trị", None).await?;
        let all = [Operation::Read, Operation::Create, Operation::Update, Operation::Delete, Operation::Restore];
        grant(&mgr, role.id, &[], &[Operation::Access]).await?;
        for m in ["users", "settings", "system"] {
            grant(&mgr, role.id, &[m], &all).await?;
        }
        let a = User::find_or_fail(user_id("cd_chu").await).await?;
        mgr.assign_roles(&a, &[RoleRef::from(&role)]).await?;
        Ok::<_, laravel::Error>(())
    })
    .await?;

    // cài đặt website: lưu tên website theo ngôn ngữ + cờ → hiện ở tiêu đề trang; lưu với bản cũ → báo xung đột
    let form = app.get("/admin/settings/general").with_cookies_from(&admin).header("x-saola-client", "2").await;
    let revision = form.json()["data"]["revision"].as_i64().unwrap();
    let save = app.put("/admin/settings/general").with_cookies_from(&admin).form([("revision", revision.to_string()), ("l[vi][website_name]", "Nhà Sao Admin".to_owned())]).await;
    save.assert_redirect_to("/admin/settings/general");
    assert!(plain(&app.get("/gioi-thieu").header("accept", "text/html").await).contains("Nhà Sao Admin") || app.get("/gioi-thieu").header("accept", "text/html").await.text().contains("Nhà Sao Admin"));
    let stale = app.put("/admin/settings/general").with_cookies_from(&admin).form([("revision", revision.to_string()), ("l[vi][website_name]", "Bản cũ".to_owned())]).await;
    stale.assert_redirect();
    assert!(app.get("/gioi-thieu").header("accept", "text/html").await.text().contains("Nhà Sao Admin"), "bản cũ không được ghi đè");
    // cài đặt hệ thống: số mục mỗi trang ngoài khoảng bị từ chối
    let sys = app.get("/admin/settings/system-display").with_cookies_from(&admin).header("x-saola-client", "2").await;
    let rev2 = sys.json()["data"]["revision"].as_i64().unwrap();
    app.put("/admin/settings/system-display").with_cookies_from(&admin).form([("revision", rev2.to_string()), ("f[items_per_page]", "9999".to_owned())]).await.assert_redirect();
    let sau = app.get("/admin/settings/system-display").with_cookies_from(&admin).header("x-saola-client", "2").await;
    assert_eq!(sau.json()["data"]["revision"].as_i64().unwrap(), rev2, "giá trị sai không làm tăng phiên bản");

    // vai trò: tạo → gán quyền → xóa
    app.post("/admin/roles").with_cookies_from(&admin).form([("name", "Kiểm duyệt"), ("description", "Duyệt nội dung")]).await.assert_redirect();
    let rid = laravel::db::table("roles").select(("id",)).filter(laravel::db::col("name").eq("Kiểm duyệt")).first::<(i64,)>().await?.unwrap().0;
    let perm = laravel::db::table("permissions").select(("id",)).filter(laravel::db::col("context").eq("admin")).first::<(i64,)>().await?.unwrap().0;
    app.put(&format!("/admin/roles/{rid}")).with_cookies_from(&admin).form([("name", "Kiểm duyệt viên".to_owned()), ("permissions[]", perm.to_string())]).await.assert_redirect_to(&format!("/admin/roles/{rid}"));
    assert!(plain(&app.get(&format!("/admin/roles/{rid}")).with_cookies_from(&admin).header("accept", "text/html").await).contains("Kiểm duyệt viên"));

    // người dùng: sửa email/tên/mật khẩu + gán vai trò; email trùng bị chặn; không tự xóa mình
    let tv = user_id("cd_tv").await;
    app.put(&format!("/admin/users/{tv}")).with_cookies_from(&admin).form([("name", "Thành Viên Mới".to_owned()), ("email", "Moi@Example.com".to_owned()), ("has_roles", "1".to_owned()), ("roles[]", rid.to_string())]).await.assert_redirect_to(&format!("/admin/users/{tv}"));
    let ds = app.get("/admin/users?q=Th%C3%A0nh").with_cookies_from(&admin).header("accept", "text/html").await;
    assert!(plain(&ds).contains("Thành Viên Mới") && plain(&ds).contains("moi@example.com") && plain(&ds).contains("Kiểm duyệt viên"), "{}", plain(&ds).chars().take(1500).collect::<String>());
    app.put(&format!("/admin/users/{tv}")).with_cookies_from(&admin).form([("email", "cd_chu@example.com")]).await.assert_redirect();
    assert!(plain(&app.get("/admin/users?q=moi").with_cookies_from(&admin).header("accept", "text/html").await).contains("moi@example.com"));
    app.put(&format!("/admin/users/{tv}")).with_cookies_from(&admin).form([("password", "mat-khau-moi-12345"), ("password_confirmation", "mat-khau-moi-12345")]).await.assert_redirect();
    app.post("/dang-nhap").form([("login", "cd_tv"), ("password", "mat-khau-moi-12345")]).await.assert_redirect_to("/");
    let me = user_id("cd_chu").await;
    app.delete(&format!("/admin/users/{me}")).with_cookies_from(&admin).await.assert_redirect();
    assert!(laravel::db::table("users").filter(laravel::db::col("id").eq(me)).exists().await?);
    app.delete(&format!("/admin/users/{tv}")).with_cookies_from(&admin).await.assert_redirect_to("/admin/users");
    assert!(!laravel::db::table("users").filter(laravel::db::col("id").eq(tv)).exists().await?);
    app.delete(&format!("/admin/roles/{rid}")).with_cookies_from(&admin).await.assert_redirect_to("/admin/roles");
    let _ = json!(null);
    Ok(())
}

#[laravel::test]
async fn tao_nguoi_dung_sua_cong_dong_sap_xep_va_bao_tri(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "bt_chu").await;
    let khach = register(&app, "bt_khach").await;
    app.scope(async || {
        let mgr = laravel::resolve::<PermissionManager>().await?;
        let role = mgr.create_role("Quản trị", None).await?;
        let all = [Operation::Read, Operation::Create, Operation::Update, Operation::Delete, Operation::Restore];
        grant(&mgr, role.id, &[], &[Operation::Access]).await?;
        for m in ["users", "posts", "community", "system"] {
            grant(&mgr, role.id, &[m], &all).await?;
        }
        let a = User::find_or_fail(user_id("bt_chu").await).await?;
        mgr.assign_roles(&a, &[RoleRef::from(&role)]).await?;
        Ok::<_, laravel::Error>(())
    })
    .await?;

    // tạo người dùng từ trang quản trị: mật khẩu yếu bị chặn, hợp lệ thì đăng nhập được
    app.get("/admin/nguoi-dung-moi").with_cookies_from(&admin).header("accept", "text/html").await.assert_ok();
    app.post("/admin/users").with_cookies_from(&admin).form([("username", "bt_moi"), ("email", "bt_moi@example.com"), ("name", "Người Mới"), ("password", "ngan"), ("password_confirmation", "ngan")]).await.assert_redirect();
    assert!(!laravel::db::table("users").filter(laravel::db::col("username").eq("bt_moi")).exists().await?);
    app.post("/admin/users").with_cookies_from(&admin).form([("username", "bt_moi"), ("email", "bt_moi@example.com"), ("name", "Người Mới"), ("password", "mat-khau-manh-12345"), ("password_confirmation", "mat-khau-manh-12345")]).await.assert_redirect();
    app.post("/dang-nhap").form([("login", "bt_moi"), ("password", "mat-khau-manh-12345")]).await.assert_redirect_to("/");

    // sắp xếp danh sách người dùng theo tài khoản giảm dần
    let ds = app.get("/admin/users?sort=username&dir=desc").with_cookies_from(&admin).header("accept", "text/html").await;
    // chỉ xét phần bảng (menu bên trái cũng in tên người đang đăng nhập)
    let rows = |t: String| t[t.find("<tbody").unwrap()..].to_owned();
    let p = rows(plain(&ds));
    assert!(p.find("@bt_moi").unwrap() < p.find("@bt_chu").unwrap(), "{}", p.chars().take(1200).collect::<String>());
    let asc = rows(plain(&app.get("/admin/users?sort=username&dir=asc").with_cookies_from(&admin).header("accept", "text/html").await));
    assert!(asc.find("@bt_chu").unwrap() < asc.find("@bt_moi").unwrap());

    // cộng đồng: thêm rồi sửa thông báo
    app.post("/admin/community").with_cookies_from(&admin).form([("kind", "notice"), ("title", "Tiêu đề cũ")]).await.assert_redirect();
    let pid = laravel::db::table("community_picks").select(("id",)).first::<(i64,)>().await?.unwrap().0;
    app.put(&format!("/admin/community/{pid}")).with_cookies_from(&admin).form([("title", "Tiêu đề mới"), ("body", "Nội dung mới"), ("url", "javascript:alert(1)")]).await.assert_redirect();
    assert!(plain(&app.get("/admin/community").with_cookies_from(&admin).header("accept", "text/html").await).contains("Tiêu đề cũ"), "liên kết nguy hiểm bị từ chối nên không đổi gì");
    app.put(&format!("/admin/community/{pid}")).with_cookies_from(&admin).form([("title", "Tiêu đề mới"), ("body", "Nội dung mới"), ("url", "/nhom")]).await.assert_redirect_to("/admin/community");
    assert!(plain(&app.get(&format!("/admin/community/{pid}/sua")).with_cookies_from(&admin).header("accept", "text/html").await).contains("Tiêu đề mới"));

    // bảo trì: bật ở Cài đặt hệ thống → khách nhận 503, quản trị viên vẫn dùng bình thường, đăng nhập vẫn mở
    let rev = app.get("/admin/settings/system").with_cookies_from(&admin).header("x-saola-client", "2").await.json()["data"]["revision"].as_i64().unwrap();
    app.put("/admin/settings/system").with_cookies_from(&admin).form([("revision", rev.to_string()), ("f[maintenance_mode]", "1".to_owned()), ("f[maintenance_message]", "Đang nâng cấp hệ thống".to_owned())]).await.assert_redirect_to("/admin/settings/system");
    let chan = app.get("/").with_cookies_from(&khach).header("accept", "text/html").await;
    chan.assert_status(503);
    assert!(chan.text().contains("Đang nâng cấp hệ thống"));
    app.get("/").header("accept", "application/json").await.assert_status(503);
    app.get("/").with_cookies_from(&admin).header("accept", "text/html").await.assert_ok();
    app.get("/dang-nhap").header("accept", "text/html").await.assert_ok();
    // tắt bảo trì
    let rev2 = app.get("/admin/settings/system").with_cookies_from(&admin).header("x-saola-client", "2").await.json()["data"]["revision"].as_i64().unwrap();
    app.put("/admin/settings/system").with_cookies_from(&admin).form([("revision", rev2.to_string()), ("f[maintenance_mode]", "0".to_owned())]).await.assert_redirect();
    app.get("/").with_cookies_from(&khach).header("accept", "text/html").await.assert_ok();
    let _ = json!(null);
    Ok(())
}
