use laravel::auth::Authenticate;
use laravel::broadcast::Channels;
use laravel::foundation::ApplicationBuilder;
use laravel::{Application, inertia, model};
use saola_kit::SaolaServiceProvider;
use saola_kit::context::{ContextSpec, ContextTarget};
use saola_kit::tokens::SanctumGuard;
use saola_permission::PermissionServiceProvider;

use crate::http::middleware::{HandleInertiaRequests, example_middleware};
use crate::models::User;
use crate::modules;
use crate::routes;

pub fn configure() -> ApplicationBuilder {
    let provider = modules::register(
        SaolaServiceProvider::new()
            .with_context(
                ContextSpec::new("web")
                    .with_prefix("/")
                    .with_target(ContextTarget::WebHydrate)
                    .with_priority(0),
            )
            .with_context(
                ContextSpec::new("admin")
                    .with_prefix("/admin")
                    .with_target(ContextTarget::WebHydrate)
                    .with_priority(5),
            )
            .with_context(
                ContextSpec::new("api")
                    .with_prefix("/api")
                    .with_target(ContextTarget::Api)
                    .with_priority(10),
            ),
    );

    Application::configure()
        .with_migrations(laravel::db::migrations!("database/migrations"))
        .with_schema(laravel::db::schema!("database/schema"))
        .with_providers(move |providers| {
            providers.add(provider);
            providers.add(PermissionServiceProvider::new());
        })
        .with_services(|app| {
            let guard = SanctumGuard::<User>::new(|id| async move { User::find(id).await })
                .with_tokenable_type("App\\Modules\\User\\Models\\User")
                .with_tokenable_type("User");
            app.instance(guard);
        })
        .with_auth(|auth, _| {
            auth.session::<model::Users<User>>();
        })
        .with_routing(|routing, _| {
            routing
                .web(routes::web::routes)
                .api(routes::api::routes)
                .routes(|route| {
                    let mut channels = Channels::default();
                    routes::channels::routes(&mut channels);
                    route
                        .post("/broadcasting/auth", channels)
                        .middleware(Authenticate::via::<SanctumGuard<User>>())
                        .scope_bindings();
                })
                .health("/up");
        })
        .with_middleware(|middleware, _| {
            middleware.web(|web| {
                web.append(inertia::middleware(HandleInertiaRequests))
                    .append(example_middleware);
            });
        })
}

pub fn create() -> Application {
    configure().create()
}
