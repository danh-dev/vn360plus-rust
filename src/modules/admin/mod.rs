use laravel::str::Uuid;
use laravel::auth::Authenticate;
use laravel::http::middleware::{LimitBody, Throttle};
use laravel::http::{Middleware, Next, Request, Response};
pub mod language;
pub mod mail;
pub mod media;
pub mod host;
pub mod panel;
pub mod resource;
pub mod web;

use saola_admin::settings::http as settings_http;
use saola_admin::settings::{MAX_BODY_BYTES, SettingsAuthorizer};
use saola_kit::context::ContextRoutes;
use saola_kit::module::SaolaModule;
use saola_kit::tokens::SanctumGuard;
use saola_permission::http as perm_http;
use saola_permission::{
    Operation, PermissionManager, PermissionRequirement, RequirePermission,
    RoutePermissionRegistry, SubjectResolver,
};

use crate::models::User;
use crate::modules::blog::portal_handlers;
use crate::modules::community::handlers as community_handlers;
use crate::http::saola::Page;

/// Trang của module cho router client (xem [`Page`]).
pub const PAGES: &[Page] = &[
    Page::new("admin.admin.resource.index", "admin.pages.resource").auth(),
    Page::new("admin.admin.resource.create", "admin.pages.resource").auth(),
    Page::new("admin.admin.resource.edit", "admin.pages.resource").auth(),
    Page::new("admin.admin.settings.show", "admin.pages.settings").auth(),
    Page::new("admin.admin.media.editor", "admin.pages.media").auth(),
    Page::new("admin.admin.languages.editor", "admin.pages.languages").auth(),
];

#[derive(Clone, Copy)]
struct RequireApiTokenAbility;

impl Middleware for RequireApiTokenAbility {
    async fn handle(&self, request: Request, next: Next) -> laravel::Result<Response> {
        saola_kit::tokens::require_ability("api")?;
        Ok(next.run(request).await)
    }
}

/// Declares the VN360Plus admin permission catalog for `saola-permission`.
pub fn permission_registry() -> RoutePermissionRegistry {
    let mut registry = RoutePermissionRegistry::new();
    registry.register_context("admin", &[Operation::Access], |ctx| {
        ctx.module("settings", &[], |m| {
            m.route("api.admin.settings.index", &["GET"], &[Operation::Read]);
            m.route("api.admin.settings.show", &["GET"], &[Operation::Read]);
            m.route("api.admin.settings.update", &["PUT"], &[Operation::Update]);
            m.module("system-display", &[], |g| {
                g.route(
                    "api.admin.settings.system-display.show",
                    &["GET"],
                    &[Operation::Read],
                );
                g.route(
                    "api.admin.settings.system-display.update",
                    &["PUT"],
                    &[Operation::Update],
                );
            });
            m.module("embed-code", &[], |g| {
                g.route(
                    "api.admin.settings.embed-code.show",
                    &["GET"],
                    &[Operation::Read],
                );
                g.route(
                    "api.admin.settings.embed-code.update",
                    &["PUT"],
                    &[Operation::Update],
                );
            });
        });

        ctx.module("roles", &[], |m| {
            m.route("api.admin.roles.index", &["GET"], &[Operation::Read]);
            m.route("api.admin.roles.create", &["POST"], &[Operation::Create]);
            m.route("api.admin.roles.show", &["GET"], &[Operation::Read]);
            m.route("api.admin.roles.update", &["PUT"], &[Operation::Update]);
            m.route("api.admin.roles.delete", &["DELETE"], &[Operation::Delete]);
            m.route(
                "api.admin.roles.permissions.sync",
                &["PUT"],
                &[Operation::Update],
            );
            m.route(
                "api.admin.subjects.roles.show",
                &["GET"],
                &[Operation::Read],
            );
            m.route(
                "api.admin.subjects.roles.sync",
                &["PUT"],
                &[Operation::Update],
            );
        });

        ctx.module("permissions", &[], |m| {
            m.route("api.admin.permissions.index", &["GET"], &[Operation::Read]);
            m.route(
                "api.admin.permissions.create",
                &["POST"],
                &[Operation::Create],
            );
            m.route(
                "api.admin.permissions.sync",
                &["POST"],
                &[Operation::Create],
            );
            m.route(
                "api.admin.permissions.delete",
                &["DELETE"],
                &[Operation::Delete],
            );
        });
        ctx.module("reports", &[], |m| {
            m.route("api.admin.reports.index", &["GET"], &[Operation::Read]);
            m.route("api.admin.reports.update", &["PUT"], &[Operation::Update]);
        });
        ctx.module("feedback", &[], |m| {
            m.route("api.admin.feedback.index", &["GET"], &[Operation::Read]);
            m.route("api.admin.feedback.update", &["PUT"], &[Operation::Update]);
        });
        ctx.module("community", &[], |m| {
            m.route("api.admin.community.index", &["GET"], &[Operation::Read]);
            m.route(
                "api.admin.community.create",
                &["POST"],
                &[Operation::Create],
            );
            m.route(
                "api.admin.community.delete",
                &["DELETE"],
                &[Operation::Delete],
            );
        });
    });
    registry
}

