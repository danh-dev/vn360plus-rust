-- Nhập dữ liệu bản PHP cũ (schema `legacy`, nạp bởi import.sh) vào schema mới của vn360plus-rust.
-- Chạy trong MỘT giao dịch; có thể chạy lại (xóa sạch dữ liệu nghiệp vụ đích trước khi nhập).
-- Chuẩn hóa chính:
--   * Thời gian: bản cũ lưu giờ địa phương (Asia/Ho_Chi_Minh, timestamp không múi giờ); bản mới lưu UTC -> chuyển hết.
--   * users cũ (một bảng 30 cột) -> users + user_profiles + user_preferences + user_identities; thiết lập blog nằm ở blogs.
--   * user_id/content -> author_id/body ở bảng bình luận; posts có blog_id; album (chuỗi tên) -> media_albums + media_assets.album_id.
--   * json -> jsonb; giao diện cũ không có trong bộ mẫu mới -> 'classic' (token màu đã lưu giữ nguyên).
--   * Đường dẫn tệp: media 'y360/media/..' (đĩa public) -> 'media/..' (đĩa local); ảnh đại diện giữ 'y360/avatars/..' (đĩa public).
BEGIN;
SET LOCAL TIME ZONE 'UTC';

CREATE OR REPLACE FUNCTION pg_temp.utc(ts timestamp) RETURNS timestamp LANGUAGE sql IMMUTABLE AS
$$ SELECT (ts AT TIME ZONE 'Asia/Ho_Chi_Minh') AT TIME ZONE 'UTC' $$;
CREATE OR REPLACE FUNCTION pg_temp.slugify(s text) RETURNS text LANGUAGE sql IMMUTABLE AS
$$ SELECT trim(both '-' from regexp_replace(lower(translate(lower(s), 'àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ', 'aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd')), '[^a-z0-9]+', '-', 'g')) $$;

TRUNCATE TABLE
  users, user_profiles, user_preferences, user_identities, blogs, blog_themes, blog_modules, blog_reports, blog_daily_stats,
  folders, posts, tags, post_tag, comments, favorite_blogs, layout_revisions, media_albums, media_assets, media_comments,
  friendships, friend_circles, user_blocks, blasts, blast_replies, guestbook_entries, testimonials, user_lists, profile_visits,
  chat_messages, community_picks, interest_groups, group_members, group_topics, group_replies, reviews,
  roles, permissions, permission_role, role_assignments, personal_access_tokens, saola_settings
  RESTART IDENTITY CASCADE;


-- ===== users -> users + user_profiles + user_preferences + user_identities =====
INSERT INTO users (id, username, email, email_verified_at, password, remember_token, created_at, updated_at)
SELECT id, username, lower(email), pg_temp.utc(email_verified_at), password, remember_token, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.users ORDER BY id;

INSERT INTO user_profiles (user_id, display_name, avatar_path, tagline, about, location, birthday, gender, intro_video, interests, extra_avatars, header_image_path, created_at, updated_at)
SELECT id, coalesce(nullif(btrim(display_name), ''), nullif(btrim(name), ''), username), nullif(avatar_path, ''), nullif(tagline, ''), nullif(about, ''), nullif(location, ''),
       birthday, nullif(gender, ''), nullif(intro_video, ''), interests::jsonb, extra_avatars::jsonb, nullif(header_image_path, ''), pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.users ORDER BY id;

INSERT INTO user_preferences (user_id, show_online, locale, notices_seen_at, settings, created_at, updated_at)
SELECT id, coalesce(show_online, true), 'vi', pg_temp.utc(notices_seen_at),
       jsonb_build_object('theme', CASE WHEN theme IN ('classic','plus-purple','hong','xanh-la','dem','hoang-hon','bien','mua-sai-gon','ha-noi-thu','ca-phe-sua') THEN theme ELSE 'classic' END,
                          'legacy_theme', theme, 'is_plus', coalesce(is_plus, false)),
       pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.users ORDER BY id;

INSERT INTO user_identities (user_id, provider, provider_id, email, created_at, updated_at)
SELECT id, 'google', google_id, lower(email), pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.users WHERE google_id IS NOT NULL AND google_id <> '' ORDER BY id;


