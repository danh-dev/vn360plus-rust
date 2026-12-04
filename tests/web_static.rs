//! Trang tĩnh bằng view .sao gốc: giới thiệu, điều khoản, bảo mật, tải về, thông báo.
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

#[laravel::test]
async fn trang_tinh_hien_thi_cho_khach(app: Application) -> laravel::Result<()> {
    for (path, text) in [("/gioi-thieu", "Giới thiệu VN 360plus"), ("/dieu-khoan", "Điều khoản"), ("/chinh-sach-bao-mat", "bảo mật")] {
        let res = html(&app, path).await;
        res.assert_ok();
        assert!(plain(&res).contains(text), "{path}: {}", plain(&res).chars().take(1200).collect::<String>());
    }
    Ok(())
}

#[laravel::test]
async fn tai_ve_liet_ke_phan_mem_va_nhan_dien_he_dieu_hanh(app: Application) -> laravel::Result<()> {
    let res = html(&app, "/tai-ve").await;
    res.assert_ok();
    let p = plain(&res);
    assert!(p.contains("Buzz! Messenger") && p.contains("Retro Browser"));
    // chưa đồng bộ bộ cài: chỉ có liên kết GitHub
    assert!(p.contains("Tải trên GitHub"));

    // trang chi tiết: máy Mac xếp macOS lên đầu và đánh dấu "Máy của bạn"
    let mac = app.get("/tai-ve/buzz-messenger").header("accept", "text/html").header("user-agent", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)").await;
    mac.assert_ok();
    assert!(plain(&mac).contains("Máy của bạn"));
    let env = app.get("/tai-ve/buzz-messenger").header("x-saola-client", "2").header("user-agent", "Mozilla/5.0 (Windows NT 10.0)").await;
    env.assert_json_path("view", "web.modules.home.download-app").assert_json_path("data.item.platforms.0.os", "windows");
    // điện thoại: không nhận ra hệ điều hành → không có nền tảng "hiện tại"
    let phone = app.get("/tai-ve/buzz-messenger").header("x-saola-client", "2").header("user-agent", "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0)").await;
    phone.assert_json_path("data.item.platforms.0.current", false);
    app.get("/tai-ve/khong-co").header("accept", "text/html").await.assert_not_found();
    Ok(())
}

#[laravel::test]
async fn thong_bao_chi_cho_thanh_vien_va_to_muc_moi_mot_lan(app: Application) -> laravel::Result<()> {
    app.get("/thong-bao").header("accept", "application/json").await.assert_unauthorized();

    let chu = register(&app, "tb_chu").await;
    let khach = register(&app, "tb_khach").await;
    // khách ghi lưu bút vào blog của chủ → chủ có một thông báo mới
    app.post("/tb_chu/guestbook").with_cookies_from(&khach).form([("content", "Ghé thăm <i>nhà</i> bạn")]).await.assert_redirect();

    let lan1 = app.get("/thong-bao").with_cookies_from(&chu).header("x-saola-client", "2").await;
    lan1.assert_json_path("view", "web.modules.home.notices").assert_json_count_at("data.notices", 1).assert_json_path("data.notices.0.new", true).assert_json_path("data.notices.0.action", "ghi vào sổ lưu bút");
    let trang = html(&app, "/thong-bao").with_cookies_from(&chu).await;
    let p = plain(&trang);
    assert!(p.contains("Ghé thăm") && !p.contains("<i>nhà</i>"), "{p}");
    // xem rồi thì mục không còn "mới"
    let lan3 = app.get("/thong-bao").with_cookies_from(&chu).header("x-saola-client", "2").await;
    lan3.assert_json_path("data.notices.0.new", false);
    Ok(())
}
