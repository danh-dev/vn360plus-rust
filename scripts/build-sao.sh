#!/usr/bin/env bash
# Biên dịch resources/saola/**/*.sao bằng saola-compiler (rust-saoc):
#   JS cho client  → resources/js/views/compiled/<tên>.js (+ .d.ts)
#   Jinja cho SSR  → resources/views/ssr/<tên>.html   (view `ssr.<tên>`)
# <tên> = tên tệp không đuôi (layout `platform` được trang gọi bằng @extends(__layout__ + 'platform')).
# `--check`: không ghi, chỉ báo lỗi nếu đầu ra đã commit khác đầu ra hiện tại của compiler.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
SAOC="${RUST_SAOC:-../saola-compiler/target/debug/rust-saoc}"
[ -x "$SAOC" ] || { echo "Không thấy rust-saoc ($SAOC). Build: (cd ../saola-compiler && cargo build --bin rust-saoc) hoặc đặt RUST_SAOC." >&2; exit 1; }
CHECK=0; [ "${1:-}" = "--check" ] && CHECK=1
JS=resources/js/views/compiled; SSR=resources/views/ssr
mkdir -p "$JS" "$SSR"
status=0
emit() { # <đích> <nội dung>
  if [ "$CHECK" = 1 ]; then printf '%s' "$2" | cmp -s - "$1" || { echo "cũ: $1" >&2; status=1; }; else printf '%s' "$2" > "$1"; fi
}
while IFS= read -r f; do
  name="$(basename "${f%.sao}")"
  emit "$JS/$name.js" "$("$SAOC" view-file "$f")"$'\n'
  emit "$JS/$name.d.ts" $'declare const factory: (data?: Record<string, any>, systemData?: Record<string, any>) => any;\nexport default factory;\nexport { factory as ViewFactory };\n'
  emit "$SSR/$name.html" "$("$SAOC" view-ssr "$f")"
done < <(find resources/saola -name '*.sao' | sort)
exit $status
