use std::collections::{BTreeMap, HashMap, HashSet};

use serde_json::{Value, json};

pub const PRESET_DEFAULT: &str = "3col_narrow_wide_narrow";

pub struct DefaultModuleDef {
    pub module_key: &'static str,
    pub module_type: &'static str,
    pub title: &'static str,
    pub hide_title: bool,
    pub is_visible: bool,
    pub zone: &'static str,
}

pub const DEFAULT_MODULES: [DefaultModuleDef; 22] = [
    DefaultModuleDef { module_key: "mod_banner_top", module_type: "banner_top", title: "Ảnh bìa đầu trang", hide_title: true, is_visible: false, zone: "top" },
    DefaultModuleDef { module_key: "mod_profile", module_type: "profile", title: "Hồ sơ 360°", hide_title: true, is_visible: true, zone: "col_left" },
    DefaultModuleDef { module_key: "mod_latest", module_type: "latest", title: "Bài mới nhất", hide_title: false, is_visible: true, zone: "col_left" },
    DefaultModuleDef { module_key: "mod_folders", module_type: "folders", title: "Thư mục riêng", hide_title: false, is_visible: true, zone: "col_left" },
    DefaultModuleDef { module_key: "mod_calendar", module_type: "calendar", title: "Lịch", hide_title: false, is_visible: true, zone: "col_left" },
    DefaultModuleDef { module_key: "mod_search", module_type: "search", title: "Tìm trong Blog", hide_title: false, is_visible: true, zone: "col_left" },
    DefaultModuleDef { module_key: "mod_counter", module_type: "counter", title: "Thống kê", hide_title: false, is_visible: true, zone: "col_left" },
    DefaultModuleDef { module_key: "mod_about_blog", module_type: "about_blog", title: "Blog về tôi", hide_title: false, is_visible: true, zone: "col_left" },
    DefaultModuleDef { module_key: "mod_tags", module_type: "tags", title: "Mây thẻ (Tag Cloud)", hide_title: false, is_visible: true, zone: "col_left" },
    DefaultModuleDef { module_key: "mod_lists", module_type: "lists", title: "Sở thích (Lists)", hide_title: false, is_visible: true, zone: "col_left" },
    DefaultModuleDef { module_key: "mod_blast", module_type: "blast", title: "Blast", hide_title: true, is_visible: true, zone: "col_main" },
    DefaultModuleDef { module_key: "mod_moods", module_type: "moods", title: "Tâm trạng", hide_title: false, is_visible: true, zone: "col_main" },
    DefaultModuleDef { module_key: "mod_entries", module_type: "entries", title: "Bài viết", hide_title: false, is_visible: true, zone: "col_main" },
    DefaultModuleDef { module_key: "mod_photos", module_type: "photos", title: "Hình ảnh trong blog", hide_title: false, is_visible: true, zone: "col_main" },
    DefaultModuleDef { module_key: "mod_comment_new", module_type: "recent_comments", title: "Bình luận mới nhất", hide_title: false, is_visible: true, zone: "col_right" },
    DefaultModuleDef { module_key: "mod_favorite_blogs", module_type: "favorite_blogs", title: "Blog yêu thích", hide_title: false, is_visible: true, zone: "col_right" },
    DefaultModuleDef { module_key: "mod_friends", module_type: "friends", title: "Bạn bè Blog", hide_title: false, is_visible: true, zone: "col_right" },
    DefaultModuleDef { module_key: "mod_visitors", module_type: "visitors", title: "Khách ghé thăm", hide_title: false, is_visible: true, zone: "col_right" },
    DefaultModuleDef { module_key: "mod_music", module_type: "music", title: "Góc Nhạc Nền", hide_title: false, is_visible: true, zone: "col_right" },
    DefaultModuleDef { module_key: "mod_clock", module_type: "clock", title: "Đồng hồ", hide_title: false, is_visible: false, zone: "col_right" },
    DefaultModuleDef { module_key: "mod_guestbook_recent", module_type: "guestbook", title: "Bình luận nhanh", hide_title: false, is_visible: true, zone: "bottom" },
    DefaultModuleDef { module_key: "mod_banner_bottom", module_type: "banner_bottom", title: "Ảnh chân trang", hide_title: true, is_visible: false, zone: "bottom" },
];

pub const ALL_ZONES: [&str; 5] = ["top", "col_left", "col_main", "col_right", "bottom"];

pub fn resolve_preset(raw: &str) -> &'static str {
    match raw.trim() {
        "left-sidebar" | "2col_narrow_wide" => "2col_narrow_wide",
        "right-sidebar" | "2col_wide_narrow" => "2col_wide_narrow",
        "3col_narrow_narrow_wide" => "3col_narrow_narrow_wide",
        "3col_wide_narrow_narrow" => "3col_wide_narrow_narrow",
        _ => PRESET_DEFAULT,
    }
}

pub fn active_columns_for(preset: &str) -> Vec<&'static str> {
    match resolve_preset(preset) {
        "2col_narrow_wide" => vec!["col_left", "col_main"],
        "2col_wide_narrow" => vec!["col_main", "col_right"],
        "3col_narrow_narrow_wide" => vec!["col_left", "col_right", "col_main"],
        "3col_wide_narrow_narrow" => vec!["col_main", "col_left", "col_right"],
        _ => vec!["col_left", "col_main", "col_right"],
    }
}