-- ===== blogs (thiết lập blog nằm ở users cũ) =====
INSERT INTO blogs (id, user_id, slug, title, subtitle, posts_per_page, pageview_count, created_at, updated_at, layout_preset, layout_schema, active_theme_id, audio_config,
                   signature, default_visibility, default_allow_comments)
SELECT b.id, b.user_id, b.slug, b.title, b.subtitle, coalesce(u.posts_per_page, 10), coalesce(b.pageview_count, 0), pg_temp.utc(b.created_at), pg_temp.utc(b.updated_at),
       b.layout_preset, b.layout_schema::jsonb, NULL, b.audio_config::jsonb,
       nullif(u.blog_signature, ''), coalesce(u.default_visibility, 'public'), coalesce(u.default_allow_comments, true)
FROM legacy.blogs b JOIN legacy.users u ON u.id = b.user_id ORDER BY b.id;

INSERT INTO blog_themes (id, blog_id, base_preset_id, design_tokens, raw_custom_css, sanitized_css, css_hash, created_at, updated_at)
SELECT id, blog_id, CASE WHEN base_preset_id IN ('classic','plus-purple','hong','xanh-la','dem','hoang-hon','bien','mua-sai-gon','ha-noi-thu','ca-phe-sua') THEN base_preset_id ELSE 'classic' END, design_tokens::jsonb, raw_custom_css, sanitized_css, css_hash,
       pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.blog_themes ORDER BY id;
UPDATE blogs b SET active_theme_id = (SELECT l.active_theme_id FROM legacy.blogs l WHERE l.id = b.id);


-- ===== bảng cùng cấu trúc (chỉ chuyển múi giờ / kiểu) =====

INSERT INTO blog_modules (id, blog_id, module_key, module_type, title, hide_title, config, is_visible, created_at, updated_at)
SELECT id, blog_id, module_key, module_type, title, hide_title, config::jsonb, is_visible, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.blog_modules ORDER BY id;

INSERT INTO folders (id, blog_id, name, slug, description, sort_order, created_at, updated_at)
SELECT id, blog_id, name, slug, description, sort_order, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.folders ORDER BY id;

INSERT INTO tags (id, name, slug, created_at, updated_at)
SELECT id, name, slug, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.tags ORDER BY id;

INSERT INTO blog_reports (id, blog_id, reporter_id, reason, details, status, created_at, updated_at)
SELECT id, blog_id, reporter_id, reason, details, status, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.blog_reports ORDER BY id;

INSERT INTO blog_daily_stats (id, blog_id, day, views)
SELECT id, blog_id, day, views
FROM legacy.blog_daily_stats ORDER BY id;

INSERT INTO layout_revisions (id, blog_id, layout_preset, layout_schema, created_at)
SELECT id, blog_id, layout_preset, layout_schema, pg_temp.utc(created_at)
FROM legacy.layout_revisions ORDER BY id;

INSERT INTO favorite_blogs (id, blog_id, target_blog_id, note, created_at, updated_at)
SELECT id, blog_id, target_blog_id, note, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.favorite_blogs ORDER BY id;

INSERT INTO friendships (id, requester_id, addressee_id, status, created_at, updated_at)
SELECT id, requester_id, addressee_id, status, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.friendships ORDER BY id;

INSERT INTO friend_circles (id, user_id, friend_id, circle, created_at, updated_at)
SELECT id, user_id, friend_id, circle, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.friend_circles ORDER BY id;

INSERT INTO user_blocks (id, blocker_id, blocked_id, created_at, updated_at)
SELECT id, blocker_id, blocked_id, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.user_blocks ORDER BY id;

INSERT INTO blasts (id, user_id, content, icon, mood_type, link, created_at, updated_at)
SELECT id, user_id, content, icon, mood_type, link, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.blasts ORDER BY id;

INSERT INTO testimonials (id, subject_id, author_id, content, approved_at, created_at, updated_at)
SELECT id, subject_id, author_id, content, pg_temp.utc(approved_at), pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.testimonials ORDER BY id;

INSERT INTO user_lists (id, user_id, type, title, items, created_at, updated_at)
SELECT id, user_id, type, title, items, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.user_lists ORDER BY id;

