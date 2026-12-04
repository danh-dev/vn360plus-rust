# Chuyển view .sao gốc của vn360plus sang vn360plus-rust

Trạng thái trên nhánh `feat/original-sao` (04/12/2026).

## Đã xong
- 42 view gốc (`resources/saola/web/themes/default/views`: layouts `y360`/`base`, components, partials, modules) được chép nguyên và **biên dịch được cả JS lẫn SSR Jinja** (`npm run build:sao`).
- `@pageStart/@pageEnd` → kế thừa `_system/app.html`; `<link rel=stylesheet>` của layout/trang vào `<head>` qua block `head_assets` (compiler 4/12).
- Tài nguyên: `public/static/saola/{y360.css,decor,fonts,emoticons,brand,sounds,messenger}`.
- Bản dịch: `lang/{vi,en}.json` sinh từ lang PHP (`scripts/build-lang.sh`), nạp qua `FileLanguageStore`; client nhận phạm vi `web` (y360 + site.profile) trong `APP_CONFIGS.i18n`.
- Dữ liệu dùng chung mọi trang (`saola::with_shared`): `authUser`, `csrfToken`, `flashNotice`, `pageTheme`; `__site` (mặc định) vào SSR và `systemData`.
- Handler đăng nhập/đăng ký/Google đã trả `@vars` đúng tên view gốc.

## Còn lại (chặn việc bật SSR đủ cho mọi trang)
1. **View-model**: mỗi handler phải trả đúng `@vars` và đúng dạng phần tử mà view gốc đọc (vd nhóm: `members`, `owner_url`, `avatar`, `time_label`, `content_html`, `can_delete`; PHP controller dựng sẵn các trường này). SemiStrict của MiniJinja báo lỗi khi thiếu khoá → trang rơi về CSR (`data-server-rendered="false"`). Trang đã kiểm: `/nhom` lỗi vì thiếu `g['members']`.
2. **Form/route web**: view gốc post tới route web của PHP (`/nhom/{slug}/tham-gia`, `/nhom-chu-de/{id}` DELETE, `/viet-bai`, `/cai-dat`, …). Bản Rust mới có GET cho cộng đồng/album, còn thao tác ghi nằm ở `/api/*`.
3. `__site` đọc từ SettingsStore (nhóm general/branding/seo/contact/company chưa đăng ký ở Rust).
4. Trang chưa có route Rust: chat, album-manage, gallery, photo, css-guide, forgot/reset, notices, about/privacy/terms/downloads/download-app, users/profile, blast/show, profile/show.
