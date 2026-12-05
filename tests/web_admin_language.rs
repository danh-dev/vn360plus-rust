//! Ngôn ngữ trong DB: đồng bộ hạt giống từ lang/*.json, chính sách (revision), xuất → xem trước → xuất bản, từ điển phục vụ client.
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

async fn make_admin(username: &str) -> laravel::Result<()> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let role = mgr.create_role("Quản trị", None).await?;
    for (module, ops) in [(vec![], vec![Operation::Access]), (vec!["languages"], vec![Operation::Read, Operation::Create, Operation::Update])] {
        for op in &ops {
            mgr.register_permission(&PermissionRequirement::new("admin", module.iter().copied(), *op).unwrap(), None).await?;
        }
        mgr.grant_permissions(role.id, "admin", &module, &ops).await?;
    }
    let id = laravel::db::table("users").select(("id",)).filter(laravel::db::col("username").eq(username)).first::<(laravel::str::Uuid,)>().await?.unwrap().0;
    mgr.assign_roles(&User::find_or_fail(id).await?, &[RoleRef::from(&role)]).await?;
    Ok(())
}

#[laravel::test]
async fn ngon_ngu_trong_db(app: Application) -> laravel::Result<()> {
    app::modules::admin::language::reset();
    let admin = register(&app, "nn_chu").await;
    register(&app, "nn_xem").await;
    app.scope(async || make_admin("nn_chu").await).await?;
    let api = "/admin/_api/languages";
    let post = |url: String, body: Value| app.post(&url).with_cookies_from(&admin).json(body);

    // mở trang lần đầu: hạt giống từ lang/*.json vào DB, mỗi ngôn ngữ có bản xuất bản
    let trang = app.get("/admin/languages").with_cookies_from(&admin).header("x-saola-client", "2").await;
    trang.assert_ok();
    let editor = trang.json()["data"]["languageEditor"].clone();
    let doc = editor["document"].clone();
    let locales = doc["locales"].as_array().unwrap();
    assert!(locales.iter().any(|l| l["code"] == "vi" && l["revision"].as_i64().unwrap() >= 1));
    assert!(locales.iter().any(|l| l["code"] == "en" && l["revision"].as_i64().unwrap() >= 1));
    assert_eq!(editor["permissions"]["publish"], true);
    app.get(api).header("accept", "application/json").await.assert_unauthorized();

    // chính sách: thêm ngôn ngữ chưa có từ điển; chọn nó làm giao diện mặc định bị từ chối; revision cũ → 409
    let revision = doc["revision"].as_i64().unwrap();
    let mut rows: Vec<Value> = locales.iter().map(|l| json!({ "code": l["code"], "name": l["name"], "country": l["country"], "currency": l["currency"], "uiEnabled": l["uiEnabled"], "contentEnabled": l["contentEnabled"] })).collect();
    rows.push(json!({ "code": "fr", "name": "Français", "country": "FR", "currency": "EUR", "uiEnabled": true, "contentEnabled": true }));
    let body = |ui: &str, rev: i64, rows: &Vec<Value>| json!({ "revision": rev, "uiDefault": ui, "uiFallback": "vi", "contentDefault": "vi", "locales": rows });
    app.put(api).with_cookies_from(&admin).json(body("fr", revision, &rows)).await.assert_status(422);
    let saved = app.put(api).with_cookies_from(&admin).json(body("vi", revision, &rows)).await;
    saved.assert_ok();
    assert_eq!(saved.json()["editor"]["document"]["revision"], revision + 1);
    app.put(api).with_cookies_from(&admin).json(body("vi", revision, &rows)).await.assert_status(409);

    // xuất vi → sửa một khoá → xem trước (có thay đổi) → xuất bản → từ điển phục vụ client có giá trị mới
    let ex = post(format!("{api}/vi/export"), json!({})).await;
    ex.assert_ok();
    let batch = ex.json()["export"]["batch"].as_str().unwrap().to_owned();
    let mut tree = ex.json()["export"]["tree"].clone();
    assert!(tree["admin"]["shell"]["skip"].is_string());
    tree["admin"]["shell"]["skip"] = json!("Nhảy tới nội dung chính");
    let pv = post(format!("{api}/vi/preview"), json!({ "json": tree.to_string(), "exportBatch": batch })).await;
    pv.assert_ok();
    let preview = pv.json()["preview"].clone();
    assert_eq!(preview["status"], "preview");
    assert_eq!(preview["changes"]["admin.shell.skip"], "Nhảy tới nội dung chính");
    assert_eq!(preview["changes"].as_object().unwrap().len(), 1, "chỉ khoá đã sửa là thay đổi");
    // xem trước lặp lại cùng dữ liệu không tạo lô mới
    let again = post(format!("{api}/vi/preview"), json!({ "json": tree.to_string(), "exportBatch": batch })).await;
    assert_eq!(again.json()["preview"]["batch"], preview["batch"]);
    let published = post(format!("{api}/batches/{}", preview["batch"].as_str().unwrap()), json!({ "publish": true })).await;
    published.assert_ok();
    assert_eq!(published.json()["preview"]["status"], "published");
    let dict = app.get("/admin/_dictionary/vi").with_cookies_from(&admin).header("accept", "application/json").await;
    dict.assert_ok();
    assert_eq!(dict.json()["messages"]["admin"]["shell"]["skip"], "Nhảy tới nội dung chính");
    // `trans()` của client (APP_CONFIGS.i18n.messages) cũng lấy bản đã xuất bản, khớp với HTML server render
    let html = app.get("/admin/languages").with_cookies_from(&admin).header("accept", "text/html").await.text();
    let boot = &html[html.find("window.APP_CONFIGS = ").unwrap_or_else(|| panic!("{}", &html[..html.len().min(600)])) + 21..];
    let boot: Value = serde_json::Deserializer::from_str(boot).into_iter::<Value>().next().unwrap().unwrap();
    assert_eq!(boot["i18n"]["messages"]["vi"]["groups"]["admin"]["shell"]["skip"], "Nhảy tới nội dung chính");
    // chọn ngôn ngữ giao diện được nhớ trong phiên: trang admin sau đó dùng ngôn ngữ đã chọn
    let en = app.get("/admin/_dictionary/en").with_cookies_from(&admin).header("accept", "application/json").await;
    en.assert_ok();
    let sau = app.get("/admin/languages").with_cookies_from(&en).header("x-saola-client", "2").await;
    assert_eq!(sau.json()["data"]["uiLocale"], "en");
    app.get("/admin/_dictionary/fr").with_cookies_from(&admin).header("accept", "application/json").await.assert_not_found();

    // tham số `:name` lệch nguồn bị từ chối; khoá lạ chỉ được liệt kê; sửa khoá đã đổi sau khi xuất là xung đột
    let mut bad = tree.clone();
    bad["y360"]["nav"]["home"] = json!("Trang :ten");
    post(format!("{api}/vi/preview"), json!({ "json": bad.to_string(), "exportBatch": batch })).await.assert_status(422);
    let mut extra = tree.clone();
    extra["khong"] = json!({ "co": "x" });
    let ex2 = post(format!("{api}/vi/preview"), json!({ "json": extra.to_string(), "exportBatch": batch })).await.json()["preview"].clone();
    assert_eq!(ex2["unknown"], json!(["khong.co"]));
    let mut old = tree.clone();
    old["admin"]["shell"]["skip"] = json!("Bản chạy sau");
    let late = post(format!("{api}/vi/preview"), json!({ "json": old.to_string(), "exportBatch": batch })).await.json()["preview"].clone();
    assert_eq!(late["conflicts"], json!(["admin.shell.skip"]), "giá trị đã xuất bản sau lần xuất → xung đột");

    // thành viên thường không dùng được
    let xem = app.post("/dang-nhap").form([("login", "nn_xem"), ("password", "secret123")]).await;
    app.get(api).with_cookies_from(&xem).header("accept", "application/json").await.assert_forbidden();
    app::modules::admin::language::reset();
    Ok(())
}
