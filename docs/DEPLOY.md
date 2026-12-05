# Triển khai vn360plus-rust lên production (thay bản PHP)

Máy chủ: máy gehihi đang chạy bản PHP (`/var/www/vn360plus`, PHP 8.4-fpm, PostgreSQL, supervisor `vn360plus-reverb` ở 127.0.0.1:8361, nginx + certbot cho vn360plus.com). Bản Rust chạy trong thư mục riêng. Bản PHP và DB của nó giữ nguyên, chuyển sang `php.vn360plus.com` (noindex, Reverb PHP ở 127.0.0.1:8362) để đối chiếu và quay lại.

## 1. Thứ cần có trên máy

```
/var/www/vn360plus-rust/
  vn360plus            binary (musl, liên kết tĩnh: không phụ thuộc glibc của máy)
  .env                 chỉ nằm trên máy, deploy không bao giờ ghi đè
  public/              tài sản tĩnh + public/build (Vite)
  resources/views/     Jinja SSR (sinh từ .sao) + view hệ thống
  lang/                từ điển hạt giống (lang:sync đưa vào DB)
  scripts/legacy/      chỉ dùng lúc chuyển dữ liệu
  storage/             app/public (ảnh đại diện, bộ cài), app/private (media blog), logs
```

Ứng dụng đọc `lang/` và `resources/views/` theo **thư mục đang chạy**, nên dịch vụ phải có `WorkingDirectory=/var/www/vn360plus-rust`. Chỉ đặt `APP_BASE_PATH` thì không đủ.

## 2. `.env` production (đổi từ `.env` của bản PHP)

Bản gốc ở `.env.production` trên máy dev (bị `.gitignore`): giá trị không bí mật đã điền, khoá bí mật (`APP_KEY`, mật khẩu trong `DATABASE_URL`, `REVERB_APP_*`, `MAIL_PASSWORD`, `GOOGLE_*`) chép từ `/var/www/vn360plus/.env`. `npm run deploy` đưa nó lên thành `DEPLOY_DEST/.env` chỉ khi máy chưa có `.env`, và dừng nếu còn khoá bí mật trống; sau đó `.env` trên máy là bản thật, deploy không ghi đè.

| Bản PHP | Bản Rust |
|---|---|
| `DB_HOST/DB_PORT/DB_DATABASE/DB_USERNAME/DB_PASSWORD` | `DATABASE_URL=postgres://vn360plus:…@127.0.0.1:5432/vn360plus_rust` |
| `APP_KEY` | **giữ nguyên** (mật khẩu SMTP trong `saola_settings` được mã hoá bằng khoá này) |
| `APP_URL=https://vn360plus.com`, `APP_ENV=production`, `APP_DEBUG=false` | giữ nguyên |
| `MAIL_*`, `GOOGLE_CLIENT_ID/SECRET` | giữ nguyên (callback vẫn là `/auth/google/callback`) |
| `REVERB_APP_ID/KEY/SECRET`, `REVERB_HOST/PORT/SCHEME` | giữ nguyên (Buzz! nhận cấu hình socket từ API lúc đăng nhập) |
| `REVERB_SERVER_HOST/PORT` | `127.0.0.1` / `8361` |
| — | `SERVER_HOST=127.0.0.1`, `SERVER_PORT=8360`, `LOG_CHANNEL=stderr` (journald giữ log) |
| `SESSION_DRIVER`, `CACHE_STORE`, `QUEUE_CONNECTION` | `database` cả ba (bảng do migration tạo) |

## 3. Dịch vụ (systemd, thay pool PHP + supervisor)

`/etc/systemd/system/vn360plus-web.service` (đổi `serve` thành `queue:work` / `reverb:start` cho `vn360plus-queue.service` / `vn360plus-reverb.service`):

```ini
[Unit]
Description=vn360plus (Rust) web
After=network.target postgresql.service

[Service]
User=vn360plus
WorkingDirectory=/var/www/vn360plus-rust
ExecStart=/var/www/vn360plus-rust/vn360plus serve
Restart=always
KillSignal=SIGTERM
TimeoutStopSec=30

[Install]
WantedBy=multi-user.target
```

Không có tác vụ theo lịch (`schedule:list` rỗng) nên không cần cron.

## 4. nginx

Giữ server block và chứng chỉ của vn360plus.com, chỉ thay phần PHP:

```nginx
client_max_body_size 20m;

location ~ ^/(app|apps)/ {            # Reverb (Buzz!)
    proxy_pass http://127.0.0.1:8361;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_read_timeout 120s;
}

location / {
    proxy_pass http://127.0.0.1:8360;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_set_header X-Forwarded-Host $host;
}
```

Ứng dụng tin proxy 127.0.0.1/::1 (`src/app.rs`). Không có header `X-Forwarded-*` thì IP của mọi khách đều là 127.0.0.1 (giới hạn tần suất dùng chung) và URL sinh ra là `http://`.

