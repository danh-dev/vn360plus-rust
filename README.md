<p align="center">
  <a href="https://crates.io/crates/laravel-rust"><img src="https://cdn.simpleicons.org/laravel" alt="Laravel" height="56"></a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://www.rust-lang.org"><img src="https://cdn.simpleicons.org/rust/000000/ffffff" alt="Rust" height="56"></a>
  &nbsp;&nbsp;&nbsp;
  <a href="https://saola.saolabs.org"><img src="resources/saola/web/assets/brand/saola-mark.svg" alt="Saola" height="56"></a>
</p>

<p align="center">
  <b>Laravel</b> · <b>Rust</b> · <b>Saola</b><br>
  Viết bằng <a href="https://crates.io/crates/laravel-rust">Laravel for Rust</a> — trải nghiệm Laravel trên tốc độ và độ an toàn của <a href="https://www.rust-lang.org">Rust</a> —
  giao diện dựng bằng <a href="https://saola.saolabs.org">Saola</a>: một nguồn <code>.sao</code> chạy cả SSR lẫn SPA.
</p>

# VN360Plus — Nền tảng Blog Cá nhân & Mạng xã hội 360° Plus

Ứng dụng web blog cá nhân và mạng xã hội mang trọn vẹn trải nghiệm **Yahoo! 360° / Yahoo! 360° Plus**, được xây dựng bằng **Laravel for Rust (`laravel-rust`)** kết hợp **Hệ sinh thái Saola** — biên dịch giao diện một nguồn `.sao` sang **MiniJinja (SSR)** và **Claim DOM Hydration SPA**, vận hành trên kiến trúc **đa context (`web`, `admin`, `api`)** trong một binary Rust hiệu năng cao.

---

## Trải nghiệm Yahoo! 360° & 360° Plus

- **Cổng thông tin đa cột & Kéo thả Bố trí (`PortalLayoutEditor`)**: 5 cấu trúc 2–3 cột linh hoạt lưu trong `layout_schema` JSONB kèm lịch sử hoàn tác (`layout_revisions`), kéo thả trực tiếp các module, ẩn/hiện tiêu đề, tạo tối đa **10 module Tự Thiết Kế** (`custom_rich`) và gắn đường dẫn blog tùy biến `/{slug}`.
- **10 giao diện dựng sẵn, 12 mẫu CSS trong Kho giao diện & AST Custom CSS Sandbox (`CssAstSanitizer`)**: Tách biệt hoàn toàn lớp nền tảng được bảo vệ khỏi vùng trang trí `#blog-canvas` bằng **AST Selector Prefixing + CSS `@scope`**, chặn `@import`, `@font-face`, selector đọc thuộc tính nhạy cảm và giới hạn `url(...)` về kho ảnh nội bộ.
- **Trình soạn thảo Khối (`BlockEditor`) & Bài viết**: Lưu nội dung dưới dạng JSON AST kèm lọc HTML an toàn (`ammonia`), trích dẫn bài viết, thư mục (`folders`), thẻ (`tags`), đánh dấu bài nổi bật, **RSS 2.0** và kiểm tra chữ ký nhị phân (magic bytes) cho tệp tải lên.
- **Trình phát Nhạc nền bền vững (`PersistentAudioDock`)**: Phát nhạc xuyên suốt khi chuyển trang SPA (`/{slug}`, `/blog`, `/guestbook`, `/profile`) qua **Media Session API**, hỗ trợ tải file âm thanh, Spotify Embed, SoundCloud Widget và YouTube IFrame.
- **Kết nối Bạn bè, Blast & Nhắn tin Realtime**:
  - **Blast 6 sắc thái** (`spoken`, `yell`, `whisper`, `thought`, `for_sale`, `quote`) kèm bộ mặt cười Yahoo! kinh điển và chuỗi trả lời.
  - **Sổ lưu bút** (công khai & riêng tư), **Blog yêu thích**, **Lời chứng thực bạn bè**, lịch sử khách ghé thăm và trạng thái trực tuyến qua **Cache TTL 5 phút** (`PresenceService`).
  - **Nhóm bạn bè** (Gia đình, Bạn thân), **Sổ đen hai chiều** áp dụng nhất quán toàn hệ thống và **Chat Realtime** qua Laravel Reverb WebSocket (tương thích giao thức desktop Buzz! Messenger).
- **Cộng đồng & Sao lưu**: Trang Cộng đồng (`/cong-dong`) với Blogger nổi bật, bài chọn lọc, tìm kiếm đa thực thể, **Nhóm sở thích**, **Đánh giá 1–5 sao**, báo cáo vi phạm và **Export toàn bộ Blog (.ZIP)** (JSON / HTML / Markdown / CSS).

