# Chuyển view .sao gốc của vn360plus sang vn360plus-rust

Trạng thái trên nhánh `feat/original-sao` (04/12/2026).

## Đã xong
- 42 view gốc (`resources/saola/web/themes/default/views`: layouts `y360`/`base`, components, partials, modules) được chép nguyên và **biên dịch được cả JS lẫn SSR Jinja** (`npm run build:sao`).
- `@pageStart/@pageEnd` → kế thừa `_system/app.html`; `<link rel=stylesheet>` của layout/trang vào `<head>` qua block `head_assets` (compiler 4/12).
- Tài nguyên: `public/static/saola/{y360.css,decor,fonts,emoticons,brand,sounds,messenger}`.
- Bản dịch: `lang/{vi,en}.json` sinh từ lang PHP (`scripts/build-lang.sh`), nạp qua `FileLanguageStore`; client nhận phạm vi `web` (y360 + site.profile) trong `APP_CONFIGS.i18n`.
- Dữ liệu dùng chung mọi trang (`saola::with_shared`): `authUser`, `csrfToken`, `flashNotice`, `pageTheme`; `__site` (mặc định) vào SSR và `systemData`.
- Handler đăng nhập/đăng ký/Google đã trả `@vars` đúng tên view gốc.

## Nguyên tắc (04/12)
Đúng **chức năng và cách vận hành**, theo cách của Laravel Rust, không bắt chước cơ chế PHP:
- Handler → service → `Redirect` + flash `status`; form HTML dùng `_method` (PUT/DELETE) đúng như framework hỗ trợ.
- Validate hỏng / lỗi nghiệp vụ (`fail(trường, thông báo)`) → framework redirect lại kèm `errors` + `_old_input` trong session; `saola::with_shared` đọc ra `formErrors`, `old*` cho view gốc.
- Giờ lưu UTC, hiển thị đổi bằng `in_tz("Asia/Ho_Chi_Minh")` (Laravel không có múi giờ toàn ứng dụng); nội dung người dùng thoát HTML trước khi vào `{!! !!}` (`http::viewmodel`).

## Module đã xong (kiểm bằng test hành vi `tests/web_community.rs`, `tests/web_forms.rs`)
- **auth**: đăng nhập sai quay lại form với lỗi + giữ tên đăng nhập, lỗi hiện một lần.
- **nhóm**: lập/vào/rời/giải tán, đăng chủ đề, trả lời, xóa chủ đề/trả lời; flash; thoát HTML.
- **đánh giá**: đăng/xóa, lọc theo loại, lỗi validate quay lại form.
- **bạn bè**: chấp nhận/từ chối/rút lại, xếp nhóm, chặn/bỏ chặn. Sửa lỗi DTO: `PendingRequestDto.id` bị `member.id` ghi đè khi dẹt JSON → thêm `friendship_id`.

- **blog** (`tests/web_blog.rs`): danh sách bài (lọc thẻ/thư mục/tháng/từ khoá, bài riêng tư chỉ chủ thấy, 404), bài viết (thoát HTML, bình luận + trả lời lồng, xóa bình luận theo quyền, xóa bài), lưu bút (riêng tư, xóa), soạn bài (giữ dữ liệu khi lỗi, hẹn giờ theo múi giờ hiển thị, checkbox bình luận/nổi bật, trích dẫn `?trich=`), sửa bài (PUT, chỉ chủ bài). Service thêm `PostFilter`, `folder_counts`, `blog_tags`, `tags_for_posts`; `web_vm.rs` dựng `blog`/`blogSettings`/nhãn cho view gốc.

