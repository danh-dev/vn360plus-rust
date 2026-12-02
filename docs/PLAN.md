# vn360plus-rust: kế hoạch port vn360plus sang Laravel Rust

Ngày 02/12/2026. Nguồn: `../vn360plus` (Laravel 13 + Saola). Thay lamson.ai làm dự án đầu tiên chuyển sang Rust, vì nhỏ hơn nhiều. Kế hoạch cho các thư viện `rust-*` nằm ở [`saola-ecosystem/docs/RUST_LIBRARIES_PLAN_2026-12-02.md`](../docs/RUST_LIBRARIES_PLAN_2026-12-02.md); file này chỉ nói về dự án.

Nền: **Laravel Rust** (beta 0.x, Axum + Tokio, cần Rust ≥ 1.99; máy này có cargo 1.100.1. `laravel new --rust` có thật nhưng thuộc **Laravel CLI mới** (`curl -fsSL https://laravel.com/install.sh | sh`, đặt `laravel` ở `~/.laravel/bin`); máy này chỉ có installer PHP 5.25.3 (Herd) nên không có cờ `--rust`. Skeleton công khai ở `github.com/laravel/rust` (không phải `rust-skeleton`): đã clone nguyên bản vào đây, kèm `AGENTS.md`, `CLAUDE.md`, `.agents/skills/` (7 skill cho AI)). Chưa đọc docs views/container/routing/packages của Laravel Rust, phải đọc trước khi bắt tay (xem G0).

## 1. Hiện trạng vn360plus

- 13,3k dòng PHP, 14 module: BlogPortal 5,1k · Blog 1,3k · User 1,0k · Home 0,9k · Auth 0,6k · Friends 0,6k · Profile 0,6k · Chat 0,5k · Groups 0,4k · Blast 0,4k · Comments 0,3k · Lists 0,2k · Visitors 0,2k · Reviews 0,1k.
- 117 view `.sao`, 22 theme dựng sẵn (`themes/`), 25 migration, 43 test PHP, 31 dòng `routes/web.php`.
- PostgreSQL. **Session, cache, queue đều ở database** (không file, không Redis) → hai phía dùng chung được.
- Realtime: Laravel Reverb (kênh riêng `chat.{userId}`), token Sanctum cho app Buzz! Messenger (hợp đồng ở `docs/CHAT_API.md`).
- Ngoài framework: HTML sạch hoá (mews/purifier, 6 chỗ), `App\Support\Images` (5 MB, WebP, cạnh 1920), Google login, `CssAstSanitizer` (CSS sandbox cho theme), Downloads sync, PWA, gửi thư qua no-reply@saolabs.org.
- Dùng từ Saola (số `use`): `Core\Models\Model` 26, `System` 16, `ModuleService` 14, `ModuleServiceProvider` 14, `BaseRepository` 9, `Routing\Permission` 3, `Admin\Settings` (Registry/Store/Group), `Permission\{Role,HasRoles}`, `Masks\Mask`, `SPA`, `ViewContextManager`.
- Production: vn360plus.com trên máy gehihi, `npm run deploy`.

## 2. Hợp đồng phải giữ nguyên

1. **URL và hành vi trang** (`/{slug}`, `/blog`, `/guestbook`, `/tin-nhan`, `/tai-ve`…). Tên route có tiền tố context.
2. **API chat** theo `docs/CHAT_API.md`: JSON, `Authorization: Bearer`, token 90 ngày, `?before/?after`, `GET /api/chat/me` trả `socket: null` khi tắt socket. Buzz! Messenger không được đổi.
3. **Lược đồ Postgres hiện có** và dữ liệu. Token Sanctum đang lưu trong `personal_access_tokens`: Rust phải xác minh được token cũ (cần kiểm tra định dạng băm trong code Laravel Rust, nếu thiếu thì viết trong `saola-kit`).
4. **Phong bì JSON `{data,view?,auth?}`**, id/marker hydration, header `X-Saola-Language` → client Saola (JS) dùng nguyên.
5. Mật khẩu bcrypt trong `users` đăng nhập được.

