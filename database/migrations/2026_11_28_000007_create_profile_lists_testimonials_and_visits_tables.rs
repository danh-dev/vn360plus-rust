use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    // Danh sách yêu thích (sách, phim, nhạc, khác): mỗi người tối đa một danh sách mỗi loại.
    tx.schema()
        .create("user_lists", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("user_id")
                .references("users")
                .cascade_on_delete();
            table.string("type").length(20);
            table.string("title").length(100);
            table.jsonb("items");
            table.timestamps();

            table.unique(["user_id", "type"]);
        })
        .await?;

    // Lời giới thiệu bạn bè viết cho nhau; `approved_at` trống = chủ hồ sơ chưa duyệt.
    tx.schema()
        .create("testimonials", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("subject_id")
                .references("users")
                .cascade_on_delete();
            table
                .foreign_uuid("author_id")
                .references("users")
                .cascade_on_delete();
            table.string("content").length(600);
            table.timestamp("approved_at").nullable();
            table.timestamps();

            table.unique(["subject_id", "author_id"]);
            table.index(["subject_id", "approved_at"]);
        })
        .await?;

    // Ai vừa ghé thăm trang nhà: mỗi cặp (chủ nhà, khách) một dòng, chỉ cập nhật `visited_at`.
    tx.schema()
        .create("profile_visits", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("profile_user_id")
                .references("users")
                .cascade_on_delete();
            table
                .foreign_uuid("visitor_id")
                .references("users")
                .cascade_on_delete();
            table.timestamp("visited_at");

            table.unique(["profile_user_id", "visitor_id"]);
            table.index(["profile_user_id", "visited_at"]);
        })
        .await
}
