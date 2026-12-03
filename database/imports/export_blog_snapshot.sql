\if :{?blog_id}
\else
\set blog_id 0
\endif

BEGIN READ ONLY;

WITH selected_blogs AS (
    SELECT b.id, b.user_id, b.slug, b.title, b.subtitle,
           COALESCE(NULLIF(u.posts_per_page, 0), 10) AS posts_per_page,
           b.pageview_count, b.created_at, b.updated_at
    FROM blogs b JOIN users u ON u.id = b.user_id
    WHERE :'blog_id'::bigint = 0 OR b.id = :'blog_id'::bigint
),
selected_folders AS (
    SELECT f.id, f.blog_id, f.name, f.slug, f.description, f.sort_order,
           f.created_at, f.updated_at
    FROM folders f JOIN selected_blogs b ON b.id = f.blog_id
),
selected_posts AS (
    SELECT p.id, b.id AS blog_id, p.user_id AS author_id, p.folder_id,
           p.quoted_post_id, p.title, p.slug, p.content_html, p.content_blocks,
           p.excerpt, p.visibility, p.mood, p.allow_comments, p.is_highlighted,
           p.view_count, p.published_at, p.created_at, p.updated_at, p.deleted_at
    FROM posts p JOIN selected_blogs b ON b.user_id = p.user_id
)
SELECT jsonb_build_object(
    'blogs', COALESCE((SELECT jsonb_agg(b ORDER BY id) FROM selected_blogs b), '[]'),
    'folders', COALESCE((SELECT jsonb_agg(f ORDER BY id) FROM selected_folders f), '[]'),
    'posts', COALESCE((SELECT jsonb_agg(p ORDER BY id) FROM selected_posts p), '[]')
);

COMMIT;
