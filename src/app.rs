use laravel::auth::Authenticate;
use laravel::broadcast::Channels;
use laravel::foundation::ApplicationBuilder;
use laravel::{Application, model};
use saola_admin::settings::SettingsStore;
use saola_kit::SaolaServiceProvider;
use saola_kit::context::{ContextSpec, ContextTarget};
use saola_kit::i18n::ScopeDefinition;
use saola_kit::tokens::SanctumGuard;
use saola_permission::PermissionServiceProvider;

use crate::config::settings;
use crate::http::middleware::maintenance;
use crate::models::User;
use crate::modules;
use crate::routes;

laravel::db::migrations!(fn migrations = "database/migrations");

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
            )
            .with_share("app.name", |_| {
                Ok(Some(serde_json::json!(laravel::config().app.name.clone())))
            })
            // Địa chỉ Reverb (khoá công khai) cho Echo của trình duyệt; null khi không phát qua Reverb → client hỏi định kỳ
            .with_share("realtime", |_| Ok(modules::chat::handlers::socket_config()))
            // Bản dịch: lang/<locale>.json (scripts/build-lang.sh gộp từ lang PHP của bản gốc); client chỉ nhận phạm vi "web"
            .with_language_store(modules::admin::language::store())
            .with_language_scope("web", ScopeDefinition::new(["y360", "site.profile"]))
            .with_language_scope("admin", ScopeDefinition::new(["admin"]))
            .with_minijinja_helpers(),
    );

    Application::configure()
        // Mailer mặc định là `saola`: cách gửi (`.env` / SMTP / Log) theo Admin → Hệ thống → Cấu hình email.
        .with_config(saola_kit::smtp::use_runtime_mailer)
        .with_migrations(migrations())
        .with_schema(laravel::db::schema!("database/schema"))
        .with_providers(move |providers| {
            providers.add(provider);
            providers.add(
                PermissionServiceProvider::new()
                    .with_subject_key_type(saola_permission::SubjectKeyType::Uuid)
                    .with_registry(modules::admin::permission_registry()),
            );
        })
        .with_services(|app| {
            app.instance(settings::registry().expect("valid VN360Plus settings schema"));
            app.instance(SettingsStore::new(["vi", "en"], "vi").expect("valid content locales"));
            app.instance(modules::admin::settings_authorizer());
            app.instance(modules::admin::subject_resolver());
            saola_kit::smtp::set_mail_mode_provider(modules::system::mail::mode);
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
            // nginx cùng máy đứng trước: không tin thì mọi khách chung IP 127.0.0.1 (throttle) và URL sinh ra là http://.
            middleware.trust_proxies(["127.0.0.1", "::1"]);
            middleware.web(|web| {
                web.append(maintenance);
            });
        })
}

pub fn create() -> Application {
    configure().create()
}
