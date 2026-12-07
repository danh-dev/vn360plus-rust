use laravel::model::model;
use laravel::str::Uuid;
use laravel::time::Timestamp;

#[model(table = "notifications")]
pub struct Notification {
    pub id: Uuid,
    pub user_id: Uuid,
    pub actor_id: Option<Uuid>,
    pub kind: String,
    pub url: String,
    #[default]
    pub subject: String,
    #[default]
    pub excerpt: String,
    pub read_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,
}

/// Nhóm thư thông báo người dùng bật/tắt được trong Cài đặt (mặc định bật hết).
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum MailTopic {
    Friends,
    Comments,
    Messages,
}

impl MailTopic {
    pub const ALL: [MailTopic; 3] = [MailTopic::Friends, MailTopic::Comments, MailTopic::Messages];

    pub fn key(self) -> &'static str {
        match self {
            Self::Friends => "friends",
            Self::Comments => "comments",
            Self::Messages => "messages",
        }
    }

    pub fn from_key(key: &str) -> Option<Self> {
        Self::ALL.into_iter().find(|t| t.key() == key)
    }

    pub fn label(self) -> &'static str {
        match self {
            Self::Friends => "Lời mời và đồng ý kết bạn",
            Self::Comments => "Bình luận, trả lời, lưu bút, lời giới thiệu",
            Self::Messages => "Tin nhắn chưa đọc khi tôi không trực tuyến",
        }
    }
}

/// Loại thông báo trong hộp `/thong-bao`.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Kind {
    FriendRequest,
    FriendAccepted,
    PostComment,
    CommentReply,
    PhotoComment,
    Guestbook,
    BlastReply,
    Testimonial,
    TopicReply,
}

impl Kind {
    const ALL: [Kind; 9] = [
        Kind::FriendRequest,
        Kind::FriendAccepted,
        Kind::PostComment,
        Kind::CommentReply,
        Kind::PhotoComment,
        Kind::Guestbook,
        Kind::BlastReply,
        Kind::Testimonial,
        Kind::TopicReply,
    ];

    pub fn key(self) -> &'static str {
        match self {
            Self::FriendRequest => "friend_request",
            Self::FriendAccepted => "friend_accepted",
            Self::PostComment => "post_comment",
            Self::CommentReply => "comment_reply",
            Self::PhotoComment => "photo_comment",
            Self::Guestbook => "guestbook",
            Self::BlastReply => "blast_reply",
            Self::Testimonial => "testimonial",
            Self::TopicReply => "topic_reply",
        }
    }

    pub fn from_key(key: &str) -> Option<Self> {
        Self::ALL.into_iter().find(|k| k.key() == key)
    }

    pub fn topic(self) -> MailTopic {
        match self {
            Self::FriendRequest | Self::FriendAccepted => MailTopic::Friends,
            _ => MailTopic::Comments,
        }
    }

    /// Câu sau tên người làm, vd «Lan» + «bình luận bài “Chiều Sài Gòn”».
    pub fn action(self, subject: &str) -> String {
        match self {
            Self::FriendRequest => "gửi lời mời kết bạn".into(),
            Self::FriendAccepted => "đã đồng ý kết bạn".into(),
            Self::PostComment => format!("bình luận bài “{subject}”"),
            Self::CommentReply => format!("trả lời bình luận của bạn ở bài “{subject}”"),
            Self::PhotoComment => "bình luận ảnh của bạn".into(),
            Self::Guestbook => "ghi vào sổ lưu bút của bạn".into(),
            Self::BlastReply => "trả lời Blast của bạn".into(),
            Self::Testimonial => "viết lời giới thiệu cho bạn, chờ bạn duyệt".into(),
            Self::TopicReply => format!("trả lời chủ đề “{subject}” của bạn"),
        }
    }
}
