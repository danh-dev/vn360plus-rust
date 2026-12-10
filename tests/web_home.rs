//! Trang chủ / Cộng đồng bằng view .sao gốc `community/index`: khách, tìm kiếm, bảng tin thành viên, đăng Blast.
use laravel::testing::prelude::*;
use laravel::testing::{TestRequest, TestResponse};
use serde_json::json;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)])
        .await;
    res.assert_redirect();
    res
}

fn html(app: &Application, path: &str) -> TestRequest {
    app.get(path).header("accept", "text/html")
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

async fn write_post(app: &Application, cookies: &TestResponse, title: &str, visibility: &str) {
    app.post("/viet-bai")
        .with_cookies_from(cookies)
        .form([("title", title), ("content_html", "<p>Nội dung</p>"), ("tags", ""), ("visibility", visibility), ("allow_comments", "1")])
        .await
        .assert_redirect();
}

#[laravel::test]
async fn khach_thay_trang_chao_va_cong_dong_tim_kiem(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "cd_chu").await;
    write_post(&app, &chu, "Chiều Sài Gòn", "public").await;
    write_post(&app, &chu, "Bài riêng tư", "private").await;

    // khách ở "/": trang chào, có bài công khai, có chào thành viên mới, không có bảng tin
    let khach = html(&app, "/").await;
    khach.assert_ok();
    let p = plain(&khach);
    assert!(p.contains("Hãy cùng blog thật vui!") && p.contains("Chiều Sài Gòn"), "{}", p.chars().take(2000).collect::<String>());
    assert!(p.contains("Chào thành viên mới"));
    assert!(!p.contains("Bài riêng tư"));
    let env = app.get("/").header("x-saola-client", "2").await;
    env.assert_json_path("view", "web.modules.community.index").assert_json_path("data.showWelcome", true).assert_json_path("data.showDashboard", false);
    assert!(!env.json()["data"]["newMembers"].as_array().unwrap().is_empty());

    // /cong-dong không có trang chào; tìm kiếm trả đúng loại, ra bài công khai, không ra bài riêng tư
    let cd = app.get("/cong-dong?q=S%C3%A0i&type=post").header("x-saola-client", "2").await;
    cd.assert_json_path("data.showWelcome", false).assert_json_path("data.searchType", "post").assert_json_count_at("data.results", 1);
    assert_eq!(app.get("/cong-dong?q=ri%C3%AAng").header("x-saola-client", "2").await.json()["data"]["results"].as_array().unwrap().len(), 0);
    // loại lạ rơi về "post"
    app.get("/cong-dong?q=x&type=bậy").header("x-saola-client", "2").await.assert_json_path("data.searchType", "post");
    let kq = html(&app, "/cong-dong?q=S%C3%A0i").await;
    assert!(plain(&kq).contains("Kết quả cho"));
    // đường tìm kiếm cũ chuyển về /cong-dong
    app.get("/tim-kiem?q=a").await.assert_redirect();

    // người vừa đăng ký đứng đầu «Chào thành viên mới», kèm ngày tham gia (cả ở / và /cong-dong)
    register(&app, "cd_moi").await;
    let home_members = app.get("/").header("x-saola-client", "2").await.json()["data"]["newMembers"].as_array().unwrap().clone();
    assert_eq!((home_members[0]["url"].as_str(), home_members[1]["url"].as_str()), (Some("/cd_moi"), Some("/cd_chu")));
    let members = app.get("/cong-dong").header("x-saola-client", "2").await.json()["data"]["newMembers"].as_array().unwrap().clone();
    assert_eq!((members[0]["url"].as_str(), members[1]["url"].as_str()), (Some("/cd_moi"), Some("/cd_chu")));
    assert_eq!(members[0]["joined"].as_str().map(str::len), Some(10));
    assert!(plain(&html(&app, "/cong-dong").await).contains("Chào thành viên mới"));
    Ok(())
}

#[laravel::test]
async fn thanh_vien_thay_bang_tin_va_dang_blast(app: Application) -> laravel::Result<()> {
    let toi = register(&app, "bt_toi").await;
    let ban = register(&app, "bt_ban").await;
    let la = register(&app, "bt_la").await;
    write_post(&app, &toi, "Bài của tôi", "public").await;
    write_post(&app, &ban, "Bài của bạn", "friends").await;
    write_post(&app, &la, "Bài người lạ", "public").await;

    // kết bạn: bạn gửi lời mời (API), tôi chấp nhận qua form web
    let token = app.post("/api/auth/login").json(json!({ "login": "bt_ban", "password": "secret123", "device": "web" })).await.json()["data"]["token"].as_str().unwrap().to_owned();
    app.post("/api/friends/bt_toi/request").header("authorization", format!("Bearer {token}")).await.assert_status(201);
    let req_id = app.get("/ban-be").with_cookies_from(&toi).header("x-saola-client", "2").await.json()["data"]["incoming"][0]["id"].as_str().unwrap().to_owned();
    app.post(format!("/ban-be/{req_id}/chap-nhan")).with_cookies_from(&toi).await.assert_redirect();

    // đăng Blast từ ô nhập ở bảng tin
    app.post("/blast").with_cookies_from(&toi).form([("content", "Chào buổi sáng <b>cả nhà</b>"), ("mood_type", "spoken"), ("icon", "smile")]).await.assert_redirect();
    app.post("/blast").with_cookies_from(&toi).form([("content", ""), ("mood_type", "spoken")]).await.assert_redirect();

    let trang = app.get("/").with_cookies_from(&toi).header("accept", "text/html").await;
    trang.assert_ok();
    assert!(trang.text().contains("data-server-rendered=\"true\""), "bảng tin phải được server render");
    let p = plain(&trang);
    assert!(p.contains("Bài của tôi"), "{}", p.chars().take(3000).collect::<String>());
    assert!(p.contains("Chào buổi sáng"));
    assert!(p.contains("Chào thành viên mới"));
    assert!(!p.contains("<b>cả nhà</b>"), "nội dung Blast phải được thoát HTML");
    assert!(p.contains("Bài của bạn"), "bài 'bạn bè' của bạn bè phải vào bảng tin");
    // bài của người lạ không vào dòng tin (chỉ ở "Mới từ cộng đồng"), dữ liệu bảng tin có đủ
    let env = app.get("/").with_cookies_from(&toi).header("x-saola-client", "2").await;
    env.assert_json_path("data.showDashboard", true).assert_json_path("data.myUrl", "/bt_toi");
    assert!(!env.json()["data"]["newMembers"].as_array().unwrap().is_empty());
    let feed = env.json()["data"]["feedItems"].as_array().unwrap().clone();
    assert!(feed.iter().any(|i| i["type"] == "blast"));
    assert!(!feed.iter().any(|i| i["title"] == "Bài người lạ"));
    Ok(())
}
