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
    // Khu quản trị: lang của gói admin, dự án đè lên (nhãn module vn360plus: posts, comments, reports…).
    $pkg = $argv[2] . "/admin.php"; $own = "$dir/admin.php";
    $admin = array_replace_recursive(is_file($pkg) ? require $pkg : [], is_file($own) ? require $own : []);
    // Nhãn thêm của bản Rust (cột/trường không có ở bản PHP): resources/lang/admin.<locale>.json.
    $extra = "resources/lang/admin." . basename($dir) . ".json";
    if (is_file($extra)) { $admin = array_replace_recursive($admin, json_decode(file_get_contents($extra), true)); }
    if ($admin) { $tree["admin"] = $admin["admin"]; }
    echo json_encode($tree, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT), "\n";
  ' "$SRC/$locale" "${ADMIN_LANG_SRC:-../admin/lang}/$locale" > "lang/$locale.json"
  echo "lang/$locale.json ($(wc -c < "lang/$locale.json") byte)"
done
