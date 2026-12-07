//! Thông báo: hộp `/thong-bao` ghi lúc sự việc xảy ra, thư theo từng nhóm (mặc định bật), liên kết tắt thư có chữ ký,
//! và thư báo tin nhắn chưa đọc khi người nhận vắng mặt.
use app::modules::notifications::MailUnreadMessages;
use app::modules::notifications::mail::{NoticeMail, UnreadMessagesMail};
use app::modules::presence::PresenceService;
use laravel::mail;
use laravel::str::Uuid;
use laravel::testing::TestResponse;
use laravel::testing::prelude::*;
use serde_json::json;

struct Member {
    session: TestResponse,
    token: String,
    id: Uuid,
}

async fn member(app: &Application, username: &str) -> Member {
    let session = app
        .post("/dang-ky")
        .form([
            ("username", username),
            ("email", &format!("{username}@example.com")),
            ("password", "secret123"),
            ("password_confirmation", "secret123"),
            ("name", username),
        ])
        .await;
    session.assert_redirect();
    let login = app
        .post("/api/auth/login")
        .json(json!({ "login": username, "password": "secret123", "device": "test" }))
        .await;
    let token = login.json()["data"]["token"].as_str().unwrap().to_owned();
    let id = login.json()["data"]["user"]["id"].as_str().unwrap().parse().unwrap();
    Member { session, token, id }
}

fn bearer(m: &Member) -> String {
    format!("Bearer {}", m.token)
}

async fn befriend(app: &Application, from: &Member, to: &Member, to_name: &str) {
    app.post(format!("/api/friends/{to_name}/request"))
        .header("authorization", bearer(from))
        .await
        .assert_status(201);
    let id = app.get("/api/friends").header("authorization", bearer(to)).await.json()["data"]["incoming"][0]["friendship_id"].as_str().unwrap().to_owned();
    app.post(format!("/api/friends/requests/{id}/accept"))
        .header("authorization", bearer(to))
        .await
        .assert_ok();
}

async fn unread_notices(app: &Application, m: &Member) -> i64 {
    app.get("/tin-nhan/du-lieu/unread")
        .with_cookies_from(&m.session)
        .header("accept", "application/json")
        .await
        .json()["data"]["notices"]
        .as_i64()
        .unwrap()
}

#[laravel::test]
async fn ket_ban_va_binh_luan_vao_hop_thong_bao_kem_thu(app: Application) -> laravel::Result<()> {
    let mails = mail::fake();
    let lan = member(&app, "tb_lan").await;
    let minh = member(&app, "tb_minh").await;
    let hoa = member(&app, "tb_hoa").await;

    // lời mời kết bạn → Minh nhận thông báo + thư; đồng ý → Lan nhận
    befriend(&app, &lan, &minh, "tb_minh").await;
    mails.assert_queued_where::<NoticeMail>(|m| {
        m.has_to("tb_minh@example.com") && m.subject().contains("gửi lời mời kết bạn")
    });
    mails.assert_queued_where::<NoticeMail>(|m| {
        m.has_to("tb_lan@example.com") && m.subject().contains("đã đồng ý kết bạn")
    });
    assert_eq!(unread_notices(&app, &minh).await, 1);

    // Minh viết bài; Hoa bình luận, Lan trả lời Hoa: Hoa nhận «trả lời», Minh nhận hai «bình luận bài»
    let post = app
        .post("/api/blog/posts")
        .header("authorization", bearer(&minh))
        .json(json!({ "title": "Chiều Sài Gòn", "content_html": "<p>Nắng</p>", "visibility": "public" }))
        .await;
    let post_id = post.json()["data"]["id"].as_str().unwrap().to_owned();
    let root = app
        .post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", bearer(&hoa))
        .json(json!({ "body": "Đẹp quá <b>trời</b>" }))
        .await;
    let root_id = root.json()["data"]["id"].as_str().unwrap().to_owned();
    app.post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", bearer(&lan))
        .json(json!({ "body": "Đồng ý với Hoa", "parent_id": root_id }))
        .await
        .assert_created();
    // chủ bài tự bình luận: không báo chính mình
    app.post(format!("/api/blog/posts/{post_id}/comments"))
        .header("authorization", bearer(&minh))
        .json(json!({ "body": "Cảm ơn mọi người" }))
        .await
        .assert_created();

    assert_eq!(unread_notices(&app, &hoa).await, 1);
    assert_eq!(unread_notices(&app, &minh).await, 3);
    mails.assert_queued_where::<NoticeMail>(|m| {
        m.has_to("tb_hoa@example.com") && m.subject().contains("trả lời bình luận của bạn ở bài “Chiều Sài Gòn”")
    });
    // hai bình luận cùng bài trong 15 phút: chỉ một thư cho chủ bài
    mails.assert_queued_times::<NoticeMail>(4);

    // hộp thông báo: mới nhất trước, nội dung được thoát HTML, liên kết tới phần bình luận; mở xong thì hết «chưa xem»
    let page = app
        .get("/thong-bao")
        .with_cookies_from(&minh.session)
        .header("x-saola-client", "2")
        .await;
    page.assert_ok()
        .assert_json_path("view", "web.modules.notifications.index")
        .assert_json_count_at("data.notices", 3);
    let first = &page.json()["data"]["notices"][0];
    assert_eq!(first["action"], "bình luận bài “Chiều Sài Gòn”");
    assert!(
        first["url"].as_str().unwrap().ends_with("/blog/chieu-sai-gon#comments"),
        "{first}"
    );
    assert_eq!(first["new"], true);
    let html = app
        .get("/thong-bao")
        .with_cookies_from(&minh.session)
        .header("accept", "text/html")
        .await;
    html.assert_ok()
        .assert_see("data-server-rendered=\"true\"")
        .assert_see("Đẹp quá <b>trời</b>"); // assert_see tự thoát chuỗi
    assert!(
        !html.text().contains("<b>trời</b>"),
        "nội dung người dùng phải được thoát"
    );
    assert_eq!(unread_notices(&app, &minh).await, 0);
    Ok(())
}

