/**
 * Kênh riêng `private-chat.{id}` của thành viên qua Reverb (Laravel Echo). Một kết nối cho cả tab, mở khi đã đăng nhập.
 * Server gửi địa chỉ socket ở `APP_CONFIGS.shared.realtime`; không có (dev không chạy Reverb) thì `live()` luôn false
 * và nơi dùng tự hỏi định kỳ như cũ.
 */
import type { ChatMessage } from './ChatPage';

export type ChatEvent =
    | { type: 'message.sent'; message: ChatMessage }
    | { type: 'messages.read'; by: string; from: string; up_to: string; read_at: string }
    | { type: 'notifications.changed'; unread: number };

type Socket = { key: string; host: string; port: number; scheme: string };
type Auth = { id(): string | number | null; subscribe(callback: () => void): () => void };

const listeners = new Set<(event: ChatEvent) => void>();
const reconnects = new Set<() => void>();
let echo: { disconnect(): void } | null = null;
let userId = '';
let connected = false;

/** Socket đang thông: sự kiện đến tức thì, không cần hỏi định kỳ. */
export const live = (): boolean => connected;

/** Nghe sự kiện chat; `onReconnect` chạy khi socket thông lại sau lúc đứt (để lấy bù phần lỡ). Trả hàm huỷ. */
export function onChat(listener: (event: ChatEvent) => void, onReconnect?: () => void): () => void {
    listeners.add(listener);
    if (onReconnect) reconnects.add(onReconnect);
    return () => {
        listeners.delete(listener);
        if (onReconnect) reconnects.delete(onReconnect);
    };
}

const emit = (event: ChatEvent) => listeners.forEach((listener) => listener(event));

/** Token CSRF mới nhất từ cookie `XSRF-TOKEN` (đổi sau khi đăng nhập), đọc lúc ký kênh chứ không lúc nạp trang. */
const xsrf = (): string => decodeURIComponent(document.cookie.match(/(?:^|;\s*)XSRF-TOKEN=([^;]*)/)?.[1] ?? '');

async function connect(id: string, socket: Socket): Promise<void> {
    const [{ default: Echo }, { default: Pusher }] = await Promise.all([import('laravel-echo'), import('pusher-js')]);
    if (userId !== id) return; // đã đăng xuất hoặc đổi tài khoản trong lúc tải
    const client = new Echo({
        broadcaster: 'reverb',
        key: socket.key,
        wsHost: socket.host,
        wsPort: socket.port,
        wssPort: socket.port,
        forceTLS: socket.scheme === 'https',
        enabledTransports: ['ws', 'wss'],
        namespace: false,
        Pusher,
        // `/broadcasting/auth` chỉ nhận token Buzz!; phiên web ký ở đường riêng
        authorizer: (channel: { name: string }) => ({
            authorize(socketId: string, done: (error: Error | null, data: any) => void) {
                fetch('/tin-nhan/du-lieu/socket', {
                    method: 'POST',
                    credentials: 'same-origin',
                    headers: { Accept: 'application/json', 'Content-Type': 'application/json', 'X-XSRF-TOKEN': xsrf() },
                    body: JSON.stringify({ socket_id: socketId, channel_name: channel.name }),
                })
                    .then(async (response) => (response.ok ? done(null, await response.json()) : done(new Error(String(response.status)), null)))
                    .catch((reason) => done(reason, null));
            },
        }),
    });
    const pusher = (client.connector as any).pusher;
    let dropped = false;
    pusher.connection.bind('state_change', ({ current }: { current: string }) => {
        connected = current === 'connected';
        if (!connected) dropped = true;
        else if (dropped) {
            dropped = false;
            reconnects.forEach((resync) => resync());
        }
    });
    client.private(`chat.${id}`)
        .listen('.message.sent', (payload: { message: ChatMessage }) => emit({ type: 'message.sent', message: payload.message }))
        .listen('.messages.read', (payload: Omit<Extract<ChatEvent, { type: 'messages.read' }>, 'type'>) => emit({ type: 'messages.read', ...payload }))
        .listen('.notifications.changed', (payload: { unread: number }) => emit({ type: 'notifications.changed', unread: payload.unread }));
    echo = client;
}

function sync(auth: Auth): void {
    const id = String(auth.id() ?? '');
    if (id === userId) return;
    echo?.disconnect();
    echo = null;
    connected = false;
    userId = id;
    const socket = (window as any).APP_CONFIGS?.shared?.realtime as Socket | undefined;
    if (id && socket?.key) connect(id, socket).catch(() => { /* không nạp được thư viện: giữ cách hỏi định kỳ */ });
}

/** Gọi một lần lúc khởi động; tự nối lại theo phiên đăng nhập. */
export function startRealtime(auth: Auth): void {
    sync(auth);
    auth.subscribe(() => sync(auth));
}
