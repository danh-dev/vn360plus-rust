//! Admin → Vai trò & quyền: danh sách, tạo/sửa với ma trận quyền, quyền ngoài danh mục admin được giữ, xoá có chặn khi đang gán, phân quyền.
use app::models::User;
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;
use saola_permission::{Operation, PermissionManager, PermissionRequirement, RoleRef};
use serde_json::{Value, json};

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app.post("/dang-ky").form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)]).await;
    res.assert_redirect();
    res
}

async fn user_id(username: &str) -> laravel::str::Uuid {
    laravel::db::table("users").select(("id",)).filter(laravel::db::col("username").eq(username)).first::<(laravel::str::Uuid,)>().await.unwrap().unwrap().0
}

async fn make_admin(username: &str) -> laravel::Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let role = mgr.create_role("Quản trị", None).await?;
    for (module, ops) in [(vec![], vec![Operation::Access]), (vec!["roles"], vec![Operation::Read, Operation::Create, Operation::Update, Operation::Delete])] {
        for op in &ops {
            mgr.register_permission(&PermissionRequirement::new("admin", module.iter().copied(), *op).unwrap(), None).await?;
        }
        mgr.grant_permissions(role.id, "admin", &module, &ops).await?;
    }
    mgr.assign_roles(&User::find_or_fail(user_id(username).await).await?, &[RoleRef::from(&role)]).await?;
    Ok(())
}

async fn management(app: &Application, who: &TestResponse, path: &str) -> Value {
    let res = app.get(path).with_cookies_from(who).header("x-saola-client", "2").await;
    res.assert_ok();
    res.json()["data"]["management"].clone()
}

/// Mã quyền của ô `(mô-đun, thao tác)` trong ma trận của form.
fn cell(m: &Value, module: &str, op: &str) -> String {
    let field = m["fields"].as_array().unwrap().iter().find(|f| f["key"] == "permissions").unwrap();
    let col = field["matrix"]["headers"].as_array().unwrap().iter().position(|h| h["key"] == op).unwrap();
    let row = field["matrix"]["rows"].as_array().unwrap().iter().find(|r| r["key"] == module).unwrap();
    row["cells"][col]["values"][0].as_str().unwrap().to_owned()
}

#[laravel::test]
async fn quan_ly_vai_tro_va_quyen(app: Application) -> laravel::Result<()> {
    let admin = register(&app, "vt_chu").await;
    let thuong = register(&app, "vt_tv").await;
    app.scope(async || make_admin("vt_chu").await).await?;

    // người thường không vào được; quản trị thấy danh sách có vai trò của mình
    app.get("/admin/roles").with_cookies_from(&thuong).header("x-saola-client", "2").await.assert_forbidden();
    let list = management(&app, &admin, "/admin/roles").await;
    assert!(list["rows"].as_array().unwrap().iter().any(|r| r["values"]["name"] == "Quản trị" && r["values"]["users"] == "1"));

    // ma trận quyền: hàng truy cập + mô-đun, cột thao tác
    let create = management(&app, &admin, "/admin/roles/create").await;
    let field = create["fields"].as_array().unwrap().iter().find(|f| f["key"] == "permissions").unwrap().clone();
    assert_eq!(field["template"], "matrix");
    let rows: Vec<&str> = field["matrix"]["rows"].as_array().unwrap().iter().map(|r| r["key"].as_str().unwrap()).collect();
    assert!(rows.contains(&"access") && rows.contains(&"posts") && rows.contains(&"feedback") && rows.contains(&"roles"));

    // tạo: tên trống bị từ chối, quyền lạ bị từ chối, hợp lệ thì lưu đúng quyền
    let post = |values: Value| app.post("/admin/roles/_api").with_cookies_from(&admin).json(json!({ "values": values, "requestId": "5e2c1d0a-7b1e-4c55-9d36-3a8f1b2c9e41" }));
    post(json!({ "name": "  ", "permissions": [] })).await.assert_status(422);
    post(json!({ "name": "Lạ", "permissions": ["00000000-0000-7000-8000-000000000999"] })).await.assert_status(422);
    let (access, posts_read, posts_update) = (cell(&create, "access", "access"), cell(&create, "posts", "read"), cell(&create, "posts", "update"));
    let made = post(json!({ "name": "Biên tập", "description": "Chỉ nội dung", "permissions": [access, posts_read, posts_update] })).await;
    made.assert_created();
    let rid: laravel::str::Uuid = made.json()["id"].as_str().unwrap().parse().unwrap();
    post(json!({ "name": "Biên tập", "permissions": [] })).await.assert_status(422);

    // sửa: đổi quyền theo ma trận; quyền ngoài danh mục admin (context khác) của vai trò được giữ nguyên
    let mgr = app.scope(async || laravel::resolve::<PermissionManager>().await.map(|m| m.clone())).await?;
    let (other, _) = mgr.register_permission(&PermissionRequirement::new("chat", ["rooms"], Operation::Read).unwrap(), None).await?;
    mgr.sync_role_permission_ids(rid, &[access.parse().unwrap(), posts_read.parse().unwrap(), posts_update.parse().unwrap(), other.id]).await?;
    let edit = management(&app, &admin, &format!("/admin/roles/{rid}/edit")).await;
    let field = edit["fields"].as_array().unwrap().iter().find(|f| f["key"] == "permissions").unwrap();
    let on: Vec<&str> = field["value"].as_array().unwrap().iter().map(|v| v.as_str().unwrap()).collect();
    assert!(on.contains(&posts_read.as_str()) && !on.contains(&other.id.to_string().as_str()), "ma trận chỉ hiện quyền thuộc danh mục admin");
    let users_read = cell(&create, "users", "read");
    app.put(&format!("/admin/roles/_api/{rid}")).with_cookies_from(&admin).json(json!({ "values": { "name": "Biên tập viên", "permissions": [access, users_read] }, "revision": "cu" })).await.assert_status(409);
    app.put(&format!("/admin/roles/_api/{rid}")).with_cookies_from(&admin).json(json!({ "values": { "name": "Biên tập viên", "description": "", "permissions": [access, users_read] }, "revision": edit["revision"] })).await.assert_ok();
    let ids = mgr.role_permission_ids(rid).await?;
    assert!(ids.contains(&users_read.parse().unwrap()) && ids.contains(&other.id) && !ids.contains(&posts_read.parse().unwrap()));

    // xoá: đang gán cho người dùng thì chặn, gỡ rồi xoá được
    mgr.assign_roles(&User::find_or_fail(user_id("vt_tv").await).await?, &[RoleRef::from(&mgr.find_role(rid).await?.unwrap())]).await?;
    let edit = management(&app, &admin, &format!("/admin/roles/{rid}/edit")).await;
    app.post(&format!("/admin/roles/_api/{rid}/trash")).with_cookies_from(&admin).json(json!({ "revision": edit["revision"] })).await.assert_status(422);
    mgr.sync_roles(&User::find_or_fail(user_id("vt_tv").await).await?, &[]).await?;
    app.post(&format!("/admin/roles/_api/{rid}/trash")).with_cookies_from(&admin).json(json!({ "revision": edit["revision"] })).await.assert_ok();
    assert!(mgr.find_role(rid).await?.is_none());
    Ok(())
}
