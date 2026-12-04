//! Chat (Buzz! Messenger trên web): trang `/tin-nhan` bằng view .sao gốc + đường dữ liệu `/tin-nhan/du-lieu/*` dùng phiên đăng nhập.
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;
use serde_json::json;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)])
        .await;
    res.assert_redirect();
    res
}

#[laravel::test]
async fn trang_chat_chi_cho_thanh_vien_va_nhan_tin_qua_phien_web(app: Application) -> laravel::Result<()> {
    app.get("/tin-nhan").header("accept", "application/json").await.assert_unauthorized();

    let an = register(&app, "ct_an").await;
    let binh = register(&app, "ct_binh").await;
    let la = register(&app, "ct_la").await;

    // trang do server render, mang tên và mã CSRF cho ChatPage.ts; mở thẳng một cuộc trò chuyện cũng ra cùng view
    let trang = app.get("/tin-nhan").with_cookies_from(&an).header("accept", "text/html").await;
    trang.assert_ok();
    let t = trang.text();
    assert!(t.contains("data-server-rendered=\"true\""), "trang phải được server render đủ (authUser đủ khoá)");
    assert!(t.contains("data-chat") && t.contains("data-me=\"ct_an\""), "{}", t.chars().take(1500).collect::<String>());
    app.get("/tin-nhan/7").with_cookies_from(&an).header("x-saola-client", "2").await.assert_json_path("view", "web.modules.chat.index");

    // kết bạn (Bình gửi, An chấp nhận)
    let token = app.post("/api/auth/login").json(json!({ "login": "ct_binh", "password": "secret123", "device": "web" })).await.json()["data"]["token"].as_str().unwrap().to_owned();
    app.post("/api/friends/ct_an/request").header("authorization", &format!("Bearer {token}")).await.assert_status(201);
    let req_id = app.get("/ban-be").with_cookies_from(&an).header("x-saola-client", "2").await.json()["data"]["incoming"][0]["id"].as_str().unwrap().to_owned();
    app.post(&format!("/ban-be/{req_id}/chap-nhan")).with_cookies_from(&an).await.assert_redirect();

    // danh sách bạn của An chỉ có Bình
    let ds = app.get("/tin-nhan/du-lieu/friends").with_cookies_from(&an).header("accept", "application/json").await;
    ds.assert_ok().assert_json_count_at("data", 1).assert_json_path("data.0.username", "ct_binh");

    // An nhắn Bình; Bình thấy 1 tin chưa đọc, đọc xong thì hết
    app.post("/tin-nhan/du-lieu/friends/ct_binh/messages").with_cookies_from(&an).json(json!({ "type": "text", "body": "Chào <b>Bình</b>", "client_id": "web-1" })).await.assert_status(201);
    app.get("/tin-nhan/du-lieu/unread").with_cookies_from(&binh).header("accept", "application/json").await.assert_json_path("data.unread", 1);
    let lich_su = app.get("/tin-nhan/du-lieu/friends/ct_an/messages").with_cookies_from(&binh).header("accept", "application/json").await;
    lich_su.assert_json_count_at("data", 1).assert_json_path("data.0.from", "ct_an").assert_json_path("data.0.body", "Chào <b>Bình</b>");
    let last = lich_su.json()["data"][0]["id"].as_str().unwrap().to_owned();
    app.post("/tin-nhan/du-lieu/friends/ct_an/read").with_cookies_from(&binh).json(json!({ "up_to": last })).await.assert_ok();
    app.get("/tin-nhan/du-lieu/unread").with_cookies_from(&binh).header("accept", "application/json").await.assert_json_path("data.unread", 0);

    // không phải bạn thì không nhắn được
    let res = app.post("/tin-nhan/du-lieu/friends/ct_la/messages").with_cookies_from(&an).json(json!({ "type": "text", "body": "xin chào" })).await;
    assert!(res.status().as_u16() == 404 || res.status().as_u16() == 403 || res.status().as_u16() == 422, "{}", res.status());
    let _ = la;
    Ok(())
}
