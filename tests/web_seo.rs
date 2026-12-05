//! `/robots.txt` và `/sitemap.xml`: sitemap chỉ có bài công khai, robots trỏ tới sitemap và chặn khu riêng tư.
use laravel::testing::prelude::*;

#[laravel::test]
async fn robots_va_sitemap_chi_lo_bai_cong_khai(app: Application) -> laravel::Result<()> {
    let res = app.post("/dang-ky").form([("username", "sm_chu"), ("email", "sm_chu@example.com"), ("password", "secret123"), ("display_name", "sm_chu")]).await;
    res.assert_redirect();
    for (title, visibility) in [("Bai cong khai", "public"), ("Bai rieng tu", "private"), ("Bai ban be", "friends")] {
        app.post("/viet-bai")
            .with_cookies_from(&res)
            .form([("title", title), ("content_html", "<p>x</p>"), ("tags", ""), ("visibility", visibility), ("allow_comments", "1")])
            .await
            .assert_redirect();
    }

    let robots = app.get("/robots.txt").await;
    robots.assert_ok();
    assert!(robots.header("content-type").unwrap().starts_with("text/plain"));
    let t = robots.text();
    assert!(t.contains("Sitemap: http://localhost/sitemap.xml") && t.contains("Disallow: /admin") && t.contains("Disallow: /tin-nhan"), "{t}");

    let map = app.get("/sitemap.xml").await;
    map.assert_ok();
    assert!(map.header("content-type").unwrap().starts_with("application/xml"));
    let xml = map.text();
    assert!(xml.contains("<urlset") && xml.contains("<loc>http://localhost/</loc>"), "{xml}");
    assert_eq!(xml.matches("/sm_chu/blog/").count(), 1, "{xml}");
    assert!(xml.contains("<lastmod>"), "{xml}");
    Ok(())
}