INSERT INTO chat_messages (id, sender_id, recipient_id, type, body, client_id, read_at, created_at, updated_at)
SELECT id, sender_id, recipient_id, type, body, client_id, pg_temp.utc(read_at), pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.chat_messages ORDER BY id;

INSERT INTO community_picks (id, kind, user_id, title, body, url, created_at, updated_at, deleted_at)
SELECT id, kind, user_id, title, body, url, pg_temp.utc(created_at), pg_temp.utc(updated_at), pg_temp.utc(deleted_at)
FROM legacy.community_picks ORDER BY id;

INSERT INTO interest_groups (id, owner_id, slug, name, description, created_at, updated_at)
SELECT id, owner_id, slug, name, description, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.interest_groups ORDER BY id;

INSERT INTO group_members (id, group_id, user_id, created_at, updated_at)
SELECT id, group_id, user_id, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.group_members ORDER BY id;

-- URL bài chỉ còn slug, duy nhất trong blog: bài trùng slug (cùng tiêu đề) nhận -2, -3… theo id; URL cũ {id}-{slug} vẫn 301 về đây.
-- ponytail: hậu tố đụng slug có sẵn (vd. đã có cả "x" lẫn "x-2") thì chỉ mục unique làm cả lần nhập dừng; diễn tập (DEPLOY.md bước 0) sẽ lộ ra.
INSERT INTO posts (id, blog_id, author_id, folder_id, quoted_post_id, title, slug, content_html, content_blocks, excerpt, visibility, mood, allow_comments, is_highlighted, view_count, published_at, created_at, updated_at, deleted_at)
SELECT id, blog_id, user_id, folder_id, quoted_post_id, title,
       CASE WHEN rn = 1 THEN slug ELSE left(slug, 210) || '-' || rn END,
       content_html, content_blocks::jsonb, excerpt, visibility, mood, allow_comments, is_highlighted, view_count, pg_temp.utc(published_at), pg_temp.utc(created_at), pg_temp.utc(updated_at), pg_temp.utc(deleted_at)
FROM (
    SELECT p.*, b.id AS blog_id, row_number() OVER (PARTITION BY b.id, p.slug ORDER BY p.id) AS rn
    FROM legacy.posts p LEFT JOIN legacy.blogs b ON b.user_id = p.user_id
) p ORDER BY id;

INSERT INTO post_tag (post_id, tag_id) SELECT post_id, tag_id FROM legacy.post_tag ORDER BY 1, 2;

INSERT INTO comments (id, post_id, parent_id, author_id, body, created_at, updated_at, deleted_at)
SELECT id, post_id, parent_id, user_id, content, pg_temp.utc(created_at), pg_temp.utc(updated_at), pg_temp.utc(deleted_at)
FROM legacy.comments ORDER BY id;

INSERT INTO blast_replies (id, blast_id, author_id, body, created_at, updated_at)
SELECT id, blast_id, user_id, content, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.blast_replies ORDER BY id;

INSERT INTO guestbook_entries (id, blog_id, author_id, body, is_private, created_at, updated_at)
SELECT id, blog_id, author_id, content, is_private, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.guestbook_entries ORDER BY id;

INSERT INTO group_topics (id, group_id, author_id, title, body, last_activity_at, created_at, updated_at)
SELECT id, group_id, user_id, title, body, pg_temp.utc(last_activity_at), pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.group_topics ORDER BY id;

INSERT INTO group_replies (id, topic_id, author_id, body, created_at, updated_at)
SELECT id, topic_id, user_id, content, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.group_replies ORDER BY id;

INSERT INTO reviews (id, author_id, kind, title, rating, body, created_at, updated_at)
SELECT id, user_id, kind, title, rating, content, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.reviews ORDER BY id;

INSERT INTO profile_visits (id, profile_user_id, visitor_id, visited_at)
SELECT id, profile_user_id, visitor_id, pg_temp.utc(visited_at)
FROM legacy.profile_visits ORDER BY id;


