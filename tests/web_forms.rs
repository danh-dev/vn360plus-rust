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
