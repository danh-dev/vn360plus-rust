#!/usr/bin/env bash
# Xuất dữ liệu từ DB của bản PHP cũ (vn360plus), chuẩn hóa và nhập vào DB của vn360plus-rust (schema mới).
#
#   LEGACY_URL=postgres://user:pass@host:5432/vn360plus  TARGET_URL=postgres://user:pass@host:5432/vn360plus_rust  scripts/legacy/import.sh
#
# URL phải đúng như nhìn từ nơi chạy psql. Mặc định psql/pg_dump chạy trong container `saolabs-postgres` (đặt PSQL/PG_DUMP để đổi),
# nên cổng là cổng NỘI BỘ của container (5432), không phải cổng publish ra máy chủ (5433).
# Các bước: (1) dựng schema tạm `legacy` trong DB đích từ cấu trúc bảng cũ và chép dữ liệu thô qua COPY; (2) transform.sql chuẩn hóa vào bảng thật
# trong MỘT giao dịch (xóa sạch dữ liệu nghiệp vụ đích trước, nên chạy lại được); (2b) `legacy:normalize` của ứng dụng đưa bố cục blog/CSS riêng về dạng chuẩn; (3) xóa schema tạm; (4) in số dòng cũ/mới để đối chiếu.
# DB cũ chỉ được ĐỌC. Tệp đính kèm chép riêng bằng copy-files.sh.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
: "${LEGACY_URL:?cần LEGACY_URL}"; : "${TARGET_URL:?cần TARGET_URL}"
PSQL="${PSQL:-docker exec -i saolabs-postgres psql}"
PG_DUMP="${PG_DUMP:-docker exec -i saolabs-postgres pg_dump}"
TABLES=(users blogs blog_themes blog_modules blog_reports blog_daily_stats folders posts tags post_tag comments favorite_blogs layout_revisions
        album_settings media_assets media_comments friendships friend_circles user_blocks blasts blast_replies guestbook_entries testimonials user_lists
        profile_visits chat_messages community_picks interest_groups group_members group_topics group_replies reviews
        roles permissions permission_role role_assignments personal_access_tokens saola_settings)
old() { $PSQL "$LEGACY_URL" -v ON_ERROR_STOP=1 -At "$@"; }
new() { $PSQL "$TARGET_URL" -v ON_ERROR_STOP=1 "$@"; }

echo "== 1/4 nạp bản chụp dữ liệu cũ vào schema legacy"
new -q -c "DROP SCHEMA IF EXISTS legacy CASCADE; CREATE SCHEMA legacy;"
for t in "${TABLES[@]}"; do
  # chỉ cấu trúc bảng (pre-data: không khóa ngoại/chỉ mục); an toàn để đổi tên schema vì không chứa dữ liệu người dùng
  $PG_DUMP "$LEGACY_URL" --section=pre-data --no-owner --no-privileges -t "public.$t" | grep -v '^\\\(restrict\|unrestrict\)' | sed -E 's/(^|[^A-Za-z0-9_])public\./\1legacy./g' | $PSQL "$TARGET_URL" -q -v ON_ERROR_STOP=1 >/dev/null
  old -c "COPY public.$t TO STDOUT" | $PSQL "$TARGET_URL" -q -v ON_ERROR_STOP=1 -c "COPY legacy.$t FROM STDIN"
done

echo "== 1b/4 đổi id số của bản chụp sang uuid (id → uuid mang giá trị số cũ: 1001 → 00000000-0000-0000-0000-0000000003e9)"
# Quy tắc này trùng `blog::import::legacy_uuid` và URL cũ `/blog/1001-slug`; giữ thứ tự cũ (nhỏ hơn mọi uuid v7 mới).
# Ngoại lệ: id của personal_access_tokens giữ số (token API có dạng `id|bí-mật`, app Buzz! đang giữ).
new -q <<'SQL'
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT table_name AS t, column_name AS c FROM information_schema.columns
           WHERE table_schema = 'legacy' AND data_type IN ('bigint', 'integer')
             AND (column_name = 'id' OR column_name LIKE '%\_id')
             AND NOT (table_name = 'personal_access_tokens' AND column_name = 'id')
  LOOP
    EXECUTE format('ALTER TABLE legacy.%I ALTER COLUMN %I DROP DEFAULT', r.t, r.c);
    EXECUTE format('ALTER TABLE legacy.%I ALTER COLUMN %I TYPE uuid USING lpad(to_hex(%I), 32, ''0'')::uuid', r.t, r.c, r.c);
  END LOOP;
END $$;
SQL

echo "== 2/4 chuẩn hóa và nhập (một giao dịch)"
$PSQL "$TARGET_URL" -v ON_ERROR_STOP=1 -q < transform.sql

echo "== 2b/4 chuẩn hóa theo mã của ứng dụng (bố cục blog, lọc lại CSS riêng) — cần DATABASE_URL trong .env trỏ tới DB đích"
(cd ../.. && ${NORMALIZE_CMD:-./target/debug/vn360plus legacy:normalize})

echo "== 3/4 dọn schema tạm (giữ lại để đối chiếu nếu KEEP_LEGACY=1)"
[ "${KEEP_LEGACY:-0}" = 1 ] || new -q -c "DROP SCHEMA legacy CASCADE"

echo "== 4/4 đối chiếu số dòng (cũ → mới)"
for pair in users:users users:user_profiles users:user_preferences blogs:blogs blog_themes:blog_themes blog_modules:blog_modules posts:posts comments:comments \
            friendships:friendships blasts:blasts blast_replies:blast_replies guestbook_entries:guestbook_entries media_assets:media_assets tags:tags post_tag:post_tag \
            folders:folders favorite_blogs:favorite_blogs interest_groups:interest_groups group_topics:group_topics group_replies:group_replies reviews:reviews \
            user_lists:user_lists profile_visits:profile_visits chat_messages:chat_messages community_picks:community_picks layout_revisions:layout_revisions \
            blog_daily_stats:blog_daily_stats roles:roles permissions:permissions role_assignments:role_assignments; do
  o="${pair%%:*}"; n="${pair##*:}"
  co=$(old -c "select count(*) from public.$o"); cn=$($PSQL "$TARGET_URL" -At -c "select count(*) from public.$n")
  printf '%-22s %6s -> %-6s %s\n' "$o→$n" "$co" "$cn" "$([ "$co" = "$cn" ] && echo ok || echo LỆCH)"
done
