# VN360Plus (`vn360plus-rust`)

Nền tảng blog cá nhân & mạng xã hội phong cách **Yahoo! 360° / Yahoo! 360° Plus**, phát triển trên **Laravel for Rust (`laravel-rust`)** và hệ sinh thái **Saola Ecosystem** (kế thừa và chuẩn hóa từ bản PHP gốc tại `../vn360plus`).

> **Triết lý Saola Ecosystem:** Viết giao diện một lần bằng `.sao` (Single-Source View), biên dịch đồng thời sang **MiniJinja (SSR)** và **TypeScript/JS (Claim DOM Hydration SPA)**, dùng chung một tầng nghiệp vụ sạch cho đa context (`web`, `admin`, `api`, `mobile`) và đóng gói gọn nhẹ trong một binary Rust hiệu năng cao.

---

## Vị trí trong Hệ sinh thái Saola

Khác với skeleton mặc định của `laravel-rust` (dùng Inertia/React), `vn360plus-rust` vận hành hoàn toàn trên chuỗi công cụ và thư viện chuẩn của **Saola**:

| Thành phần | Vai trò trong `vn360plus-rust` |
|---|---|
| **`saola-compiler` (`rust-saoc`)** | Biên dịch nguồn `.sao` ra đồng thời class view TypeScript cho client (`resources/js/saola/**`) và template MiniJinja có gắn hydration marker cho SSR (`resources/views/**`). |
| **`saola-kit`** | Lõi đa context (`ContextSpec`, `SharedRouteIndex`), phong bì JSON SPA (`Envelope` `{ data, view, auth }`), SSR helper contract, xác thực Bearer tương thích Laravel Sanctum (`SanctumGuard`), đa ngôn ngữ theo phân vùng (`ClientCatalogs`) và runtime SMTP mailer. |
| **`saola-permission`** | Phân quyền RBAC theo phạm vi (`context` + `module_path` + `operation`), mã băm `scope_key` SHA-256 tương thích 100% với gói PHP `saola/permission`, khóa chủ thể `UUID`. |
| **`saola-admin`** | Quản lý schema & kho cài đặt hệ thống đa ngôn ngữ (`SettingsRegistry`, `SettingsStore` cho `__site`, SEO, thương hiệu, PWA, mã nhúng, bảo trì). |
| **`@saolabs/client`** | Runtime SPA phía trình duyệt (`../client`): nhận HTML đã render sẵn từ server, **hydrate (claim) DOM tại chỗ** không dựng lại giao diện ở lần tải đầu, và điều hướng tức thì qua JSON envelope ở các thao tác tiếp theo. |
| **Vite Plus (`vp`) + Tailwind v4** | Đóng gói tài nguyên frontend, kiểm kiểu TypeScript và làm mới nhanh khi phát triển. |

---

## Kiến trúc Dự án

Chi tiết xem thêm tại [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) và [`docs/SCHEMA_NORMALIZATION_NOTES.md`](docs/SCHEMA_NORMALIZATION_NOTES.md).

### 1. Đa Context trên một Binary (`src/app.rs`)

Một tiến trình ứng dụng duy nhất phục vụ nhiều bề mặt giao tiếp thông qua `ContextSpec`:

- **`web` (`/`, `ContextTarget::WebHydrate`)**: Trang người dùng cuối — trả đầy đủ tài liệu HTML SSR ở lần mở đầu tiên (tối ưu SEO & tốc độ hiển thị) và trả phong bì JSON khi chuyển trang SPA.
- **`admin` (`/admin`, `ContextTarget::WebHydrate`)**: Khu quản trị nội dung, người dùng, vai trò & quyền, kho media, từ điển đa ngôn ngữ và cấu hình hệ thống.
- **`api` (`/api`, `ContextTarget::Api`)**: RESTful JSON API xác thực bằng Sanctum Bearer Token (`id|token`) phục vụ Buzz! Messenger, ứng dụng di động/desktop, kèm xác thực kênh thời gian thực `/broadcasting/auth` (Laravel Reverb).

Khi cần mở rộng thêm context mới (ví dụ `mobile`), chỉ cần khai báo `ContextSpec` mới và gắn handler mỏng gọi lại tầng Service sẵn có mà không viết lại luật nghiệp vụ.

