//! Hướng dẫn thiết kế blog: tài liệu Markdown thành HTML (không HTML thô, mỗi đoạn CSS có nút Sao chép) và tải về.
use laravel::testing::prelude::*;

#[laravel::test]
async fn huong_dan_css_hien_thi_va_tai_ve(app: Application) -> laravel::Result<()> {
    let trang = app.get("/huong-dan-css").header("accept", "text/html").await;
    trang.assert_ok();
    let t = trang.text();
    assert!(t.contains("data-server-rendered=\"true\""));
    // nội dung tài liệu đã thành HTML: tiêu đề, bảng, đoạn mã có nút sao chép, liên kết nội bộ
    assert!(t.contains("<h2") && t.contains("<table"), "{}", t.chars().take(1500).collect::<String>());
    assert!(t.contains("data-copy=\"#doan-1\"") && t.contains("id=\"doan-1\""));
    assert!(t.contains("href=\"/kho-giao-dien\""));

    // bản tải về là tệp .md nguyên văn
    let tai = app.get("/huong-dan-css/tai-ve").await;
    tai.assert_ok().assert_header("content-type", "text/markdown; charset=utf-8");
    assert!(tai.header("content-disposition").unwrap().contains("huong-dan-css-blog.md"));
    assert!(tai.text().starts_with('#'));

    let env = app.get("/huong-dan-css").header("x-saola-client", "2").await;
    env.assert_json_path("view", "web.modules.blog-portal.css-guide");
    let guide = env.json()["data"]["guideHtml"].as_str().unwrap().to_owned();
    assert!(guide.len() > 2000 && !guide.contains("<script"), "không để lọt HTML thô");
    Ok(())
}