## 5. Chuyển đổi lần đầu

Đã gói thành `scripts/server-cutover.sh` (gitignore như `deploy.sh`; `scripts/server-survey*.sh` là khảo sát chỉ đọc): `prepare` → `npm run deploy -- --no-restart` → `switch` (lỗi trước khi đổi nginx thì tự trả PHP về như cũ) → khi cần `rollback`. Các bước dưới đây là những gì script làm.

0. **Diễn tập** trên máy dev bằng bản sao DB production: `pg_dump` production → nạp vào Postgres dev → `scripts/legacy/import.sh` + `verify.sql`. Lần chạy 04/12 mới dùng dữ liệu dev.
1. Điền khoá bí mật vào `.env.production`; trên máy dựng các unit systemd (chưa start), DB `vn360plus_rust` (chủ sở hữu `vn360plus`). Thư mục và `.env` do bước 2 tạo.
2. `npm run deploy -- --no-restart` (mục 6) để chép binary + tài sản.
3. Bản PHP vào bảo trì: `sudo -u vn360plus php8.4 artisan down`; sao lưu: `sudo -u postgres pg_dump -Fc vn360plus > …`.
4. Trên máy, bằng root, trong `/var/www/vn360plus-rust`:
   ```bash
   sudo -u vn360plus ./vn360plus migrate --force          # bảng thuộc role vn360plus
   PSQL="sudo -u postgres psql" PG_DUMP="sudo -u postgres pg_dump" \
     LEGACY_URL=postgresql:///vn360plus TARGET_URL=postgresql:///vn360plus_rust \
     NORMALIZE_CMD="sudo -u vn360plus ./vn360plus legacy:normalize" KEEP_LEGACY=1 scripts/legacy/import.sh
   sudo -u postgres psql postgresql:///vn360plus_rust < scripts/legacy/verify.sql   # 0 ở mọi dòng
   sudo -u postgres psql postgresql:///vn360plus_rust -c 'DROP SCHEMA legacy CASCADE'
   sudo -u vn360plus env LEGACY_APP=/var/www/vn360plus scripts/legacy/copy-files.sh
   sudo -u vn360plus rsync -a /var/www/vn360plus/storage/app/public/downloads/ storage/app/public/downloads/
   sudo -u vn360plus ./vn360plus lang:sync
   for c in admin:grant-feedback admin:grant-post-update admin:grant-roles; do sudo -u vn360plus ./vn360plus $c; done
   ```
   `psql` chạy với quyền `postgres` để đọc DB cũ và ghi vào bảng đã có của DB mới; DB cũ chỉ bị đọc.
5. `supervisorctl stop vn360plus-reverb` (cổng 8361 về tay bản Rust), `systemctl enable --now vn360plus-web vn360plus-queue vn360plus-reverb`.
6. Kiểm tra trước khi đổi nginx: `curl -s --resolve vn360plus.com:443:127.0.0.1 https://vn360plus.com/up`, rồi qua `127.0.0.1:8360` với `Host: vn360plus.com` cho `/`, `/cong-dong`, `/tai-ve`, `/install.sh`, một blog, đăng nhập.
7. Đổi nginx (mục 4), `nginx -t && systemctl reload nginx`. Mọi người phải đăng nhập lại (phiên PHP không dùng được); token Buzz! vẫn giữ.

DNS: thêm bản ghi A `php.vn360plus.com` → IP máy chủ, rồi `certbot --nginx -d php.vn360plus.com --redirect` (script tự chạy nếu DNS đã có). Đăng nhập Google ở bản PHP cần thêm callback `https://php.vn360plus.com/auth/google/callback` trong Google Console.

**Quay lại PHP:** trả cấu hình nginx cũ, `systemctl stop vn360plus-*`, `supervisorctl start vn360plus-reverb`, `artisan up`. Dữ liệu ghi trên bản Rust sau lúc chuyển sẽ không có ở bản PHP.

## 6. Các lần deploy sau

`npm run deploy` (`scripts/deploy.sh`, thông tin máy chủ ở `.deploy.env`, không vào git):

1. Kiểm tra đã commit + push, `cargo test`, `scripts/build-sao.sh --check`.
2. `npm run build`, rồi build binary musl x86_64 trong Docker (`rust:1-bookworm` + `musl-tools`).
3. Sao lưu DB `vn360plus_rust` (giữ 5 bản), rsync binary + `public/` + `resources/views/` + `lang/` (không đụng `.env`, `storage/`).
4. Trên máy: `migrate --force`, `lang:sync`, `systemctl restart vn360plus-web vn360plus-queue vn360plus-reverb`, `y360:downloads:sync` (lỗi thì giữ bản cũ).
5. Kiểm tra các đường dẫn trả 200 ngay trên máy.