Không bảo toàn được: session đang ở bảng `sessions` dạng PHP serialize, job đang nằm trong bảng `jobs` dạng PHP serialize. → Cắt chuyển khi hàng đợi rỗng; người dùng đăng nhập lại một lần (chấp nhận được, ghi trong thông báo cắt chuyển).

## 3. Ánh xạ Laravel → Laravel Rust

| vn360plus | Rust |
|---|---|
| Module + `ModuleServiceProvider` | `src/<module>/` + attribute đăng ký; `saola-kit` cung cấp lớp module/context |
| Model, `BaseRepository` | `#[model]` + trait repository (`saola-kit`) |
| Form Request | `#[laravel::input]` + `#[validate]` |
| Sanctum | token cá nhân (xác minh bảng cũ) |
| Gate/Policy, `Permission` | policy của Laravel Rust + `saola-permission` |
| Reverb + `ShouldBroadcast` | `reverb` feature + `#[event(broadcast(private = "chat.{id}"))]` |
| Queue database, cache database, session database | driver database có sẵn |
| Storage local + `Images` | `Storage` local + crate `image`/`webp` (code riêng app) |
| mews/purifier | crate `ammonia` |
| `CssAstSanitizer` | port sang Rust trong app (có test riêng) |
| Google login | social login có sẵn |
| `Http::` (2 chỗ) | HTTP client có sẵn |
| Mail | Mailable + SMTP/Resend (kiểm tra transport SMTP; tài liệu chỉ nêu Resend/SES) |
| `.sao` → Blade (SSR) | **giao thức Saola riêng**: `saola::render` (`saola-kit`, phong bì `{data,view?,auth?}`) + client Saola không đổi; SSR tuỳ chọn bằng sidecar Node (xem `docs/SAOLA_IR_SPEC_2026-12-02.md` §13). Không dùng Inertia |

## 4. Lộ trình

Chiến lược **strangler**: Rust đứng trước, route nào đã port tự xử lý, còn lại proxy về PHP; chung Postgres; session/cache chuyển sang kho dùng chung trước khi chạy song song. Mỗi giai đoạn kết thúc bằng kiểm thử so sánh với bản PHP.

- **G0 – chuẩn bị**: dựng khung tay (đã xong 02/12, mục 9); đọc docs views/container/routing/packages/queues; chạy thử `laravel migrate` trên Postgres; xác minh những điểm chưa chắc: token Sanctum, transport SMTP, i18n, đăng ký hàm/filter Jinja. Dựng proxy dự phòng và môi trường song song (cổng ≥ 8020, theo quy ước nhánh riêng).
- **G1 – lát cắt API, không cần compiler**: module **Chat** (497 dòng): đăng nhập token, bạn bè, tin nhắn, BUZZ, đã đọc, Reverb. Lý do chọn đầu tiên: chỉ JSON, đã có đặc tả, có app Buzz! thật để thử, và kiểm chứng DB, auth, broadcast, test của Laravel Rust mà chưa đụng `.sao`. Cần: `saola-kit` tối thiểu (context, envelope, repository, Mask).
- **G2 – danh tính**: Auth, User, Profile, `saola-permission`, Google login, ảnh tải lên (`Images`). Cần session Rust đọc/ghi chung được với PHP.
- **G3 – giao diện công khai**: Blog, BlogPortal (5,1k, lớn nhất: portal 5 mẫu, theme, `CssAstSanitizer`, BlockEditor JSON AST), Comments, Visitors, Reviews. Theo mô hình Saola riêng nên **không còn phụ thuộc emitter Jinja/Blade**: dùng output JS của compiler hiện có (PHP, lúc build) và SSR sidecar Node cho SEO blog công khai. Phụ thuộc mới: server SSR Node + entry SSR (client/builder).
- **G4 – xã hội**: Friends, Groups, Blast, Lists, Home, Downloads, PWA, admin settings (`saola-admin` Settings tối thiểu).
- **G5 – cắt chuyển**: chạy song song hai tuần với lưu lượng thật theo tỉ lệ, so đầu ra; cắt hẳn khi hàng đợi rỗng; giữ PHP ở chế độ chỉ-đọc một thời gian để rollback.

