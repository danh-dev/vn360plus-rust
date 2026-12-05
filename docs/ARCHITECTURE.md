# Kiến trúc nhiều context

Một ứng dụng, nhiều loại client: `web` (HTML + SPA), `api` (JSON + token, cho Buzz!/Messenger/app di động), `admin` (khu quản trị), và sau này `mobile`.
Context khai báo ở `src/app.rs` (`ContextSpec`); mỗi module đăng ký route cho từng context bằng `if ctx.is("web" | "api" | "admin")`.

## Ba tầng

| Tầng | Nằm ở | Làm gì | Không được làm |
|---|---|---|---|
| Trình bày (theo context) | `web_handlers.rs`, `handlers.rs` (API), `*_web.rs`, `admin/*.rs`, view `.sao` | đọc input, kiểm quyền, gọi service, định dạng kết quả (HTML, JSON, redirect) | chạm DB, chứa luật nghiệp vụ |
| Service (dùng chung) | `*_service.rs`, `service.rs`, `groups.rs`, `reviews.rs`, `modules/system/*` | luật nghiệp vụ, kiểm tra dữ liệu, truy cập DB, giao dịch | biết context nào đang gọi, trả HTML |
| Model / DTO | `models.rs`, `src/models/` | kiểu dữ liệu, ánh xạ bảng | — |

Ví dụ Góp ý: `community/feedback_service.rs` giữ luật (loại hợp lệ, email, độ dài, lưu); `feedback.rs` có hai handler mỏng — `store` (form web `/lien-he`) và `api_store` (`POST /api/community/feedback`); admin đổi trạng thái qua `feedback_service::set_status`.
Cấu hình email: `system/mail.rs` giữ nhóm cài đặt, chế độ gửi, gửi thư thử; `admin/mail.rs` chỉ là handler của nút "Gửi thư thử".

## Trang của module (router client)

Mỗi module khai báo trang của mình ở `PAGES` (`src/modules/<module>/mod.rs`): tên route → view `.sao`, kèm `.auth()` (khách vào bằng SPA bị chuyển tới /dang-nhap) hoặc `.guest()`. `src/http/saola.rs` chỉ gộp các bảng này thành bảng route của client, không giữ danh sách riêng. Thêm trang = thêm route + một dòng `Page` trong chính module đó. `tests/welcome.rs` (`bang_trang_cua_module_khop_route_va_view`) kiểm mỗi `Page` trỏ tới route có thật, view đã biên dịch (JS + Jinja) và cờ `.auth()` khớp middleware thật; `tests/ssr_pages.rs` kiểm mọi trang được server render.

## Thêm một context mới (ví dụ `mobile`)

1. Khai báo `ContextSpec::new("mobile")` với tiền tố và đích (`ContextTarget::Api` nếu app native gọi JSON; `WebHydrate` nếu là WebView/SPA).
2. Ở mỗi module cần dùng, thêm nhánh `if ctx.is("mobile") { … }` với handler mỏng gọi **service có sẵn** (trang SPA thì thêm `Page` vào `PAGES` của module).
3. Native dùng JSON: thường tái dùng luôn context `api` (token Sanctum, ability); chỉ thêm endpoint cho tính năng API chưa phủ.
4. Dùng WebView/SPA: thêm theme và view `.sao` cho context đó (`resources/saola/mobile/…`), service giữ nguyên.

Không viết lại luật nghiệp vụ. Nếu thấy mình cần sao chép một đoạn từ handler web sang handler mobile, đoạn đó thuộc về service.

## Cổng kiểm tra

`tests/architecture.rs` quét `src/modules/`: tệp trình bày mà gọi `db::table(`, `db::query!`, `::query()` … trực tiếp thì test đỏ.
Ngoại lệ có chủ đích (lớp đọc-ghi riêng của khu quản trị, danh sách động theo bảng): `admin/resource.rs`, `admin/language.rs`, `admin/media.rs`. Mỗi ngoại lệ mới phải ghi lý do ở `ADMIN_DATA_LAYER`.

## Còn nợ

- `admin/resource.rs` vẫn chứa SQL của danh sách/thùng rác cho bài viết, bình luận, báo cáo, người dùng (đọc-ghi quản trị); tách dần nếu mobile cần các thao tác quản trị.
- Một số service nhận `origin` rồi trả DTO có URL tuyệt đối; nên để lớp trình bày dựng URL.

## Khóa chính uuid (04/12/2026)
- Mọi bảng nghiệp vụ dùng `uuid` v7 làm khóa chính (sinh theo thời gian, sắp xếp được); khóa ngoại cũng là `uuid`. Service tự sinh `laravel::str::uuid7()` khi chèn; migration `…_default_uuid_v7_ids` thêm hàm `uuid_v7()` làm giá trị mặc định cho câu INSERT không đặt `id`.
- Ngoại lệ có chủ đích: `personal_access_tokens.id` (token API dạng `id|bí-mật`), `sessions.id`, `saola_*` (thư viện), bảng `jobs/cache`.
- URL bài viết: `/{username}/blog/{slug}`, slug duy nhất trong blog (trùng tiêu đề → `-2`, `-3`…). Sửa bài giữ slug; chỉ đổi khi người viết bật «Sửa đường dẫn» (trường `slug`). Slug cũ lưu ở `post_slug_redirects`; slug cũ và URL `{id}-{slug}` của bản trước (`{uuid}-…`, số `1001-…` → `Uuid::from_u128`) đều 301 về URL chuẩn, giữ query.
- `saola-permission`/`saola-kit` 0.2.0 dùng uuid cho vai trò, quyền và `tokenable_id`; app đặt `SubjectKeyType::Uuid`.
