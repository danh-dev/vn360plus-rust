pub mod admin;
pub mod auth;
pub mod blast;
pub mod blog;
pub mod chat;
pub mod community;
pub mod friends;
pub mod media;
pub mod notifications;
pub mod presence;
pub mod profile;
pub mod system;

use saola_kit::SaolaServiceProvider;

use crate::http::saola::Page;

/// Trang của mọi module, cho bảng route của router client.
pub const PAGES: [&[Page]; 10] = [
    admin::PAGES,
    auth::PAGES,
    blast::PAGES,
    blog::PAGES,
    chat::PAGES,
    community::PAGES,
    friends::PAGES,
    media::PAGES,
    notifications::PAGES,
    profile::PAGES,
];

/// Registers all modular domains into [`SaolaServiceProvider`].
pub fn register(provider: SaolaServiceProvider) -> SaolaServiceProvider {
    provider
        .with_module(admin::AdminModule)
        .with_module(auth::AuthModule)
        .with_module(blast::BlastModule)
        .with_module(blog::BlogModule)
        .with_module(chat::ChatModule)
        .with_module(community::CommunityModule)
        .with_module(friends::FriendsModule)
        .with_module(media::MediaModule)
        .with_module(notifications::NotificationsModule)
        .with_module(profile::ProfileModule)
}
