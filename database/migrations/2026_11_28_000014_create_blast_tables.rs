use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .create("blasts", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("user_id")
                .references("users")
                .cascade_on_delete();
            table.string("content").length(150);
            table.string("icon").length(32).default("smile");
            table.string("mood_type").length(24).default("spoken");
            table.string("link").length(500).nullable();
            table.timestamps();
            table.index(["user_id", "created_at"]);
        })
        .await?;

    tx.query(
        "ALTER TABLE blasts
         ADD CONSTRAINT blasts_icon_check
            CHECK (icon IN ('smile', 'happy', 'love', 'cool', 'music', 'coffee', 'sad', 'sleepy', 'star', 'fire')),
         ADD CONSTRAINT blasts_mood_type_check
            CHECK (mood_type IN ('spoken', 'yell', 'whisper', 'thought', 'for_sale', 'quote'))",
    )
    .statement()
    .await?;

    tx.schema()
        .create("blast_replies", |table| {
            table.uuid("id").primary();
            table
                .foreign_uuid("blast_id")
                .references("blasts")
                .cascade_on_delete();
            table
                .foreign_uuid("author_id")
                .references("users")
                .cascade_on_delete();
            table.string("body").length(300);
            table.timestamps();
            table.index(["blast_id", "id"]);
            table.index("author_id");
        })
        .await?;

    Ok(())
}
