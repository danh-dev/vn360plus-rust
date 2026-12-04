use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("users", |table| {
            table.string("username").length(30).unique();
            table.drop_column("name");
        })
        .await?;

    tx.schema()
        .create("user_profiles", |table| {
            table
                .foreign_uuid("user_id")
                .primary()
                .references("users")
                .cascade_on_delete();
            table.string("display_name").length(80).nullable();
            table.string("avatar_path").length(255).nullable();
            table.string("tagline").length(160).nullable();
            table.text("about").nullable();
            table.string("location").length(100).nullable();
            table.date("birthday").nullable();
            table.string("gender").length(20).nullable();
            table.string("intro_video").length(200).nullable();
            table.jsonb("interests").nullable();
            table.jsonb("extra_avatars").nullable();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("user_preferences", |table| {
            table
                .foreign_uuid("user_id")
                .primary()
                .references("users")
                .cascade_on_delete();
            table.boolean("show_online").default(true);
            table.string("locale").length(16).default("vi");
            table.timestamp("notices_seen_at").nullable();
            table.jsonb("settings").nullable();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("user_identities", |table| {
            table.uuid("id").primary();
            table.foreign_uuid("user_id").references("users").cascade_on_delete();
            table.string("provider").length(32);
            table.string("provider_id").length(128);
            table.string("email").length(255).nullable();
            table.timestamps();

            table.unique(["provider", "provider_id"]);
            table.index("user_id");
        })
        .await
}
