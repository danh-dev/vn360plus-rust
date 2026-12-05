//! Kiến trúc nhiều context (web, API, admin, và sau này mobile): luật nghiệp vụ và truy cập dữ liệu nằm ở tầng service/model dùng chung;
//! lớp trình bày của từng context (handler, view-model, route) chỉ đọc input, gọi service rồi định dạng kết quả.
//! Thêm một context mới chỉ cần viết lớp trình bày mới — test này giữ cho việc đó đúng.
use std::fs;
use std::path::{Path, PathBuf};

const DATA_ACCESS: [&str; 5] = ["db::table(", "db::query!", "::query()", "db::raw!", "insert_get_id("];

/// Tệp được phép chạm DB dù tên giống lớp trình bày: lớp đọc-ghi riêng của khu quản trị (danh sách động theo bảng).
const ADMIN_DATA_LAYER: [&str; 3] = ["admin/resource.rs", "admin/language.rs", "admin/media.rs"];

fn files(dir: &Path, out: &mut Vec<PathBuf>) {
    for entry in fs::read_dir(dir).unwrap().flatten() {
        let path = entry.path();
        if path.is_dir() {
            files(&path, out);
        } else if path.extension().is_some_and(|e| e == "rs") {
            out.push(path);
        }
    }
}

fn is_presentation(rel: &str) -> bool {
    let name = rel.rsplit('/').next().unwrap();
    !ADMIN_DATA_LAYER.contains(&rel)
        && (name == "mod.rs"
            || name == "handlers.rs"
            || name.ends_with("_handlers.rs")
            || name.ends_with("_web.rs")
            || name.starts_with("web_")
            || matches!(name, "web.rs" | "panel.rs" | "feedback.rs" | "mail.rs") && rel.starts_with("admin/") || rel == "community/feedback.rs")
}

#[test]
fn lop_trinh_bay_khong_truy_cap_du_lieu_truc_tiep() {
    let root = Path::new(env!("CARGO_MANIFEST_DIR")).join("src/modules");
    let mut all = Vec::new();
    files(&root, &mut all);
    let mut violations = Vec::new();
    for path in all {
        let rel = path.strip_prefix(&root).unwrap().to_string_lossy().replace('\\', "/");
        let source = fs::read_to_string(&path).unwrap();
        // Tệp nào dựng trang hay redirect cũng là lớp trình bày, dù tên không theo quy ước.
        let renders = source.contains("render_hybrid_page(") || source.contains("Redirect::");
        if !is_presentation(&rel) && !(renders && !ADMIN_DATA_LAYER.contains(&rel.as_str())) {
            continue;
        }
        for (n, line) in source.lines().enumerate() {
            if line.trim_start().starts_with("//") {
                continue;
            }
            if DATA_ACCESS.iter().any(|p| line.contains(p)) {
                violations.push(format!("src/modules/{rel}:{}: {}", n + 1, line.trim()));
            }
        }
    }
    assert!(violations.is_empty(), "lớp trình bày gọi DB trực tiếp — chuyển vào service:\n{}", violations.join("\n"));
}
