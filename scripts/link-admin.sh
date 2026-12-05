#!/usr/bin/env bash
# Trỏ `.saola-admin` (symlink, không commit) tới thư mục gói saola-admin mà project đang dùng, để build:sao, Vite và tsc cùng đọc một nguồn.
#   - Mặc định: bản cargo đã tải theo Cargo.lock (không cần clone saola-admin).
#   - Sửa saola-admin cục bộ: SAOLA_ADMIN_DIR=../saola-admin npm run build:sao (đường dẫn tương đối tính từ thư mục project).
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
if [ -n "${SAOLA_ADMIN_DIR:-}" ]; then
  dir="$(cd "$SAOLA_ADMIN_DIR" && pwd)"
else
  dir="$(cargo metadata --format-version 1 --locked 2>/dev/null | node -e '
    const d = JSON.parse(require("fs").readFileSync(0, "utf8"));
    const p = d.packages.find((x) => x.name === "saola-admin");
    if (!p) { console.error("Cargo.lock không có saola-admin"); process.exit(1); }
    console.log(require("path").dirname(p.manifest_path));')"
fi
[ -d "$dir/resources/saola/admin" ] || { echo "Thiếu $dir/resources/saola/admin (gói saola-admin >= 0.2.0)." >&2; exit 1; }
ln -sfn "$dir" .saola-admin
