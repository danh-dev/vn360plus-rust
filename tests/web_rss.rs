//! RSS của blog: chỉ bài công khai đã đăng, XML hợp lệ (thoát ký tự), mới nhất trước, tối đa 20, người lạ cũng đọc được.
use laravel::testing::prelude::*;
use laravel::testing::TestResponse;

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)])
        .await;
    res.assert_redirect();
    res
}

async fn write(app: &Application, who: &TestResponse, title: &str, visibility: &str) {
    app.post("/viet-bai")
        .with_cookies_from(who)
        .form([("title", title), ("content_html", "<p>Nội dung &amp; <b>đậm</b></p>"), ("tags", ""), ("visibility", visibility), ("allow_comments", "1")])
        .await
        .assert_redirect();
}

#[laravel::test]
async fn rss_chi_co_bai_cong_khai_moi_nhat_truoc(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "rs_chu").await;
    write(&app, &chu, "Bài cũ <đầu>", "public").await;
    write(&app, &chu, "Bài mới & hay", "public").await;
    write(&app, &chu, "Bài riêng tư", "private").await;
    write(&app, &chu, "Bài bạn bè", "friends").await;

    let res = app.get("/rs_chu/rss").await;
    res.assert_ok();
    assert!(res.header("content-type").unwrap().starts_with("application/rss+xml"));
    let xml = res.text();
    assert!(xml.starts_with("<?xml") && xml.contains("<rss version=\"2.0\">") && xml.contains("<language>vi</language>"));
    assert_eq!(xml.matches("<item>").count(), 2, "{xml}");
    // thoát XML, không lộ bài không công khai
    assert!(xml.contains("Bài mới &amp; hay") && xml.contains("Bài cũ &lt;đầu&gt;"));
    assert!(!xml.contains("riêng tư") && !xml.contains("Bài bạn bè"));
    // mới nhất đứng trước, liên kết tuyệt đối tới bài
    assert!(xml.find("Bài mới").unwrap() < xml.find("Bài cũ").unwrap());
    assert!(xml.contains("<link>http://localhost/rs_chu/blog/"), "{xml}");
    assert!(xml.contains("<pubDate>") && xml.contains("+0000</pubDate>"));
    assert!(xml.contains("<link>http://localhost/rs_chu/blog</link>"));

    // blog không tồn tại → 404; người chưa có bài vẫn ra nguồn cấp rỗng
    app.get("/khong_co_ai/rss").await.assert_not_found();
    register(&app, "rs_trong").await;
    assert_eq!(app.get("/rs_trong/rss").await.text().matches("<item>").count(), 0);
    Ok(())
}
