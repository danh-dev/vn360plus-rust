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

- Bổ sung phần mở rộng của `profile` khi làm trang nhà: `user_lists`, `testimonials`, `profile_visits` và OAuth `google` (`user_identities`).
- Bắt đầu cụm **`blog` + `media` + `blast`** theo 6 quy tắc bên dưới.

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
   Thêm unique `(blog_id, slug)` (hoặc partial unique khi chưa xóa mềm). Tách rõ vai trò thống kê: `profile_visits` (ai vừa ghé thăm), `blog_daily_stats` (số liệu theo ngày), `blogs.pageview_count` (counter nhẹ).
5. **Giữ tách 5 bảng phản hồi với Foreign Key thật**  
   Giữ riêng `comments`, `media_comments`, `blast_replies`, `group_replies`, `guestbook_entries` với FK chuẩn Postgres thay vì polymorphic (`commentable_type`/`commentable_id`); thống nhất đặt tên cột (`author_id`, `body`).
6. **`user_blocks` & `friend_circles` là quy tắc cắt ngang toàn hệ thống**  
   Mọi luồng tương tác và hiển thị (Chat, Friends, Posts visibility, Comments, Guestbook, Blasts) đều phải kiểm tra block/circle nhất quán.

---

## 4. Bảng ánh xạ nhanh 9 module Rust

| # | Module (`src/modules/*`) | Thay thế cho module PHP cũ | Bảng sở hữu | Trạng thái |
|---|---|---|---|---|
| 1 | `auth` | `Auth`, `User` (auth), `saola-permission` | `users`, `user_identities`, `personal_access_tokens`, `password_reset_tokens`, `sessions`, bảng `saola-permission` | Đã xong API cơ bản & gắn `saola-permission`; còn OAuth (`user_identities`) |
| 2 | `profile` | `Profile`, `User` (meta), `Lists`, `Visitors`, `BlogPortal::Testimonial` | `user_profiles`, `user_preferences`, `user_lists`, `testimonials`, `profile_visits` | Đã xong `user_profiles`, `user_preferences` & REST API; còn `user_lists`, `testimonials`, `profile_visits` |
| 3 | `presence` | `User` (`last_seen_at`, `show_online`) | Không bảng DB (Cache TTL 5 phút) | Đã chuẩn hóa xong |
| 4 | `friends` | `Friends` | `friendships`, `friend_circles`, `user_blocks` | Đã xong schema, service & REST API |
| 5 | `chat` | `Chat` | `chat_messages` | Đã chạy, pass test & nối check `user_blocks` |
| 6 | `blog` | `Blog`, `BlogPortal`, `Comments` (post) | `blogs`, `blog_themes`, `blog_modules`, `layout_revisions`, `folders`, `posts`, `tags`, `post_tag`, `comments`, `guestbook_entries`, `favorite_blogs`, `blog_daily_stats`, `blog_reports` | Chưa làm |
| 7 | `media` | `BlogPortal` (Media & Albums) | `media_albums`, `media_assets`, `media_comments` | Chưa làm |
| 8 | `blast` | `Blast` | `blasts`, `blast_replies` | Chưa làm |
| 9 | `community` (+ `home`) | `Groups`, `Reviews`, `Home`, `saola_settings` | `interest_groups`, `group_members`, `group_topics`, `group_replies`, `reviews`, `community_picks`, `site_settings` | Chưa làm |

---

## 5. Ghi chú nhỏ

- `user_profiles.intro_video`: giữ tại `user_profiles` vì là video giới thiệu cá nhân.
- `user_preferences.notices_seen_at`: tạm giữ ở `user_preferences` cho gọn trong giai đoạn đầu; khi xây hệ thống thông báo đầy đủ (`notifications`), chuyển phần theo dõi đọc/chưa đọc sang bảng đó.
