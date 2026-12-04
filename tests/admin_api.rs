use app::models::User;
use laravel::testing::prelude::*;
use saola_permission::{Operation, PermissionManager, RoleRef, RoutePermissionRegistry};
use serde_json::json;

async fn register_user(app: &Application, username: &str, email: &str, password: &str) -> (String, String) {
    let res = app
        .post("/api/auth/register")
        .json(json!({
            "username": username,
            "email": email,
            "password": password,
            "display_name": username,
            "device": "web-admin",
        }))
        .await;
    res.assert_created();
    let payload = res.json();
    let token = payload["data"]["token"].as_str().unwrap().to_owned();
    let id = payload["data"]["user"]["id"].as_str().unwrap().to_owned();
    (token, id)
}

#[laravel::test]
async fn admin_settings_roles_permissions_and_subject_assignments_work_on_postgres(
    app: Application,
) -> laravel::Result<()> {
    let (super_token, super_id) =
        register_user(&app, "super_admin", "super@example.com", "mat-khau-123").await;
    let (scoped_token, scoped_id) =
        register_user(&app, "display_reader", "display@example.com", "mat-khau-123").await;
    let (regular_token, regular_id) =
        register_user(&app, "regular_member", "regular@example.com", "mat-khau-123").await;

    // Issue a chat-only token for super_admin to verify `RequireApiTokenAbility` rejects non-`api` tokens.
    let chat_login = app
        .post("/api/chat/token")
        .json(json!({
            "login": "super_admin",
            "password": "mat-khau-123",
            "device": "buzz-desktop",
        }))
        .await;
    chat_login.assert_created();
    let chat_token = chat_login.json()["data"]["token"].as_str().unwrap().to_owned();

    // Seed super-admin and scoped-reader permissions directly for bootstrap.
    app.scope(async || {
        let mgr = laravel::resolve::<PermissionManager>().await?;
        let registry = laravel::resolve::<RoutePermissionRegistry>().await?;
        let catalog = registry.catalog(Some("admin"));
        mgr.sync_catalog(&catalog).await?;

        let super_role = mgr.create_role("super-admin", Some("Root administrator")).await?;
        mgr.grant_permissions(super_role.id, "admin", &[], &[Operation::Access])
            .await?;
        mgr.grant_permissions(
            super_role.id,
            "admin",
            &["settings"],
            &[Operation::Read, Operation::Update],
        )
        .await?;
        mgr.grant_permissions(
            super_role.id,
            "admin",
            &["roles"],
            &[
                Operation::Read,
                Operation::Create,
                Operation::Update,
                Operation::Delete,
            ],
        )
        .await?;
        mgr.grant_permissions(
            super_role.id,
            "admin",
            &["permissions"],
            &[Operation::Read, Operation::Create, Operation::Delete],
        )
        .await?;

        let scoped_role = mgr.create_role("display-reader", None).await?;
        mgr.grant_permissions(scoped_role.id, "admin", &[], &[Operation::Access])
            .await?;
        mgr.grant_permissions(
            scoped_role.id,
            "admin",
            &["settings", "system-display"],
            &[Operation::Read],
        )
        .await?;

        let super_user = User::find_or_fail(super_id.parse::<laravel::str::Uuid>().unwrap()).await?;
        let scoped_user = User::find_or_fail(scoped_id.parse::<laravel::str::Uuid>().unwrap()).await?;
        mgr.assign_roles(&super_user, &[RoleRef::from(&super_role)])
            .await?;
        mgr.assign_roles(&scoped_user, &[RoleRef::from(&scoped_role)])
            .await?;
        Ok::<_, laravel::Error>(())
    })
    .await?;

    // 1. Guest -> 401; regular user without admin:access -> 403; chat-only token -> 403
    app.get("/api/admin/settings").await.assert_unauthorized();
    app.get("/api/admin/settings")
        .header("authorization", &format!("Bearer {regular_token}"))
        .await
        .assert_forbidden();
    app.get("/api/admin/settings")
        .header("authorization", &format!("Bearer {chat_token}"))
        .await
        .assert_forbidden();

    // 2. Scoped reader sees ONLY `system-display` (`canUpdate: false`), 403 on `embed-code` and PUT
    let scoped_list = app
        .get("/api/admin/settings")
        .header("authorization", &format!("Bearer {scoped_token}"))
        .await;
    scoped_list
        .assert_ok()
        .assert_header("cache-control", "private, no-store");
    let list_items = scoped_list.json()["data"].as_array().unwrap().clone();
    assert_eq!(list_items.len(), 1);
    assert_eq!(list_items[0]["group"], "system-display");
    assert_eq!(list_items[0]["canUpdate"], false);

    let scoped_show = app
        .get("/api/admin/settings/system-display")
        .header("authorization", &format!("Bearer {scoped_token}"))
        .await;
    scoped_show
        .assert_ok()
        .assert_header("cache-control", "private, no-store");
    assert_eq!(scoped_show.json()["canUpdate"], false);

    app.get("/api/admin/settings/embed-code")
        .header("authorization", &format!("Bearer {scoped_token}"))
        .await
        .assert_forbidden();

    app.put("/api/admin/settings/system-display")
        .header("authorization", &format!("Bearer {scoped_token}"))
        .json(json!({ "revision": 0, "patch": { "values": { "items_per_page": 30 } } }))
        .await
        .assert_forbidden();

    // 3. Super-admin syncs catalog, updates settings, verifies 409 & 422
    let sync_res = app
        .post("/api/admin/permissions/sync")
        .header("authorization", &format!("Bearer {super_token}"))
        .await;
    sync_res.assert_ok();
    assert_eq!(sync_res.json()["data"]["created"], 0);

    let updated_settings = app
        .put("/api/admin/settings/system-display")
        .header("authorization", &format!("Bearer {super_token}"))
        .json(json!({ "revision": 0, "patch": { "values": { "items_per_page": 50 } } }))
        .await;
    updated_settings
        .assert_ok()
        .assert_header("cache-control", "private, no-store");
    assert_eq!(updated_settings.json()["data"]["revision"], 1);
    assert_eq!(updated_settings.json()["data"]["values"]["items_per_page"], 50);

    // Stale revision -> 409; out-of-range integer -> 422
    app.put("/api/admin/settings/system-display")
        .header("authorization", &format!("Bearer {super_token}"))
        .json(json!({ "revision": 0, "patch": { "values": { "items_per_page": 25 } } }))
        .await
        .assert_status(409);

    app.put("/api/admin/settings/system-display")
        .header("authorization", &format!("Bearer {super_token}"))
        .json(json!({ "revision": 1, "patch": { "values": { "items_per_page": 500 } } }))
        .await
        .assert_status(422);

    // 4. Super-admin creates a role via HTTP, updates it, assigns it to regular_member
    let perms_res = app
        .get("/api/admin/permissions?context=admin")
        .header("authorization", &format!("Bearer {super_token}"))
        .await;
    perms_res.assert_ok();
    let perms = perms_res.json()["data"].as_array().unwrap().clone();
    let admin_access_id = perms
        .iter()
        .find(|p| p["module_path"] == json!([]) && p["operation"] == "access")
        .unwrap()["id"].as_str().unwrap().to_owned();
    let display_read_id = perms
        .iter()
        .find(|p| {
            p["module_path"] == json!(["settings", "system-display"]) && p["operation"] == "read"
        })
        .unwrap()["id"].as_str().unwrap().to_owned();

    let created_role = app
        .post("/api/admin/roles")
        .header("authorization", &format!("Bearer {super_token}"))
        .json(json!({
            "name": "display-viewer",
            "description": "Can read display settings",
            "permission_ids": [admin_access_id, display_read_id],
        }))
        .await;
    created_role.assert_created();
    let viewer_role_id = created_role.json()["data"]["id"].as_str().unwrap().to_owned();

    app.put(&format!("/api/admin/roles/{viewer_role_id}"))
        .header("authorization", &format!("Bearer {super_token}"))
        .json(json!({
            "name": "display-viewer",
            "description": "Updated description",
        }))
        .await
        .assert_ok();

    let assign_res = app
        .put(&format!("/api/admin/subjects/{regular_id}/roles"))
        .header("authorization", &format!("Bearer {super_token}"))
        .json(json!({ "roles": [viewer_role_id] }))
        .await;
    assign_res.assert_ok();
    assert_eq!(assign_res.json()["data"]["roles"][0]["name"], "display-viewer");

    // Regular member can now read `system-display` immediately (verifies cache invalidation)
    let regular_read = app
        .get("/api/admin/settings/system-display")
        .header("authorization", &format!("Bearer {regular_token}"))
        .await;
    regular_read.assert_ok();
    assert_eq!(regular_read.json()["data"]["values"]["items_per_page"], 50);

    // Deleting the role immediately revokes access
    app.delete(&format!("/api/admin/roles/{viewer_role_id}"))
        .header("authorization", &format!("Bearer {super_token}"))
        .await
        .assert_ok();

    app.get("/api/admin/settings/system-display")
        .header("authorization", &format!("Bearer {regular_token}"))
        .await
        .assert_forbidden();

    Ok(())
}