#[laravel::test]
async fn cai_dat_thu_mac_dinh_bat_va_tat_tung_nhom(app: Application) -> laravel::Result<()> {
    let mails = mail::fake();
    let lan = member(&app, "cd_lan").await;
    let minh = member(&app, "cd_minh").await;

    let page = app
        .get("/cai-dat")
        .with_cookies_from(&minh.session)
        .header("x-saola-client", "2")
        .await;
    page.assert_json_count_at("data.mailTopics", 3);
    for topic in page.json()["data"]["mailTopics"].as_array().unwrap() {
        assert_eq!(topic["on"], true, "mặc định bật: {topic}");
    }

    // tắt nhóm bình luận (form gửi ô ẩn 0 rồi ô 1 nếu được chọn)
    app.put("/cai-dat/thong-bao")
        .with_cookies_from(&minh.session)
        .form([
            ("friends", "0"),
            ("friends", "1"),
            ("comments", "0"),
            ("messages", "0"),
            ("messages", "1"),
        ])
        .await
        .assert_redirect_to("/cai-dat#thong-bao");
    let page = app
        .get("/cai-dat")
        .with_cookies_from(&minh.session)
        .header("x-saola-client", "2")
        .await;
    let on: Vec<bool> = page.json()["data"]["mailTopics"]
        .as_array()
        .unwrap()
        .iter()
        .map(|t| t["on"].as_bool().unwrap())
        .collect();
    assert_eq!(on, [true, false, true]);

    // lưu bút vẫn vào hộp thông báo nhưng không gửi thư; kết bạn vẫn gửi
    app.post("/api/blog/cd_minh/guestbook")
        .header("authorization", bearer(&lan))
        .json(json!({ "body": "Ghé chơi" }))
        .await
        .assert_created();
    assert_eq!(unread_notices(&app, &minh).await, 1);
    mails.assert_queued_times::<NoticeMail>(0);
    app.post("/api/friends/cd_minh/request")
        .header("authorization", bearer(&lan))
        .await
        .assert_status(201);
    mails.assert_queued_where::<NoticeMail>(|m| m.has_to("cd_minh@example.com"));
    Ok(())
}

