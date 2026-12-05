# Nhập dữ liệu từ bản PHP cũ (vn360plus) vào vn360plus-rust

Công cụ: `scripts/legacy/` — `import.sh` (DB), `transform.sql` (chuẩn hóa), `verify.sql` (đối chiếu), `copy-files.sh` (tệp), và lệnh ứng dụng `legacy:normalize`.

```bash
export LEGACY_URL=postgres://<user>:<mật-khẩu>@127.0.0.1:5432/vn360plus          # đọc-only, như nhìn từ container psql
export TARGET_URL=postgres://<user>:<mật-khẩu>@127.0.0.1:5432/vn360plus_rust
KEEP_LEGACY=1 scripts/legacy/import.sh      # nạp → chuẩn hóa → normalize → đối chiếu số dòng (chạy lại được, xóa sạch dữ liệu đích trước)
scripts/legacy/copy-files.sh                # ảnh đại diện + media
docker exec -i saolabs-postgres psql "$TARGET_URL" < scripts/legacy/verify.sql   # cần KEEP_LEGACY=1; 0 ở mọi dòng = đạt
```
(Cổng trong URL là cổng NỘI BỘ của container Postgres, 5432.)

## Chuẩn hóa theo schema mới
| Bản cũ | Bản mới |
|---|---|
| `users` một bảng 30 cột | `users` (định danh) + `user_profiles` (hồ sơ, ảnh) + `user_preferences` (hiện trực tuyến, giao diện tài khoản trong `settings.theme`) + `user_identities` (Google) |
| thời gian giờ địa phương (Asia/Ho_Chi_Minh, không múi giờ) | UTC (hiển thị lại bằng `in_tz`) |
| `user_id`/`content` ở bình luận, lưu bút, trả lời, đánh giá… | `author_id`/`body` |
| `posts.user_id` | `posts.author_id` + `posts.blog_id` (chủ blog = tác giả, kiểm bằng verify.sql) |
| `media_assets.album` (chuỗi) + `album_settings` | `media_albums` (slug duy nhất theo blog) + `media_assets.album_id` |
| `json` | `jsonb` |
| thiết lập blog nằm ở `users` (số bài/trang, chữ ký, quyền xem mặc định) | `blogs.posts_per_page/signature/default_visibility/default_allow_comments` |
| giao diện không có trong bộ mẫu mới (vd `giay-viet-thu`) | `classic` (token màu đã lưu giữ nguyên; giá trị gốc ở `settings.legacy_theme`) |
| sơ đồ bố cục blog dạng PHP, `sanitized_css`/`css_hash` của bộ lọc PHP | `legacy:normalize`: chuẩn hóa bằng `layout::normalize_schema`, lọc lại CSS riêng bằng bộ lọc Rust |
| `media_assets.path` `y360/media/..` (đĩa public) | `media/..` (đĩa local = `storage/app/private`); ảnh đại diện giữ `y360/avatars/..`/`avatars/..` (đĩa public) |

Id: mọi khóa chính là uuid. Id số của bản cũ đổi thành uuid mang đúng giá trị số (`1001` → `00000000-0000-0000-0000-0000000003e9`; `import.sh` bước 1b, trùng `blog::import::legacy_uuid`), nên giữ được thứ tự cũ, URL cũ `/blog/1001-slug` vẫn tìm ra bài (301 về `/blog/{slug}`; slug trùng trong một blog nhận `-2`, `-3`… theo id), và id mới (uuid v7) luôn lớn hơn id cũ. Riêng `personal_access_tokens.id` giữ số (token `id|bí-mật`). Giữ nguyên: mật khẩu (bcrypt `$2y$`, đăng nhập được trên bản Rust — đã thử), token API, vai trò/quyền (cùng mô hình `saola-permission`, kiểu chủ thể `App\Modules\User\Models\User`), cài đặt quản trị `saola_settings`. Không nhập: `last_seen_at` (bản mới giữ hiện diện trong cache), phiên đăng nhập, cache, hàng đợi, bản dịch `saola_*` (bản mới đọc `lang/*.json`), `blogs.profile_meta`. Bộ cài `storage/app/public/downloads` (~1 GB) không chép: `/tai-ve` đọc `downloads/<app>/release.json`, đồng bộ riêng khi cần.

## Kết quả lần chạy 04/12/2026 (DB dev)
16 người dùng, 16 blog, 41 bài, 98 bình luận, 24 quan hệ bạn bè, 25 lưu bút, 13 ảnh (9 album), 353 module… — số dòng khớp ở cả 30 cặp bảng; `verify.sql` 18/18 kiểm tra đạt (nội dung bài/bình luận giống từng ký tự, thời gian lệch đúng 7 giờ, khóa ngoại 59 ràng buộc không vi phạm). Mở thử 96 trang người dùng + 68 trang bài/ảnh/Blast/nhóm + trang cộng đồng: đều 200 và server render đủ; đăng nhập bằng mật khẩu băm PHP, và các trang thành viên (Cài đặt, Studio, viết/sửa bài, bạn bè, chat, thông báo, quản lý album) đều mở được trên dữ liệu thật.
