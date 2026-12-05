//! Dựng view-model cho view .sao gốc từ DTO của Rust.
//!
//! View gốc (viết cho controller PHP) đọc những trường đã "chín" sẵn: `time_label`, `avatar`, `author_url`, `content_html`… Ở Laravel Rust,
//! service trả DTO thô (UTC, dữ liệu chưa thoát HTML), nên việc định dạng nằm ở lớp này: giờ đổi sang múi giờ hiển thị bằng `in_tz`
//! (Laravel không có múi giờ toàn ứng dụng), nội dung người dùng được thoát HTML trước khi vào `{!! … !!}`.
use laravel::time::{Dates, Timestamp};
use serde_json::{Value, json};

/// Múi giờ hiển thị của site (người dùng Việt Nam).
const DISPLAY_TZ: &str = "Asia/Ho_Chi_Minh";

pub fn s(v: &Value, key: &str) -> String {
    v.get(key).and_then(Value::as_str).unwrap_or_default().to_owned()
}

pub fn flag(v: &Value, key: &str) -> bool {
    v.get(key).and_then(Value::as_bool).unwrap_or(false)
}

/// `2026-12-04T03:10:00Z` → `04/12/2026 10:10`; chuỗi không phải thời điểm thì trả rỗng.
pub fn time_label(v: &Value) -> String {
    v.as_str()
        .and_then(|raw| raw.parse::<Timestamp>().ok())
        .and_then(|ts| ts.in_tz(DISPLAY_TZ).ok())
        .map(|local| local.format("%d/%m/%Y %H:%M"))
        .unwrap_or_default()
}

/// Thoát HTML nội dung người dùng; xuống dòng giữ nguyên (view đặt `white-space: pre-line`).
pub fn text_html(raw: &str) -> String {
    let mut out = String::with_capacity(raw.len());
    for ch in raw.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&#39;"),
            _ => out.push(ch),
        }
    }
    out
}

/// Tên hiển thị của thành viên (`display_name`, không có thì `username`).
pub fn member_name(member: &Value) -> String {
    let name = s(member, "display_name");
    if name.is_empty() { s(member, "username") } else { name }
}

/// `(tên, đường dẫn hồ sơ, ảnh đại diện)` của một thành viên (có thể vắng).
pub fn person(member: Option<&Value>) -> (String, String, String) {
    match member {
        Some(m) => (member_name(m), s(m, "profile_url"), s(m, "avatar_url")),
        None => (String::new(), String::new(), String::new()),
    }
}

/// Thẻ nhóm của view gốc: DTO + `members` (= `member_count`).
pub fn group_card(group: &Value) -> Value {
    let mut map = group.as_object().cloned().unwrap_or_default();
    map.insert("members".into(), group.get("member_count").cloned().unwrap_or(json!(0)));
    Value::Object(map)
}

fn items(v: Option<&Value>) -> Vec<Value> {
    v.and_then(Value::as_array).cloned().unwrap_or_default()
}

/// `community/groups`: `groups`, `myGroups`, `query`.
pub fn groups_index(query: &str, groups: &Value, mine: &Value) -> Value {
    json!({
        "query": query,
        "groups": items(Some(groups)).iter().map(group_card).collect::<Vec<_>>(),
        "myGroups": items(Some(mine)).iter().map(group_card).collect::<Vec<_>>(),
    })
}

/// Chủ đề trong danh sách của nhóm.
fn topic_row(t: &Value) -> Value {
    let (author, author_url, avatar) = person(t.get("author"));
    json!({
        "id": t.get("id"), "title": s(t, "title"), "url": s(t, "url"),
        "author": author, "author_url": author_url, "avatar": avatar,
        "replies": t.get("reply_count").cloned().unwrap_or(json!(0)),
        "time_label": time_label(t.get("last_activity_at").unwrap_or(&Value::Null)),
        "can_delete": flag(t, "can_delete"),
    })
}

/// `community/group`.
pub fn groups_show(detail: &Value) -> Value {
    let mut group = group_card(detail.get("group").unwrap_or(&Value::Null));
    let (owner_name, owner_url, _) = person(detail.get("owner"));
    if let Some(map) = group.as_object_mut() {
        map.insert("owner_name".into(), owner_name.into());
        map.insert("owner_url".into(), owner_url.into());
    }
    json!({
        "group": group,
        "topics": items(detail.get("topics")).iter().map(topic_row).collect::<Vec<_>>(),
        "isMember": flag(detail, "is_member"),
        "isOwner": flag(detail, "is_owner"),
        "canDeleteGroup": flag(detail, "can_delete"),
    })
}

