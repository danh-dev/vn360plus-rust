use laravel::db::seeder;
use laravel::model::create;

use crate::models::User;
use crate::modules::profile::ProfileService;

#[seeder(default, without_events)]
pub async fn database() -> laravel::Result<()> {
    let user = create!(User::factory() {
        username: "testuser",
        email: "test@example.com",
    })
    .await?;

    ProfileService::new()
        .upsert_basic(user.id, Some("Test User"), None, None)
        .await?;

    Ok(())
}