#[laravel::test]
async fn lien_ket_tat_thu_co_chu_ky(app: Application) -> laravel::Result<()> {
    let mails = mail::fake();
    let lan = member(&app, "lk_lan").await;
    let minh = member(&app, "lk_minh").await;
    app.post("/api/friends/lk_minh/request")
        .header("authorization", bearer(&lan))
        .await
        .assert_status(201);

    let link = std::cell::RefCell::new(String::new());
    mails.assert_queued_where::<NoticeMail>(|m| {
        *link.borrow_mut() = m.mailable().opt_out_url.clone();
        m.html().is_some_and(|h| h.contains("Tắt loại thư này"))
    });
    let link = link.into_inner();
    let path = link
        .split_once("://")
        .and_then(|(_, rest)| rest.find('/').map(|i| rest[i..].to_owned()))
        .unwrap();
    assert!(
        path.starts_with(&format!("/thong-bao/tat-email/{}/friends?", minh.id)),
        "{path}"
    );

    // sửa đường dẫn (người khác, nhóm khác) → chữ ký hỏng
    app.get(path.replace("/friends?", "/comments?"))
        .header("accept", "text/html")
        .await
        .assert_forbidden();
    app.get(path.replace(&minh.id.to_string(), &lan.id.to_string()))
        .header("accept", "text/html")
        .await
        .assert_forbidden();

    // mở liên kết (khách, kể cả trình quét liên kết của dịch vụ thư) chỉ hỏi lại, chưa tắt
    let ask = app.get(&path).header("accept", "text/html").await;
    ask.assert_ok()
        .assert_see("Tắt loại thư này")
        .assert_see("lk_minh@example.com");
    let on = |page: &TestResponse| page.json()["data"]["mailTopics"][0]["on"].as_bool().unwrap();
    assert!(on(&app
        .get("/cai-dat")
        .with_cookies_from(&minh.session)
        .header("x-saola-client", "2")
        .await));

    app.post(&path)
        .with_cookies_from(&ask)
        .header("accept", "text/html")
        .await
        .assert_ok()
        .assert_see("Đã tắt thư");
    assert!(!on(&app
        .get("/cai-dat")
        .with_cookies_from(&minh.session)
        .header("x-saola-client", "2")
        .await));
    Ok(())
}

#[laravel::test]
async fn thu_bao_tin_nhan_chua_doc_khi_vang_mat(app: Application) -> laravel::Result<()> {
    let queue = laravel::queue::fake();
    let mails = mail::fake();
    let lan = member(&app, "tn_lan").await;
    let minh = member(&app, "tn_minh").await;
    befriend(&app, &lan, &minh, "tn_minh").await;
    let send = |body: &'static str| {
        app.post("/tin-nhan/du-lieu/friends/tn_minh/messages")
            .with_cookies_from(&lan.session)
            .json(json!({ "type": "text", "body": body }))
    };

    send("Có đó không?").await.assert_status(201);
    send("Mai đi cà phê nhé").await.assert_status(201);
    queue.assert_pushed_where::<MailUnreadMessages>(|job| job.recipient_id == minh.id && job.sender_id == lan.id);
    let check = || MailUnreadMessages {
        recipient_id: minh.id,
        sender_id: lan.id,
    };

    // Minh đang trực tuyến (vừa đăng ký/đăng nhập): chưa gửi, hẹn kiểm lại sau 3 phút
    app.job(check()).await.assert_released_after(3.minutes());
    mails.assert_sent_times::<UnreadMessagesMail>(0);

    // vắng mặt: một thư gộp cả đợt, tin mới nhất làm trích dẫn
    PresenceService::new().clear(minh.id).await?;
    app.job(check()).await.assert_succeeded();
    mails.assert_sent_where::<UnreadMessagesMail>(|m| {
        m.has_to("tn_minh@example.com")
            && m.mailable().count == 2
            && m.mailable().preview == "Mai đi cà phê nhé"
            && m.mailable().url.ends_with(&format!("/tin-nhan/{}", lan.id))
    });
    // tin thứ ba trong cùng đợt chưa đọc: không gửi thêm
    send("Alo?").await.assert_status(201);
    app.job(check()).await.assert_succeeded();
    mails.assert_sent_times::<UnreadMessagesMail>(1);

    // đọc xong rồi có đợt mới → được báo lại; tắt nhóm tin nhắn → thôi
    let last = app
        .get("/tin-nhan/du-lieu/friends/tn_lan/messages")
        .with_cookies_from(&minh.session)
        .header("accept", "application/json")
        .await
        .json()["data"][2]["id"]
        .as_str()
        .unwrap()
        .to_owned();
    app.post("/tin-nhan/du-lieu/friends/tn_lan/read")
        .with_cookies_from(&minh.session)
        .json(json!({ "up_to": last }))
        .await
        .assert_ok();
    PresenceService::new().clear(minh.id).await?;
    send("Đợt mới").await.assert_status(201);
    app.job(check()).await.assert_succeeded();
    mails.assert_sent_times::<UnreadMessagesMail>(2);

    app.put("/cai-dat/thong-bao")
        .with_cookies_from(&minh.session)
        .form([("messages", "0")])
        .await
        .assert_redirect();
    let last = app
        .get("/tin-nhan/du-lieu/friends/tn_lan/messages")
        .with_cookies_from(&minh.session)
        .header("accept", "application/json")
        .await
        .json()["data"][3]["id"]
        .as_str()
        .unwrap()
        .to_owned();
    app.post("/tin-nhan/du-lieu/friends/tn_lan/read")
        .with_cookies_from(&minh.session)
        .json(json!({ "up_to": last }))
        .await
        .assert_ok();
    PresenceService::new().clear(minh.id).await?;
    send("Không ai báo").await.assert_status(201);
    app.job(check()).await.assert_succeeded();
    mails.assert_sent_times::<UnreadMessagesMail>(2);

    // nhịp «còn trực tuyến» của tab đang mở
    app.get("/tin-nhan/du-lieu/unread")
        .with_cookies_from(&minh.session)
        .header("accept", "application/json")
        .await
        .assert_ok();
    assert!(PresenceService::new().is_active(minh.id).await?);
    Ok(())
}