- **trang chủ + Cộng đồng** (`community/web_home.rs`, view `home/community`): `/` khách = trang chào (blog mỗi ngày, blogger nổi bật, bài mới, mẫu giao diện), `/` thành viên = bảng tin (bài của tôi + bạn bè trộn Blast, phân trang `?page=`, ô đăng Blast `POST /blast`, thống kê, lời mời kết bạn, bạn bè, hoạt động mới, bài của bạn), `/cong-dong?q=&type=` = tìm kiếm 4 loại; `/tim-kiem` chuyển về `/cong-dong`. Chưa có: ảnh bìa bài lấy từ nội dung (đang dùng ảnh đại diện), bài nhóm gia đình/bạn thân trong dòng tin, hoạt động "trả lời bình luận của tôi"/trích dẫn/nhóm/lời giới thiệu, `__site.seo` thật cho tiêu đề trang chủ.
- **tài khoản** (`profile/web_account.rs`): `/users/profile` (đăng nhập) đổi tên hiển thị (chỉ đổi `display_name`, giữ phần còn lại của hồ sơ) và email (chuẩn hoá chữ thường, không trùng), `/users/password` (mật khẩu hiện tại đúng, ≥12 ký tự, nhập lại khớp, khác mật khẩu cũ; xong thu hồi token API và đăng xuất thiết bị khác). Form gửi bằng `fetch` JSON (200/422 `{errors}`) hoặc form thường (chuyển hướng). Bản này nằm cạnh `/cai-dat` — là trang tối giản của khung PHP.
- **Blast** (`blast/web_page.rs`): `/blast/{id}` (khách xem được; người bị chặn 404), trả lời `POST /blast/{id}/tra-loi` (đăng nhập, 300 ký tự, 10 lần/phút), xóa `DELETE /blast-tra-loi/{id}` (tác giả hoặc chủ Blast); nội dung thoát HTML. Đăng Blast từ bảng tin ở `POST /blast`.
- **quên/đặt lại mật khẩu** (`auth/password_reset.rs`): `/quen-mat-khau`, `/dat-lai-mat-khau?token=&email=`; token do `Passwords<User>` của framework giữ (cache, một lần, 60 phút, gắn email, gửi lại tối thiểu cách 60 giây), thư tiếng Việt xếp hàng đợi (cần worker; `MAIL_MAILER=log` ở dev), câu trả lời giống nhau dù email có tài khoản hay không, kiểm token trước khi đổi để nhập sai mật khẩu không đốt token, đổi xong thu hồi mọi token API và đăng xuất các thiết bị khác. Mật khẩu 8–72 ký tự (như PHP; Cài đặt vẫn 6+).
- **chat** (`chat/web_page.rs`): `/tin-nhan` và `/tin-nhan/{id}` (đăng nhập) render view `chat/index` (các khung rỗng + `data-csrf/data-me`); nội dung do `ChatPage.ts` dựng từ `/tin-nhan/du-lieu/*` (bạn bè, lịch sử, gửi, đã xem, ảnh, chưa đọc) — các đường này đã có từ trước và dùng chung dịch vụ với API Buzz!. Cuộc gọi video/thoại, IMVironment: chưa hỗ trợ như bản gốc. `authUser` dùng chung giờ đủ khoá như `toSummaryArray()` (tên hiển thị, ảnh, tagline, theme, tin chưa đọc): thiếu khoá thì SSR rơi về client render.
- **trang tĩnh** (`community/web_static.rs`): `/gioi-thieu`, `/dieu-khoan`, `/chinh-sach-bao-mat`; `/tai-ve` + `/tai-ve/{slug}` (danh mục ở `resources/data/downloads.json`, nhận diện hệ điều hành từ User-Agent, bộ cài đọc từ `downloads/<app>/release.json` trên đĩa `public`; `install.sh`/`install.ps1` ở `public/`); `/thong-bao` (đăng nhập; suy từ dữ liệu có sẵn như PHP, mục sau mốc `notices_seen_at` được tô "Mới", mở trang là đặt mốc). Chưa có: lệnh đồng bộ bộ cài từ GitHub (`y360:downloads:sync`), nên bộ cài chưa có thì trang chỉ có liên kết GitHub; thông báo chưa có nguồn trả lời bình luận của tôi/trích dẫn/nhóm/lời giới thiệu.
- **album** (`media/web_album.rs`): `/{u}/album` (`?album=slug`, chip album theo quyền xem), `/{u}/album/{id}` trang ảnh (trước/sau trong album, bình luận, ảnh của album bị ẩn → 404), tải tối đa 10 ảnh theo tên album (chưa có thì tạo), đổi quyền album, xóa ảnh, `/cai-dat-blog/quan-ly-album` (thêm/sửa/xóa album trống), bình luận ảnh (thoát HTML, chủ ảnh/blog xoá được). `/{u}/album/{id}` chỉ nhận id ảnh (như PHP); lọc album bằng `?album=slug`, vì router client chọn view theo mẫu URL.
- **trang chủ 360°** (`portal_web.rs`, `profile/show` + `components/portal-module`): 23 loại module theo sơ đồ bố cục (khách không nhận dữ liệu module đã gỡ), lịch tháng (`?m=`), dải tâm trạng (`?tam_trang=`), bình luận mới, lưu bút, khách ghé thăm (chủ blog thấy), ảnh album, blog yêu thích, đếm lượt xem; ghi: thêm/xóa module tự tạo (nội dung thoát HTML), lưu bố cục từ JS (`PUT /cai-dat-blog/layout`), hoàn tác, đổi giao diện (`apply_preset_tokens` = áp bộ màu của mẫu), yêu thích/bỏ yêu thích, báo cáo.
- **hồ sơ `/{username}/profile`**: giới thiệu, danh sách sở thích, blog yêu thích, lời giới thiệu từ bạn bè (chỉ bạn bè được viết; chờ duyệt; chủ duyệt/xóa, tác giả xóa của mình), đánh giá gần đây.

