use laravel::testing::prelude::*;
use saola_admin::settings::{SettingsPatch, SettingsRegistry, SettingsStore};
use serde_json::json;

#[laravel::test]
async fn app_settings_are_versioned_and_embed_code_is_private(
    app: Application,
) -> laravel::Result<()> {
    let registry = app.resolve::<SettingsRegistry>().await;
    let store = app.resolve::<SettingsStore>().await;
    let display = registry.get("system-display").unwrap();
    let embed = registry.get("embed-code").unwrap();

    app.scope(async || {
        assert_eq!(store.values(display, None, false).await.unwrap()["items_per_page"], 20);
        let updated = store
            .update(
                display,
                0,
                SettingsPatch {
                    values: [("items_per_page".into(), json!(30))].into(),
                    ..SettingsPatch::default()
                },
            )
            .await
            .unwrap();
        assert_eq!(updated.revision, 1);
        assert_eq!(store.values(display, None, false).await.unwrap()["items_per_page"], 30);

        store
            .update(
                embed,
                0,
                SettingsPatch {
                    values: [("head".into(), json!("<meta name=\"test\">"))].into(),
                    ..SettingsPatch::default()
                },
            )
            .await
            .unwrap();
        assert!(store.values(embed, None, true).await.unwrap().is_empty());
    })
    .await;
    Ok(())
}
