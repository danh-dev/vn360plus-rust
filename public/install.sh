#!/bin/sh
# Cài phần mềm của VN 360plus trên macOS hoặc Linux:
#   curl -fsSL https://vn360plus.com/install.sh | sh -s buzz-messenger
#   curl -fsSL https://vn360plus.com/install.sh | sh -s retro-browser
# Tệp tải bằng curl không bị gắn cờ quarantine nên Gatekeeper không chặn; thay vào đó script kiểm mã SHA-256.
set -eu

die() { echo "Lỗi: $*" >&2; exit 1; }

cleanup() {
    [ -d "$tmp/mnt" ] && hdiutil detach -quiet "$tmp/mnt" 2>/dev/null || true
    rm -rf "$tmp"
}

install_mac() {
    if [ "${file%.zip}" != "$file" ]; then
        ditto -x -k "$tmp/$file" "$tmp/unpack"
        from="$tmp/unpack"
    else
        mkdir "$tmp/mnt"
        hdiutil attach -quiet -nobrowse -readonly -mountpoint "$tmp/mnt" "$tmp/$file"
        from="$tmp/mnt"
    fi
    found=$(find "$from" -maxdepth 1 -name '*.app' | head -n 1)
    [ -n "$found" ] || die "Không thấy ứng dụng trong $file."
    name=$(basename "$found")
    dest=${VN360_APPS_DIR:-/Applications}
    [ -w "$dest" ] || dest="$HOME/Applications"
    mkdir -p "$dest"
    if pgrep -f "$dest/$name/Contents/MacOS/" >/dev/null 2>&1; then
        die "$name đang mở. Thoát ứng dụng (⌘Q) rồi chạy lại lệnh."
    fi
    # Chép xong mới thay bản cũ, để lỗi giữa chừng không làm mất ứng dụng đang có.
    rm -rf "$dest/.$name.new"
    ditto "$found" "$dest/.$name.new"
    xattr -dr com.apple.quarantine "$dest/.$name.new" 2>/dev/null || true
    rm -rf "$dest/$name"
    mv "$dest/.$name.new" "$dest/$name"
    echo "Đã cài $dest/$name"
}

install_linux() {
    bin="$HOME/.local/bin"
    menu="$HOME/.local/share/applications"
    mkdir -p "$bin" "$menu"
    chmod +x "$tmp/$file"
    mv -f "$tmp/$file" "$bin/$app.AppImage"
    cat > "$menu/$app.desktop" <<DESKTOP
[Desktop Entry]
Type=Application
Name=$title
Exec="$bin/$app.AppImage"
Terminal=false
Categories=Network;
DESKTOP
    echo "Đã cài $bin/$app.AppImage (có trong menu ứng dụng)."
    echo "Nếu không mở được vì thiếu FUSE, cài gói libfuse2 (hoặc libfuse2t64)."
}

# Cả script nằm trong hàm: tải dở giữa chừng thì không lệnh nào chạy.
main() {
    app=${1:-}
    case "$app" in
        buzz-messenger) title='Buzz! Messenger' ;;
        retro-browser) title='Retro Browser' ;;
        *) die "Chọn phần mềm: sh -s buzz-messenger hoặc sh -s retro-browser" ;;
    esac

    os=$(uname -s)
    arch=$(uname -m)
    # Terminal chạy qua Rosetta báo x86_64 dù máy là Apple Silicon.
    if [ "$os" = Darwin ] && [ "$(sysctl -n hw.optional.arm64 2>/dev/null || true)" = 1 ]; then
        arch=arm64
    fi
    case "$os/$arch/$app" in
        Darwin/arm64/buzz-messenger) suffix=mac-arm64.zip ;;
        Darwin/x86_64/buzz-messenger) suffix=mac-x64.zip ;;
        Darwin/arm64/retro-browser) suffix=aarch64.dmg ;;
        Linux/x86_64/buzz-messenger) suffix=linux-x86_64.AppImage ;;
        Linux/x86_64/retro-browser) suffix=amd64.AppImage ;;
        *) die "$title chưa có bản cho $os $arch." ;;
    esac

    base="${VN360_BASE:-https://vn360plus.com}/storage/downloads/$app"
    sums=$(curl -fsSL "$base/SHA256SUMS") || die "Không lấy được danh sách tệp từ $base."
    line=$(printf '%s\n' "$sums" | grep -- "$suffix\$" | head -n 1) || die "Máy chủ chưa có tệp $suffix."
    sha=${line%% *}
    path=${line##* }
    file=${path##*/}

    tmp=$(mktemp -d)
    trap cleanup EXIT
    trap 'exit 1' INT TERM
    echo "Đang tải $file ..."
    curl -fL --progress-bar -o "$tmp/$file" "$base/$path" || die "Tải tệp thất bại."
    if command -v sha256sum >/dev/null 2>&1; then
        got=$(sha256sum "$tmp/$file")
    else
        got=$(shasum -a 256 "$tmp/$file")
    fi
    [ "${got%% *}" = "$sha" ] || die "Mã SHA-256 không khớp, đã hủy cài đặt."

    if [ "$os" = Darwin ]; then install_mac; else install_linux; fi
}

main "$@"
