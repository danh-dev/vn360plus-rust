-- Đối chiếu dữ liệu đã nhập với bản chụp cũ (cần schema `legacy`: chạy import.sh với KEEP_LEGACY=1). Mỗi dòng: kiểm tra | số dòng lệch (0 = đạt).
SELECT 'users: định danh/email/mật khẩu giữ nguyên' AS kiem_tra, count(*) AS lech FROM legacy.users o JOIN users n USING (id)
  WHERE n.username <> o.username OR n.email <> lower(o.email) OR n.password <> o.password OR n.remember_token IS DISTINCT FROM o.remember_token
UNION ALL SELECT 'users: thời điểm tạo = giờ cũ (UTC+7) đổi sang UTC', count(*) FROM legacy.users o JOIN users n USING (id)
  WHERE n.created_at <> o.created_at - interval '7 hours'
UNION ALL SELECT 'hồ sơ: tên hiển thị/ảnh/giới thiệu/ngày sinh', count(*) FROM legacy.users o JOIN user_profiles p ON p.user_id = o.id
  WHERE p.display_name <> coalesce(nullif(btrim(o.display_name), ''), nullif(btrim(o.name), ''), o.username)
     OR p.avatar_path IS DISTINCT FROM nullif(o.avatar_path, '') OR p.about IS DISTINCT FROM nullif(o.about, '') OR p.birthday IS DISTINCT FROM o.birthday
     OR p.interests IS DISTINCT FROM o.interests::jsonb OR p.extra_avatars IS DISTINCT FROM o.extra_avatars::jsonb
UNION ALL SELECT 'tùy chọn: show_online/notices_seen_at', count(*) FROM legacy.users o JOIN user_preferences p ON p.user_id = o.id
  WHERE p.show_online <> coalesce(o.show_online, true) OR p.notices_seen_at IS DISTINCT FROM (o.notices_seen_at - interval '7 hours')
UNION ALL SELECT 'blog: tiêu đề/slug/bố cục (đã chuẩn hóa)/cài đặt từ users cũ', count(*) FROM legacy.blogs o JOIN legacy.users u ON u.id = o.user_id JOIN blogs n ON n.id = o.id
  WHERE n.slug <> o.slug OR n.title <> o.title OR n.layout_preset <> o.layout_preset OR NOT (n.layout_schema ? 'zones')
     OR n.posts_per_page <> coalesce(u.posts_per_page, 10) OR n.default_visibility <> coalesce(u.default_visibility, 'public') OR n.signature IS DISTINCT FROM nullif(u.blog_signature, '')
UNION ALL SELECT 'giao diện blog: token màu và CSS nguồn giữ nguyên (CSS lọc được tính lại)', count(*) FROM legacy.blog_themes o JOIN blog_themes n USING (id)
  WHERE n.design_tokens IS DISTINCT FROM o.design_tokens::jsonb OR n.raw_custom_css IS DISTINCT FROM o.raw_custom_css
UNION ALL SELECT 'bài viết: nội dung/tiêu đề/lượt xem/hiển thị/tác giả', count(*) FROM legacy.posts o JOIN posts n USING (id)
  WHERE n.title <> o.title OR n.slug <> o.slug OR n.content_html <> o.content_html OR n.excerpt <> o.excerpt OR n.view_count <> o.view_count
     OR n.visibility <> o.visibility OR n.author_id <> o.user_id OR n.published_at IS DISTINCT FROM (o.published_at - interval '7 hours')
UNION ALL SELECT 'bình luận: nội dung và tác giả', count(*) FROM legacy.comments o JOIN comments n USING (id) WHERE n.body <> o.content OR n.author_id <> o.user_id OR n.post_id <> o.post_id
UNION ALL SELECT 'lưu bút: nội dung', count(*) FROM legacy.guestbook_entries o JOIN guestbook_entries n USING (id) WHERE n.body <> o.content OR n.author_id <> o.author_id
UNION ALL SELECT 'bạn bè: trạng thái', count(*) FROM legacy.friendships o JOIN friendships n USING (id) WHERE n.status <> o.status OR n.requester_id <> o.requester_id OR n.addressee_id <> o.addressee_id
UNION ALL SELECT 'blast + trả lời', count(*) FROM legacy.blasts o JOIN blasts n USING (id) WHERE n.content <> o.content OR n.icon <> o.icon OR n.mood_type <> o.mood_type
UNION ALL SELECT 'thẻ bài viết: cặp (bài, thẻ)', (SELECT count(*) FROM legacy.post_tag o WHERE NOT EXISTS (SELECT 1 FROM post_tag n WHERE n.post_id = o.post_id AND n.tag_id = o.tag_id))
UNION ALL SELECT 'ảnh: tệp/kích thước/album theo tên', count(*) FROM legacy.media_assets o JOIN media_assets n USING (id) LEFT JOIN media_albums m ON m.id = n.album_id
  WHERE n.path <> regexp_replace(o.path, '^y360/', '') OR n.size_bytes <> o.size_bytes OR n.sha256 IS DISTINCT FROM o.sha256 OR coalesce(m.name, '') <> coalesce(left(o.album, 80), '')
UNION ALL SELECT 'album: quyền xem/thể loại theo album_settings', count(*) FROM legacy.album_settings o JOIN media_albums n ON n.blog_id = o.blog_id AND n.name = o.name
  WHERE n.visibility <> o.visibility OR n.category IS DISTINCT FROM nullif(o.category, '') OR n.sort_order <> coalesce(o.position, 0)
UNION ALL SELECT 'phân quyền: gán vai trò và quyền của vai trò', (SELECT count(*) FROM legacy.role_assignments o WHERE NOT EXISTS (SELECT 1 FROM role_assignments n WHERE n.role_id = o.role_id AND n.subject_id = o.subject_id AND n.subject_type = o.subject_type))
  + (SELECT count(*) FROM legacy.permission_role o WHERE NOT EXISTS (SELECT 1 FROM permission_role n WHERE n.role_id = o.role_id AND n.permission_id = o.permission_id))
UNION ALL SELECT 'ràng buộc mới: mọi bài có chủ blog = tác giả', count(*) FROM posts p JOIN blogs b ON b.id = p.blog_id WHERE b.user_id <> p.author_id
UNION ALL SELECT 'ràng buộc mới: ảnh trong album thuộc cùng blog', count(*) FROM media_assets a JOIN media_albums m ON m.id = a.album_id WHERE m.blog_id <> a.blog_id
UNION ALL SELECT 'ràng buộc mới: tên đăng nhập hợp lệ (<=30, a-z0-9_ và dấu chấm như AuthService::validate_username)', count(*) FROM users WHERE length(username) > 30 OR username !~ '^[a-z0-9_]+(\.[a-z0-9_]+)*$'
ORDER BY 1;
