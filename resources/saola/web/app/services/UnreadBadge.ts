/** Số tin chưa đọc cạnh liên kết «Tin nhắn». Số nằm ở thuộc tính (CSS vẽ ra) để không đụng DOM của view. */
export function showUnread(total: number): void {
    for (const badge of document.querySelectorAll('[data-unread-messages]')) badge.setAttribute('data-unread-messages', String(total));
}

/** Hỏi lại mỗi 30 giây khi tab đang mở. Khách không có badge nên không gọi gì. */
export function watchUnread(): void {
    window.setInterval(async () => {
        if (document.hidden || !document.querySelector('[data-unread-messages]')) return;
        try {
            const response = await fetch('/tin-nhan/du-lieu/unread', { headers: { Accept: 'application/json' } });
            if (response.ok) showUnread((await response.json()).data.unread);
        } catch { /* mất mạng: lần sau hỏi lại */ }
    }, 30000);
}