---

## Hệ sinh thái Saola & Laravel for Rust

`vn360plus-rust` vận hành trên nền **Laravel for Rust** (`Axum + Tokio`) và bộ thư viện chuẩn của **Saola Ecosystem**, đóng gói gọn nhẹ mà vẫn giữ trải nghiệm phát triển nhất quán từ backend tới frontend:

| Thành phần | Phiên bản | Vai trò trong dự án |
|---|---|---|
| **`laravel-rust`** | 0.2.0 | Nền tảng ứng dụng Rust: routing, ORM/migrations PostgreSQL, auth/session/CSRF, queue, mail, events, cache Redis và WebSocket broadcasting (`reverb`). |
| **`saola-compiler` (`rust-saoc`)** | 0.0.2 | Biên dịch nguồn `.sao` một lần qua Saola IR ra đồng thời class view TypeScript (`resources/js/saola/**`) và template MiniJinja SSR gắn hydration markers (`resources/views/**`). |
| **`saola-kit`** | 0.3.0 | Lõi đa context (`ContextSpec`, `SharedRouteIndex`), phong bì JSON SPA (`Envelope` `{ data, view, auth }`), hợp đồng SSR `SSR_HELPERS`, xác thực Bearer `SanctumGuard`, đa ngôn ngữ `ClientCatalogs` và runtime SMTP. |
| **`saola-permission`** | 0.2.0 | Phân quyền RBAC theo phạm vi (`context` + `module_path` + `operation`), mã băm `scope_key` SHA-256 và cache 2 tầng với khóa chủ thể `UUID`. |
| **`saola-admin`** | 0.2.2 | Quản lý schema & kho cài đặt đa ngôn ngữ (`SettingsRegistry`, `SettingsStore` cho `__site`, SEO, thương hiệu, PWA, mã nhúng, chế độ bảo trì), giao diện admin Classic/Material, media, ngôn ngữ và engine trang danh sách/biểu mẫu. |
| **`@saolabs/client`** | 1.14 | Runtime SPA phía trình duyệt: nhận HTML đã render sẵn từ server, **hydrate (claim) DOM tại chỗ** ở lần tải đầu và điều hướng tức thì qua JSON envelope ở các lượt tiếp theo. |
| **Vite Plus (`vp`) + Tailwind v4** | — | Đóng gói bundle frontend, kiểm kiểu TypeScript và hot-reload trong quá trình phát triển. |

---

## Kiến trúc Multi-Context & Hydration SPA

### 1. Đa Context trên một Binary (`src/app.rs`)

Một tiến trình ứng dụng duy nhất phục vụ đồng thời nhiều bề mặt giao tiếp thông qua `ContextSpec`:

- **`web` (`/`, `ContextTarget::WebHydrate`)**: Trải nghiệm người dùng cuối trên trình duyệt — lần tải đầu server trả đầy đủ tài liệu HTML SSR (tối ưu SEO & First Contentful Paint), sau đó `@saolabs/client` tiếp quản DOM để chuyển trang SPA mượt mà không tải lại trang.
- **`admin` (`/admin`, `ContextTarget::WebHydrate`)**: Khu quản trị nội dung, người dùng, vai trò & quyền, kho media, từ điển đa ngôn ngữ (`vi`/`en`) và cấu hình hệ thống.
- **`api` (`/api`, `ContextTarget::Api`)**: RESTful JSON API xác thực bằng Sanctum Bearer Token (`SanctumGuard<User>`) kèm endpoint `/broadcasting/auth` phục vụ ứng dụng desktop (Buzz! Messenger).

Nhờ tách tầng **Service dùng chung** khỏi lớp trình bày theo context, thêm một bề mặt mới (ví dụ ứng dụng di động) chỉ cần khai báo thêm `ContextSpec` mà không viết lại luật nghiệp vụ.

### 2. Kiến trúc 3 Tầng & Cổng Kiểm tra Tự động

| Tầng | Vị trí | Trách nhiệm | Nguyên tắc |
|---|---|---|---|
| **Trình bày (Presentation)** | `web_handlers.rs`, `handlers.rs` (API), `admin/*_handlers.rs`, view `.sao` | Đọc input, kiểm quyền, gọi Service, trả HTML SSR / JSON Envelope / Redirect | **Cấm** truy vấn DB trực tiếp hoặc chứa luật nghiệp vụ |
| **Nghiệp vụ (Shared Services)** | `*service.rs`, `service.rs`, `modules/system/*` | Luật nghiệp vụ, kiểm tra dữ liệu, truy vấn PostgreSQL, giao dịch | Độc lập hoàn toàn với context đang gọi, không trả HTML |
| **Dữ liệu (Models / DTOs)** | `models.rs`, `src/models/` | Ánh xạ bảng CSDL, kiểu dữ liệu miền, factory kiểm thử | Khóa chính **UUID**, mốc giờ chuẩn **UTC** |