## 5. Kiểm thử

- **API chat**: một bộ hợp đồng test (HTTP) chạy được với cả bản PHP lẫn bản Rust.
- **HTML**: với mỗi trang, render từ bản PHP và bản Rust trên cùng dữ liệu rồi so (chuẩn hoá khoảng trắng).
- **E2E hydration**: dùng lại harness `npm run test:e2e` (Chromium thật) trỏ vào server Rust.
- Port dần 43 test PHP sang `#[laravel::test]` theo từng module; DB test riêng `vn360plus_testing`.

## 6. Triển khai

Binary Rust một tệp (+ `public/`, tài sản Vite) chạy trên máy gehihi sau nginx hiện có; `npm run deploy` đổi sang `cargo build --release` (build lạnh chậm, nên build ở máy dựng chứ không trên máy chạy). Giai đoạn song song: nginx định tuyến theo đường dẫn tới Rust hoặc PHP.

## 7. Rủi ro

- Laravel Rust còn beta, API đổi trước 1.0 → ghim phiên bản, mỗi lần nâng chạy lại bộ hợp đồng.
- SSR sidecar Node (giao thức và cách runtime sinh HTML trong Node chưa thiết kế) là đường găng của G3; G1–G2 không bị ảnh hưởng.
- Laravel Rust thiếu: i18n, token kiểu Sanctum (Buzz! cần token 90 ngày + abilities), transport SMTP (đang gửi qua no-reply@saolabs.org) → phải tự viết.
- BlogPortal (theme, CSS sandbox, JSON AST) nhiều logic nghiệp vụ, dễ lệch tinh vi.
- Mất phiên đăng nhập một lần khi cắt chuyển.
- Giới hạn đã biết của Laravel Rust: quên khai `mod` trong `lib.rs` thì tệp bị bỏ qua im lặng; build lạnh lâu.

## 8. Còn mở

1. Giữ hay bỏ Sanctum token cũ (bắt buộc đăng nhập lại Buzz!?).
2. Có tắt hẳn PHP sau cắt chuyển không, hay giữ làm công cụ (compiler PHP chỉ cần lúc đối chiếu).
3. Theme/portal mới có cần mở cho người dùng tự viết không, hay chỉ 22 theme dựng sẵn.

## 9. G0 đã làm (02/12/2026): cài Laravel Rust

Khung ở gốc repo này: `Cargo.toml` ghim `laravel-rust = "=0.1.4"` (crates.io, `default-features = false`, bật `minijinja` + `database-postgres`, **không bật `inertia`**), `[lib] name = "app"` (bắt buộc: framework tìm lệnh/listener/test trong crate `app`), `src/{main,lib,app,testing}.rs`, `src/routes/{web,api}.rs`, `tests/api.rs`, `.env.example`. `cargo build` 39 s lạnh, `cargo test` xanh (1 test), server chạy: `/` 200, `/api/ping` trả `{"data":{"pong":true}}`. Route `/up` (health) có trong skeleton chứ không có sẵn trong framework, nên 404 ở khung này.

Còn thiếu so với skeleton: `build.rs` + `database/migrations` (migration biên dịch vào binary), `config/`, model `User`, Vite/`package.json` (bỏ Inertia/React, dùng client Saola).

