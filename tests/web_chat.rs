//! Chat (Buzz! Messenger trên web): trang `/tin-nhan` bằng view .sao gốc + đường dữ liệu `/tin-nhan/du-lieu/*` dùng phiên đăng nhập.
use laravel::testing::TestResponse;
use laravel::testing::prelude::*;
use serde_json::json;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([
            ("username", username),
            ("email", &format!("{username}@example.com")),
            ("password", "secret123"),
            ("display_name", username),
        ])
        .await;
    res.assert_redirect();
    res
}

#[laravel::test]
async fn trang_chat_chi_cho_thanh_vien_va_nhan_tin_qua_phien_web(app: Application) -> laravel::Result<()> {
    app.get("/tin-nhan")
        .header("accept", "application/json")
        .await
        .assert_unauthorized();

    let an = register(&app, "ct_an").await;
    let binh = register(&app, "ct_binh").await;
    let la = register(&app, "ct_la").await;

    // trang do server render, mang tên và mã CSRF cho ChatPage.ts; mở thẳng một cuộc trò chuyện cũng ra cùng view
    let trang = app
        .get("/tin-nhan")
        .with_cookies_from(&an)
        .header("accept", "text/html")
        .await;
    trang.assert_ok();
    let t = trang.text();
    assert!(
        t.contains("data-server-rendered=\"true\""),
        "trang phải được server render đủ (authUser đủ khoá)"
    );
    assert!(
        t.contains("data-chat") && t.contains("data-me=\"ct_an\""),
        "{}",
        t.chars().take(1500).collect::<String>()
    );
    app.get("/tin-nhan/7")
        .with_cookies_from(&an)
        .header("x-saola-client", "2")
        .await
        .assert_json_path("view", "web.modules.chat.index");

    // kết bạn (Bình gửi, An chấp nhận)
    let token = app
        .post("/api/auth/login")
        .json(json!({ "login": "ct_binh", "password": "secret123", "device": "web" }))
        .await
        .json()["data"]["token"]
        .as_str()
        .unwrap()
        .to_owned();
    app.post("/api/friends/ct_an/request")
        .header("authorization", format!("Bearer {token}"))
        .await
        .assert_status(201);
    let req_id = app
        .get("/ban-be")
        .with_cookies_from(&an)
        .header("x-saola-client", "2")
        .await
        .json()["data"]["incoming"][0]["id"]
        .as_str()
        .unwrap()
        .to_owned();
    app.post(format!("/ban-be/{req_id}/chap-nhan"))
        .with_cookies_from(&an)
        .await
        .assert_redirect();

    // danh sách bạn của An chỉ có Bình
    let ds = app
        .get("/tin-nhan/du-lieu/friends")
        .with_cookies_from(&an)
        .header("accept", "application/json")
        .await;
    ds.assert_ok()
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.username", "ct_binh");

    // An nhắn Bình; Bình thấy 1 tin chưa đọc, đọc xong thì hết
    app.post("/tin-nhan/du-lieu/friends/ct_binh/messages")
        .with_cookies_from(&an)
        .json(json!({ "type": "text", "body": "Chào <b>Bình</b>", "client_id": "web-1" }))
        .await
        .assert_status(201);
    app.get("/tin-nhan/du-lieu/unread")
        .with_cookies_from(&binh)
        .header("accept", "application/json")
        .await
        .assert_json_path("data.unread", 1);
    let lich_su = app
        .get("/tin-nhan/du-lieu/friends/ct_an/messages")
        .with_cookies_from(&binh)
        .header("accept", "application/json")
        .await;
    lich_su
        .assert_json_count_at("data", 1)
        .assert_json_path("data.0.from", "ct_an")
        .assert_json_path("data.0.body", "Chào <b>Bình</b>");
    let last = lich_su.json()["data"][0]["id"].as_str().unwrap().to_owned();
    app.post("/tin-nhan/du-lieu/friends/ct_an/read")
        .with_cookies_from(&binh)
        .json(json!({ "up_to": last }))
        .await
        .assert_ok();
    app.get("/tin-nhan/du-lieu/unread")
        .with_cookies_from(&binh)
        .header("accept", "application/json")
        .await
        .assert_json_path("data.unread", 0);

    // không phải bạn thì không nhắn được
    let res = app
        .post("/tin-nhan/du-lieu/friends/ct_la/messages")
        .with_cookies_from(&an)
        .json(json!({ "type": "text", "body": "xin chào" }))
        .await;
    assert!(
        res.status().as_u16() == 404 || res.status().as_u16() == 403 || res.status().as_u16() == 422,
        "{}",
        res.status()
    );
    let _ = la;
    Ok(())
}

