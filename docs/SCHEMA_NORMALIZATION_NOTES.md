# Ghi chú Chuẩn hóa Kiến trúc & Schema (`vn360plus-rust`)

Tài liệu ghi nhớ nhanh các quyết định chuẩn hóa khi chuyển từ `vn360plus` (PHP/Laravel, 14 module, 25 migration) sang `vn360plus-rust`, ưu tiên phục vụ cụm đang triển khai trước khi mở rộng sang G2–G4.

---

## 1. Trạng thái hiện tại (G1 + Lõi Auth/Profile/Friends)

Đã tách chuẩn và nối REST API cho cụm lõi:

- **`users`** (`auth`): giữ gọn **8 cột auth** (`id`, `username`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`), đã bỏ `name` và không nhồi dữ liệu profile/blog/presence lên `users`. Có `AuthModule` (`/api/auth/register`, `/login`, `/me`, `/logout`, `/password`).
- **`user_profiles`** (`profile`): thông tin hiển thị & hồ sơ 1-1 với `users` (`display_name`, `avatar_path`, `tagline`, `about`, `location`, `birthday`, `gender`, `intro_video`, `interests`, `extra_avatars`).
- **`user_preferences`** (`profile`): tùy chọn cá nhân 1-1 (`show_online`, `locale`, `notices_seen_at`, `settings`). Có `ProfileModule` (`/api/profile/me`, `/preferences`, `/avatar`, `/{username}`).
- **`user_identities`**: liên kết OAuth ngoài (`provider`, `provider_id`, `email`).
- **`presence`**: quản lý trạng thái online hoàn toàn qua **Cache TTL 5 phút** (`PresenceService`), không ghi DB lên `users`.
- **`friendships`, `user_blocks`, `friend_circles`** (`friends`): `FriendsModule` (`/api/friends/*`), hỗ trợ kết bạn, phân nhóm (`family`, `close`), sổ đen hai chiều và tự cắt tương tác với `ChatService`.
- **`chat_messages`** (`chat`): nhắn tin + realtime Reverb (`ChatMessageSent`), đã kiểm tra `user_blocks`.
- **`saola-permission`**: đã gắn migration (`2026_11_28_000006_create_saola_permission_tables.rs`) và `PermissionServiceProvider`.

---

## 2. Việc cần làm tiếp trước khi sang G2–G4

- API `user_lists`, `testimonials` và `profile_visits` đã có. Phiên web (`/dang-nhap`, `/dang-ky`, `/dang-xuat`, `/cai-dat/mat-khau`) và Google OAuth qua `user_identities` đã hoàn thiện; bước tiếp theo là nối giao diện và cụm **`blog` + `media` + `blast`** theo 6 quy tắc bên dưới.

---

## 3. 6 quy tắc chuẩn hóa khi sang G2–G4

Ghi nhớ để không lặp lại sự chồng chéo của bản PHP cũ:

1. **`blogs` là nguồn sự thật duy nhất cho cài đặt blog**  
   Không nhồi các cột `blog_*` lên `users`, không tạo `users.blog_modules` JSON, và bỏ `blogs.profile_meta` (thông tin cá nhân đọc trực tiếp từ `user_profiles`).
2. **Chuẩn hóa Album & Media bằng khóa ngoại**  
   Dùng bảng `media_albums` + khóa ngoại `media_assets.album_id`; bỏ `album_settings` join theo chuỗi tên và bỏ cột chuỗi `media_assets.album`.
3. **Gom 14 module PHP cũ thành 9 Bounded Contexts gọn**  
   `auth`, `profile`, `presence`, `friends`, `chat`, `blog` (gộp `Blog` + `BlogPortal`), `media`, `blast`, `community` (+ `home`/`site_settings` làm lớp tổng hợp).
4. **`posts` gắn rõ `blog_id` + `author_id`**  
   Giữ URL dựa trên ID bài và slug. Chỉ thêm unique `(blog_id, slug)` khi có yêu cầu tra theo slug và đã kiểm tra dữ liệu cũ. Tách rõ vai trò thống kê: `profile_visits` (ai vừa ghé thăm), `blog_daily_stats` (số liệu theo ngày), `blogs.pageview_count` (counter nhẹ).
5. **Giữ tách 5 bảng phản hồi với Foreign Key thật**  
   Giữ riêng `comments`, `media_comments`, `blast_replies`, `group_replies`, `guestbook_entries` với FK chuẩn Postgres thay vì polymorphic (`commentable_type`/`commentable_id`); thống nhất đặt tên cột (`author_id`, `body`).
6. **`user_blocks` & `friend_circles` là quy tắc cắt ngang toàn hệ thống**  
   Mọi luồng tương tác và hiển thị (Chat, Friends, Posts visibility, Comments, Guestbook, Blasts) đều phải kiểm tra block/circle nhất quán.

---

## 4. Bảng ánh xạ nhanh 9 module Rust

| # | Module (`src/modules/*`) | Thay thế cho module PHP cũ | Bảng sở hữu | Trạng thái |
|---|---|---|---|---|
| 1 | `auth` | `Auth`, `User` (auth), `saola-permission` | `users`, `user_identities`, `personal_access_tokens`, `password_reset_tokens`, `sessions`, bảng `saola-permission` | Đã xong API Bearer, phiên web, Google OAuth (`user_identities`) và gắn `saola-permission`; còn quên/đặt lại mật khẩu qua email |
| 2 | `profile` | `Profile`, `User` (meta), `Lists`, `Visitors`, `BlogPortal::Testimonial` | `user_profiles`, `user_preferences`, `user_lists`, `testimonials`, `profile_visits` | Đã có schema và API hồ sơ, tùy chọn, danh sách yêu thích, lời chứng thực và khách ghé thăm |
| 3 | `presence` | `User` (`last_seen_at`, `show_online`) | Không bảng DB (Cache TTL 5 phút) | Đã chuẩn hóa xong |
| 4 | `friends` | `Friends` | `friendships`, `friend_circles`, `user_blocks` | Đã xong schema, service & REST API |
| 5 | `chat` | `Chat` | `chat_messages` | Đã chạy, pass test & nối check `user_blocks` |
| 6 | `blog` | `Blog`, `BlogPortal`, `Comments` (post) | `blogs`, `blog_themes`, `blog_modules`, `layout_revisions`, `folders`, `posts`, `tags`, `post_tag`, `comments`, `guestbook_entries`, `favorite_blogs`, `blog_daily_stats`, `blog_reports` | Đã hoàn thiện đầy đủ (`000010`–`000011` + `000013`): blog/thư mục/bài viết/tag/bình luận/lưu bút, làm sạch HTML (`ammonia`), `CssAstSanitizer` (`@scope`), `GET /{username}/theme.css`, `LayoutSchemaService` (5 preset + undo + tối đa 10 `custom_rich` module), `favorite_blogs`, `blog_daily_stats` và kiểm duyệt `blog_reports` qua `/api/admin/blog-reports` |
| 7 | `media` | `BlogPortal` (Media & Albums) | `media_albums`, `media_assets`, `media_comments` | Đã xong migration `000012` (FK ghép `(blog_id, album_id)` giữ ảnh và album cùng blog), `MediaModule` (`/api/media/*`: album CRUD, upload ảnh/WebP/audio/con trỏ qua kho `local` kiểm tra chữ ký nhị phân, phát tệp theo quyền xem/vòng bạn bè/chặn và `media_comments`) |
| 8 | `blast` | `Blast` | `blasts`, `blast_replies` | Đã xong migration `000014` (`blast_replies` chuẩn hóa `author_id` + `body`), `BlastModule` (`/api/blasts/*`: đăng/xóa Blast, danh mục cảm xúc & trạng thái, bảng tin bạn bè, chi tiết + trả lời lọc chặn hai chiều) |
| 9 | `community` (+ `home`) | `Groups`, `Reviews`, `Home`, `saola_settings` | `interest_groups`, `group_members`, `group_topics`, `group_replies`, `reviews`, `community_picks`, `site_settings` | Đã hoàn thiện cả 9 bounded context (`000015`): `CommunityModule` (`/api/community/*`: trang chủ cộng đồng, tìm kiếm `post`/`blog`/`nickname`/`image`, nhóm sở thích + chủ đề + trả lời, đánh giá 5 sao) và `/api/admin/community-picks` |

---

## 5. Ghi chú nhỏ

- `user_profiles.intro_video`: giữ tại `user_profiles` vì là video giới thiệu cá nhân.
- `user_preferences.notices_seen_at`: tạm giữ ở `user_preferences` cho gọn trong giai đoạn đầu; khi xây hệ thống thông báo đầy đủ (`notifications`), chuyển phần theo dõi đọc/chưa đọc sang bảng đó.

## 6. Ranh giới dữ liệu khi chạy song song

PHP và Rust dùng database riêng trên cùng cụm PostgreSQL trong giai đoạn chuyển đổi.
Bản PHP giữ quyền ghi cho từng nhóm nghiệp vụ cho đến lúc bàn giao nhóm đó. Rust
dùng dữ liệu nạp từ PHP để đối chiếu luồng đọc. API phụ thuộc nhau về ghi, như bạn
bè, chặn và chat, phải bàn giao cùng nhau hoặc có một đường ghi chung đã kiểm chứng.

Tách session, cache, queue và sổ migration theo runtime. Phiên PHP lưu
`last_activity` kiểu số nguyên và payload PHP, còn Rust lưu timestamp và payload
của framework Rust. Khi bàn giao đăng nhập web, mở phiên mới. Token Sanctum thuộc
dữ liệu nghiệp vụ và được kiểm tra tương thích riêng.

Migration `000009` giữ hướng gửi lời mời và ID quan hệ, đồng thời áp dụng khóa
duy nhất cho cặp ID đã sắp thứ tự. Các thao tác ghi quan hệ dùng chung khóa giao
dịch PostgreSQL theo cặp. Trước khi áp dụng lên DB có dữ liệu, thống kê cặp trùng,
cặp tự tham chiếu và trạng thái ngoài `pending`/`accepted`. Migration sẽ dừng
nếu gặp dữ liệu vi phạm. Khi đối soát cặp trùng, ưu tiên bản ghi đã duyệt và xác
định ID sẽ giữ trước khi chỉnh dữ liệu, vì API có địa chỉ thao tác theo ID quan hệ.

## 7. Bản đồ nhập PHP → Rust

| Nguồn PHP | Đích Rust | Cách đối chiếu |
|---|---|---|
| `users` | `users`, `user_profiles`, `user_preferences` | Giữ ID, bcrypt, username và email. Chuyển hồ sơ và tùy chọn theo nhóm cột. Đối chiếu trường hợp hiển thị tên dự phòng khi `display_name` trống. Báo va chạm username/email sau chuẩn hóa chữ thường trước khi nạp. |
| `users.google_id` | `user_identities` | Dùng `provider = google`, `provider_id = google_id`. Ràng buộc định danh duy nhất theo nhà cung cấp và subject. Email dùng để đối chiếu, còn liên kết quyền sở hữu dựa trên ID tài khoản. |
| `personal_access_tokens`, các bảng quyền | Cùng hợp đồng Sanctum và Saola Permission | Giữ ID token, giá trị băm, loại chủ thể, abilities và thời hạn. Kiểm tra Buzz! bằng token thử được phát trước chuyển đổi. |
| `friendships`, `user_blocks`, `friend_circles` | Cùng nhóm bảng quan hệ | Kiểm tra theo cặp bạn bè vô hướng và cặp chặn/phân nhóm có hướng. Báo phân nhóm thiếu quan hệ đã duyệt hoặc quan hệ còn đi kèm chặn. |
| `chat_messages`, tệp ảnh riêng | `chat_messages`, kho tệp riêng của Rust | Giữ ID, thời điểm, chiều gửi, `client_id` và trạng thái đã đọc. Đối chiếu nội dung theo loại, sự tồn tại của tệp ảnh và quyền đọc ảnh. |
| `user_lists`, `testimonials`, `profile_visits` | Cùng nhóm bảng hồ sơ | Giữ danh sách theo loại, trạng thái duyệt và thời điểm ghé gần nhất của mỗi cặp. |
| `blogs`, cột `users.blog_*`, theme, banner | `blogs` và các bảng thuộc blog | Lập ánh xạ từng trường trước khi nạp. Khi dữ liệu trùng giữa cấu hình cổ điển và portal, lấy giá trị theo đúng luồng đọc PHP hiện tại và đưa trường hợp mâu thuẫn vào báo cáo đối soát. |
| `posts.user_id`, `folder_id`, bảng phản hồi | `posts.blog_id`, `posts.author_id`, thư mục và phản hồi theo tài nguyên | Giữ ID bài và phản hồi. Tìm blog của bài theo chủ sở hữu cũ, đối soát các bài thiếu blog và liên kết thư mục sai blog trước khi bật khóa ngoại. Giữ định dạng URL `id-slug`. |
| `album_settings`, `media_assets.album` | `media_albums`, `media_assets.album_id` | Ghép bằng `(blog_id, tên album)` theo cách PHP đang đọc. Báo tên mồ côi hoặc ghép nhiều kết quả. Giữ ID, metadata và đường dẫn tệp. |

Diễn tập trên bản sao trước khi bàn giao. Kiểm tra số hàng theo nhóm dữ liệu,
ràng buộc duy nhất, khóa ngoại, các bộ đếm ID, URL mẫu, token thử và tệp đính kèm.
Sau lần nạp đầu, dùng lần đồng bộ cuối để bao phủ bản ghi tạo, sửa và xóa cho tới
thời điểm dừng ghi PHP. Ghi lại thời điểm bàn giao quyền ghi cho mỗi nhóm.

## 8. Lược đồ Blog và Media đề xuất

- `blogs.user_id` duy nhất theo mô hình hiện tại, một blog cho một thành viên.
  Blog sở hữu cấu hình, theme, bố cục và thư mục. Hồ sơ cá nhân đọc từ `user_profiles`.
- `posts` có `blog_id`, `author_id` và `folder_id` tùy chọn. Quyền tác giả và
  quyền sở hữu blog là hai quan hệ riêng. Dùng khóa ngoại ghép
  `(blog_id, folder_id)` trỏ tới `folders(blog_id, id)`. Khi xóa thư mục,
  giữ bài viết và bỏ liên kết thư mục trong cùng giao dịch.
- `media_albums` thuộc blog. `media_assets` giữ người tải lên, blog tùy chọn
  và album tùy chọn. Asset có album phải có blog, và
  `(blog_id, album_id)` phải trỏ tới album cùng blog. Luồng xóa album cần
  xác định rõ xử lý tệp và bản ghi trước khi bật xóa qua giao diện.
- Giữ HTML và dữ liệu block theo nhu cầu tương thích của trình biên tập. Với bài
  có block, coi block là nguồn chỉnh sửa và tái tạo HTML cùng lần ghi. Với bài
  PHP chỉ có HTML, giữ HTML gốc khi nhập.
- Tạo bảng theo thứ tự phụ thuộc `blogs` → thư mục/theme/album → bài/tệp →
  phản hồi. Chỉ thêm chỉ mục cho truy vấn đã xác định, bắt đầu bằng danh sách
  bài theo blog và thời gian xuất bản, có ID làm tiêu chí phân trang ổn định.

### Lát cắt đọc Blog

Migration `000010` tạo `blogs`, `folders` và `posts`. Khóa ngoại ghép giữ
bài và thư mục trong cùng blog. Khi xóa thư mục, PostgreSQL bỏ liên kết
`folder_id` và giữ bài. Bài trích dẫn có thể trỏ sang blog khác. Khóa ngoại trích
dẫn được kiểm tra sau khi nạp đủ bài trong snapshot. URL bài là
`/{username}/blog/{slug}` (migration `2026_12_05_000001`): slug duy nhất trong
blog, kể cả bài đã xóa mềm; bài trùng slug khi nhập nhận `-2`, `-3`… theo id cũ.
URL `{id}-{slug}` cũ và slug đã đổi (`post_slug_redirects`) chuyển 301 về URL chuẩn.

Hai route đọc trả phong bì JSON Saola. Danh sách có phân trang và lọc thư mục.
Cùng một bộ lọc áp dụng cho danh sách và chi tiết, bao gồm trạng thái xóa mềm,
lịch xuất bản, phạm vi bạn bè/nhóm bạn và chặn. Phạm vi đọc thuộc blog; tác giả
là quan hệ riêng. Chủ blog có thể đọc bài riêng tư hoặc chưa xuất bản. Các
route dùng mã 404 với bài nằm ngoài phạm vi đọc.

### Diễn tập nhập Blog

Chạy truy vấn xuất trên bản PHP phát triển hoặc snapshot được cho phép. Tệp
JSON có nội dung bài, gồm cả bài riêng tư và đã xóa mềm, nên lưu tại vùng hạn
chế truy cập.

```sh
psql -X -qAt -v ON_ERROR_STOP=1 -f database/imports/export_blog_snapshot.sql > blog-snapshot.json
```

Có thể truyền `-v blog_id=<ID>` để chọn một blog. Nếu blog đó trích dẫn bài ở
blog khác, cần xuất đủ các bài được tham chiếu hoặc nhập chúng trước. Đặt
múi giờ phiên PostgreSQL đích theo múi giờ mà các cột timestamp PHP đang dùng.

Trên database Rust đã chạy migration và đã nhập tài khoản với ID cũ, chạy
`./vn360plus blog:import blog-snapshot.json`. Đây là lệnh nạp snapshot ban
đầu. Một xung đột ID, khóa duy nhất hoặc khóa ngoại sẽ hủy toàn bộ lần nạp.
Bộ đếm ID được cập nhật để lần tạo bản ghi tiếp theo tránh trùng ID nhập.
Luồng đồng bộ thay đổi sau snapshot sẽ được xây khi chuẩn bị bàn giao quyền ghi.

Bài kiểm thử tùy chọn `rehearses_exported_php_blog_snapshot` đọc đường dẫn từ
`VN360PLUS_BLOG_SNAPSHOT`, tạo tài khoản giả có cùng ID trong database test và
kiểm tra số hàng cùng hai route đọc. Chạy bằng `cargo test --test blog_import -- --include-ignored`.