### 2. Phân tầng 3 Lớp & Cổng Kiểm tra Kiến trúc

| Tầng | Vị trí | Trách nhiệm | Ràng buộc |
|---|---|---|---|
| **Trình bày (Presentation)** | `web_handlers.rs`, `handlers.rs` (API), `*_web.rs`, `admin/*.rs`, view `.sao` | Đọc input, kiểm quyền, gọi Service, trả HTML SSR / JSON Envelope / Redirect | **Cấm** truy vấn DB trực tiếp hoặc chứa luật nghiệp vụ |
| **Nghiệp vụ (Shared Services)** | `*service.rs`, `service.rs`, `modules/system/*` | Luật nghiệp vụ, kiểm tra dữ liệu, truy vấn PostgreSQL, giao dịch | Độc lập với context đang gọi, không trả HTML |
| **Dữ liệu (Models / DTOs)** | `models.rs`, `src/models/` | Ánh xạ bảng CSDL, kiểu dữ liệu miền, factory kiểm thử | Khóa chính **UUID v7** sắp xếp theo thời gian, mốc giờ chuẩn **UTC** |

> **Kiểm soát tự động:** Bộ kiểm thử `tests/architecture.rs` quét toàn bộ `src/modules/` và báo đỏ ngay nếu bất kỳ file trình bày nào gọi `db::table`, `db::query!` hay `::query()` trực tiếp (ngoại trừ các lớp đọc-ghi quản trị động được khai báo tường minh trong `ADMIN_DATA_LAYER`).

### 3. Bảng Trang SPA tự động (`PAGES`)

Mỗi module tự khai báo danh sách trang thuộc quyền sở hữu của mình tại hằng `PAGES` (`src/modules/<module>/mod.rs`): ánh xạ tên route → khóa view `.sao`, đi kèm cờ `.auth()` hoặc `.guest()`.
`src/http/saola.rs` tự động hợp nhất `PAGES` cùng `SharedRouteIndex` để sinh cấu hình router cho client. Hai bộ test `tests/welcome.rs` và `tests/ssr_pages.rs` đảm bảo mọi trang khai báo đều khớp route thật, khớp middleware xác thực và render SSR thành công.

---

## Các Miền Nghiệp vụ (`src/modules/`)

14 module từ bản PHP gốc được chuẩn hóa thành 9 miền nghiệp vụ (`SaolaModule`) gắn kết cộng với khu quản trị và dịch vụ hệ thống:

- **`auth`**: Đăng ký, đăng nhập phiên web & cấp Sanctum API token, quên/đặt lại mật khẩu, đổi mật khẩu, liên kết tài khoản Google OAuth (`user_identities`).
- **`profile`**: Hồ sơ cá nhân tách chuẩn khỏi bảng định danh (`user_profiles`, `user_preferences`), ảnh đại diện & ảnh bìa, danh sách sở thích (`user_lists`), lời chứng thực bạn bè (`testimonials`), lịch sử khách ghé thăm (`profile_visits`).
- **`presence`**: Trạng thái trực tuyến hoạt động qua **Cache TTL 5 phút** (`PresenceService`), tôn trọng cài đặt ẩn/hiện trạng thái mà không gây ghi liên tục xuống bảng `users`.
- **`friends`**: Kết bạn, phân nhóm bạn bè (`friend_circles`: Gia đình, Bạn thân) và sổ đen hai chiều (`user_blocks`) áp dụng nhất quán trên toàn hệ thống.
- **`chat`**: Nhắn tin trực tiếp giữa bạn bè & phát sự kiện realtime qua Reverb WebSocket (tương thích giao thức Buzz! Messenger).
- **`blog`**:
  - **Blog Portal đa cột**: 5 mẫu bố cục 2–3 cột kéo thả (`LayoutSchemaService`), lịch sử hoàn tác (`layout_revisions`), tối đa 10 module Tự Thiết Kế (`custom_rich`).
  - **Giao diện & CSS Sandbox**: 22 bộ theme dựng sẵn kèm **AST Custom CSS Sanitizer** (`CssAstSanitizer`) cô lập vùng trang trí `#blog-canvas` bằng `@scope`, chặn đọc trộm thuộc tính và giới hạn tài nguyên ngoại lai.
  - **Nội dung & Tương tác**: Bài viết làm sạch HTML (`ammonia`), trích dẫn bài viết, thư mục (`folders`), thẻ (`tags`), RSS 2.0, sổ lưu bút (`guestbook_entries`), blog yêu thích (`favorite_blogs`), thống kê lượt xem theo ngày (`blog_daily_stats`), báo cáo vi phạm (`blog_reports`) và sao lưu/nhập snapshot blog.
