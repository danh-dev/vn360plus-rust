# Trang trí blog bằng CSS

CSS là vài dòng chữ quy định blog của bạn trông thế nào. Không cần biết lập trình: chọn đoạn mẫu bên dưới, đổi màu theo ý thích rồi dán vào.

## Làm thử trong một phút

1. Bấm **Sao chép** ở đoạn này:

```css
body { background-color: #fdeef4; }
.ycntmod .rctop { background: #ff8fbc; color: #ffffff; }
```

2. Mở [Kho giao diện](/kho-giao-dien), kéo xuống ô **Xem thử CSS của bạn**, dán vào và bấm **Xem thử trên blog của tôi**. Nền trang thành hồng nhạt, thanh tiêu đề các khung thành hồng đậm.
3. Ưng rồi thì mở **Blog của tôi → Thiết kế blog → CSS tự tạo**, dán vào và bấm **Lưu CSS**.

Xem thử không đổi gì trên blog. Muốn bỏ CSS đã lưu: xóa trắng ô đó rồi lưu lại.

## Đọc một dòng CSS

```text
.ycntmod .rctop { background: #ff8fbc; color: #ffffff; }
└── đổi phần nào ──┘ └─ đổi cái gì: giá trị ─┘
```

- Phần trước dấu `{` cho biết **đổi chỗ nào** trên blog.
- Trong ngoặc là các cặp **tên: giá trị**, mỗi cặp kết thúc bằng dấu `;`.
- Màu viết dạng `#rrggbb`. Tìm "color picker" để chọn màu và chép mã.

## Blog gồm những phần nào

![Sơ đồ các phần của blog](/static/saola/decor/so-do-blog.svg)

| Phần trên hình | Viết trong CSS |
|---|---|
| 1. Nền cả trang | `body` |
| 2. Khung tên blog (ảnh bìa) | `#yblogtitle .mbd` |
| 3. Tên blog | `.y360-blog-banner-title` |
| 4. Menu của blog | `.y360-blog-subnav` |
| 5. Một khung (module) | `.ycntmod` |
| 6. Thanh tiêu đề khung | `.ycntmod .rctop` |
| 7. Ảnh đại diện | `.y360-avatar` |

## Muốn đổi gì thì chép đoạn đó

### Nền cả trang

Một màu, hoặc hoa văn có sẵn: `/static/saola/decor/canh-hoa.svg` (cánh hoa), `/static/saola/decor/ngoi-sao.svg` (sao), `/static/saola/decor/song-nuoc.svg` (sóng), `/static/saola/decor/la-xanh.svg` (lá).

```css
body { background-color: #16203c; background-image: url("/static/saola/decor/ngoi-sao.svg"); color: #e8ecff; }
```

### Ảnh bìa

Dùng ảnh có sẵn, hoặc ảnh bạn tải lên (đường dẫn bắt đầu bằng `/storage/`). `padding` có số đầu càng lớn thì ảnh bìa càng cao.

```css
#yblogtitle .mbd { background: url("/static/saola/decor/bia-hoa-anh-dao.svg") center bottom no-repeat; background-size: cover; padding: 120px 14px 12px; }
```

### Tên blog

```css
.y360-blog-banner-title { color: #a8336c; background: rgba(255, 255, 255, 0.9); font-family: Georgia, serif; font-style: italic; font-size: 24px; max-width: 460px; }
```

### Menu của blog

```css
.y360-blog-subnav { background: #ffe0ee; }
.y360-blog-subnav a { color: #8a1f56; font-weight: 700; }
```

### Khung và thanh tiêu đề

```css
.ycntmod { background: #ffffff; border: 2px dashed #ff9cc4; border-radius: 14px; box-shadow: 0 3px 10px rgba(0, 0, 0, 0.12); }
.ycntmod .rctop { background: linear-gradient(#fff0f7, #ffd9ea); color: #b0306b; }
```

### Khung trong suốt

Số cuối trong `rgba` là độ đục: `1` kín, `0.5` nửa trong.

```css
.ycntmod { background: rgba(255, 255, 255, 0.7); }
```

### Chữ và liên kết

```css
body { font-family: "Times New Roman", serif; color: #3f2d20; }
a { color: #8a4b22; }
a:hover { color: #c0392b; text-decoration: underline; }
```

### Ảnh đại diện tròn

```css
.y360-avatar { border: 4px solid #ffffff; border-radius: 50%; box-shadow: 0 0 0 3px #ff9cc4; }
```

### Bài viết

```css
.y360-entry h3 { border-bottom: 2px dotted #ffb3d1; padding-bottom: 5px; }
.y360-entry h3 a { color: #a8336c; }
.y360-prose img { border: 5px solid #ffffff; box-shadow: 0 3px 12px rgba(0, 0, 0, 0.2); }
```

### Chỉ riêng một khung

Đổi `calendar` thành mã khung bạn muốn (xem bảng cuối trang).

```css
[data-module-type="calendar"] .rctop { background: #c2185b; color: #ffffff; }
[data-module-type="calendar"] .has-post { background: #c2185b; color: #ffffff; border-radius: 50%; }
```

### Hoa rơi

```css
@keyframes roi { from { background-position: 0 0; } to { background-position: 150px 600px; } }
body { background-image: url("/static/saola/decor/canh-hoa.svg"); animation: roi 20s linear infinite; }
@media (prefers-reduced-motion: reduce) { body { animation: none; } }
```