pub fn widths_for(preset: &str) -> Vec<&'static str> {
    match resolve_preset(preset) {
        "2col_narrow_wide" => vec!["150px", "1fr"],
        "2col_wide_narrow" => vec!["1fr", "150px"],
        "3col_narrow_narrow_wide" => vec!["150px", "150px", "1fr"],
        "3col_wide_narrow_narrow" => vec!["1fr", "150px", "150px"],
        _ => vec!["150px", "1fr", "150px"],
    }
}

pub fn default_module_keys() -> Vec<String> {
    DEFAULT_MODULES
        .iter()
        .map(|d| d.module_key.to_owned())
        .collect()
}

pub fn default_schema(preset: &str, valid_module_keys: Option<&[String]>) -> Value {
    let resolved = resolve_preset(preset);
    let mut zones: BTreeMap<&str, Vec<String>> = ALL_ZONES
        .into_iter()
        .map(|z| (z, Vec::new()))
        .collect();

    for def in &DEFAULT_MODULES {
        if let Some(list) = zones.get_mut(def.zone) {
            list.push(def.module_key.to_owned());
        }
    }

    let raw = json!({
        "version": 1,
        "preset": resolved,
        "columnWidths": widths_for(resolved),
        "zones": zones,
        "mobileOrder": ["top", "col_main", "col_left", "col_right", "bottom"],
    });

    match valid_module_keys {
        Some(keys) => normalize_schema(&raw, resolved, keys),
        None => normalize_schema(&raw, resolved, &default_module_keys()),
    }
}

pub fn switch_preset(schema: &Value, new_preset: &str, valid_module_keys: &[String]) -> Value {
    let resolved = resolve_preset(new_preset);
    normalize_schema(schema, resolved, valid_module_keys)
}

pub fn normalize_schema(schema: &Value, preset: &str, valid_module_keys: &[String]) -> Value {
    let resolved = resolve_preset(preset);
    let active_cols = active_columns_for(resolved);
    let valid_set: HashSet<&str> = valid_module_keys.iter().map(String::as_str).collect();
    let raw_zones = schema.get("zones").and_then(Value::as_object);

    let mut zones: BTreeMap<String, Vec<String>> = BTreeMap::new();
    let mut seen: HashSet<String> = HashSet::new();

    for &zone_name in &ALL_ZONES {
        let mut clean = Vec::new();
        if let Some(items) = raw_zones
            .and_then(|z| z.get(zone_name))
            .and_then(Value::as_array)
        {
            for item in items {
                let Some(key) = item.as_str() else {
                    continue;
                };
                if !valid_set.contains(key) || seen.contains(key) {
                    continue;
                }
                seen.insert(key.to_owned());
                clean.push(key.to_owned());
            }
        }
        zones.insert(zone_name.to_owned(), clean);
    }

    let default_zone_map: HashMap<&str, &str> = DEFAULT_MODULES
        .iter()
        .map(|d| (d.module_key, d.zone))
        .collect();

    for key in valid_module_keys {
        if !seen.contains(key) {
            let target_zone = default_zone_map.get(key.as_str()).copied().unwrap_or("col_right");
            if let Some(list) = zones.get_mut(target_zone) {
                list.push(key.clone());
            }
            seen.insert(key.clone());
        }
    }

    if !active_cols.contains(&"col_right") {
        let right_items = zones.remove("col_right").unwrap_or_default();
        if !right_items.is_empty() {
            zones
                .entry("col_left".to_owned())
                .or_default()
                .extend(right_items);
        }
        zones.insert("col_right".to_owned(), Vec::new());
    }

    if !active_cols.contains(&"col_left") {
        let left_items = zones.remove("col_left").unwrap_or_default();
        if !left_items.is_empty() {
            zones
                .entry("col_right".to_owned())
                .or_default()
                .extend(left_items);
        }
        zones.insert("col_left".to_owned(), Vec::new());
    }

    json!({
        "version": 1,
        "preset": resolved,
        "activeColumns": active_cols,
        "columnWidths": widths_for(resolved),
        "zones": zones,
        "mobileOrder": ["top", "col_main", "col_left", "col_right", "bottom"],
    })
}

#[cfg(test)]
mod tests {
    use super::{default_module_keys, default_schema, switch_preset};

    #[test]
    fn switching_between_3col_and_2col_presets_preserves_all_modules() {
        let all_keys = default_module_keys();
        let mut expected = all_keys.clone();
        expected.sort();

        let mut schema = default_schema("3col_narrow_wide_narrow", Some(&all_keys));
        for preset in [
            "2col_narrow_wide",
            "2col_wide_narrow",
            "3col_narrow_narrow_wide",
            "3col_wide_narrow_narrow",
            "3col_narrow_wide_narrow",
        ] {
            schema = switch_preset(&schema, preset, &all_keys);
            assert_eq!(schema["preset"], preset);

            let zones = schema["zones"].as_object().expect("zones object");
            let mut flattened = Vec::new();
            for zone_name in ["top", "col_left", "col_main", "col_right", "bottom"] {
                for item in zones[zone_name].as_array().expect("zone array") {
                    flattened.push(item.as_str().expect("module key").to_owned());
                }
            }
            flattened.sort();
            assert_eq!(flattened, expected, "lost/duplicated modules on {preset}");
        }
    }
}
