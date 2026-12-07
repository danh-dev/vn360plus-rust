# vn360plus-rust: kế hoạch port vn360plus sang Laravel Rust

Ngày 02/12/2026. Nguồn: `../vn360plus` (Laravel 13 + Saola). Thay lamson.ai làm dự án đầu tiên chuyển sang Rust, vì nhỏ hơn nhiều. Kế hoạch cho các thư viện `rust-*` nằm ở [`saola-ecosystem/docs/RUST_LIBRARIES_PLAN_2026-12-02.md`](../../docs/RUST_LIBRARIES_PLAN_2026-12-02.md); file này chỉ nói về dự án.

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

Phiên, cache và hàng đợi tách theo runtime. Các job PHP được xử lý hết bằng worker PHP trước khi bàn giao. Người dùng đăng nhập web lại một lần khi chuyển sang Rust. Việc giữ token Buzz! được kiểm thử riêng với dữ liệu Sanctum cũ.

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

Chiến lược **strangler**: chuyển route theo nhóm nghiệp vụ và giữ một bên ghi có thẩm quyền cho từng nhóm tại mỗi thời điểm. PHP và Rust dùng database riêng trên PostgreSQL, mỗi bên có session, cache, queue và sổ migration riêng. Trước khi chuyển route ghi, diễn tập nạp dữ liệu vào Rust và đối chiếu với PHP. Xem [ranh giới dữ liệu và bản đồ nhập](SCHEMA_NORMALIZATION_NOTES.md#6-ranh-giới-dữ-liệu-khi-chạy-song-song).

- **G0 – chuẩn bị**: dựng khung tay (đã xong 02/12, mục 9); đọc docs views/container/routing/packages/queues; chạy thử `laravel migrate` trên Postgres; xác minh những điểm chưa chắc: token Sanctum, transport SMTP, i18n, đăng ký hàm/filter Jinja. Dựng proxy dự phòng và môi trường song song (cổng ≥ 8020, theo quy ước nhánh riêng).
- **G1 – lát cắt API, không cần compiler**: module **Chat** (497 dòng): đăng nhập token, bạn bè, tin nhắn, BUZZ, đã đọc, Reverb. Lý do chọn đầu tiên: chỉ JSON, đã có đặc tả, có app Buzz! thật để thử, và kiểm chứng DB, auth, broadcast, test của Laravel Rust mà chưa đụng `.sao`. Cần: `saola-kit` tối thiểu (context, envelope, repository, Mask).
- **G2 – danh tính**: Auth, User, Profile, `saola-permission`, Google login, ảnh tải lên (`Images`). Phiên web do runtime đang giữ route đăng nhập quản lý. Khi đổi runtime, mở phiên mới.
- **G3 – giao diện công khai**: Blog, BlogPortal (5,1k, lớn nhất: portal 5 mẫu, theme, `CssAstSanitizer`, BlockEditor JSON AST), Comments, Visitors, Reviews. Theo mô hình Saola riêng nên **không còn phụ thuộc emitter Jinja/Blade**: dùng output JS của compiler hiện có (PHP, lúc build) và SSR sidecar Node cho SEO blog công khai. Phụ thuộc mới: server SSR Node + entry SSR (client/builder).
- **G4 – xã hội**: Friends, Groups, Blast, Lists, Home, Downloads, PWA, admin settings (`saola-admin` Settings tối thiểu).
- **G5 – cắt chuyển**: đối chiếu luồng đọc trên dữ liệu đã nạp, dừng ghi PHP theo nhóm, chạy lần đồng bộ cuối và đổi tuyến ghi sang Rust. Bản PHP chỉ đọc sau khi bàn giao. Nếu Rust đã ghi dữ liệu mới, muốn quay về PHP phải đối soát và chuyển lại các ghi đó trước khi mở lại quyền ghi.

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

## 10. Trạng thái triển khai ngày 03/12/2026

- **G1**: API chat cho Buzz! đã có đăng nhập và thu hồi token theo thiết bị, danh sách bạn, tin nhắn, BUZZ, âm thanh, ảnh, đã đọc và ký kênh riêng. Kiểm thử trên PostgreSQL xác nhận các hợp đồng này qua HTTP. Việc kết nối WebSocket thật với Buzz! và đối chiếu đầy đủ với PHP vẫn thuộc cổng tích hợp.
- **G2**: API danh tính, hồ sơ, trạng thái online, bạn bè và quyền đã được ghép vào ứng dụng; **đã hoàn thành thêm phiên web** (`/dang-nhap`, `/dang-ky`, `/dang-xuat`, `/cai-dat/mat-khau`) và **Google OAuth 2.0** (`/auth/google`, `/auth/google/callback`, `/dang-ky-google`) ghi vào `user_identities` (kiểm state constant-time, không tự động nối tài khoản chưa xác minh email). Migration 000007 bổ sung danh sách yêu thích, lời chứng thực và lượt ghé thăm. Danh sách và lời chứng thực ghi theo khóa duy nhất. Lượt ghé được giới hạn một lần mỗi cặp người dùng trong 10 phút tại PostgreSQL.
- **G3–G4**: đã gỡ bỏ skeleton Inertia/React và thay bằng vỏ MiniJinja Saola (`app.html`, `window.APP_CONFIGS`, `#saola-initial-envelope`, `/_saola/context/{context}`) nối `@saolabs/client` (`resources/js/app.ts`) với `PageResponse` (`saola::render`). Toàn bộ 9 bounded context backend đã hoàn thiện (`000001`–`000015`): cụm **`blog`** (cả `Blog` và `BlogPortal` với `CssAstSanitizer` `@scope`, `/{username}/theme.css`, 5 preset + hoàn tác, tối đa 10 `custom_rich` module, `favorite_blogs`, `blog_daily_stats`, `blog_reports`, khởi tạo blog lười khi vào `/{username}`), **`media`** (`media_albums`, `media_assets`, `media_comments`), **`blast`** (`blasts`, `blast_replies`) và **`community`** (`interest_groups`, `group_members`, `group_topics`, `group_replies`, `reviews`, `community_picks`, trang chủ cộng đồng & tìm kiếm). Lớp giao diện Saola SPA (`resources/js/views/*` + `resources/css/app.css`, 19 view) và tuyến lai HTML/JSON đã nối cho trang chủ/cộng đồng (`/`, `/cong-dong`, `/tim-kiem`), đăng nhập/đăng ký (`/dang-nhap`, `/dang-ky`, `/dang-ky-google`), trang thành viên (`/viet-bai`, `/cai-dat`, `/cai-dat-blog`, `/ban-be`), Portal 360° (`/{username}`), bài viết (`/{username}/blog*`, gồm bình luận), lưu bút (`/{username}/guestbook`), album ảnh (`/{username}/album*`), nhóm sở thích (`/nhom*`) và đánh giá (`/danh-gia`). Phần quản trị (`/api/admin/{settings,roles,permissions,subjects/*,blog-reports,community-picks}`) bảo vệ bởi `SanctumGuard`, `api` ability và `saola-permission`. Giao diện quản trị, trình soạn thảo BlockEditor đầy đủ, compiler `.sao` và SSR sidecar còn ở giai đoạn hoàn thiện tiếp theo.
- **G5**: lược đồ Rust hiện đã chuẩn hóa và khác lược đồ PHP. Bản đồ nhập đã được ghi trong ghi chú chuẩn hóa. Cần chạy đối chiếu trên hai database riêng trước khi bàn giao lưu lượng ghi. Các migration mới đã được chạy qua fixture PostgreSQL riêng khi test. DB phát triển và production cần một lượt triển khai riêng.

Cargo ghim Laravel Rust 0.1.4. Checkout ứng dụng cần các repo `saola-kit`, `saola-permission` và `saola-admin` cùng cấp để giải quyết các path dependency. Workflow CI từ skeleton hiện chỉ checkout repo ứng dụng. Khi phát hành cần checkout đủ các repo cùng phiên bản hoặc chuyển sang git dependency ghim commit.

### SMTP trên staging

Từ 04/12, mailer mặc định là `saola` (saola-kit `use_runtime_mailer`): Admin → Thiết lập → Hệ thống → «Cấu hình email» chọn `.env` / SMTP / Log, mỗi lần gửi đọc lại cấu hình nên đổi có hiệu lực ngay (cả queue worker). Mật khẩu SMTP là trường `secret` của saola-admin (mã hoá bằng APP_KEY, không trả về trình duyệt). Cấu hình SMTP sai → rơi về Log (chưa có hook validate ở update chung). Phần bên dưới là chế độ `.env`. Lưu ý: `saola-admin`/`saola-kit` đang dùng `[patch.crates-io]` đường dẫn, cần phát hành bản mới rồi gỡ patch.

`vn360plus-rust` đã bật feature `smtp` của `saola-kit`. Cấu hình mẫu giữ
`MAIL_MAILER=log` cho môi trường phát triển. Trên staging, đặt `MAIL_MAILER=smtp`,
`MAIL_HOST` và `MAIL_FROM_ADDRESS`. Chọn `MAIL_SCHEME=smtp` với cổng 587 cho
STARTTLS hoặc `MAIL_SCHEME=smtps` với cổng 465 cho TLS trực tiếp, theo cấu hình
relay. Cấp `MAIL_USERNAME` và `MAIL_PASSWORD` qua hệ thống quản lý bí mật của
môi trường nếu relay yêu cầu xác thực.

Từ thư mục chạy ứng dụng trên staging, gửi một thư đến hộp thư kiểm thử đã chỉ định:

```sh
./vn360plus mail:smoke qa@example.test
```

Thay `qa@example.test` bằng địa chỉ kiểm thử của môi trường. Lệnh trả mã lỗi
nếu mailer mặc định chưa là SMTP hoặc relay từ chối. Khi relay chấp nhận, kiểm
tra thư thực tế trong hộp thư để xác nhận bàn giao đầu cuối.

## 11. Rà soát 07/12/2026 và hướng tiếp

**Hiện trạng:** route web/API phủ đủ chức năng của bản PHP (đối chiếu từng URI), 44 nhóm test xanh, mọi trang công khai và của thành viên được server render đủ (`ssr_pages` nay kiểm `data-server-rendered="true"` cho cả trang thành viên). Từ đây việc chính không còn là port mà là sửa những chỗ bản Rust vẫn chép cách làm của PHP.

**Đã làm: chat web thời gian thực.** Trước đây trang `/tin-nhan` hỏi tin mỗi 3 giây và badge chưa đọc hỏi mỗi 30 giây, dù server đã phát `message.sent` qua Reverb cho Buzz!.
- Server: sự kiện `messages.read` (`chat/events.rs`) phát cho cả người gửi lẫn người xem khi có tin vừa được đánh dấu đã xem. `socket_config()` dùng chung cho `/api/chat/me` và dữ liệu dùng chung `realtime` (khoá công khai, không có secret; vắng khi không phát qua Reverb). Phiên web ký kênh ở `POST /tin-nhan/du-lieu/socket`, vì `/broadcasting/auth` chỉ nhận token Buzz!.
- Client: `services/Realtime.ts` mở một kết nối Echo (`laravel-echo` + `pusher-js`, nạp động nên khách không phải tải) cho mỗi tab đã đăng nhập, theo `App.Auth`. `ChatPage` nhận tin, BUZZ và «Đã xem» tức thì; quay lại tab thì đánh dấu đã xem. Badge cập nhật theo sự kiện. Socket đứt thì hỏi định kỳ như cũ, nối lại thì lấy bù phần đã lỡ.
- Đã kiểm bằng trình duyệt với Reverb thật: tin đến không phát sinh lượt hỏi định kỳ, «Đã xem» hiện ngay, tin gửi từ thiết bị khác đồng bộ về tab, tắt Reverb rồi bật lại thì badge được lấy bù.
- Production không cần đổi gì: nginx đã chuyển `/app` sang Reverb (:8361) và `REVERB_HOST/PORT/SCHEME` là địa chỉ công khai.

**Đã làm: thông báo và thư thông báo** (module `notifications`, migration `2026_12_07_000001`).
- Bảng `notifications` ghi lúc sự việc xảy ra: lời mời/đồng ý kết bạn, bình luận bài, trả lời bình luận, bình luận ảnh, lưu bút, trả lời blast, lời giới thiệu chờ duyệt (liên kết `/{chủ}/profile#loi-gioi-thieu`), trả lời chủ đề nhóm (báo tác giả chủ đề). Module nguồn chỉ gọi `notifications::notify(Notice{..})`; lỗi ở đây chỉ ghi log, không làm hỏng việc chính. Không tự báo cho chính mình.
- Số chưa xem đẩy qua kênh `chat.{id}` (sự kiện `notifications.changed`), badge «Thông báo» ở thanh trên cập nhật tức thì; mở `/thong-bao` thì đánh dấu đã xem.
- Thư: ba nhóm `friends` / `comments` / `messages` trong `user_preferences.settings.notify_mail`, thiếu khoá = bật. Bật/tắt ở `/cai-dat#thong-bao`; mỗi thư có liên kết tắt nhóm có chữ ký (GET chỉ hỏi xác nhận để máy quét liên kết của hộp thư không tự tắt, POST mới tắt). Một chỗ dồn dập (nhiều bình luận vào cùng bài) chỉ gửi một thư mỗi 15 phút.
- Tin nhắn chưa đọc: mỗi tin dispatch job `MailUnreadMessages` debounce 3 phút theo cặp người gửi/người nhận (tối đa chờ 10 phút). Người nhận còn trực tuyến thì hẹn kiểm lại 3 phút; mỗi đợt chưa đọc chỉ một thư (`chat_messages.mailed_at`), đọc xong thì đợt sau được báo lại. Presence nay được giữ bằng nhịp 2 phút của badge (tab đang hiện), vì trang chat không còn hỏi định kỳ.
- Triển khai: chạy `migrate`; cần queue worker (thư đi qua hàng đợi `database`). Debounce dựa vào cache dùng chung (`CACHE_STORE=database` là đủ). Thông báo cũ trước ngày triển khai không được dựng lại.
- Lưu ý dev: cấu hình SMTP trong DB dev có mật khẩu không giải mã được bằng `APP_KEY` hiện tại, `SettingsStore` lặng lẽ thay bằng rỗng nên mọi thư báo «Set MAIL_USERNAME and MAIL_PASSWORD together». Nhập lại mật khẩu ở Admin → Hệ thống → Email.

**Đã làm: service không còn nhận `origin`.** 62 hàm (service, DTO, `audibles::find`, `full_avatar_url`…) bỏ tham số `origin: &str` và dựng URL bằng `laravel::url::to(path)`: trong request là scheme/host của request (qua proxy tin cậy), ngoài request (job, lệnh) là `APP_URL`. 17 handler hết cần `Request`. Chỉ robots/sitemap/RSS — handler — còn đọc `request.origin()`.

**Đã làm: view `.sao` theo bố cục script-first.** 41 view chuyển cơ học: `@await` (chỉ thị cấp view) ở trên, rồi `<script setup>` gồm `import` → khai báo (`@vars`/`@props`/`@states`) → hàm, rồi `<template>`, `<style>`. Đầu ra JS và Jinja của compiler so với trước chỉ khác dòng khoảng trắng (compiler giữ chỗ khai báo bằng khoảng trắng). Còn `layouts/base.sao`, `partials/head.sao` chỉ có template nên không cần script. View mới viết theo bố cục này.

**Đã làm: khu quản trị không còn ngoại lệ ở cổng kiến trúc.** `resource.rs` ghi qua service sẵn có (`ProfileService::update_account` thay đoạn đổi email/tên viết lại lần hai; `AuthService::set_password`, `AuthService::usernames`, `community::home::find_pick` — cũng dùng cho `create_pick`/`update_pick`). Các hàm bọc HTTP tách sang `resource_handlers.rs`, `language_handlers.rs`, `media_handlers.rs`; `ADMIN_DATA_LAYER` bị gỡ khỏi `tests/architecture.rs` (đã thử đột biến: thêm `db::table` vào một tệp handler admin thì cổng đỏ).

Mọi hướng tiếp đề ra trong lượt rà soát này đã xong.

Thông báo giao diện dùng toast (`app/services/Toast.ts`, cùng cách lamson): flash của server (`session.flash("status", …)` → `flashNotice`) đi qua phần tử ẩn `[data-flash]` trong `layouts/y360.sao`; nút sao chép, lỗi ảnh/trình soạn cũng gọi `toast()`. Tải trang có `#neo` (vd. `/cai-dat#thong-bao` sau khi lưu) nhảy thẳng tới neo: `:root { scroll-behavior: smooth }` của Bootstrap làm Router cuộn chậm từ đầu trang, trông như không cuộn.

`/cong-dong` có khối «Chào thành viên mới» ở đầu cột phải: 8 người đăng ký gần nhất (`community::home::new_members`), kèm ngày tham gia; trang chính chưa có.
