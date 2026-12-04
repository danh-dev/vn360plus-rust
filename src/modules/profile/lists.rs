use laravel::str::Uuid;
use std::collections::BTreeMap;

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;
use serde::Deserialize;
use serde_json::{Value, json};

use super::models::{UserList, UserListDto};

/// Supported list types and their default titles (from legacy `yahoo360.list_types`).
pub const LIST_TYPES: &[(&str, &str)] = &[
    ("books", "Sách yêu thích"),
    ("movies", "Phim yêu thích"),
    ("music", "Âm nhạc yêu thích"),
    ("other", "Sở thích khác"),
];

pub const MAX_ITEMS: usize = 20;
pub const MAX_ITEM_CHARS: usize = 200;
pub const MAX_TITLE_CHARS: usize = 100;

#[derive(Debug, Deserialize)]
struct ListInput {
    title: Option<String>,
    #[serde(default)]
    items: Vec<Option<String>>,
}

fn fail(field: &str, message: impl Into<String>) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

fn default_title(kind: &str) -> Option<&'static str> {
    LIST_TYPES.iter().find(|(k, _)| *k == kind).map(|(_, t)| *t)
}

fn items_of(list: &UserList) -> Vec<String> {
    serde_json::from_value::<Vec<String>>(list.items.clone()).unwrap_or_default()
}

/// Favourite lists ("Sách yêu thích", "Phim yêu thích"...) shown on a member's profile.
#[derive(Debug, Clone, Default)]
pub struct ListService;

impl ListService {
    pub fn new() -> Self {
        Self
    }

    async fn rows(&self, user_id: Uuid) -> laravel::Result<BTreeMap<String, UserList>> {
        let rows = UserList::query()
            .filter(col("user_id").eq(user_id))
            .get()
            .await?;
        Ok(rows.into_iter().map(|l| (l.kind.clone(), l)).collect())
    }

    /// Non-empty lists, in the canonical type order.
    pub async fn public_lists(&self, user_id: Uuid) -> laravel::Result<Vec<UserListDto>> {
        let rows = self.rows(user_id).await?;
        Ok(LIST_TYPES
            .iter()
            .filter_map(|(kind, _)| rows.get(*kind))
            .map(|l| UserListDto {
                kind: l.kind.clone(),
                title: l.title.clone(),
                items: items_of(l),
            })
            .filter(|dto| !dto.items.is_empty())
            .collect())
    }

    /// Every list type (empty ones with their default title), for the settings form.
    pub async fn editable_lists(&self, user_id: Uuid) -> laravel::Result<Vec<UserListDto>> {
        let rows = self.rows(user_id).await?;
        Ok(LIST_TYPES
            .iter()
            .map(|(kind, title)| match rows.get(*kind) {
                Some(l) => UserListDto {
                    kind: l.kind.clone(),
                    title: l.title.clone(),
                    items: items_of(l),
                },
                None => UserListDto {
                    kind: (*kind).to_owned(),
                    title: (*title).to_owned(),
                    items: Vec::new(),
                },
            })
            .collect())
    }

    /// Saves the given lists: `{ "books": { "title": "...", "items": ["..."] }, ... }`.
    /// Types left out are untouched; a type with no items is removed.
    pub async fn save(&self, user_id: Uuid, raw: &Value) -> laravel::Result<Vec<UserListDto>> {
        let Some(map) = raw.as_object() else {
            return Err(fail("lists", "Danh sách phải là một object theo loại."));
        };

        let mut cleaned: Vec<(String, String, Vec<String>)> = Vec::with_capacity(map.len());
        for (kind, value) in map {
            let field = format!("lists.{kind}");
            let Some(fallback_title) = default_title(kind) else {
                return Err(fail(&field, "Loại danh sách không hợp lệ (books, movies, music, other)."));
            };
            let input: ListInput = serde_json::from_value(value.clone())
                .map_err(|_| fail(&field, "Danh sách không đúng định dạng { title, items }."))?;

            let title = input
                .title
                .map(|t| t.trim().to_owned())
                .filter(|t| !t.is_empty())
                .unwrap_or_else(|| fallback_title.to_owned());
            if title.chars().count() > MAX_TITLE_CHARS {
                return Err(fail(&format!("{field}.title"), "Tiêu đề tối đa 100 ký tự."));
            }

            let items: Vec<String> = input
                .items
                .into_iter()
                .flatten()
                .map(|s| s.trim().to_owned())
                .filter(|s| !s.is_empty())
                .collect();
            if items.len() > MAX_ITEMS {
                return Err(fail(&format!("{field}.items"), "Mỗi danh sách tối đa 20 mục."));
            }
            if items.iter().any(|s| s.chars().count() > MAX_ITEM_CHARS) {
                return Err(fail(&format!("{field}.items"), "Mỗi mục tối đa 200 ký tự."));
            }

            cleaned.push((kind.clone(), title, items));
        }

        cleaned.sort_by(|a, b| a.0.cmp(&b.0));
        db::transaction(async move |_tx| {
            for (kind, title, items) in cleaned {
                let scope = col("user_id").eq(user_id) & col("type").eq(kind.as_str());
                if items.is_empty() {
                    db::table("user_lists").filter(scope).delete().await?;
                    continue;
                }

                let items = json!(items);
                let now = laravel::now();
                db::table("user_lists")
                    .upsert(
                        values! {
                            user_id: user_id,
                            "type": kind.as_str(),
                            title: title.as_str(),
                            items: &items,
                            created_at: &now,
                            updated_at: &now,
                        },
                        ["user_id", "type"],
                        ["title", "items", "updated_at"],
                    )
                    .await?;
            }
            Ok(())
        })
        .await?;

        self.editable_lists(user_id).await
    }
}