### Riêng cho điện thoại

```css
@media (max-width: 600px) {
    #yblogtitle .mbd { padding-top: 40px; }
    .ycntmod { border-radius: 4px; }
}
```

## Nhờ AI viết giúp

Bấm **Tải tệp .md** ở đầu trang, đính kèm tệp đó vào trợ lý AI, rồi gửi lời nhắn như sau (đổi phong cách theo ý bạn):

```text
Đọc tài liệu đính kèm và viết CSS cho blog của tôi theo phong cách "quán cà phê ngày mưa":
tông nâu ấm, chữ dễ đọc, khung bo góc nhẹ.
Chỉ dùng bộ chọn và thuộc tính có trong tài liệu, không dùng ảnh từ trang ngoài,
không dùng biến CSS. Trả về một khối CSS duy nhất.
```

Dán kết quả vào ô **Xem thử CSS của bạn**. Nếu có dòng bị loại, chép thông báo đó gửi lại cho AI để sửa.

## Không thấy thay đổi?

| Hiện tượng | Nguyên nhân thường gặp |
|---|---|
| Một dòng không có tác dụng | Thuộc tính không được phép. Trang xem thử và trang cài đặt báo tên dòng bị bỏ |
| Ảnh không hiện | Ảnh ở trang ngoài. Hãy tải ảnh lên blog rồi dùng đường dẫn `/storage/...` |
| Cả đoạn phía sau mất tác dụng | Thiếu dấu `}` hoặc `;` |
| Chữ khó đọc | Đổi nền mà chưa đổi màu chữ |
| Thanh menu trên cùng không đổi | Đúng thiết kế: CSS của bạn chỉ trang trí blog |

## Tra cứu

### Mã của từng khung

| Mã | Khung |
|---|---|
| `profile` | Hồ sơ (ảnh `.y360-avatar`, tên `.y360-nick`) |
| `blast` | Dòng Blast |
| `moods` | Tâm trạng (`.y360-moods`) |
| `entries` | Danh sách bài viết (`.y360-entry`, ngày đăng `.y360-entry-meta`) |
| `photos` | Hình ảnh (`.y360-photo-thumbs img`) |
| `latest` | Bài mới nhất |
| `folders` | Thư mục riêng |
| `calendar` | Lịch (`.y360-cal`, ngày có bài `.has-post`) |
| `search` | Tìm trong blog (`.y360-input`, nút `.y360-gbtn`) |
| `counter` | Thống kê |
| `about_blog` | Blog về tôi |
| `tags` | Mây thẻ (`.y360-badge`) |
| `lists` | Sở thích |
| `recent_comments` | Bình luận mới nhất |
| `favorite_blogs` | Blog yêu thích |
| `friends` | Bạn bè (`.y360-friend-tile`) |
| `visitors` | Khách ghé thăm |
| `music` | Góc nhạc nền |
| `guestbook` | Bình luận nhanh |
| `custom_rich` | Khung bạn tự tạo (`.y360-prose`) |

Chọn riêng từng trang của blog: `body.blog_my` (trang chủ blog), `body.guestbook` (sổ lưu bút), `body.profile_view` (hồ sơ).

### Thuộc tính được phép

- **Màu và nền:** `color`, `background`, `background-color`, `background-image`, `background-position`, `background-repeat`, `background-size`, `background-attachment`, `background-clip`, `background-origin`, `opacity`, `mix-blend-mode`
- **Viền và bóng:** `border`, `border-top`, `border-right`, `border-bottom`, `border-left`, `border-width`, `border-style`, `border-color`, `border-radius`, `border-top-left-radius`, `border-top-right-radius`, `border-bottom-left-radius`, `border-bottom-right-radius`, `outline`, `outline-color`, `outline-style`, `outline-width`, `box-shadow`, `text-shadow`
- **Chữ:** `font-family`, `font-size`, `font-weight`, `font-style`, `line-height`, `letter-spacing`, `text-align`, `text-decoration`, `text-transform`
- **Khoảng cách:** `padding`, `padding-top`, `padding-right`, `padding-bottom`, `padding-left`, `margin`, `margin-top`, `margin-right`, `margin-bottom`, `margin-left`, `gap`, `max-width`, `min-height`
- **Hiệu ứng:** `filter`, `backdrop-filter`, `-webkit-backdrop-filter`, `transform`, `transform-origin`, `transition`, `transition-property`, `transition-duration`, `transition-timing-function`, `transition-delay`, `animation`, `animation-name`, `animation-duration`, `animation-timing-function`, `animation-delay`, `animation-iteration-count`, `animation-direction`, `animation-fill-mode`
- **Khác:** `cursor`, `list-style`, `list-style-type`, `list-style-image`, `list-style-position`, `z-index` (từ -10 đến 50), `overflow`, `overflow-x`, `overflow-y`

### Giới hạn

- Tối đa 32 KB và 300 quy tắc.
- Không dùng được: biến CSS (`--ten`), `@import`, `@font-face`, `position`, `display`, `width`, `height`, ảnh từ trang ngoài.
- Chỉ hỗ trợ `@media` và `@keyframes`.
- Bộ chọn dạng `[...]` chỉ nhận `[data-module-type]` và `[data-page-context]`.
- `body`, `html`, `:root` là toàn bộ blog. Nền (`background...`) khai cho chúng phủ cả trang.
- Không đổi được thanh menu trên cùng, thanh báo cáo vi phạm và khung quản trị.
