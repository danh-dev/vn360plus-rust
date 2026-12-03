use saola_admin::settings::{FieldKind, SettingsError, SettingsField, SettingsGroup, SettingsRegistry};

pub fn registry() -> Result<SettingsRegistry, SettingsError> {
    let mut registry = SettingsRegistry::default();
    let embed = || SettingsField::new(FieldKind::Text { max_length: 16_384 }, "");
    registry.register(SettingsGroup::new(
        "embed-code",
        1,
        [("head", embed()), ("top", embed()), ("bottom", embed())],
    )?)?;

    registry.register(SettingsGroup::new(
        "system-display",
        1,
        [
            ("date_format", select("d/m/Y", &["Y-m-d", "d/m/Y", "m/d/Y"])),
            ("time_format", select("H:i", &["H:i", "h:i A"])),
            (
                "items_per_page",
                SettingsField::new(FieldKind::Integer { min: 1, max: 100 }, 20),
            ),
        ],
    )?)?;
    Ok(registry)
}

fn select(default: &str, options: &[&str]) -> SettingsField {
    let options = options.iter().map(|option| (*option).into()).collect();
    SettingsField::new(FieldKind::Select { options }, default)
}
