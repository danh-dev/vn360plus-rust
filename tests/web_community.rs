//! Cộng đồng bằng view .sao gốc: nhóm, chủ đề, trả lời, đánh giá, bạn bè. Kiểm HÀNH VI người dùng (form → service → redirect + flash →
//! trang hiện đúng nội dung), không kiểm cấu trúc nội bộ. Trang phải do server render (có marker hydrate) lẫn dựng lại được ở client (envelope JSON).
use laravel::testing::prelude::*;
use laravel::testing::{TestRequest, TestResponse};

async fn register(app: &Application, username: &str) -> TestResponse {
    let res = app
        .post("/dang-ky")
        .form([("username", username), ("email", &format!("{username}@example.com")), ("password", "secret123"), ("display_name", username)])
        .await;
    res.assert_redirect();
    res
}

/// Văn bản hiển thị: bỏ chú thích marker hydrate (`<!--s:o:…-->`) chen giữa chữ khi giá trị được in từ biểu thức.
fn plain(res: &TestResponse) -> String {
    let t = res.text();
    let mut out = String::with_capacity(t.len());
    let mut rest = t.as_str();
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

fn see(res: &TestResponse, text: &str) {
    assert!(plain(res).contains(text), "không thấy `{text}` trong trang:\n{}", plain(res).chars().take(3000).collect::<String>());
}

fn html(app: &Application, path: &str) -> TestRequest {
    app.get(path).header("accept", "text/html")
}

#[laravel::test]
async fn nhom_chu_de_tra_loi_qua_form_web(app: Application) -> laravel::Result<()> {
    let chu = register(&app, "chu_nhom").await;
    let khach = register(&app, "thanh_vien").await;

    // lập nhóm bằng form: redirect tới trang nhóm kèm thông báo, người lập là chủ nhóm
    let created = app.post("/nhom").with_cookies_from(&chu).form([("name", "Hội Nhiếp Ảnh"), ("description", "Chụp ảnh phim")]).await;
    let group_url = created.header("location").expect("redirect tới nhóm").to_owned();
    assert!(group_url.starts_with("/nhom/"), "{group_url}");

    let page = html(&app, &group_url).with_cookies_from(&created).await;
    see(&page, "1 thành viên");
    page.assert_ok()
        .assert_see("<!--s:v:")
        .assert_see("Hội Nhiếp Ảnh")
        .assert_see("Chụp ảnh phim")
        
        .assert_see("Đã lập nhóm.")
        .assert_dont_see("Vào nhóm</button>") // chủ nhóm đã ở trong nhóm
        .assert_see("Giải tán nhóm");
    // danh sách nhóm hiện nhóm và đếm thành viên
    let list = html(&app, "/nhom").await;
    list.assert_ok().assert_see("Hội Nhiếp Ảnh");
    see(&list, "1 thành viên · 0 chủ đề");

    // người lạ thấy nút vào nhóm, chưa thấy form đăng chủ đề
    html(&app, &group_url).with_cookies_from(&khach).await.assert_see("Vào nhóm").assert_dont_see("Đăng chủ đề mới");

    // vào nhóm (POST) → rồi mới đăng được chủ đề
    let joined = app.post(format!("{group_url}/tham-gia")).with_cookies_from(&khach).await;
    joined.assert_redirect_to(&group_url);
    html(&app, &group_url).with_cookies_from(&joined).await.assert_see("Đã vào nhóm.").assert_see("Đăng chủ đề mới").assert_see("Rời nhóm");

    // đăng chủ đề; nội dung được thoát HTML (không chạy script)
    let topic = app
        .post(format!("{group_url}/chu-de"))
        .with_cookies_from(&joined)
        .form([("title", "Ống kính 50mm"), ("content", "Dòng 1\n<script>alert(1)</script>")])
        .await;
    let topic_url = topic.header("location").expect("redirect tới chủ đề").to_owned();
    assert!(topic_url.contains("/chu-de/"), "{topic_url}");
    html(&app, &topic_url)
        .with_cookies_from(&topic)
        .await
        .assert_ok()
        .assert_see("Ống kính 50mm")
        .assert_see("&lt;script&gt;alert(1)&lt;/script&gt;")
        .assert_see("&lt;script&gt;")
        .assert_see("Đã đăng chủ đề.");
    // `assert_dont_see_html` so khớp markup thô (không giải mã thực thể): script người dùng gõ không được xuất hiện nguyên văn
    html(&app, &topic_url).with_cookies_from(&topic).await.assert_dont_see_html("<script>alert(1)</script>");

    // trả lời, rồi xóa trả lời bằng form DELETE (`_method`)
    let replied = app.post(format!("{topic_url}/tra-loi")).with_cookies_from(&topic).form([("content", "Tiêu cự vàng")]).await;
    replied.assert_redirect_to(&topic_url);
    let with_reply = html(&app, &topic_url).with_cookies_from(&replied).await;
    with_reply.assert_see("Tiêu cự vàng").assert_see("Xóa</button>");
    see(&with_reply, "Trả lời (1)");

    // sai dữ liệu: nội dung rỗng → quay lại form kèm lỗi, không tạo trả lời
    let bad = app.post(format!("{topic_url}/tra-loi")).with_cookies_from(&replied).header("referer", format!("http://localhost{topic_url}")).form([("content", "")]).await;
    bad.assert_redirect();
    let after_bad = html(&app, &topic_url).with_cookies_from(&bad).await;
    after_bad.assert_see("y360-alert-error");
    see(&after_bad, "Trả lời (1)");

    // người chủ xóa chủ đề của thành viên? (moderator) — thành viên tự xóa chủ đề của mình
    let id = topic_url.rsplit('/').next().unwrap();
    let deleted = app.post(format!("/nhom-chu-de/{id}")).with_cookies_from(&bad).header("referer", format!("http://localhost{group_url}")).form([("_method", "DELETE")]).await;
    deleted.assert_redirect();
    html(&app, &group_url).with_cookies_from(&deleted).await.assert_see("Đã xóa chủ đề.").assert_see("Chưa có chủ đề nào.");

    // giải tán nhóm
    let gone = app.post(&group_url).with_cookies_from(&created).form([("_method", "DELETE")]).await;
    gone.assert_redirect_to("/nhom");
    html(&app, "/nhom").with_cookies_from(&gone).await.assert_see("Đã giải tán nhóm.").assert_see("Chưa có nhóm nào.");
    Ok(())
}

#[laravel::test]
async fn danh_gia_qua_form_web_va_loc_theo_loai(app: Application) -> laravel::Result<()> {
    let tac_gia = register(&app, "nguoi_viet").await;

    let created = app
        .post("/danh-gia")
        .with_cookies_from(&tac_gia)
        .form([("kind", "book"), ("title", "Đất Rừng Phương Nam"), ("rating", "5"), ("content", "Rất hay\n<b>x</b>")])
        .await;
    created.assert_redirect_to("/danh-gia");

    let page = html(&app, "/danh-gia?loai=book").with_cookies_from(&created).await;
    page.assert_ok()
        .assert_see("<!--s:v:")
        .assert_see("Đất Rừng Phương Nam")
        .assert_see("★★★★★")
        .assert_see("nguoi_viet")
        .assert_see("&lt;b&gt;x&lt;/b&gt;")
        .assert_see("Đã đăng đánh giá.");
    // lọc theo loại khác thì không còn bài
    html(&app, "/danh-gia?loai=movie").await.assert_see("Chưa có bài đánh giá nào.");

    // sai dữ liệu (thiếu tiêu đề) → quay lại form, không tạo thêm
    let bad = app.post("/danh-gia").with_cookies_from(&created).header("referer", "http://localhost/danh-gia").form([("kind", "book"), ("title", ""), ("rating", "3"), ("content", "x")]).await;
    bad.assert_redirect();
    html(&app, "/danh-gia").with_cookies_from(&bad).await.assert_see("y360-alert-error");

    // xóa bài của mình
    let id = app.get("/danh-gia").header("x-saola-client", "2").await.json()["data"]["reviews"][0]["id"].as_str().unwrap().to_owned();
    let deleted = app.post(format!("/danh-gia/{id}")).with_cookies_from(&bad).header("referer", "http://localhost/danh-gia").form([("_method", "DELETE")]).await;
    deleted.assert_redirect();
    html(&app, "/danh-gia").with_cookies_from(&deleted).await.assert_see("Đã xóa đánh giá.").assert_see("Chưa có bài đánh giá nào.");
    Ok(())
}

#[laravel::test]
async fn ban_be_chap_nhan_nhom_chan_qua_form_web(app: Application) -> laravel::Result<()> {
    let linh = register(&app, "linh").await;
    let nam = register(&app, "nam").await;
    // nút «Kết bạn» trên blog của linh: gửi lời mời rồi quay lại chính trang blog đó
    html(&app, "/linh").with_cookies_from(&nam).await.assert_see("action=\"/ban-be/linh\"");
    let sent = app.post("/ban-be/linh").with_cookies_from(&nam).header("referer", "http://localhost/linh").await;
    sent.assert_redirect_to("http://localhost/linh");
    html(&app, "/linh").with_cookies_from(&sent).await.assert_see("Đã gửi lời mời kết bạn tới linh!");
    // gửi lại không tạo lời mời thứ hai; tự kết bạn với mình bị từ chối
    app.post("/ban-be/linh").with_cookies_from(&nam).header("referer", "http://localhost/linh").await.assert_redirect();
    app.post("/ban-be/nam").with_cookies_from(&nam).header("referer", "http://localhost/nam").await.assert_redirect();
    app.post("/ban-be/khong_co_ai").with_cookies_from(&nam).await.assert_not_found();

    let inbox = html(&app, "/ban-be").with_cookies_from(&linh).await;
    inbox.assert_ok().assert_see("<!--s:v:").assert_see("Lời mời kết bạn nhận được").assert_see("nam");
    // id của lời mời nằm ở `friendship_id` (JSON dẹt: `id` là của thành viên)
    let req_id = app.get("/ban-be").with_cookies_from(&linh).header("x-saola-client", "2").await.json()["data"]["incoming"][0]["id"].as_str().unwrap().to_owned();

    let accepted = app.post(format!("/ban-be/{req_id}/chap-nhan")).with_cookies_from(&linh).header("referer", "http://localhost/ban-be").await;
    accepted.assert_redirect_to("http://localhost/ban-be");
    let friends = html(&app, "/ban-be").with_cookies_from(&accepted).await;
    friends.assert_see("Đã chấp nhận lời mời kết bạn.").assert_see("nam");
    see(&friends, "Danh sách bạn bè (1)");

    // xếp nhóm "Bạn thân"
    let circled = app.post("/ban-be/nam/nhom").with_cookies_from(&accepted).header("referer", "http://localhost/ban-be").form([("_method", "PUT"), ("circle", "close")]).await;
    circled.assert_redirect_to("http://localhost/ban-be");
    html(&app, "/ban-be").with_cookies_from(&circled).await.assert_see("Đã lưu nhóm bạn bè.").assert_see("value=\"close\" selected");

    // chặn rồi bỏ chặn
    let blocked = app.post("/ban-be/nam/chan").with_cookies_from(&circled).header("referer", "http://localhost/ban-be").await;
    blocked.assert_redirect_to("http://localhost/ban-be");
    let after_block = html(&app, "/ban-be").with_cookies_from(&blocked).await;
    after_block.assert_see("Đã chặn.");
    see(&after_block, "Sổ đen (1)");
    let unblocked = app.post("/ban-be/nam/chan").with_cookies_from(&blocked).header("referer", "http://localhost/ban-be").form([("_method", "DELETE")]).await;
    unblocked.assert_redirect_to("http://localhost/ban-be");
    html(&app, "/ban-be").with_cookies_from(&unblocked).await.assert_see("Đã bỏ chặn.").assert_see("Chưa chặn ai.");
    Ok(())
}

