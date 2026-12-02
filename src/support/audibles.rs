use serde::Serialize;

const CATALOG: &[(&str, &str)] = &[
    ("yodel", "Yahoo!"),
    ("hello", "Hello!"),
    ("buzz", "BUZZ!"),
];

#[derive(Debug, Clone, PartialEq, Eq, Serialize)]
pub struct AudibleSound {
    pub id: String,
    pub name: String,
    pub url: String,
}

pub fn is_valid(id: &str) -> bool {
    CATALOG.iter().any(|(code, _)| *code == id)
}

pub fn find(id: &str, origin: &str) -> AudibleSound {
    let name = CATALOG
        .iter()
        .find_map(|(code, label)| (*code == id).then_some(*label))
        .unwrap_or(id);
    let base = origin.trim_end_matches('/');
    AudibleSound {
        id: id.to_owned(),
        name: name.to_owned(),
        url: format!("{base}/static/saola/sounds/{id}.mp3"),
    }
}

pub fn all() -> &'static [(&'static str, &'static str)] {
    CATALOG
}
