use std::collections::{HashMap, HashSet};

use ammonia::{Builder, UrlRelative};

const ALLOWED_TAGS: [&str; 18] = [
    "p",
    "br",
    "b",
    "strong",
    "i",
    "em",
    "u",
    "s",
    "a",
    "img",
    "ul",
    "ol",
    "li",
    "blockquote",
    "h2",
    "h3",
    "h4",
    "span",
];

const BLOCK_TAGS: [&str; 14] = [
    "p",
    "div",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "li",
    "ul",
    "ol",
    "blockquote",
    "pre",
    "tr",
];

/// Sanitizes rich-text blog post HTML with the `yahoo360` allowlist (`ammonia`).
pub fn sanitize_post_html(raw: &str) -> String {
    let normalized = rewrite_div_tags_to_paragraphs(raw);

    let tags: HashSet<&str> = ALLOWED_TAGS.into_iter().collect();
    let mut tag_attrs: HashMap<&str, HashSet<&str>> = HashMap::new();
    tag_attrs.insert("a", ["href", "title"].into_iter().collect());
    tag_attrs.insert("img", ["src", "alt", "width", "height"].into_iter().collect());
    tag_attrs.insert("span", ["style"].into_iter().collect());

    let style_props: HashSet<&str> = ["color"].into_iter().collect();
    let schemes: HashSet<&str> = ["http", "https"].into_iter().collect();

    Builder::empty()
        .tags(tags)
        .tag_attributes(tag_attrs)
        .filter_style_properties(style_props)
        .url_schemes(schemes)
        .url_relative(UrlRelative::PassThrough)
        .link_rel(Some("noopener noreferrer nofollow"))
        .clean(&normalized)
        .to_string()
        .trim()
        .to_owned()
}

/// Generates a plain-text excerpt truncated cleanly at `limit` Unicode scalar values.
pub fn excerpt(html: &str, limit: usize) -> String {
    if limit == 0 {
        return String::new();
    }

    let spaced = insert_spaces_around_block_tags(html);
    let stripped = strip_html_tags(&spaced);
    let decoded = decode_basic_entities(&stripped);

    let mut collapsed = String::with_capacity(decoded.len());
    let mut prev_ws = true;
    for ch in decoded.chars() {
        if ch.is_whitespace() || ch == '\u{00A0}' {
            if !prev_ws {
                collapsed.push(' ');
                prev_ws = true;
            }
        } else {
            collapsed.push(ch);
            prev_ws = false;
        }
    }

    let trimmed = collapsed.trim();
    let count = trimmed.chars().count();
    if count <= limit {
        return trimmed.to_owned();
    }

    let mut out: String = trimmed.chars().take(limit.saturating_sub(1)).collect();
    out.push('…');
    out
}

/// Converts Vietnamese and general UTF-8 text into a URL-safe ASCII slug.
pub fn slugify(input: &str, max_len: usize, fallback: &str) -> String {
    if max_len == 0 {
        return fallback.to_owned();
    }

    let mut out = String::with_capacity(input.len().min(max_len));
    let mut prev_dash = true;

    for ch in input.chars() {
        let folded = fold_vietnamese_char(ch);
        if folded.is_ascii_alphanumeric() {
            out.push(folded.to_ascii_lowercase());
            prev_dash = false;
        } else if let Some(ascii) = folded_ascii_replacement(ch) {
            for b in ascii.bytes() {
                out.push((b as char).to_ascii_lowercase());
            }
            prev_dash = false;
        } else if !prev_dash {
            out.push('-');
            prev_dash = true;
        }

        if out.len() >= max_len {
            break;
        }
    }

    if out.len() > max_len {
        out.truncate(max_len);
    }
    let trimmed = out.trim_matches('-').to_owned();
    if trimmed.is_empty() {
        fallback.to_owned()
    } else {
        trimmed
    }
}

fn rewrite_div_tags_to_paragraphs(raw: &str) -> String {
    let mut out = String::with_capacity(raw.len());
    let bytes = raw.as_bytes();
    let mut i = 0usize;

    while i < bytes.len() {
        if bytes[i] == b'<' {
            let rest = &raw[i..];
            if let Some(end_offset) = rest.find('>') {
                let tag_inner = rest[1..end_offset].trim();
                if let Some(after_slash) = tag_inner.strip_prefix('/') {
                    if after_slash.trim().eq_ignore_ascii_case("div") {
                        out.push_str("</p>");
                        i += end_offset + 1;
                        continue;
                    }
                } else if is_tag_name(tag_inner, "div") {
                    out.push_str("<p>");
                    i += end_offset + 1;
                    continue;
                }
            }
        }
        let ch = raw[i..].chars().next().expect("valid utf8");
        out.push(ch);
        i += ch.len_utf8();
    }

    out
}

fn is_tag_name(tag_inner: &str, name: &str) -> bool {
    if tag_inner.len() < name.len() {
        return false;
    }
    let (head, tail) = tag_inner.split_at(name.len());
    head.eq_ignore_ascii_case(name)
        && (tail.is_empty() || tail.starts_with(char::is_whitespace) || tail == "/")
}

fn insert_spaces_around_block_tags(html: &str) -> String {
    let mut out = String::with_capacity(html.len() + 16);
    let mut i = 0usize;
    let bytes = html.as_bytes();

    while i < bytes.len() {
        if bytes[i] == b'<' {
            let rest = &html[i..];
            if let Some(end_offset) = rest.find('>') {
                let tag_inner = rest[1..end_offset].trim().trim_start_matches('/').trim();
                let is_block = BLOCK_TAGS
                    .iter()
                    .any(|&name| is_tag_name(tag_inner, name))
                    || is_tag_name(tag_inner, "td")
                    || is_tag_name(tag_inner, "br");
                if is_block {
                    out.push(' ');
                }
                out.push_str(&rest[..=end_offset]);
                i += end_offset + 1;
                continue;
            }
        }
        let ch = html[i..].chars().next().expect("valid utf8");
        out.push(ch);
        i += ch.len_utf8();
    }

    out
}

