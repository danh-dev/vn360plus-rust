use laravel::auth::Auth;
use laravel::prelude::*;
use serde_json::json;

use crate::http::saola;
use crate::models::User;
use crate::modules::community;

pub async fn show(auth: Auth<User>, request: Request) -> laravel::Result<Response> {
    let user = auth.user().await?;
    let app_name = laravel::config().app.name.clone();
    let community_data = community::home::community_home(&request.origin()).await?;
    saola::render_page(
        &request,
        "web",
        "web.modules.home.community",
        &app_name,
        json!({
            "app_name": app_name,
            "laravel_version": laravel::VERSION,
            "community": community_data,
        }),
        user.as_ref(),
    )
    .await
}
