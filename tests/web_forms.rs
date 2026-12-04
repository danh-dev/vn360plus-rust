//! Form web theo cách của Laravel Rust: validate hỏng → redirect lại kèm lỗi + dữ liệu cũ trong session; trang đọc chúng (qua `saola::with_shared`)
//! thành `formErrors` / `old*` của view .sao gốc. Kiểm hành vi người dùng thấy, không kiểm cấu trúc nội bộ.
use laravel::testing::prelude::*;

#[laravel::test]
async fn dang_nhap_sai_quay_lai_form_voi_loi_va_giu_ten_dang_nhap(app: Application) -> laravel::Result<()> {
    // đăng ký tài khoản để có người dùng thật
    app.post("/dang-ky")
        .form([("username", "mai_linh"), ("email", "mai_linh@example.com"), ("password", "secret123"), ("display_name", "Mai Linh")])
        .await
        .assert_redirect_to("/mai_linh");

    // mật khẩu sai: quay lại trang đăng nhập (kèm session lỗi)
    let bad = app
        .post("/dang-nhap")
        .header("referer", "http://localhost/dang-nhap")
        .form([("login", "mai_linh"), ("password", "sai-mat-khau")])
        .await;
    bad.assert_redirect();

    // trang đăng nhập hiện lỗi và giữ lại tên đăng nhập đã gõ (không giữ mật khẩu)
    let page = app.get("/dang-nhap").with_cookies_from(&bad).header("accept", "text/html").await;
    page.assert_ok()
        .assert_see("y360-alert-error")
        .assert_see("value=\"mai_linh\"")
        .assert_dont_see("sai-mat-khau");

    // lần tải kế tiếp lỗi đã biến mất (flash một lần)
    app.get("/dang-nhap").with_cookies_from(&page).header("accept", "text/html").await.assert_dont_see("y360-alert-error");
    Ok(())
}

/// Form đăng ký của view gốc gửi `name` (họ tên) và `password_confirmation`: họ tên phải thành tên hiển thị, nhập lại sai mật khẩu bị chặn, ô đã nhập được giữ lại.
#[laravel::test]
async fn dang_ky_form_goc_luu_ho_ten_va_kiem_tra_nhap_lai_mat_khau(app: Application) -> laravel::Result<()> {
    let sai = app
        .post("/dang-ky")
        .form([("name", "Người Thử"), ("username", "dk_nguoi"), ("email", "dk_nguoi@example.com"), ("password", "secret1234"), ("password_confirmation", "khac-hoan-toan")])
        .await;
    sai.assert_redirect();
    let lai = app.get("/dang-ky").with_cookies_from(&sai).header("accept", "text/html").await;
    let html = lai.text();
    assert!(html.contains("Mật khẩu nhập lại không khớp.") && html.contains("value=\"Người Thử\"") && html.contains("value=\"dk_nguoi\""), "{}", html.chars().take(800).collect::<String>());
    assert!(!laravel::db::table("users").filter(laravel::db::col("username").eq("dk_nguoi")).exists().await?);

    // mật khẩu quá ngắn (view yêu cầu ≥ 8)
    app.post("/dang-ky").form([("name", "X"), ("username", "dk_ngan"), ("email", "dk_ngan@example.com"), ("password", "1234567"), ("password_confirmation", "1234567")]).await.assert_redirect();
    assert!(!laravel::db::table("users").filter(laravel::db::col("username").eq("dk_ngan")).exists().await?);

    let ok = app
        .post("/dang-ky")
        .form([("name", "Người Thử"), ("username", "dk_nguoi"), ("email", "dk_nguoi@example.com"), ("password", "secret1234"), ("password_confirmation", "secret1234")])
        .await;
    ok.assert_redirect_to("/dk_nguoi");
    let env = app.get("/").with_cookies_from(&ok).header("x-saola-client", "2").await;
    assert_eq!(env.json()["data"]["authUser"]["display_name"], "Người Thử");
    Ok(())
}
