#!/usr/bin/env bash
# Gộp lang PHP của bản gốc (../vn360plus/lang/<locale>/{y360,site,saola}.php) thành lang/<locale>.json cho saola-kit (FileLanguageStore).
# Khoá `y360.nav.home` = cây {"y360":{"nav":{"home":…}}}. Cần `php` (chỉ lúc sinh; chạy Rust không cần).
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
SRC="${LANG_SRC:-../vn360plus/lang}"
for locale in vi en; do
  [ -d "$SRC/$locale" ] || continue
  php -r '
    $dir = $argv[1]; $tree = [];
    foreach (["y360", "site", "saola"] as $group) {
        $file = "$dir/$group.php";
        if (is_file($file)) { $tree[$group] = require $file; }
    }
    echo json_encode($tree, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT), "\n";
  ' "$SRC/$locale" > "lang/$locale.json"
  echo "lang/$locale.json ($(wc -c < "lang/$locale.json") byte)"
done
