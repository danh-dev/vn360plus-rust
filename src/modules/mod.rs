pub mod auth;
pub mod chat;
pub mod friends;
pub mod presence;
pub mod profile;

use saola_kit::SaolaServiceProvider;

/// Registers all modular domains into [`SaolaServiceProvider`].
///
/// New modules (such as `blog`, `media`, `blast`, `community`) only need
/// to be declared here and added to the provider.
pub fn register(provider: SaolaServiceProvider) -> SaolaServiceProvider {
    provider
        .with_module(auth::AuthModule)
        .with_module(chat::ChatModule)
        .with_module(friends::FriendsModule)
        .with_module(profile::ProfileModule)
}