- **Kiểm soát kiến trúc tự động (`tests/architecture.rs`)**: Quét toàn bộ `src/modules/` và báo lỗi ngay nếu phát hiện file trình bày gọi `db::table(`, `db::query!` hay `::query()` trực tiếp. Không có ngoại lệ, kể cả module `admin`.
- **Bảng trang SPA tự động (`PAGES`)**: Mỗi module khai báo trang của mình qua hằng `PAGES` (`src/modules/<module>/mod.rs`) với cờ `.auth()` / `.guest()`; `src/http/saola.rs` tự động hợp nhất thành bảng route cho client và được kiểm chéo bởi `tests/welcome.rs` cùng `tests/ssr_pages.rs`.

---

## Các Miền Nghiệp vụ (`src/modules/`)

- **`auth`**: Đăng ký, đăng nhập phiên web & cấp Sanctum API token, quên/đặt lại mật khẩu, đổi mật khẩu, liên kết Google OAuth (`user_identities`).
- **`profile`**: Hồ sơ cá nhân (`user_profiles`), tùy chọn (`user_preferences`), danh sách sở thích (`user_lists`), lời chứng thực (`testimonials`) và khách ghé thăm (`profile_visits`).
- **`presence`**: Trạng thái trực tuyến hoạt động qua **Cache TTL 5 phút** (`PresenceService`).
- **`friends`**: Kết bạn, vòng tròn bạn bè (`friend_circles`: Gia đình, Bạn thân) và sổ đen hai chiều (`user_blocks`).
- **`chat`**: Nhắn tin trực tiếp giữa bạn bè, realtime qua Reverb WebSocket trên cả web (`/tin-nhan`) lẫn app Buzz!.
- **`notifications`**: Hộp thông báo (`/thong-bao`) và badge realtime cho lời mời kết bạn, bình luận, lưu bút, ảnh, Blast, lời giới thiệu và trả lời chủ đề nhóm; thư thông báo bật/tắt theo nhóm ở Cài đặt (mặc định bật), thư tin nhắn chưa đọc gửi sau 3 phút khi người nhận không online.
- **`blog`**: Blog Portal đa cột (`blogs`, `blog_modules`, `blog_themes`, `layout_revisions`), bài viết (`posts`, `folders`, `tags`, `comments`), sổ lưu bút (`guestbook_entries`), blog yêu thích, thống kê ngày (`blog_daily_stats`) và báo cáo vi phạm (`blog_reports`).
- **`media`**: Album ảnh (`media_albums`), tải lên kiểm tra magic bytes lưu trữ riêng tư theo quyền xem/vòng bạn bè, âm thanh, con trỏ chuột và bình luận ảnh (`media_comments`).
- **`blast`**: Dòng trạng thái nhanh 6 sắc thái (`blasts`) và chuỗi trả lời (`blast_replies`).
- **`community`**: Trang Cộng đồng (kèm khối «Chào thành viên mới»), tìm kiếm đa thực thể, Nhóm sở thích (`interest_groups`, `group_topics`, `group_replies`), Đánh giá 5 sao (`reviews`), Góp ý (`feedback`), Kho giao diện và Hướng dẫn CSS.
- **`admin` & `system`**: Quản trị tài nguyên, phân quyền RBAC (`saola-permission`), kho ngôn ngữ lai file + DB (`vi`/`en`), cấu hình PWA (`/manifest.webmanifest`, `/sw.js`), chế độ bảo trì và cấu hình SMTP runtime.

---

## Cấu trúc Thư mục

