use laravel::prelude::*;

use crate::http::saola;

pub fn routes(route: &mut Router) {
    route.get("/_saola/context/{context}", saola::context_state);
    // địa chỉ cũ /u/ten-blog/... (bản PHP vẫn giữ) chuyển vĩnh viễn sang /ten-blog/...
    route.get("/u/{*path}", legacy_u);
    route.get("/manifest.webmanifest", crate::modules::system::pwa::manifest);
    route.get("/robots.txt", crate::modules::system::seo::robots);
    route.get("/sitemap.xml", crate::modules::system::seo::sitemap);
    route.get("/sw.js", crate::modules::system::pwa::service_worker);
    // Tệp ở gốc `public/` trùng dạng `/{username}`: route thắng tệp tĩnh, nên phải khai tên từng tệp.
    for file in ["favicon.ico", "favicon.svg", "apple-touch-icon.png", "install.sh", "install.ps1"] {
        route.get(&format!("/{file}"), move || async move { laravel::http::File::new(format!("public/{file}")) });
    }

    route.fallback(async || laravel::abort(404));
}

/// `permanent_redirect` của framework bỏ query string; liên kết cũ như `/u/ten/album?album=x` cần giữ nó.
async fn legacy_u(request: Request) -> Response {
    let rest = request.uri().path_and_query().map_or("", |pq| pq.as_str()).strip_prefix("/u").unwrap_or("");
    // bỏ hết `/` đầu: `/u//evil.com` không được thành `//evil.com` (chuyển sang miền khác)
    Redirect::to(format!("/{}", rest.trim_start_matches(['/', '\\']))).permanent().into_response()
}