- **`media`**: Quản lý album ảnh (`media_albums`) phân quyền theo vòng bạn bè, kiểm tra tệp tải lên (ảnh, WebP, nhạc nền, con trỏ chuột) bằng chữ ký nhị phân (magic bytes) lưu trên đĩa riêng tư có kiểm quyền truy cập, và bình luận trên từng ảnh (`media_comments`).
- **`blast`**: Dòng trạng thái nhanh 6 sắc thái (`spoken`, `yell`, `whisper`, `thought`, `for_sale`, `quote`), biểu tượng cảm xúc Yahoo!, bảng tin bạn bè & hội thoại trả lời (`blast_replies`).
- **`community`**: Trang Cộng đồng (`/cong-dong`), Blogger nổi bật & bài chọn lọc biên tập (`community_picks`), tìm kiếm đa thực thể, Nhóm sở thích (`interest_groups`), Đánh giá 1–5 sao (`reviews`), Góp ý (`feedback`), Kho giao diện (`/kho-giao-dien`) và Hướng dẫn CSS (`/huong-dan-css`).
- **`admin` & `system`**: Quản trị tài nguyên, phân quyền ma trận (`saola-permission`), kho ngôn ngữ lai file + DB (`HybridStore` `vi`/`en`), quản lý media hệ thống, cấu hình PWA (`/manifest.webmanifest`, `/sw.js`), chế độ bảo trì và cấu hình gửi thư runtime (`env` / `smtp` / `log`).

---

## Cấu trúc Thư mục

```text
vn360plus-rust/
├── src/
│   ├── main.rs                  # Điểm vào binary (dùng bộ cấp phát mimalloc)
│   ├── app.rs                   # Cấu hình Application, Contexts (web/admin/api), Providers, Auth, Routing
│   ├── config/                  # Định nghĩa nhóm cài đặt hệ thống (settings.rs)
│   ├── console/                 # Các lệnh CLI tùy chỉnh (lang:sync, blog:import, legacy:normalize, mail:smoke…)
│   ├── http/                    # Tích hợp Saola SSR + JSON Envelope (saola.rs) & Middleware (maintenance…)
│   ├── models/                  # Model dùng chung (User…)
│   ├── modules/                 # Các miền nghiệp vụ SaolaModule (auth, profile, friends, chat, blog, media, blast, community, admin, presence, system)
│   ├── routes/                  # Route cấp ứng dụng ngoài module (/_saola/context/*, /u/* redirect, PWA, broadcast channels)
│   └── support/                 # Tiện ích nền (CssAstSanitizer, xử lý HTML/thời gian/mã hóa…)
├── resources/
│   ├── saola/                   # Nguồn giao diện Saola (.sao) & code TS phía client (@sao; @<ctx> → từng context như @web, @admin, @app)
│   │   ├── _app/                # Hệ thống dùng chung giữa mọi context (@sao/_app hoặc @)
│   │   ├── web/                 # Context web: manifest, app/, themes/default/views/**/*.sao (@web)
│   │   └── admin/               # Context admin: manifest, app/, themes/classic/views/**/*.sao (@admin)
│   ├── js/
│   │   ├── app.ts               # Khởi động @saolabs/client SPA & nạp view biên dịch
│   │   └── saola/               # [SINH TỰ ĐỘNG] View TS biên dịch từ .sao (không sửa tay)
│   ├── views/
│   │   ├── _system/app.html     # Khung tài liệu HTML gốc viết tay cho SSR & Hydration
│   │   └── {web,admin}/         # [SINH TỰ ĐỘNG] Template MiniJinja SSR biên dịch từ .sao (không sửa tay)
│   ├── css/                     # Stylesheet gốc (Tailwind CSS v4 + style nền tảng)
│   └── lang/                    # Nhãn ngôn ngữ bổ sung riêng của bản Rust (admin.*.json)
├── lang/                        # Từ điển JSON (vi.json, en.json) nạp vào FileLanguageStore / DB
├── database/
│   ├── migrations/              # Migration PostgreSQL viết bằng Rust (khóa chính UUID v7)
│   ├── schema/                  # Schema snapshot của Laravel for Rust
│   └── seeders/                 # Dữ liệu khởi tạo (DatabaseSeeder)
├── scripts/
│   ├── build-sao.sh             # Biên dịch .sao -> TS (client) + MiniJinja HTML (SSR) qua rust-saoc
│   ├── build-lang.sh            # Tổng hợp từ điển lang/*.json từ gói gốc & nhãn bổ sung
│   └── legacy/                  # Bộ công cụ nhập, chuẩn hóa & đối chiếu dữ liệu từ bản PHP
├── tests/                       # Bộ kiểm thử tích hợp HTTP, SSR, API và kiến trúc 3 tầng
└── docs/                        # Tài liệu kiến trúc, chuẩn hóa schema và di trú dữ liệu
```