/// Bridges `saola-admin` per-group settings checks onto `saola-permission` (`admin/settings` or `admin/settings/{group}`).
pub fn settings_authorizer() -> SettingsAuthorizer<User> {
    SettingsAuthorizer::new(
        |user: &User, group: &str| {
            let user = user.clone();
            let group = group.to_owned();
            async move { check_settings_permission(&user, &group, Operation::Read).await }
        },
        |user: &User, group: &str| {
            let user = user.clone();
            let group = group.to_owned();
            async move { check_settings_permission(&user, &group, Operation::Update).await }
        },
    )
}

async fn check_settings_permission(
    user: &User,
    group: &str,
    op: Operation,
) -> laravel::Result<bool> {
    let mgr = laravel::resolve::<PermissionManager>().await?;
    let group_req = PermissionRequirement::new("admin", ["settings", group], op)?;
    if mgr.allows(Some(user), &group_req).await? {
        return Ok(true);
    }
    let wildcard_req = PermissionRequirement::new("admin", ["settings"], op)?;
    mgr.allows(Some(user), &wildcard_req).await
}

/// Resolves `{subject_id}` parameters in `/api/admin/subjects/{subject_id}/roles` to [`User`].
pub fn subject_resolver() -> SubjectResolver<User> {
    SubjectResolver::new(|raw_id| async move {
        let Ok(id) = raw_id.parse::<Uuid>() else {
            return Ok(None);
        };
        User::find(id).await
    })
}

/// Modular admin API surface under `/api/admin/*` for settings, roles, permissions, and subject assignments.
#[derive(Debug, Clone, Default)]
pub struct AdminModule;

