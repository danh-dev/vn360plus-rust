//! Trang một Blast bằng view .sao gốc: xem, trả lời, xóa câu trả lời, chặn.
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
async fn xem_tra_loi_xoa_va_chan(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "bl_chu").await;
    let khach = register(&app, "bl_khach").await;
    let ke_xau = register(&app, "bl_xau").await;

    app.post("/blast").with_cookies_from(&chu).form([("content", "Trời <b>đẹp</b> quá"), ("mood_type", "yell"), ("icon", "star")]).await.assert_redirect();
    let id = app.get("/").with_cookies_from(&chu).header("x-saola-client", "2").await.json()["data"]["latestBlast"]["url"].as_str().unwrap().trim_start_matches("/blast/").parse::<i64>().unwrap();

    // khách chưa đăng nhập xem được (server render), thấy mood + nội dung thoát HTML, không có ô trả lời
    let trang = app.get(&format!("/blast/{id}")).header("accept", "text/html").await;
    trang.assert_ok();
    assert!(trang.text().contains("data-server-rendered=\"true\""));
    let p = plain(&trang);
    assert!(p.contains("Hét lớn") && p.contains("Trời &lt;b&gt;đẹp&lt;/b&gt; quá") && p.contains("Đăng nhập để trả lời"), "{}", p.chars().take(2500).collect::<String>());
    assert!(!p.contains("name=\"content\""));
    app.get("/blast/999999").header("accept", "text/html").await.assert_not_found();

    // khách trả lời; người xem lạ (guest) không trả lời được
    app.post(&format!("/blast/{id}/tra-loi")).header("accept", "application/json").form([("content", "hi")]).await.assert_unauthorized();
    app.post(&format!("/blast/{id}/tra-loi")).with_cookies_from(&khach).form([("content", "Đồng ý <i>luôn</i>")]).await.assert_redirect_to(&format!("/blast/{id}"));
    app.post(&format!("/blast/{id}/tra-loi")).with_cookies_from(&khach).form([("content", "")]).await.assert_redirect();
    let env = app.get(&format!("/blast/{id}")).with_cookies_from(&khach).header("x-saola-client", "2").await;
    env.assert_json_path("view", "web.modules.blast.show").assert_json_count_at("data.replies", 1).assert_json_path("data.canReply", true).assert_json_path("data.replies.0.can_delete", true);
    let reply_id = env.json()["data"]["replies"][0]["id"].as_i64().unwrap();
    let ht = app.get(&format!("/blast/{id}")).with_cookies_from(&khach).header("accept", "text/html").await;
    assert!(plain(&ht).contains("Đồng ý &lt;i&gt;luôn&lt;/i&gt;"));

    // người khác (không phải tác giả/chủ) không xóa được; chủ Blast xóa được
    app.delete(&format!("/blast-tra-loi/{reply_id}")).with_cookies_from(&ke_xau).await.assert_forbidden();
    app.delete(&format!("/blast-tra-loi/{reply_id}")).with_cookies_from(&chu).await.assert_redirect();
    app.get(&format!("/blast/{id}")).header("x-saola-client", "2").await.assert_json_count_at("data.replies", 0);

    // chủ chặn kẻ xấu: không xem, không trả lời được nữa
    app.post("/ban-be/bl_xau/chan").with_cookies_from(&chu).await.assert_redirect();
    app.get(&format!("/blast/{id}")).with_cookies_from(&ke_xau).header("accept", "text/html").await.assert_not_found();
    app.post(&format!("/blast/{id}/tra-loi")).with_cookies_from(&ke_xau).form([("content", "alo")]).await.assert_not_found();
    Ok(())
}
