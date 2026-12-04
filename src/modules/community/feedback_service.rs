//! Góp ý / liên hệ: luật nghiệp vụ và truy cập dữ liệu, dùng chung cho mọi context (web `/lien-he`, API `/api/community/feedback`,
//! admin). Handler của từng context chỉ đọc input, gọi hàm ở đây rồi trình bày kết quả.
use laravel::str::Uuid;
use std::collections::BTreeMap;

use laravel::db::{self, col, values};
use laravel::validation::InvalidInput;

use crate::models::User;

pub const CATEGORIES: [(&str, &str); 4] = [("feedback", "Góp ý chung"), ("idea", "Đề xuất tính năng"), ("bug", "Báo lỗi"), ("contact", "Liên hệ khác")];
pub const STATUSES: [&str; 4] = ["new", "read", "resolved", "spam"];

fn fail(field: &str, message: &str) -> laravel::Error {
    InvalidInput::new().with(field, message).into()
}

/// Nội dung người dùng gửi. Thành viên có thể bỏ trống tên và email (lấy từ tài khoản); khách phải điền đủ.
pub struct NewFeedback<'a> {
    pub user: Option<&'a User>,
    pub name: Option<&'a str>,
    pub email: Option<&'a str>,
    pub category: Option<&'a str>,
    pub subject: &'a str,
    pub message: &'a str,
}

/// Kiểm tra rồi lưu một góp ý; trả mã bản ghi.
pub async fn submit(n: NewFeedback<'_>) -> laravel::Result<Uuid> {
    let (subject, message) = (n.subject.trim(), n.message.trim());
    if subject.is_empty() || message.chars().count() < 10 {
        return Err(fail("message", "Nội dung góp ý cần ít nhất 10 ký tự."));
    }
    let category = n.category.map(str::trim).filter(|c| !c.is_empty()).unwrap_or("feedback");
    if !CATEGORIES.iter().any(|(v, _)| *v == category) {
        return Err(fail("category", "Loại góp ý không hợp lệ."));
    }
    let email = match (n.user, n.email.unwrap_or_default().trim()) {
        (Some(u), "") => u.email.clone(),
        (_, e) => e.to_lowercase(),
    };
    let name = match (n.user, n.name.unwrap_or_default().trim()) {
        (Some(u), "") => u.username.clone(),
        (_, v) => v.to_owned(),
    };
    if name.is_empty() {
        return Err(fail("name", "Vui lòng cho biết tên của bạn."));
    }
    let valid_email = email.split_once('@').is_some_and(|(local, domain)| !local.is_empty() && domain.contains('.') && !email.contains(' '));
    if !valid_email {
        return Err(fail("email", "Vui lòng nhập email hợp lệ để chúng tôi phản hồi."));
    }
    let now = laravel::now();
    let id = laravel::str::uuid7();
    db::table("feedback")
        .insert(
            values! {
                id: id,
                user_id: n.user.map(|u| u.id),
                name: name.as_str(),
                email: email.as_str(),
                category: category,
                subject: subject,
                message: message,
                status: "new",
                created_at: &now,
                updated_at: &now,
            },
        )
        .await?;
    Ok(id)
}

/// Đổi trạng thái xử lý.
pub async fn set_status(id: Uuid, status: &str) -> laravel::Result<()> {
    if !STATUSES.contains(&status) {
        return Err(fail("status", "Trạng thái không hợp lệ."));
    }
    let now = laravel::now();
    db::table("feedback").filter(col("id").eq(id)).update(values! { status: status, updated_at: &now }).await?;
    Ok(())
}

/// Một góp ý đầy đủ.
pub struct FeedbackRecord {
    pub name: String,
    pub email: String,
    pub category: String,
    pub subject: String,
    pub message: String,
    pub status: String,
}

pub async fn find(id: Uuid) -> laravel::Result<Option<FeedbackRecord>> {
    let row = db::table("feedback")
        .select(("name", "email", "category", "subject", "message", "status"))
        .filter(col("id").eq(id))
        .first::<(String, String, String, String, String, String)>()
        .await?;
    Ok(row.map(|(name, email, category, subject, message, status)| FeedbackRecord { name, email, category, subject, message, status }))
}

/// Nội dung đầy đủ và giờ gửi (múi giờ Việt Nam) của nhiều góp ý, để hộp chi tiết trong danh sách admin.
pub async fn bodies(ids: Vec<Uuid>) -> laravel::Result<BTreeMap<Uuid, (String, String)>> {
    #[derive(db::FromRow)]
    struct Row {
        id: Uuid,
        message: String,
        at: String,
    }
    if ids.is_empty() {
        return Ok(BTreeMap::new());
    }
    let at = db::raw!(laravel::db::sqlx::AssertSqlSafe("to_char(created_at AT TIME ZONE 'Asia/Ho_Chi_Minh', 'DD/MM/YYYY HH24:MI')".to_owned())).alias("at");
    let rows = db::table("feedback").select(vec![db::raw!(laravel::db::sqlx::AssertSqlSafe("id".to_owned())).alias("id"), db::raw!(laravel::db::sqlx::AssertSqlSafe("message".to_owned())).alias("message"), at]).filter(col("id").is_in(ids)).get::<Row>().await?;
    Ok(rows.into_iter().map(|r| (r.id, (r.message, r.at))).collect())
}