#[laravel::test]
async fn loi_gioi_thieu_va_tra_loi_chu_de_nhom_cung_vao_hop_thong_bao(app: Application) -> laravel::Result<()> {
    let mails = mail::fake();
    let lan = member(&app, "gt_lan").await;
    let minh = member(&app, "gt_minh").await;
    befriend(&app, &lan, &minh, "gt_minh").await;
    let base = unread_notices(&app, &minh).await;

    // bạn viết lời giới thiệu → chủ hồ sơ được báo, liên kết tới khung duyệt
    app.post("/api/profile/gt_minh/testimonials")
        .header("authorization", bearer(&lan))
        .json(json!({ "content": "Minh hiền và vui" }))
        .await
        .assert_created();
    assert_eq!(unread_notices(&app, &minh).await, base + 1);
    mails.assert_queued_where::<NoticeMail>(|m| {
        m.has_to("gt_minh@example.com") && m.subject().contains("viết lời giới thiệu cho bạn")
    });

    // trả lời chủ đề nhóm → tác giả chủ đề được báo; tác giả tự trả lời thì không
    app.post("/api/community/groups")
        .header("authorization", bearer(&minh))
        .json(json!({ "name": "Hội Đọc Sách" }))
        .await
        .assert_created();
    let topic = app
        .post("/api/community/groups/hoi-doc-sach/topics")
        .header("authorization", bearer(&minh))
        .json(json!({ "title": "Sách hay tháng này", "body": "Mọi người đọc gì?" }))
        .await;
    let topic_id = topic.json()["data"]["id"].as_str().unwrap().to_owned();
    app.post("/api/community/groups/hoi-doc-sach/join")
        .header("authorization", bearer(&lan))
        .await
        .assert_ok();
    let replies = format!("/api/community/groups/hoi-doc-sach/topics/{topic_id}/replies");
    app.post(&replies)
        .header("authorization", bearer(&lan))
        .json(json!({ "body": "Đang đọc Nỗi buồn chiến tranh" }))
        .await
        .assert_created();
    app.post(&replies)
        .header("authorization", bearer(&minh))
        .json(json!({ "body": "Hay đấy" }))
        .await
        .assert_created();
    assert_eq!(unread_notices(&app, &minh).await, base + 2);

    let page = app
        .get("/thong-bao")
        .with_cookies_from(&minh.session)
        .header("x-saola-client", "2")
        .await;
    let first = &page.json()["data"]["notices"][0];
    assert_eq!(first["action"], "trả lời chủ đề “Sách hay tháng này” của bạn");
    assert_eq!(first["url"], format!("/nhom/hoi-doc-sach/chu-de/{topic_id}"));
    assert_eq!(
        page.json()["data"]["notices"][1]["url"],
        "/gt_minh/profile#loi-gioi-thieu"
    );
    Ok(())
}