impl SaolaModule for AdminModule {
    fn name(&self) -> &'static str {
        "admin"
    }

    fn priority(&self) -> i32 {
        5
    }

    fn routes(&self, ctx: &mut ContextRoutes<'_>) {
        if ctx.is("admin") {
            register_admin_pages(ctx);
            return;
        }
        if ctx.is("web") {
            // tệp thư viện media (công khai): `/saola/media/{id}`
            ctx.module("saola-media", "/saola/media", |m| {
                m.get("/{id}", media::content).name("content");
            });
            return;
        }
        if !ctx.is("api") {
            return;
        }

        let admin_access = RequirePermission::<User>::of("admin", &[], &[Operation::Access])
            .expect("valid admin access requirement");

        let roles_read = RequirePermission::<User>::of("admin", &["roles"], &[Operation::Read])
            .expect("valid admin roles read requirement");
        let roles_create = RequirePermission::<User>::of("admin", &["roles"], &[Operation::Create])
            .expect("valid admin roles create requirement");
        let roles_update = RequirePermission::<User>::of("admin", &["roles"], &[Operation::Update])
            .expect("valid admin roles update requirement");
        let roles_delete = RequirePermission::<User>::of("admin", &["roles"], &[Operation::Delete])
            .expect("valid admin roles delete requirement");

        let perms_read =
            RequirePermission::<User>::of("admin", &["permissions"], &[Operation::Read])
                .expect("valid admin permissions read requirement");
        let perms_create =
            RequirePermission::<User>::of("admin", &["permissions"], &[Operation::Create])
                .expect("valid admin permissions create requirement");
        let perms_delete =
            RequirePermission::<User>::of("admin", &["permissions"], &[Operation::Delete])
                .expect("valid admin permissions delete requirement");

        let reports_read =
            RequirePermission::<User>::of("admin", &["reports"], &[Operation::Read])
                .expect("valid admin reports read requirement");
        let reports_update =
            RequirePermission::<User>::of("admin", &["reports"], &[Operation::Update])
                .expect("valid admin reports update requirement");

        let community_read =
            RequirePermission::<User>::of("admin", &["community"], &[Operation::Read])
                .expect("valid admin community read requirement");
        let community_create =
            RequirePermission::<User>::of("admin", &["community"], &[Operation::Create])
                .expect("valid admin community create requirement");
        let community_delete =
            RequirePermission::<User>::of("admin", &["community"], &[Operation::Delete])
                .expect("valid admin community delete requirement");

        ctx.module("admin", "/admin", |admin| {
            admin.group(Authenticate::via::<SanctumGuard<User>>(), |auth| {
                auth.group(RequireApiTokenAbility, |api_auth| {
                    api_auth.group(admin_access, |panel| {
                        panel.module("settings", "/settings", |settings| {
                            settings
                                .get("/", settings_http::index::<User>)
                                .middleware(Throttle::per_minute(120).bucket("admin-settings-read"))
                                .name("index");

                            settings
                                .get("/{group}", settings_http::show::<User>)
                                .middleware(Throttle::per_minute(120).bucket("admin-settings-read"))
                                .name("show");

                            settings
                                .put("/{group}", settings_http::update::<User>)
                                .middleware(LimitBody::bytes(MAX_BODY_BYTES))
                                .middleware(Throttle::per_minute(60).bucket("admin-settings-write"))
                                .name("update");
                        });

                        panel.module("roles", "/roles", |roles| {
                            roles
                                .get("/", perm_http::list_roles)
                                .middleware(roles_read.clone())
                                .middleware(Throttle::per_minute(120).bucket("admin-roles-read"))
                                .name("index");

                            roles
                                .post("/", perm_http::create_role)
                                .middleware(roles_create)
                                .middleware(Throttle::per_minute(60).bucket("admin-roles-write"))
                                .name("create");

                            roles
                                .get("/{id}", perm_http::show_role)
                                .middleware(roles_read.clone())
                                .middleware(Throttle::per_minute(120).bucket("admin-roles-read"))
                                .name("show");

                            roles
                                .put("/{id}", perm_http::update_role)
                                .middleware(roles_update.clone())
                                .middleware(Throttle::per_minute(60).bucket("admin-roles-write"))
                                .name("update");

                            roles
                                .delete("/{id}", perm_http::delete_role)
                                .middleware(roles_delete)
                                .middleware(Throttle::per_minute(60).bucket("admin-roles-write"))
                                .name("delete");

                            roles
                                .put("/{id}/permissions", perm_http::sync_role_permissions)
                                .middleware(roles_update.clone())
                                .middleware(Throttle::per_minute(60).bucket("admin-roles-write"))
                                .name("permissions.sync");
                        });

                        panel.module("permissions", "/permissions", |perms| {
                            perms
                                .get("/", perm_http::list_permissions)
                                .middleware(perms_read)
                                .middleware(Throttle::per_minute(120).bucket("admin-perms-read"))
                                .name("index");

                            perms
                                .post("/sync", perm_http::sync_catalog)
                                .middleware(perms_create.clone())
                                .middleware(Throttle::per_minute(30).bucket("admin-perms-write"))
                                .name("sync");

                            perms
                                .post("/", perm_http::register_permission)
                                .middleware(perms_create)
                                .middleware(Throttle::per_minute(60).bucket("admin-perms-write"))
                                .name("create");

                            perms
                                .delete("/{id}", perm_http::delete_permission)
                                .middleware(perms_delete)
                                .middleware(Throttle::per_minute(60).bucket("admin-perms-write"))
                                .name("delete");
                        });

                        panel.module("subjects", "/subjects", |subjects| {
                            subjects
                                .get("/{subject_id}/roles", perm_http::subject_roles::<User>)
                                .middleware(roles_read)
                                .middleware(Throttle::per_minute(120).bucket("admin-subjects-read"))
                                .name("roles.show");

                            subjects
                                .put("/{subject_id}/roles", perm_http::sync_subject_roles::<User>)
                                .middleware(roles_update)
                                .middleware(Throttle::per_minute(60).bucket("admin-subjects-write"))
                                .name("roles.sync");
                        });

                        panel.module("reports", "/blog-reports", |reports| {
                            reports
                                .get("/", portal_handlers::admin_list_reports)
                                .middleware(reports_read)
                                .middleware(Throttle::per_minute(120).bucket("admin-reports-read"))
                                .name("index");

                            reports
                                .put("/{id}", portal_handlers::admin_update_report)
                                .middleware(reports_update)
                                .middleware(Throttle::per_minute(60).bucket("admin-reports-write"))
                                .name("update");
                        });

                        panel.module("community", "/community-picks", |picks| {
                            picks
                                .get("/", community_handlers::admin_list_picks)
                                .middleware(community_read)
                                .middleware(Throttle::per_minute(120).bucket("admin-community-read"))
                                .name("index");

                            picks
                                .post("/", community_handlers::admin_create_pick)
                                .middleware(community_create)
                                .middleware(Throttle::per_minute(60).bucket("admin-community-write"))
                                .name("create");

                            picks
                                .delete("/{id}", community_handlers::admin_delete_pick)
                                .middleware(community_delete)
                                .middleware(Throttle::per_minute(60).bucket("admin-community-write"))
                                .name("delete");
                        });
                    });
                });
            });
        });
    }
}

