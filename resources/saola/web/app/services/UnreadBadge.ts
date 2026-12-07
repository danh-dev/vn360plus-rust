import { live, onChat } from './Realtime';

/** Số tin chưa đọc cạnh liên kết «Tin nhắn». Số nằm ở thuộc tính (CSS vẽ ra) để không đụng DOM của view. */
export function showUnread(total: number): void {
    for (const badge of document.querySelectorAll('[data-unread-messages]')) badge.setAttribute('data-unread-messages', String(total));
}

function showNotices(total: number): void {
    for (const badge of document.querySelectorAll('[data-unread-notices]')) badge.setAttribute('data-unread-notices', String(total));
}

/**
 * Badge tin nhắn và thông báo: cập nhật theo sự kiện qua socket; không có socket thì hỏi mỗi 30 giây.
 * Tab đang hiện vẫn hỏi mỗi 2 phút: đó là nhịp «còn trực tuyến» để không bị gửi thư báo tin nhắn khi đang ngồi đây.
 * Khách không có badge nên không gọi gì.
 */
export function watchUnread(): void {
    let pending = 0;
    let beat = 0;
    const refresh = async () => {
        if (!document.querySelector('[data-unread-messages]')) return;
        try {
            const response = await fetch('/tin-nhan/du-lieu/unread', { headers: { Accept: 'application/json' } });
            if (!response.ok) return;
            const { data } = await response.json();
            showUnread(data.unread);
            showNotices(data.notices);
        } catch { /* mất mạng: lần sau hỏi lại */ }
    };
    // mỗi tin chỉ một lần hỏi dù nhận cả sự kiện gửi lẫn đã xem
    const soon = () => { window.clearTimeout(pending); pending = window.setTimeout(() => void refresh(), 300); };
    onChat((event) => (event.type === 'notifications.changed' ? showNotices(event.unread) : soon()), soon);
    window.setInterval(() => {
        if (document.hidden) return;
        if (!live() || ++beat % 4 === 0) void refresh();
    }, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) void refresh(); });
}
