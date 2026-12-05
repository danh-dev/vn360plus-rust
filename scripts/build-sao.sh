#!/usr/bin/env bash
# Biên dịch view Saola theo kiến trúc context/theme/module bằng saola-compiler (rust-saoc):
#   nguồn : resources/saola/<context>/themes/<theme>/views/{layouts,components,partials,modules/<module>}/<tên>.sao
#           (<theme> = defaultTheme trong resources/saola/<context>/context.manifest.json)
#   khoá view = <context>.<đường dẫn bỏ đuôi, '/' → '.'>, vd modules/auth/login.sao → web.modules.auth.login
#   JS cho client → resources/js/saola/<context>/views/<đường dẫn>.ts   (TypeScript, như bản PHP `compiled.views = web/views`; app.ts nạp bằng import.meta.glob, khoá view suy ra từ đường dẫn)
#   Jinja cho SSR → resources/views/<context>/<đường dẫn>.html     (view `web.modules.auth.login`, trùng khoá registry — không namespace)
# Đây là đầu ra SINH TỰ ĐỘNG (có commit để chạy Rust không cần Node): sửa .sao rồi chạy lại script, đừng sửa tay.
# Mọi view phải có bản SSR: compiler từ chối (code chỉ chạy ở client) thì script DỪNG, trừ khi khoá view có trong
# resources/saola/csr-only.txt (mỗi dòng một khoá) — khi đó chỉ sinh JS.
# `--check`: không ghi, chỉ báo lỗi nếu đầu ra đã commit khác đầu ra hiện tại của compiler.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
# rust-saoc: $RUST_SAOC > bản build cục bộ ../saola-compiler (khi phát triển compiler) > `rust-saoc` trong PATH (cargo install saola-compiler --bin rust-saoc).
SAOC="${RUST_SAOC:-}"
[ -n "$SAOC" ] || { [ -x ../saola-compiler/target/debug/rust-saoc ] && SAOC=../saola-compiler/target/debug/rust-saoc; } || true
[ -n "$SAOC" ] || SAOC="$(command -v rust-saoc || true)"
[ -x "$SAOC" ] || { echo "Không thấy rust-saoc. Cài: cargo install saola-compiler --bin rust-saoc (hoặc đặt RUST_SAOC)." >&2; exit 1; }
CHECK=0; [ "${1:-}" = "--check" ] && CHECK=1
JS=resources/js/saola; SSR=resources/views
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
status=0
# Context `admin` do gói saola-admin sở hữu (theme classic/material, view dùng chung); project chỉ giữ phần của mình:
#   resources/saola/admin/context.manifest.json            → { "defaultTheme": "classic" | "material" }
#   resources/saola/admin/views/**                         → view riêng của project, dùng được với mọi theme (vd components/feedback-detail.sao)
#   resources/saola/admin/themes/<theme>/views/**          → ghi đè một view của gói theo cùng đường dẫn
# Nguồn gói: bản saola-admin cargo đã tải (hoặc $SAOLA_ADMIN_DIR) qua symlink `.saola-admin` do scripts/link-admin.sh tạo. Gói + phần của project được trộn ở thư mục tạm, không chép ngược vào project.
scripts/link-admin.sh
ADMIN_PKG=".saola-admin/resources/saola/admin"
stage_admin() { # $1 = theme, $2 = thư mục đích (chứa views của theme đã trộn)
  local theme="$1" dest="$2" pkg="$ADMIN_PKG/themes/$1/views"
  [ -d "$pkg" ] || { echo "Gói saola-admin không có theme '$theme' ($pkg). Sửa defaultTheme hoặc nâng saola-admin." >&2; return 1; }
  mkdir -p "$dest"; cp -R "$pkg/." "$dest/"
  [ -d resources/saola/admin/themes/$theme/views ] && cp -R "resources/saola/admin/themes/$theme/views/." "$dest/"
  [ -d resources/saola/admin/views ] && cp -R "resources/saola/admin/views/." "$dest/"
  return 0
}
for manifest in resources/saola/*/context.manifest.json; do
  ctx="$(basename "$(dirname "$manifest")")"
  theme="$(sed -n 's/.*"defaultTheme": *"\([^"]*\)".*/\1/p' "$manifest")"
  root="resources/saola/$ctx/themes/$theme/views"
  if [ "$ctx" = admin ]; then
    root="$TMP/admin-src/$theme"
    stage_admin "$theme" "$root" || { status=1; continue; }
  fi
  [ -d "$root" ] || { echo "Thiếu $root" >&2; status=1; continue; }
  while IFS= read -r f; do
    rel="${f#"$root"/}"; rel="${rel%.sao}"; key="$ctx.${rel//\//.}"
    mkdir -p "$TMP/js/$ctx/views/$(dirname "$rel")" "$TMP/ssr/$ctx/$(dirname "$rel")"
    "$SAOC" view-file "$f" --view-path="$key" > "$TMP/js/$ctx/views/$rel.ts" || { echo "JS lỗi: $f" >&2; status=1; continue; }
    if ssr="$("$SAOC" view-ssr "$f")"; then
      printf '%s' "$ssr" > "$TMP/ssr/$ctx/$rel.html"
    elif grep -qx "$key" resources/saola/csr-only.txt 2>/dev/null; then :
    else
      echo "SSR bị từ chối cho $key ($f): $ssr" >&2; echo "(đưa '$key' vào resources/saola/csr-only.txt nếu view chỉ chạy ở client)" >&2; status=1
    fi
  done < <(find "$root" -name '*.sao' | sort)
done
mkdir -p "$TMP/js" "$TMP/ssr"
if [ "$CHECK" = 1 ]; then
  for d in "$TMP"/js/*/; do c="$(basename "$d")"; diff -r "$d" "$JS/$c" >/dev/null 2>&1 || { echo "cũ: $JS/$c (chạy npm run build:sao)" >&2; status=1; }; done
  for d in "$TMP"/ssr/*/; do c="$(basename "$d")"; diff -r "$d" "$SSR/$c" >/dev/null 2>&1 || { echo "cũ: $SSR/$c (chạy npm run build:sao)" >&2; status=1; }; done
elif [ "$status" = 0 ]; then
  for d in "$TMP"/js/*/; do c="$(basename "$d")"; rm -rf "$JS/$c"; mkdir -p "$JS"; cp -R "$d" "$JS/$c"; done
  for d in "$TMP"/ssr/*/; do c="$(basename "$d")"; rm -rf "$SSR/$c"; mkdir -p "$SSR"; cp -R "$d" "$SSR/$c"; done
fi
exit $status
