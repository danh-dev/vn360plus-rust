use laravel::str::Uuid;
use laravel::auth::Authenticated;
use laravel::broadcast::Channels;
use laravel::routing::Params;
use saola_kit::tokens::{current_access_token, token_can};

use crate::models::User;
use crate::modules::chat::handlers::ABILITY;

pub fn routes(channel: &mut Channels) {
    channel.private("chat.{user_id}", authorize_chat_channel);
}

async fn authorize_chat_channel(
    Params(user_id): Params<Uuid>,
    Authenticated(user): Authenticated<User>,
) -> bool {
    user.id == user_id && (current_access_token().is_none() || token_can(ABILITY))
}