**Trả lời các câu hỏi G0 (đọc docs + mã 0.1.4):**
- **Jinja**: engine có sẵn là MiniJinja cho `.html`. Điểm mở rộng có thật: `with_views(|views, _| views.minijinja(|env| { env.add_filter(..); env.add_function(..); }))`, provider của package cũng gọi được (chạy trước, ứng dụng chạy sau cùng); `views.share(k, v)` cho biến toàn cục; `views.engine("ext", impl Engine)` cho đuôi tệp khác (vd `.sao` riêng); `views.namespace(..)` cho view từ package. → Helper Saola chạy được trong Jinja phía Rust. MiniJinja cũng là oracle Jinja thật cho `saola-compiler`.
- **Package**: `ServiceProvider` với `register(&self, app: &mut Registrar)` + `boot`, thêm được service, route, middleware, view, asset, migration, lệnh, config.
- **Hash**: bcrypt `$2y$` (khớp PHP); `check` đọc cả `$2a$/$2b$` → mật khẩu cũ đăng nhập được.
- **Token API**: không có Sanctum; có `RequestGuard` (đọc `Authorization: Bearer`, tự so băm SHA-256). Token Sanctum cũ (`personal_access_tokens`, băm SHA-256 của phần sau `|`) cài được thành guard riêng trong `saola-kit`.
- **SMTP**: **không có** (chỉ Resend/SES); phải viết transport (`lettre`) hoặc đổi Resend.
- **i18n**: không có trong docs; viết trong `saola-kit`.
- **Reverb/Broadcast**: có sẵn (`docs/broadcasting.md`, `websockets.md`).

**Rủi ro tên crate (cần bạn quyết):** trên crates.io `saola-kit` **đã là crate nội bộ của chính framework** (phụ thuộc của `laravel-rust`), và `saola-admin` là của người khác (n7olkachev). Hai repo cục bộ của ta trùng tên sẽ đụng khi dùng chung đồ thị phụ thuộc và không thể phát hành. `compiler`, `permission`, `llm`, `office` còn trống.

**Đã chốt (02/12):** crate thư viện đặt `saola-*` (repo giữ `laravel-rust-*`), xem `docs/RUST_LIBRARIES_PLAN` §15.

**Đính chính (02/12, sau khi bạn nhắc):** lần đầu tôi dựng khung tay vì tìm nhầm tên repo skeleton. Nay đã thay bằng skeleton thật `laravel/rust` (tương đương `laravel new --rust`: Cargo.toml dùng `laravel-rust = "0.1"`, `build.rs`, migration users/jobs, `.agents/skills/*`, `AGENTS.md`, `CLAUDE.md`, Vite/React/Inertia). Chưa chạy `npm install` (Inertia/React sẽ được thay bằng client Saola ở G3, nên `inertia-frontend` skill và `HandleInertiaRequests` là phần phải bỏ/viết lại). Không chạy `install.sh` của Laravel CLI vì là script tải từ mạng; chờ bạn đồng ý.

**Cài đủ (02/12):** Laravel CLI 0.3.0 ở `~/.laravel/bin` (bị installer Herd che trong PATH hiện tại: `source ~/.config/laravel-cli/env.sh` hoặc mở terminal mới, rồi đặt `~/.laravel/bin` lên trước Herd); `npm install` xong (2 lỗ hổng mức cao do `npm audit`, chưa xử lý). `laravel list` chạy được trong dự án.

**Cài lại đúng tài liệu (02/12):** xóa bản dựng trước, chạy `laravel new vn360plus --rust` (Laravel CLI 0.3.0) rồi chép nguyên kết quả vào repo, giữ `docs/`. Không chỉnh tay gì; `.env` giữ mặc định (`DATABASE_URL=…/laravel`, `APP_NAME=Laravel`), đổi sang `vn360plus` khi dựng Postgres.

**Postgres cho G0 (02/12):** dùng `saolabs-postgres` chung (127.0.0.1:5433). Role `vn360plus` + DB `vn360plus` là dev DB của bản PHP (đã có lược đồ đầy đủ) nên Rust KHÔNG dùng; Rust có role `vn360plus_rust` (createdb, vì test tạo DB tạm) và hai DB `vn360plus_rust`, `vn360plus_rust_testing`. Mật khẩu chỉ nằm ở `.env`/`.env.testing` (gitignore). `laravel migrate` chạy 3 migration (users, cache, jobs); `cargo test` xanh 2/2. Khi tới strangler (chạy chung DB với PHP) sẽ cần quyết định riêng về bảng `migrations`/`users`.