async fn befriend(app: &Application, a: &TestResponse, b_name: &str, a_name: &str) {
    let token = app
        .post("/api/auth/login")
        .json(json!({ "login": b_name, "password": "secret123", "device": "web" }))
        .await
        .json()["data"]["token"]
        .as_str()
        .unwrap()
        .to_owned();
    app.post(format!("/api/friends/{a_name}/request"))
        .header("authorization", format!("Bearer {token}"))
        .await
        .assert_status(201);
    let req_id = app
        .get("/ban-be")
        .with_cookies_from(a)
        .header("x-saola-client", "2")
        .await
        .json()["data"]["incoming"][0]["id"]
        .as_str()
        .unwrap()
        .to_owned();
    app.post(format!("/ban-be/{req_id}/chap-nhan"))
        .with_cookies_from(a)
        .await
        .assert_redirect();
}

async fn user_id(app: &Application, username: &str) -> String {
    let res = app
        .post("/api/auth/login")
        .json(json!({ "login": username, "password": "secret123", "device": "test" }))
        .await;
    res.json()["data"]["user"]["id"].as_str().unwrap().to_owned()
}

#[laravel::test]
async fn doc_tin_bao_qua_kenh_rieng_cho_ca_hai_ben(app: Application) -> laravel::Result<()> {
    let broadcasts = laravel::broadcast::fake();
    let an = register(&app, "rt_an").await;
    let binh = register(&app, "rt_binh").await;
    befriend(&app, &an, "rt_binh", "rt_an").await;
    let (an_id, binh_id) = (user_id(&app, "rt_an").await, user_id(&app, "rt_binh").await);

    let sent = app
        .post("/tin-nhan/du-lieu/friends/rt_binh/messages")
        .with_cookies_from(&an)
        .json(json!({ "type": "text", "body": "Chào" }))
        .await;
    let msg_id = sent.json()["data"]["id"].as_str().unwrap().to_owned();
    broadcasts.assert_broadcasted_where::<app::modules::chat::ChatMessageSent>(|e| {
        e.payload["message"]["id"] == msg_id.as_str()
    });

    app.post("/tin-nhan/du-lieu/friends/rt_an/read")
        .with_cookies_from(&binh)
        .json(json!({ "up_to": msg_id }))
        .await
        .assert_ok();
    // xem lại lần nữa: không còn tin chưa đọc nên không báo lần hai
    app.post("/tin-nhan/du-lieu/friends/rt_an/read")
        .with_cookies_from(&binh)
        .json(json!({ "up_to": msg_id }))
        .await
        .assert_ok();
    broadcasts.assert_broadcasted_times::<app::modules::chat::ChatMessagesRead>(1);
    let read = broadcasts.broadcast_named("messages.read");
    let mut channels = read[0].channels.clone();
    channels.sort();
    let mut want = vec![format!("private-chat.{binh_id}"), format!("private-chat.{an_id}")];
    want.sort();
    assert_eq!(channels, want);
    assert_eq!(read[0].payload["by"], "rt_binh");
    assert_eq!(read[0].payload["from"], "rt_an");
    assert_eq!(read[0].payload["up_to"], msg_id.as_str());
    assert!(
        read[0].payload.get("reader_id").is_none(),
        "id nội bộ không lộ ra payload"
    );

    // không phát qua Reverb (môi trường test) → không có khoá realtime, client tự hỏi định kỳ
    app.get("/tin-nhan")
        .with_cookies_from(&an)
        .header("accept", "text/html")
        .await
        .assert_ok()
        .assert_dont_see("\"realtime\"");
    Ok(())
}

#[tokio::test]
async fn phien_web_ky_kenh_chat_cua_chinh_minh() -> laravel::Result<()> {
    let app = app::testing::configure()
        .with_envs([
            ("BROADCAST_CONNECTION", "reverb"),
            ("REVERB_APP_ID", "1"),
            ("REVERB_APP_KEY", "k-web"),
            ("REVERB_APP_SECRET", "s-web"),
            ("REVERB_HOST", "ws.example.test"),
            ("REVERB_PORT", "443"),
            ("REVERB_SCHEME", "https"),
        ])
        .create();
    let an = register(&app, "ws_an").await;
    register(&app, "ws_binh").await;
    let (an_id, binh_id) = (user_id(&app, "ws_an").await, user_id(&app, "ws_binh").await);

    // địa chỉ socket (khoá công khai, không secret) đi kèm mọi trang
    let page = app.get("/").header("accept", "text/html").await;
    page.assert_see("\"realtime\":{")
        .assert_see("\"key\":\"k-web\"")
        .assert_see("\"host\":\"ws.example.test\"")
        .assert_dont_see("s-web");

    let sign = |channel: String| {
        app.post("/tin-nhan/du-lieu/socket")
            .with_cookies_from(&an)
            .header("accept", "application/json")
            .json(json!({ "socket_id": "1.2", "channel_name": channel }))
    };
    sign(format!("private-chat.{an_id}"))
        .await
        .assert_ok()
        .assert_json_path_where("auth", |v: String| v.starts_with("k-web:"));
    sign(format!("private-chat.{binh_id}")).await.assert_forbidden();
    app.post("/tin-nhan/du-lieu/socket")
        .header("accept", "application/json")
        .json(json!({ "socket_id": "1.2", "channel_name": format!("private-chat.{an_id}") }))
        .await
        .assert_unauthorized();
    Ok(())
}
