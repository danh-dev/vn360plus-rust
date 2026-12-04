use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("interest_groups", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("owner_id")
                .references("users")
                .cascade_on_delete();
            table.string("slug").length(90).unique();
            table.string("name").length(80);
            table.string("description").length(500).default("");
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("group_members", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("group_id")
                .references("interest_groups")
                .cascade_on_delete();
            table
                .foreign_uuid("user_id")
                .references("users")
                .cascade_on_delete();
            table.timestamps();
            table.unique(["group_id", "user_id"]);
        })
        .await?;

    tx.schema()
        .create("group_topics", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("group_id")
                .references("interest_groups")
                .cascade_on_delete();
            table
                .foreign_uuid("author_id")
                .references("users")
                .cascade_on_delete();
            table.string("title").length(160);
            table.text("body");
            table.timestamp("last_activity_at");
            table.timestamps();
            table.index(["group_id", "last_activity_at"]);
            table.index("author_id");
        })
        .await?;

    tx.schema()
        .create("group_replies", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("topic_id")
                .references("group_topics")
                .cascade_on_delete();
            table
                .foreign_uuid("author_id")
                .references("users")
                .cascade_on_delete();
            table.string("body").length(2000);
            table.timestamps();
            table.index(["topic_id", "id"]);
            table.index("author_id");
        })
        .await?;

    tx.schema()
        .create("reviews", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("author_id")
                .references("users")
                .cascade_on_delete();
            table.string("kind").length(16);
            table.string("title").length(160);
            table.small_integer("rating");
            table.string("body").length(2000);
            table.timestamps();
            table.index(["kind", "id"]);
            table.index("author_id");
        })
        .await?;

    tx.query(
        "ALTER TABLE reviews
         ADD CONSTRAINT reviews_kind_check
            CHECK (kind IN ('movie', 'book', 'music', 'place', 'product')),
         ADD CONSTRAINT reviews_rating_check
            CHECK (rating BETWEEN 1 AND 5)",
    )
    .statement()
    .await?;

    tx.schema()
        .create("community_picks", |table| {
            table.uuid("id").primary();
            table.string("kind").length(16);
            table.uuid("user_id").nullable();
            table.string("title").length(160).nullable();
            table.string("body").length(600).nullable();
            table.string("url").length(500).nullable();
            table.timestamps();
            table.soft_deletes();
            table.index("kind");
        })
        .await?;

    tx.query(
        "ALTER TABLE community_picks
         ADD CONSTRAINT community_picks_user_fk
            FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
         ADD CONSTRAINT community_picks_kind_check
            CHECK (kind IN ('featured', 'notice'))",
    )
    .statement()
    .await?;

    Ok(())
}