- **cài đặt tài khoản `/cai-dat`**: hồ sơ, sở thích (tối đa 10), danh sách yêu thích (mỗi dòng một mục), giao diện tài khoản (`pageTheme` lưu ở `user_preferences.settings.theme`), hiện trạng thái trực tuyến, ảnh đại diện, đổi mật khẩu (sửa lỗi: ô nhập lại mật khẩu trước đây không được kiểm — mật khẩu vẫn đổi khi hai ô lệch nhau).
- **Blog Studio `/cai-dat-blog`** (`studio_web.rs`): nhận dạng (tên, đường dẫn, mô tả, chữ ký), mặc định bài viết, phông/hoạ tiết, mẫu bố cục, module (đổi tên/gỡ/ẩn tiêu đề/sửa nội dung), giao diện (bộ màu, con trỏ, độ mờ, CSS riêng được lọc kèm cảnh báo), nhạc nền (YouTube/Spotify/SoundCloud: mã nhúng do server dựng, liên kết lạ bị từ chối), thư mục, xuất dữ liệu JSON.

## Còn lại (chặn việc bật SSR đủ cho mọi trang)
1. **View-model**: mỗi handler phải trả đúng `@vars` và đúng dạng phần tử mà view gốc đọc (vd nhóm: `members`, `owner_url`, `avatar`, `time_label`, `content_html`, `can_delete`; PHP controller dựng sẵn các trường này). SemiStrict của MiniJinja báo lỗi khi thiếu khoá → trang rơi về CSR (`data-server-rendered="false"`). Trang đã kiểm: `/nhom` lỗi vì thiếu `g['members']`.
2. **Form/route web** (đã xong cho nhóm/đánh giá/bạn bè; còn blog, hồ sơ, album, chat…): view gốc post tới route web của PHP (`/nhom/{slug}/tham-gia`, `/nhom-chu-de/{id}` DELETE, `/viet-bai`, `/cai-dat`, …). Bản Rust mới có GET cho cộng đồng/album, còn thao tác ghi nằm ở `/api/*`.
3. `__site` đọc từ SettingsStore (nhóm general/branding/seo/contact/company chưa đăng ký ở Rust).
4. **chưa chuyển**: tải tệp lên trong cài đặt (ảnh hiển thị khác, ảnh bìa, ảnh nền/con trỏ riêng, tệp nhạc: Rust chưa có chỗ lưu cho các thứ này), liên kết Google trong cài đặt, kho giao diện, `themeEditor` của hộp thoại đổi theme (danh sách mẫu/màu, hiện còn rỗng), xem thử theme, RSS, `gallery` (kho giao diện), `profile/settings`, `profile/blog-settings`.
5. Trang chưa có route Rust: gallery, css-guide, profile/show (đã thay bằng `profile/web_handlers` + trang 360° ở `/{username}`).