/// `community/topic`.
pub fn groups_topic(detail: &Value) -> Value {
    let topic = detail.get("topic").unwrap_or(&Value::Null);
    let mut head = topic_row(topic);
    if let Some(map) = head.as_object_mut() {
        map.insert("body_html".into(), text_html(&s(detail, "body")).into());
        map.insert("can_delete".into(), flag(detail, "can_delete").into());
        map.insert("time_label".into(), time_label(topic.get("created_at").unwrap_or(&Value::Null)).into());
    }
    let replies: Vec<Value> = items(detail.get("replies"))
        .iter()
        .map(|r| {
            let (author, author_url, avatar) = person(r.get("author"));
            json!({
                "id": r.get("id"), "author": author, "author_url": author_url, "avatar": avatar,
                "content_html": text_html(&s(r, "body")),
                "time_label": time_label(r.get("created_at").unwrap_or(&Value::Null)),
                "can_delete": flag(r, "can_delete"),
            })
        })
        .collect();
    json!({
        "group": group_card(detail.get("group").unwrap_or(&Value::Null)),
        "topic": head,
        "replies": replies,
        "isMember": flag(detail, "is_member"),
    })
}

/// `community/reviews`.
pub fn reviews_index(active_kind: &str, kinds: &Value, reviews: &Value) -> Value {
    let rows: Vec<Value> = items(Some(reviews))
        .iter()
        .map(|r| {
            let (author, author_url, avatar) = person(r.get("author"));
            json!({
                "id": r.get("id"), "title": s(r, "title"), "rating": r.get("rating"), "stars": s(r, "stars"),
                "kind_label": s(r, "kind_label"), "author": author, "author_url": author_url, "avatar": avatar,
                "content_html": text_html(&s(r, "body")),
                "time_label": time_label(r.get("created_at").unwrap_or(&Value::Null)),
                "can_delete": flag(r, "can_delete"),
            })
        })
        .collect();
    json!({ "activeKind": active_kind, "kinds": kinds, "reviews": rows })
}

/// `friends/index`: DTO đã "dẹt" sẵn (`#[serde(flatten)]` thành viên) nên view đọc `display_name`, `profile_url`… trực tiếp; chỉ chuẩn hoá `circle`
/// (null → chuỗi rỗng = "Bạn bè" thường, đúng cái view so sánh).
pub fn friends_index(overview: &Value) -> Value {
    let friends: Vec<Value> = items(overview.get("friends"))
        .into_iter()
        .map(|mut f| {
            let circle = s(&f, "circle");
            f["circle"] = Value::String(circle);
            f
        })
        .collect();
    // Lời mời: view dựng URL chấp nhận/từ chối từ `req['id']` = id của LỜI MỜI (không phải id thành viên).
    let pending = |key: &str| -> Vec<Value> {
        items(overview.get(key))
            .into_iter()
            .map(|mut r| {
                if let Some(id) = r.get("friendship_id").cloned() {
                    r["id"] = id;
                }
                r
            })
            .collect()
    };
    json!({
        "friends": friends,
        "incoming": pending("incoming"),
        "outgoing": pending("outgoing"),
        "blocked": items(overview.get("blocked")),
    })
}

/// Giá trị `<input type="datetime-local">` (`2026-12-04T10:30`, giờ hiển thị) → thời điểm UTC; rỗng/sai dạng thì `None`.
pub fn local_datetime_to_timestamp(raw: &str) -> Option<Timestamp> {
    let raw = raw.trim();
    if raw.is_empty() {
        return None;
    }
    let text = if raw.len() == 16 { format!("{raw}:00") } else { raw.to_owned() };
    let civil: laravel::time::civil::DateTime = text.parse().ok()?;
    civil.in_tz(DISPLAY_TZ).ok().map(|zoned| zoned.timestamp())
}

/// Thời điểm UTC → giá trị cho `<input type="datetime-local">` (giờ hiển thị); rỗng khi không có.
pub fn timestamp_to_local_input(v: &Value) -> String {
    v.as_str()
        .and_then(|raw| raw.parse::<Timestamp>().ok())
        .and_then(|ts| ts.in_tz(DISPLAY_TZ).ok())
        .map(|local| local.format("%Y-%m-%dT%H:%M"))
        .unwrap_or_default()
}
