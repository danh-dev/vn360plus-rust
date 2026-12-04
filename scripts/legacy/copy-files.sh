#!/usr/bin/env bash
# Chép tệp đính kèm của bản PHP cũ sang cấu trúc lưu trữ của vn360plus-rust (đi kèm import.sh; DB đã đổi đường dẫn tương ứng).
#   LEGACY_APP=../vn360plus scripts/legacy/copy-files.sh
#   - ảnh đại diện/ảnh bìa (đĩa public):  y360/avatars, avatars  -> storage/app/public/  (giữ nguyên đường dẫn tương đối)
#   - media blog (đĩa local):            public/y360/media/..   -> storage/app/private/media/..   (DB: 'y360/media/x' -> 'media/x')
# Không chép storage/app/public/downloads (bộ cài, ~1 GB): trang /tai-ve của bản mới tự đọc `downloads/<app>/release.json`, đồng bộ riêng khi cần.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/../.."
OLD="${LEGACY_APP:-../vn360plus}/storage/app/public"
[ -d "$OLD" ] || { echo "Không thấy $OLD (đặt LEGACY_APP)" >&2; exit 1; }
mkdir -p storage/app/public storage/app/private/media
for d in y360/avatars avatars; do [ -d "$OLD/$d" ] && { mkdir -p "storage/app/public/$d"; rsync -a "$OLD/$d/" "storage/app/public/$d/"; }; done
[ -d "$OLD/y360/media" ] && rsync -a "$OLD/y360/media/" storage/app/private/media/
echo "avatars: $(find storage/app/public/y360/avatars storage/app/public/avatars -type f 2>/dev/null | wc -l | tr -d ' ') tệp; media: $(find storage/app/private/media -type f | wc -l | tr -d ' ') tệp"