-- ===== album: chuỗi tên (cũ) -> media_albums =====
-- Nguồn: album_settings (quyền xem/thể loại/vị trí) + tên album chỉ có ở ảnh (mặc định công khai). Slug duy nhất trong từng blog.
CREATE TEMP TABLE album_src ON COMMIT DROP AS
SELECT blog_id, name, max(visibility) AS visibility, max(category) AS category, max(position) AS position, min(created_at) AS created_at, max(updated_at) AS updated_at
FROM (
  SELECT blog_id, name, visibility, category, position, created_at, updated_at FROM legacy.album_settings
  UNION ALL
  SELECT blog_id, album, 'public', NULL, 0, min(created_at), max(updated_at) FROM legacy.media_assets
    WHERE album IS NOT NULL AND album <> '' AND blog_id IS NOT NULL GROUP BY blog_id, album
) x GROUP BY blog_id, name;

INSERT INTO media_albums (blog_id, name, slug, category, description, visibility, sort_order, created_at, updated_at)
SELECT blog_id, left(name, 80),
       left(CASE WHEN pg_temp.slugify(name) = '' THEN 'album' ELSE pg_temp.slugify(name) END, 90)
         || CASE WHEN row_number() OVER (PARTITION BY blog_id, pg_temp.slugify(name) ORDER BY name) > 1
                 THEN '-' || row_number() OVER (PARTITION BY blog_id, pg_temp.slugify(name) ORDER BY name) ELSE '' END,
       nullif(category, ''), NULL, coalesce(visibility, 'public'), coalesce(position, 0), pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM album_src ORDER BY blog_id, name;

INSERT INTO media_assets (id, user_id, blog_id, album_id, kind, disk, path, original_name, mime_type, size_bytes, width, height, sha256, caption, created_at, updated_at)
SELECT a.id, a.user_id, a.blog_id,
       (SELECT m.id FROM media_albums m WHERE m.blog_id = a.blog_id AND m.name = left(a.album, 80)),
       a.kind, 'local', regexp_replace(a.path, '^y360/', ''), a.original_name, a.mime_type, a.size_bytes, a.width, a.height, a.sha256, a.caption,
       pg_temp.utc(a.created_at), pg_temp.utc(a.updated_at)
FROM legacy.media_assets a ORDER BY a.id;

INSERT INTO media_comments (id, media_asset_id, author_id, body, created_at, updated_at)
SELECT id, media_asset_id, user_id, content, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.media_comments ORDER BY id;


-- ===== phân quyền & thiết lập quản trị (cùng mô hình saola-permission / saola-admin) =====

INSERT INTO roles (id, name, description, created_at, updated_at)
SELECT id, name, description, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.roles ORDER BY id;

INSERT INTO permissions (id, scope_key, context, module_path, operation, description, created_at, updated_at)
SELECT id, scope_key, context, module_path, operation, description, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.permissions ORDER BY id;

INSERT INTO permission_role (permission_id, role_id) SELECT permission_id, role_id FROM legacy.permission_role ORDER BY 1, 2;

INSERT INTO role_assignments (role_id, subject_type, subject_id, created_at, updated_at)
SELECT role_id, subject_type, subject_id, pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.role_assignments ORDER BY role_id, subject_id;

INSERT INTO personal_access_tokens (id, tokenable_type, tokenable_id, name, token, abilities, last_used_at, expires_at, created_at, updated_at)
SELECT id, tokenable_type, tokenable_id, name, token, abilities, pg_temp.utc(last_used_at), pg_temp.utc(expires_at), pg_temp.utc(created_at), pg_temp.utc(updated_at)
FROM legacy.personal_access_tokens ORDER BY id;

INSERT INTO saola_settings SELECT * FROM legacy.saola_settings ORDER BY group_key;


-- ===== đồng bộ bộ đếm khóa chính =====
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT c.relname AS tbl FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
           WHERE n.nspname = 'public' AND c.relkind = 'r'
             AND EXISTS (SELECT 1 FROM information_schema.columns k WHERE k.table_schema = 'public' AND k.table_name = c.relname AND k.column_name = 'id')
             AND pg_get_serial_sequence('public.' || quote_ident(c.relname), 'id') IS NOT NULL
  LOOP
    EXECUTE format('SELECT setval(pg_get_serial_sequence(%L, ''id''), coalesce((SELECT max(id) FROM %I), 1), (SELECT max(id) FROM %I) IS NOT NULL)', 'public.' || r.tbl, r.tbl, r.tbl);
  END LOOP;
END $$;

COMMIT;