```text
vn360plus-rust/
├── src/
│   ├── main.rs                  # Điểm vào binary (dùng bộ cấp phát mimalloc)
│   ├── app.rs                   # Cấu hình Application, Contexts (web/admin/api), Providers, Auth, Routing
│   ├── config/                  # Định nghĩa nhóm cài đặt hệ thống (settings.rs)
│   ├── console/                 # Các lệnh CLI tùy chỉnh (lang, permissions, smtp, downloads, blog)
│   ├── http/                    # Saola SSR + JSON Envelope (saola.rs) & Middleware (maintenance…)
│   ├── models/                  # Model dùng chung (User…)
│   ├── modules/                 # Các miền nghiệp vụ SaolaModule (auth, profile, friends, chat, blog, media, blast, community, admin, presence, system)
│   ├── routes/                  # Route cấp ứng dụng ngoài module (/_saola/context/*, PWA, broadcast channels)
│   └── support/                 # Tiện ích nền (css_sanitizer, html, images, audibles)
├── resources/
│   ├── saola/                   # Nguồn giao diện & tài nguyên Saola (.sao, TypeScript, CSS, ảnh, font, âm thanh)
│   │   ├── assets/              # Tài nguyên dùng chung (css/app.css…)
│   │   ├── _app/                # Hệ thống dùng chung giữa mọi context (@ / @sao/_app)
│   │   ├── web/                 # Context web: manifest, app/, assets/, themes/default/{views,assets} (@web)
│   │   └── admin/               # Context admin: manifest, app/, assets/, themes/classic/views/**/*.sao (@admin)
│   ├── js/
│   │   ├── app.ts               # Khởi động @saolabs/client SPA & nạp view biên dịch
│   │   └── saola/               # [SINH TỰ ĐỘNG] View TS biên dịch từ .sao (không sửa tay)
│   ├── views/
│   │   ├── _system/app.html     # Khung tài liệu HTML gốc cho SSR & Hydration
│   │   └── {web,admin}/         # [SINH TỰ ĐỘNG] Template MiniJinja SSR biên dịch từ .sao (không sửa tay)
│   └── lang/                    # Nhãn ngôn ngữ bổ sung cho khu quản trị (admin.*.json)
├── lang/                        # Từ điển JSON (vi.json, en.json) nạp vào FileLanguageStore / DB
├── database/
│   ├── migrations/              # Migration PostgreSQL viết bằng Rust (khóa chính UUID)
│   ├── schema/                  # Schema snapshot của Laravel for Rust
│   └── seeders/                 # Dữ liệu khởi tạo (DatabaseSeeder)
├── scripts/
│   ├── build-sao.sh             # Biên dịch .sao -> TS (client) + MiniJinja HTML (SSR) qua rust-saoc
│   ├── publish-assets.sh        # Chép resources/saola/**/assets ra public/static/saola (chạy trong npm run build)
│   └── link-admin.sh            # Symlink .saola-admin tới gói saola-admin
├── tests/                       # Bộ kiểm thử tích hợp HTTP, SSR, API và kiến trúc 3 tầng
└── docs/                        # Tài liệu kiến trúc chi tiết
```

---

## Cài đặt & Phát triển

### Yêu cầu hệ thống

- **Rust**: `1.99+` (Edition 2024)
- **Node.js**: `^22.18.0 || ^24.11.0 || >=26.0.0` (kèm `npm`)
- **PostgreSQL**: 15+ (tạo sẵn database chạy dev và database test)
- **Redis** *(tùy chọn)*: cho cache/queue và realtime WebSocket (Reverb)
- **`saola-compiler`** *(khi chỉnh sửa `.sao`)*: binary `../saola-compiler/target/debug/rust-saoc`

### Khởi tạo & Chạy Dev

```bash
cd vn360plus-rust

# 1. Cài đặt phụ thuộc frontend
npm install

# 2. Thiết lập biến môi trường & chuỗi kết nối PostgreSQL
cp .env.example .env
# Cập nhật DATABASE_URL trong .env và .env.testing

# 3. Sinh khóa ứng dụng, chạy migration và đồng bộ từ điển ngôn ngữ
cargo run -- key:generate
cargo run -- migrate
cargo run -- lang:sync

# (Tùy chọn) Nạp dữ liệu mẫu
cargo run -- db:seed

# 4. Chạy đồng thời Rust server, queue worker và Vite watcher
npm run dev
```

### Lệnh Thường dùng & Kiểm thử

```bash
# Biên dịch lại toàn bộ view .sao -> TS + MiniJinja HTML (và kiểm tra đồng bộ CI)
npm run build:sao
scripts/build-sao.sh --check

# Kiểm tra kiểu TypeScript, lint/format frontend & đóng gói production
npm run types:check
npm run check
npm run build

# Kiểm thử Rust (HTTP, API, SSR pages, ranh giới kiến trúc 3 tầng)
cargo test
cargo test --test architecture
cargo test --test ssr_pages

# Lint & format Rust
cargo clippy --all-targets
cargo fmt --check
```

---

## Tài liệu Tham khảo

- [`AGENTS.md`](AGENTS.md) — Quy ước phát triển, bố cục mã nguồn và danh sách kỹ năng (`.agents/skills/`).
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Kiến trúc đa context, phân tầng 3 lớp, bảng `PAGES` và khóa chính UUID.

---

## Giấy phép

Phát hành theo giấy phép [MIT](LICENSE.md).