---

## Cài đặt & Phát triển tại Máy trạm

### Yêu cầu hệ thống

- **Rust**: `1.99+` (Edition 2024)
- **Node.js**: `^22.18.0 || ^24.11.0 || >=26.0.0` (kèm `npm`)
- **PostgreSQL**: 15+ (tạo riêng 2 database cho chạy phát triển và chạy kiểm thử, ví dụ `vn360plus_rust` và `vn360plus_rust_testing`)
- **Redis** *(tùy chọn)*: khi dùng driver `redis` cho cache/queue hoặc chạy realtime với Reverb
- **`saola-compiler`** *(khi sửa tệp `.sao`)*: binary `../saola-compiler/target/debug/rust-saoc` (các tệp biên dịch `.ts` và `.html` đã được commit sẵn nên có thể biên dịch & chạy Rust ngay cả khi chưa sửa view)

### Khởi tạo môi trường

```bash
cd vn360plus-rust

# 1. Cài đặt phụ thuộc frontend (liên kết @saolabs/client từ ../client)
npm install

# 2. Thiết lập biến môi trường & chuỗi kết nối PostgreSQL
cp .env.example .env
# Cập nhật DATABASE_URL trong .env và .env.testing cho khớp cấu hình PostgreSQL trên máy

# 3. Sinh khóa ứng dụng, chạy migration và đồng bộ từ điển ngôn ngữ
cargo run -- key:generate
cargo run -- migrate
cargo run -- lang:sync

# (Tùy chọn) Nạp dữ liệu mẫu cơ bản
cargo run -- db:seed
```

### Chạy môi trường Dev

```bash
npm run dev
```

Lệnh `npm run dev` khởi chạy đồng thời 3 tiến trình (qua `concurrently`):
1. **`dev:server`**: HTTP server Rust tự động biên dịch lại khi đổi mã nguồn (`nodemon` + `cargo run`, mặc định tại `http://localhost:8000` theo `APP_URL`).
2. **`dev:queue`**: Tiến trình xử lý hàng đợi nền (`cargo run --quiet -- queue:work`).
3. **`dev:vite`**: Máy chủ tài nguyên frontend Vite Plus (`vp dev`).

---

## Các Lệnh Thường dùng

### Biên dịch Giao diện Saola & Frontend

```bash
# Biên dịch trình biên dịch .sao (lần đầu hoặc khi cập nhật ../saola-compiler)
(cd ../saola-compiler && cargo build --bin rust-saoc)

# Biên dịch toàn bộ view .sao sang TS (client) và MiniJinja (SSR)
npm run build:sao

# Kiểm tra các tệp biên dịch từ .sao đã commit có khớp nguồn hiện tại không (dùng cho CI)
scripts/build-sao.sh --check

# Tổng hợp lại lang/vi.json và lang/en.json từ nguồn ngôn ngữ gốc (cần php CLI lúc sinh)
scripts/build-lang.sh

# Kiểm tra kiểu TypeScript, lint/format frontend và đóng gói bản production
npm run types:check
npm run check
npm run build
```

### Lệnh Ứng dụng (`laravel` / `cargo run --`)

Có thể gọi qua CLI `laravel <lệnh>` hoặc `cargo run -- <lệnh>`:

| Lệnh | Mô tả |
|---|---|
| `cargo run -- route:list` | Liệt kê toàn bộ bảng định tuyến của các context |
| `cargo run -- migrate` | Chạy các migration PostgreSQL mới |
| `cargo run -- lang:sync` | Đồng bộ từ điển `lang/*.json` vào bảng ngôn ngữ trong CSDL |
| `cargo run -- blog:import <snapshot.json>` | Nhập dữ liệu snapshot Blog từ tệp JSON (giữ nguyên định danh) |
| `cargo run -- legacy:normalize` | Chuẩn hóa sơ đồ bố cục blog & lọc lại Custom CSS bằng sanitizer của Rust |
| `cargo run -- mail:smoke <email>` | Gửi thử email kiểm tra kết nối SMTP (`MAIL_MAILER=smtp`) |
| `cargo run -- admin:grant-roles` | Cấp quyền quản lý Vai trò & Quyền cho các nhóm quản trị viên người dùng |
| `cargo run -- admin:grant-feedback` | Cấp quyền xử lý Góp ý cho các vai trò kiểm duyệt báo cáo |
| `cargo run -- admin:grant-post-update` | Bổ sung quyền cập nhật bài viết (đánh dấu nổi bật) cho vai trò kiểm duyệt |

### Kiểm thử & Đảm bảo Chất lượng

```bash
# Chạy toàn bộ bộ kiểm thử (cần PostgreSQL cấu hình trong .env.testing)
cargo test

# Kiểm tra riêng ranh giới kiến trúc 3 tầng (chặn lớp trình bày gọi DB)
cargo test --test architecture

# Kiểm tra bảng trang PAGES khớp route/middleware và kiểm thử render SSR toàn bộ trang
cargo test --test welcome
cargo test --test ssr_pages

# Kiểm tra lint và định dạng mã nguồn Rust
cargo clippy --all-targets
cargo fmt --check
```

---

## Di trú & Tương thích với Bản PHP (`../vn360plus`)

`vn360plus-rust` được thiết kế để chuyển đổi liền mạch dữ liệu thực tế từ bản PHP mà không làm gãy liên kết cũ hay phiên xác thực API:

- **Khóa chính UUID & Tương thích URL cũ**: Mọi bản ghi mới sinh khóa `UUID v7` theo thời gian; ID số nguyên từ bản cũ được ánh xạ xác định sang UUID (`1001` → `00000000-0000-0000-0000-0000000003e9`), giúp giữ nguyên thứ tự lịch sử và mở được các liên kết bài viết cũ dạng `/{blog}/blog/1001-slug` cũng như chuyển hướng vĩnh viễn đường dẫn `/u/{blog}/...` sang `/{blog}/...`.
- **Xác thực liền mạch**: Tương thích trực tiếp với mật khẩu băm bcrypt `$2y$`, token API Sanctum (`personal_access_tokens`) và bảng phân quyền `saola-permission` hiện hữu.
- **Công cụ chuyển đổi tự động**: Xem hướng dẫn từng bước chạy `scripts/legacy/import.sh`, `scripts/legacy/copy-files.sh` và đối chiếu toàn vẹn `verify.sql` tại [`docs/LEGACY_IMPORT.md`](docs/LEGACY_IMPORT.md).

---

## Tài liệu Tham khảo trong Dự án

- [`AGENTS.md`](AGENTS.md) — Tóm tắt bố cục mã nguồn, quy ước phát triển và danh sách kỹ năng (`.agents/skills/`).
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Chi tiết kiến trúc đa context, phân tầng 3 lớp, cơ chế `PAGES` và khóa chính UUID v7.
- [`docs/SCHEMA_NORMALIZATION_NOTES.md`](docs/SCHEMA_NORMALIZATION_NOTES.md) — Quy tắc chuẩn hóa CSDL và bảng ánh xạ từ 14 module PHP sang 9 miền nghiệp vụ Rust.
- [`docs/LEGACY_IMPORT.md`](docs/LEGACY_IMPORT.md) — Quy trình nhập, chuẩn hóa và kiểm chứng dữ liệu từ `vn360plus` (PHP).
- [`docs/ORIGINAL_SAO_PORT.md`](docs/ORIGINAL_SAO_PORT.md) — Ghi chú chuyển đổi hệ thống giao diện `.sao` sang kiến trúc SSR + Hydration trên Rust.

---

## Giấy phép

Phát hành theo giấy phép [MIT](LICENSE.md).