/// Trang quản trị `/admin/*` theo hợp đồng của gói admin (theme `classic`): danh sách/biểu mẫu chung (`resource`), cài đặt, vai trò; quyền kiểm trong từng handler.
fn register_admin_pages(ctx: &mut ContextRoutes<'_>) {
    ctx.module("admin", "/", |m| {
        m.group(Authenticate, |a| {
            a.get("/", web::home).name("home");
            a.post("/settings/mail/test", mail::test).middleware(Throttle::per_minute(5).bucket("admin-mail-test")).name("settings.mail.test");
            a.get("/settings/{group}", web::settings_show).name("settings.show");
            a.get("/settings/{group}/_api", settings_http::show::<User>).name("settings.api.show");
            a.put("/settings/{group}/_api", settings_http::update::<User>).middleware(LimitBody::bytes(MAX_BODY_BYTES)).name("settings.api.update");
            a.get("/media", media::page).name("media.editor");
            a.get("/_api/media", media::index).name("media.api");
            a.post("/_api/media", media::upload).name("media.upload");
            a.get("/_api/media/{id}", media::item).name("media.item");
            a.put("/_api/media/{id}", media::item).name("media.update");
            a.post("/_api/media/{id}/{operation}", media::state).name("media.state");
            a.get("/languages", language::page).name("languages.editor");
            a.get("/_api/languages", language::index).name("languages.api");
            a.put("/_api/languages", language::index).name("languages.update");
            a.get("/_api/languages/batches/{batch}", language::batch).name("languages.batch.show");
            a.post("/_api/languages/batches/{batch}", language::batch).name("languages.batch.apply");
            a.post("/_api/languages/{locale}/{operation}", language::exchange).name("languages.exchange");
            a.get("/_dictionary/{locale}", language::dictionary).name("languages.dictionary");
            a.get("/{key}", resource::list_page).name("resource.index");
            a.get("/{key}/create", resource::create_page).name("resource.create");
            a.get("/{key}/{id}/edit", resource::edit_page).name("resource.edit");
            a.post("/{key}/_api", resource::api_create).name("resource.api.create");
            a.post("/{key}/_api/bulk", resource::api_bulk).name("resource.api.bulk");
            a.put("/{key}/_api/{id}", resource::api_update).name("resource.api.update");
            a.post("/{key}/_api/{id}/{operation}", resource::api_state).name("resource.api.state");
        });
    });
}