fn strip_html_tags(input: &str) -> String {
    let mut out = String::with_capacity(input.len());
    let mut in_tag = false;
    for ch in input.chars() {
        match ch {
            '<' => in_tag = true,
            '>' if in_tag => in_tag = false,
            _ if !in_tag => out.push(ch),
            _ => {}
        }
    }
    out
}

fn decode_basic_entities(input: &str) -> String {
    input
        .replace("&nbsp;", " ")
        .replace("&amp;", "&")
        .replace("&lt;", "<")
        .replace("&gt;", ">")
        .replace("&quot;", "\"")
        .replace("&#39;", "'")
        .replace("&apos;", "'")
}

fn fold_vietnamese_char(ch: char) -> char {
    match ch {
        'à' | 'á' | 'ạ' | 'ả' | 'ã' | 'â' | 'ầ' | 'ấ' | 'ậ' | 'ẩ' | 'ẫ' | 'ă' | 'ằ' | 'ắ'
        | 'ặ' | 'ẳ' | 'ẵ' | 'À' | 'Á' | 'Ạ' | 'Ả' | 'Ã' | 'Â' | 'Ầ' | 'Ấ' | 'Ậ' | 'Ẩ'
        | 'Ẫ' | 'Ă' | 'Ằ' | 'Ắ' | 'Ặ' | 'Ẳ' | 'Ẵ' => 'a',
        'đ' | 'Đ' => 'd',
        'è' | 'é' | 'ẹ' | 'ẻ' | 'ẽ' | 'ê' | 'ề' | 'ế' | 'ệ' | 'ể' | 'ễ' | 'È' | 'É' | 'Ẹ'
        | 'Ẻ' | 'Ẽ' | 'Ê' | 'Ề' | 'Ế' | 'Ệ' | 'Ể' | 'Ễ' => 'e',
        'ì' | 'í' | 'ị' | 'ỉ' | 'ĩ' | 'Ì' | 'Í' | 'Ị' | 'Ỉ' | 'Ĩ' => 'i',
        'ò' | 'ó' | 'ọ' | 'ỏ' | 'õ' | 'ô' | 'ồ' | 'ố' | 'ộ' | 'ổ' | 'ỗ' | 'ơ' | 'ờ' | 'ớ'
        | 'ợ' | 'ở' | 'ỡ' | 'Ò' | 'Ó' | 'Ọ' | 'Ỏ' | 'Õ' | 'Ô' | 'Ồ' | 'Ố' | 'Ộ' | 'Ổ'
        | 'Ỗ' | 'Ơ' | 'Ờ' | 'Ớ' | 'Ợ' | 'Ở' | 'Ỡ' => 'o',
        'ù' | 'ú' | 'ụ' | 'ủ' | 'ũ' | 'ư' | 'ừ' | 'ứ' | 'ự' | 'ử' | 'ữ' | 'Ù' | 'Ú' | 'Ụ'
        | 'Ủ' | 'Ũ' | 'Ư' | 'Ừ' | 'Ứ' | 'Ự' | 'Ử' | 'Ữ' => 'u',
        'ỳ' | 'ý' | 'ỵ' | 'ỷ' | 'ỹ' | 'Ỳ' | 'Ý' | 'Ỵ' | 'Ỷ' | 'Ỹ' => 'y',
        other => other,
    }
}

fn folded_ascii_replacement(_ch: char) -> Option<&'static str> {
    None
}

#[cfg(test)]
mod tests {
    use super::{excerpt, sanitize_post_html, slugify};

    #[test]
    fn sanitizes_dangerous_html_and_preserves_safe_markup() {
        let dirty = r#"<div>Hello <b>world</b></div><script>alert(1)</script><a href="javascript:alert(1)">bad</a><a href="https://vn360plus.com/post">good</a><img src="https://example.com/a.jpg" onerror="evil()" alt="pic"><span style="color:red;position:fixed">ok</span>"#;
        let clean = sanitize_post_html(dirty);

        assert!(!clean.contains("<script"));
        assert!(!clean.contains("alert(1)"));
        assert!(!clean.contains("javascript:"));
        assert!(!clean.contains("onerror"));
        assert!(!clean.contains("position:fixed"));
        assert!(clean.contains("<p>Hello <b>world</b></p>"));
        assert!(clean.contains("https://vn360plus.com/post"));
        assert!(clean.contains("rel=\"noopener noreferrer nofollow\""));
        assert!(clean.contains("<img src=\"https://example.com/a.jpg\" alt=\"pic\">"));
        assert!(clean.contains("<span style=\"color:red\">ok</span>"));
    }

    #[test]
    fn generates_vietnamese_slugs_and_clean_excerpts() {
        assert_eq!(
            slugify("Đời sống Sài Gòn — Nhật ký ngày mới!", 200, "bai-viet"),
            "doi-song-sai-gon-nhat-ky-ngay-moi"
        );
        assert_eq!(slugify("   !!!   ", 200, "bai-viet"), "bai-viet");

        let ex = excerpt("<p>Xin chào</p><p>Thế giới &amp; bạn bè</p>", 20);
        assert_eq!(ex, "Xin chào Thế giới &…");
    }
}
