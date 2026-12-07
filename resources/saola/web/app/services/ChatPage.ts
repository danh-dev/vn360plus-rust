/**
 * Trang Tin nhắn: danh sách bạn bên trái, cửa sổ hội thoại kiểu Buzz! Messenger bên phải.
 * Tin mới và «Đã xem» đến qua socket Reverb (`Realtime.ts`); socket chưa thông hoặc không có thì hỏi mỗi 3 giây.
 */
import faces from './emoticons.json';
import audibles from './audibles.json';
import { fitSide } from './ImageShrink';
import { showUnread } from './UnreadBadge';
import { live, onChat, type ChatEvent } from './Realtime';

export type ChatMessage = { id: string; from: string; to: string; type: string; body: string; sound?: { id: string; name: string; url: string }; image?: { width: number; height: number }; sent_at: string; read_at: string | null };
type Friend = { id: string; username: string; name: string; avatar_url: string; status: string; online: boolean; unread: number; last_message: ChatMessage | null };

const BASE = '/tin-nhan/du-lieu/friends';
const FACES = new Map<string, number>();
for (const face of faces) for (const code of face.codes) if (!FACES.has(code)) FACES.set(code, face.id);
// Cùng luật với App\Support\Emoticons: mã dài thắng, địa chỉ web giữ nguyên, mã dính chữ/số thì không đổi.
const FACE_RE = new RegExp('((?:https?://|www\\.)\\S+|' + [...FACES.keys()].sort((a, b) => b.length - a.length).map((code) => {
    const quoted = code.replace(/[.*+?^${}()|[\]\\\-]/g, (c) => (c === '-' ? '\\x2d' : '\\' + c));
    const endsWord = /[A-Za-z0-9]$/.test(code);
    const before = /^[A-Za-z0-9]/.test(code) ? '(?<![\\p{L}\\p{N}])' : endsWord ? '(?<!\\p{N})' : '';
    return before + quoted + (endsWord ? '(?![\\p{L}\\p{N}])' : '');
}).join('|') + ')', 'u');

/** Tách tin thành chữ và mặt cười (`face` là số ảnh Yahoo). */
export function splitFaces(text: string): { text: string; face?: number }[] {
    return text.split(FACE_RE).filter(Boolean).map((part) => ({ text: part, face: FACES.get(part) }));
}
const PAGE = 50;
const MAX_QUEUE = 10;

/**
 * Mốc `after` cho lần hỏi kế: lùi tới tin mình gửi mà bạn chưa xem (để cập nhật «Đã xem»),
 * nhưng không lùi quá 40 tin, vì máy chủ chỉ trả 50 tin một lần.
 */
export function pollCursor(messages: ChatMessage[], me: string): string | null {
    if (!messages.length) return null;
    const unseen = messages.findIndex((m) => m.from === me && !m.read_at);
    if (unseen < 0) return messages[messages.length - 1].id;
    const from = Math.max(unseen, messages.length - 40);
    return from > 0 ? messages[from - 1].id : null;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text; // chữ của người dùng luôn đi qua textContent
    return node;
}

const newId = () => `web-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const clock = (iso: string) => new Date(iso).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
const day = (iso: string) => new Date(iso).toLocaleDateString('vi-VN');
const preview = (m: ChatMessage, me: string) => (m.from === me ? 'Bạn: ' : '') + (m.type === 'buzz' ? 'BUZZ!!!' : m.body);

/** Đọc/ghi lựa chọn riêng của trình duyệt; bị chặn lưu trữ thì coi như chưa chọn. */
const recall = (key: string): string => {
    try { return localStorage.getItem(`y360.chat.${key}`) ?? ''; } catch { return ''; }
};
const remember = (key: string, value: string): void => {
    try { localStorage.setItem(`y360.chat.${key}`, value); } catch { /* không lưu được thì thôi */ }
};

// Mỗi âm thanh chỉ tải một lần từ bản dùng chung trên máy chủ, các lần sau phát lại bản đã tải.
const players = new Map<string, HTMLAudioElement>();
function play(url: string): void {
    let player = players.get(url);
    if (!player) players.set(url, (player = new Audio(url)));
    player.currentTime = 0;
    player.play().catch(() => undefined); // trình duyệt chặn khi người dùng chưa bấm gì trên trang
}
const soundUrl = (id: string) => `/static/saola/sounds/${encodeURIComponent(id)}.mp3`;

type Font = { family: string; size: number; color: string; bold: boolean; italic: boolean; underline: boolean };
const DEFAULT_FONT: Font = { family: 'Tahoma', size: 12, color: '#000000', bold: false, italic: false, underline: false };

/** Bảng định dạng: chỉ đổi kiểu chữ trong ô soạn của mình, tin gửi đi là chữ thuần (như Buzz!). */
function mountFont(panel: HTMLElement, input: HTMLTextAreaElement): void {
    let font = DEFAULT_FONT;
    try { font = { ...DEFAULT_FONT, ...JSON.parse(recall('font') || '{}') }; } catch { /* bản lưu hỏng */ }
    const apply = () => {
        Object.assign(input.style, {
            fontFamily: font.family, fontSize: `${font.size}px`, color: font.color, fontWeight: font.bold ? 'bold' : '',
            fontStyle: font.italic ? 'italic' : '', textDecoration: font.underline ? 'underline' : '',
        });
        remember('font', JSON.stringify(font));
    };
    const label = (text: string, control: HTMLElement) => {
        const node = el('label', '', text);
        node.append(control);
        return node;
    };
    const select = (options: (string | number)[], value: string | number, change: (v: string) => void) => {
        const node = el('select');
        node.append(...options.map((o) => new Option(String(o), String(o), false, o === value)));
        node.addEventListener('change', () => { change(node.value); apply(); });
        return node;
    };
    const color = el('input');
    color.type = 'color';
    color.value = font.color;
    color.addEventListener('input', () => { font.color = color.value; apply(); });
    panel.replaceChildren(
        label('Phông chữ', select(['Tahoma', 'Arial', 'Verdana', 'Georgia', 'Courier New'], font.family, (v) => { font.family = v; })),
        label('Cỡ', select([10, 12, 14, 16, 18, 24], font.size, (v) => { font.size = Number(v); })),
        label('Màu', color),
        ...([['bold', 'B', 'Đậm'], ['italic', 'I', 'Nghiêng'], ['underline', 'U', 'Gạch chân']] as const).map(([key, letter, name]) => {
            const button = el('button', `ym-${key}`, letter);
            button.type = 'button';
            button.title = name;
            button.setAttribute('aria-label', name);
            button.setAttribute('aria-pressed', String(font[key]));
            button.addEventListener('click', () => {
                font[key] = !font[key];
                button.setAttribute('aria-pressed', String(font[key]));
                apply();
            });
            return button;
        }),
        el('p', '', 'Kiểu chữ chỉ áp dụng trong ô soạn của bạn.'),
    );
    apply();
}

export function mountChatPage(): void {
    const root = document.querySelector<HTMLElement>('[data-chat]');
    if (!root || root.dataset.bound) return;
    root.dataset.bound = '1';

    const part = <T extends HTMLElement = HTMLElement>(name: string) => root.querySelector<T>(`[data-chat-${name}]`)!;
    const list = part('friends'), log = part('log'), title = part('title'), win = part('window'), foot = part('foot'), mute = part('mute');
    const form = part<HTMLFormElement>('form'), input = part<HTMLTextAreaElement>('input'), search = part<HTMLInputElement>('search'), error = part('error');
    const me = root.dataset.me || '';

    const meName = root.dataset.meName || me;
    const panels = [...root.querySelectorAll<HTMLElement>('[data-chat-panel]')], pops = [...root.querySelectorAll<HTMLElement>('[data-chat-pop]')];

    const picker = part<HTMLInputElement>('file'), queueBox = part('queue'), viewer = part<HTMLDialogElement>('viewer');
    let queue: { file: File; id: string; url: string }[] = [];
    let muted = recall('muted') === '1';
    let unreadElsewhere: number | null = null;
    let friends: Friend[] = [];
    let active = '';
    let messages = new Map<string, ChatMessage>();
    let hasOlder = false;
    let sending = false;
    let polling = false;
    let ticks = 0;

    async function api<T>(path: string, body?: object): Promise<T> {
        const multipart = body instanceof FormData;
        const response = await fetch(BASE + path, {
            method: body ? 'POST' : 'GET',
            credentials: 'same-origin',
            headers: { Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest', 'X-CSRF-TOKEN': root!.dataset.csrf || '', ...(body && !multipart ? { 'Content-Type': 'application/json' } : {}) },
            body: multipart ? body : body ? JSON.stringify(body) : undefined,
        });
        if (response.status === 401 || response.status === 419) location.assign('/dang-nhap');
        if (response.status === 422) {
            const invalid = (await response.json().catch(() => null)) as { errors?: Record<string, string[]> } | null;
            throw new Error(Object.values(invalid?.errors ?? {})[0]?.[0] ?? 'Nội dung không hợp lệ.');
        }
        if (response.status === 413) throw new Error('Ảnh quá lớn.');
        if (!response.ok) throw new Error(response.status === 429 ? 'Bạn gửi nhanh quá, chờ một chút nhé.' : response.status === 404 ? 'Hai bạn không còn là bạn bè.' : 'Không kết nối được, thử lại nhé.');
        return (await response.json()).data as T;
    }

    const fail = (reason: unknown) => {
        error.textContent = reason instanceof Error ? reason.message : String(reason);
        error.hidden = false;
    };

    const ring = (id: string) => { if (!muted) play(soundUrl(id)); };

    function shake(): void {
        ring('buzz');
        win.classList.remove('is-buzzed');
        void win.offsetWidth; // chạy lại hiệu ứng rung
        win.classList.add('is-buzzed');
    }

    /** Âm thanh cho tin vừa đến: BUZZ rung cửa sổ, âm thanh vui tự phát, còn lại là tiếng tin nhắn. */
    function announce(fresh: ChatMessage[]): void {
        if (!fresh.length) return;
        const sound = [...fresh].reverse().find((m) => m.type === 'audible')?.sound;
        if (fresh.some((m) => m.type === 'buzz')) shake();
        else ring(sound?.id ?? 'message');
    }

    function renderQueue(): void {
        const atBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
        queueBox.hidden = !queue.length;
        queueBox.replaceChildren(...queue.map((item) => {
            const box = el('span');
            const img = el('img');
            img.src = item.url;
            img.alt = item.file.name;
            const remove = el('button', '', '×');
            remove.type = 'button';
            remove.setAttribute('aria-label', `Bỏ ảnh ${item.file.name}`);
            remove.addEventListener('click', () => {
                if (!sending) dequeue(item.id);
            });
            box.append(img, remove);
            return box;
        }));
        if (atBottom) log.scrollTop = log.scrollHeight; // hàng chờ làm khung hội thoại thấp đi
    }

    function dequeue(id?: string): void {
        for (const item of queue) if (!id || item.id === id) URL.revokeObjectURL(item.url);
        queue = id ? queue.filter((item) => item.id !== id) : [];
        renderQueue();
    }

    /** Dán và kéo thả đi qua chính ô chọn tệp: cùng một chỗ kiểm tra và thu nhỏ (ImageShrink). */
    function offer(files: FileList | undefined): boolean {
        if (!files?.length || form.inert || sending) return false;
        const list = new DataTransfer();
        for (const file of files) list.items.add(file);
        picker.files = list.files;
        picker.dispatchEvent(new Event('change', { bubbles: true }));
        return true;
    }

    function togglePanel(name: string): void {
        const next = root!.dataset.panel === name ? '' : name;
        root!.dataset.panel = next;
        for (const button of panels) button.setAttribute('aria-pressed', String(button.dataset.chatPanel === next));
        for (const pop of pops) pop.hidden = pop.dataset.chatPop !== next;
    }

    function renderMute(): void {
        mute.textContent = muted ? '🔇 Âm thanh: Tắt' : '🔊 Âm thanh: Bật';
        mute.setAttribute('aria-pressed', String(!muted));
    }

    /** Tiêu đề, trạng thái và ảnh của người đang trò chuyện. */
    function renderHead(friend: Friend): void {
        title.textContent = `${friend.name} (${friend.online ? 'Sẵn sàng' : 'Ngoại tuyến'})`;
        part('name').textContent = friend.name;
        part('tagline').textContent = friend.status;
        part<HTMLAnchorElement>('blog').href = `/${friend.username}`;
        part<HTMLAnchorElement>('album').href = `/${friend.username}/album`;
        const avatar = part<HTMLImageElement>('avatar');
        if (avatar.getAttribute('src') !== friend.avatar_url) avatar.src = friend.avatar_url;
        for (const icon of win.querySelectorAll('[data-chat-status]')) icon.classList.toggle('is-online', friend.online);
    }

    const ordered = () => [...messages.values()].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));

    function renderFriends(): void {
        const query = search.value.trim().toLowerCase();
        const shown = friends.filter((f) => `${f.name} ${f.username}`.toLowerCase().includes(query));
        list.replaceChildren(...shown.map((f) => {
            const row = el('button', `ym-friend${f.username === active ? ' is-active' : ''}${f.unread ? ' is-unread' : ''}`);
            row.type = 'button';
            row.title = f.online ? 'Sẵn sàng' : 'Ngoại tuyến';
            const status = el('i', `ym-status${f.online ? ' is-online' : ''}`);
            const img = el('img');
            img.src = f.avatar_url;
            img.alt = '';
            const text = el('span');
            const line = el('small');
            line.append(...splitFaces(f.last_message ? preview(f.last_message, me) : f.status || 'Chưa có tin nhắn').map((part) => {
                if (part.face === undefined) return document.createTextNode(part.text);
                const face = el('img', 'y360-smiley');
                face.src = `/static/saola/emoticons/${part.face}.gif`;
                face.alt = part.text;
                return face;
            }));
            text.append(el('strong', '', f.name), line);
            row.append(status, text, img);
            if (f.unread) row.append(el('b', 'ym-unread', String(f.unread)));
            row.addEventListener('click', () => void open(f.username));
            return row;
        }));
        if (!shown.length) {
            const empty = el('p', '', friends.length ? 'Không tìm thấy bạn nào.' : 'Chưa có bạn bè để trò chuyện. ');
            if (!friends.length) {
                const link = el('a', '', 'Ghé Cộng đồng làm quen');
                link.href = '/cong-dong';
                empty.append(link);
            }
            list.append(empty);
        }
    }

    function renderLog(stick: boolean): void {
        const atBottom = log.scrollHeight - log.scrollTop - log.clientHeight < 60;
        const items = ordered();
        const nodes: HTMLElement[] = [];
        if (hasOlder) {
            const older = el('button', 'ym-older', 'Xem tin cũ hơn');
            older.type = 'button';
            older.addEventListener('click', () => void loadOlder());
            nodes.push(older);
        }
        let previousDay = '';
        for (const m of items) {
            if (day(m.sent_at) !== previousDay) nodes.push(el('p', 'ym-stamp', (previousDay = day(m.sent_at))));
            const line = el('div', 'ym-line');
            line.title = clock(m.sent_at);
            line.append(el('b', m.from === me ? 'is-me' : '', m.from === me ? meName : friends.find((f) => f.username === m.from)?.name ?? m.from), ': ');
            if (m.type === 'buzz') line.append(el('span', 'ym-buzz', 'BUZZ!!!'));
            else if (m.sound) {
                const { url } = m.sound;
                const button = el('button', 'ym-sound', m.sound.name);
                button.type = 'button';
                button.title = 'Nghe lại';
                button.prepend(el('i', 'ym-i-audibles'));
                button.addEventListener('click', () => play(new URL(url, location.href).pathname));
                line.append(button);
            } else if (m.image) {
                const src = `/tin-nhan/du-lieu/images/${m.id}`;
                const button = el('button', 'ym-image');
                button.type = 'button';
                button.title = 'Xem ảnh lớn';
                const img = el('img');
                // Giữ chỗ trước khi ảnh tải xong, để khung hội thoại đứng đúng ở cuối.
                [img.width, img.height] = fitSide(m.image.width, m.image.height, 240);
                img.style.aspectRatio = `${m.image.width} / ${m.image.height}`;
                img.alt = 'Hình ảnh';
                img.src = src;
                button.append(img);
                button.addEventListener('click', () => {
                    viewer.querySelector('img')!.src = src;
                    viewer.showModal();
                });
                line.append(button);
            } else line.append(...splitFaces(m.body).map((part) => {
                if (!part.face) return document.createTextNode(part.text);
                const img = el('img', 'y360-smiley');
                img.src = `/static/saola/emoticons/${part.face}.gif`;
                img.alt = img.title = part.text;
                return img;
            }));
            nodes.push(line);
        }
        const last = items[items.length - 1];
        const heard = items.filter((m) => m.from !== me).pop();
        foot.textContent = last && last.from === me ? (last.read_at ? 'Đã xem' : 'Đã gửi') + ` · ${clock(last.sent_at)}`
            : heard ? `Tin nhắn cuối nhận lúc ${clock(heard.sent_at)}` : '';
        if (!items.length) nodes.push(el('p', 'ym-stamp', active ? 'Hãy gửi lời chào đầu tiên.' : 'Chọn một người bạn để bắt đầu trò chuyện.'));
        log.replaceChildren(...nodes);
        if (stick || atBottom) log.scrollTop = log.scrollHeight;
    }

    /** Gộp tin vào khung đang mở; trả về các tin đến mới. */
    function merge(incoming: ChatMessage[]): ChatMessage[] {
        const fresh = incoming.filter((m) => m.from !== me && !messages.has(m.id));
        for (const m of incoming) messages.set(m.id, m);
        return fresh;
    }

    async function markRead(username: string): Promise<void> {
        const unread = ordered().filter((m) => m.from === username && !m.read_at);
        // Như Buzz!: chỉ tính đã đọc khi cửa sổ đang được dùng, không phải đang mở ở phía sau.
        if (!unread.length || document.hidden || !document.hasFocus()) return;
        const upTo = unread[unread.length - 1].id;
        await api(`/${encodeURIComponent(username)}/read`, { up_to: upTo });
        for (const m of unread) m.read_at = new Date().toISOString();
        const friend = friends.find((f) => f.username === username);
        if (friend) friend.unread = 0;
        renderFriends();
        showUnread(friends.reduce((sum, f) => sum + f.unread, 0));
    }

    async function loadFriends(): Promise<void> {
        friends = await api<Friend[]>('');
        const current = friends.find((f) => f.username === active);
        if (current) renderHead(current);
        // Bạn khác nhắn tới: báo bằng tiếng tin nhắn (lần tải đầu chỉ lấy mốc).
        const unread = friends.reduce((sum, f) => sum + (f.username === active ? 0 : f.unread), 0);
        if (unreadElsewhere !== null && unread > unreadElsewhere) ring('message');
        unreadElsewhere = unread;
        renderFriends();
        showUnread(friends.reduce((sum, f) => sum + f.unread, 0));
    }

    async function open(username: string): Promise<void> {
        const friend = friends.find((f) => f.username === username);
        if (!friend) return;
        setAddress(`/tin-nhan/${friend.id}`);
        root!.classList.add('has-active');
        active = username;
        messages = new Map();
        hasOlder = false;
        error.hidden = true;
        renderHead(friend);
        part('friendbar').hidden = part('display').hidden = false;
        unreadElsewhere = null;
        foot.textContent = '';
        if (form.inert) form.inert = false;
        input.value = '';
        dequeue();
        root!.classList.add('is-open');
        renderFriends();
        log.replaceChildren(el('p', 'ym-stamp', 'Đang tải…'));
        try {
            const history = await api<ChatMessage[]>(`/${encodeURIComponent(username)}/messages`);
            if (active !== username) return; // đã bấm sang người khác
            merge(history);
            hasOlder = history.length === PAGE;
            renderLog(true);
            await markRead(username);
            if (matchMedia('(min-width: 721px)').matches) input.focus();
        } catch (reason) {
            fail(reason);
        }
    }

    /** Đổi địa chỉ mà không để router dựng lại trang (giữ nguyên `history.state` của router). */
    function setAddress(path: string): void {
        if (location.pathname !== path) history.replaceState(history.state, '', path);
    }

    /** Về trạng thái chưa chọn ai. */
    function close(): void {
        setAddress('/tin-nhan');
        active = '';
        messages = new Map();
        hasOlder = false;
        error.hidden = true;
        form.inert = true;
        input.value = '';
        dequeue();
        togglePanel('');
        part('friendbar').hidden = part('display').hidden = true;
        title.textContent = 'Tin nhắn';
        root!.classList.remove('is-open', 'has-active');
        renderFriends();
        renderLog(false);
    }

    async function loadOlder(): Promise<void> {
        const username = active, first = ordered()[0];
        if (!first) return;
        try {
            const older = await api<ChatMessage[]>(`/${encodeURIComponent(username)}/messages?before=${first.id}`);
            if (active !== username) return;
            const fromBottom = log.scrollHeight - log.scrollTop;
            for (const m of older) messages.set(m.id, m);
            hasOlder = older.length === PAGE;
            renderLog(false);
            log.scrollTop = log.scrollHeight - fromBottom;
        } catch (reason) {
            fail(reason);
        }
    }

    async function send(type: 'text' | 'buzz' | 'audible', sound = ''): Promise<void> {
        const typed = input.value.trim();
        // Gõ tay «buzz!!!» cũng là BUZZ, như Buzz!.
        if (type === 'text' && /^buzz!+$/i.test(typed)) type = 'buzz';
        const username = active, body = type === 'audible' ? sound : typed;
        const images = type === 'text' ? [...queue] : [];
        if (!username || sending || (type === 'text' && !body && !images.length)) return;
        sending = true;
        error.hidden = true;
        const path = `/${encodeURIComponent(username)}/messages`;
        root!.classList.toggle('is-sending', images.length > 0);
        try {
            // Từng ảnh một tin; ảnh nào đã gửi thì rời hàng chờ, lỗi giữa chừng thì phần còn lại giữ nguyên để gửi tiếp.
            for (const item of images) {
                const data = new FormData();
                data.append('type', 'image');
                data.append('client_id', item.id);
                data.append('image', item.file);
                const sent = await api<ChatMessage>(path, data);
                dequeue(item.id);
                if (active !== username) return;
                messages.set(sent.id, sent);
                renderLog(true);
            }
            if (type === 'text' && !body) return await loadFriends();
            const sent = await api<ChatMessage>(path, { type, body, client_id: newId() });
            if (active !== username) return;
            if (type !== 'audible' && input.value.trim() === typed && (type === 'text' || /^buzz!+$/i.test(typed))) input.value = '';
            if (type === 'buzz') shake();
            else if (type === 'audible') ring(sound);
            messages.set(sent.id, sent);
            renderLog(true);
            await loadFriends();
        } catch (reason) {
            fail(reason); // giữ nguyên chữ đang gõ để gửi lại
        } finally {
            root!.classList.remove('is-sending');
            sending = false;
        }
    }

    async function poll(): Promise<void> {
        if (!root!.isConnected) { // đã rời trang
            window.removeEventListener('focus', seen);
            document.removeEventListener('visibilitychange', seen);
            unlisten();
            return void window.clearInterval(timer);
        }
        if (polling || document.hidden) return;
        polling = true;
        try {
            const username = active;
            if (username) {
                const before = JSON.stringify(ordered());
                const cursor = pollCursor(ordered(), me);
                const fresh = merge(await api<ChatMessage[]>(`/${encodeURIComponent(username)}/messages${cursor ? `?after=${cursor}` : ''}`));
                if (active === username) {
                    if (JSON.stringify(ordered()) !== before) renderLog(false);
                    announce(fresh);
                    await markRead(username);
                }
            }
            if (++ticks % 3 === 0) await loadFriends();
        } catch (reason) {
            fail(reason);
        } finally {
            polling = false;
        }
    }

    search.addEventListener('input', renderFriends);
    part('back').addEventListener('click', close);
    for (const button of panels) {
        button.addEventListener('click', () => {
            togglePanel(button.dataset.chatPanel || '');
            if (root.dataset.panel === 'emoji') input.focus(); // bảng mặt cười được dựng khi ô nhập nhận con trỏ
        });
    }
    form.addEventListener('click', (event) => {
        if ((event.target as Element).closest('.y360-emo button')) togglePanel('');
    });
    form.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') togglePanel('');
    });
    pops.find((pop) => pop.dataset.chatPop === 'audibles')?.replaceChildren(el('strong', '', 'Âm thanh Yahoo có sẵn'), ...audibles.map((sound) => {
        const row = el('div');
        const listen = el('button', '', 'Nghe thử'), choose = el('button', '', 'Gửi');
        listen.type = choose.type = 'button';
        listen.addEventListener('click', () => play(soundUrl(sound.id)));
        choose.addEventListener('click', () => {
            togglePanel('');
            void send('audible', sound.id);
        });
        row.append(el('span', '', sound.name), listen, choose);
        return row;
    }));
    mountFont(pops.find((pop) => pop.dataset.chatPop === 'format')!, input);
    root.classList.toggle('no-images', recall('images') === 'hidden');
    part('images').addEventListener('click', () => remember('images', root.classList.toggle('no-images') ? 'hidden' : 'shown'));
    renderMute();
    mute.addEventListener('click', () => {
        muted = !muted;
        remember('muted', muted ? '1' : '');
        renderMute();
    });
    part('attach').addEventListener('click', () => picker.click());
    picker.addEventListener('change', () => {
        const files = [...(picker.files ?? [])].slice(0, MAX_QUEUE - queue.length);
        if ((picker.files?.length ?? 0) > files.length) fail(`Mỗi lần gửi tối đa ${MAX_QUEUE} ảnh.`);
        picker.value = '';
        if (form.inert) return;
        queue.push(...files.map((file) => ({ file, id: newId(), url: URL.createObjectURL(file) })));
        renderQueue();
        input.focus();
    });
    input.addEventListener('paste', (event) => {
        if (offer(event.clipboardData?.files)) event.preventDefault();
    });
    win.addEventListener('dragover', (event) => {
        if (event.dataTransfer?.types.includes('Files')) event.preventDefault();
    });
    win.addEventListener('drop', (event) => {
        if (!event.dataTransfer?.types.includes('Files')) return;
        event.preventDefault(); // kể cả khi không nhận: đừng để trình duyệt mở tệp đè lên trang
        offer(event.dataTransfer.files);
    });
    viewer.addEventListener('click', () => viewer.close());
    part('buzz').addEventListener('click', () => void send('buzz'));
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        void send('text');
    });
    input.addEventListener('keydown', (event) => {
        // Enter gửi, Shift+Enter xuống dòng; đang gõ dấu tiếng Việt thì để bộ gõ xử lý.
        if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
            event.preventDefault();
            void send('text');
        }
    });

    let friendsTimer = 0;
    const refreshFriends = () => {
        window.clearTimeout(friendsTimer);
        friendsTimer = window.setTimeout(() => void loadFriends().catch(fail), 300);
    };
    async function receive(event: ChatEvent): Promise<void> {
        if (event.type === 'notifications.changed') return;
        if (event.type === 'messages.read') {
            if (event.by !== active) return refreshFriends(); // mình xem ở tab khác: số chưa đọc đổi
            let changed = false;
            for (const m of messages.values()) {
                if (m.from === me && !m.read_at && m.id <= event.up_to) { m.read_at = event.read_at; changed = true; } // uuid v7 sắp theo thời gian
            }
            if (changed) renderLog(false);
            return;
        }
        const m = event.message;
        const peer = m.from === me ? m.to : m.from;
        if (peer === active) {
            const fresh = merge([m]);
            renderLog(m.from === me);
            announce(fresh);
            await markRead(active);
        }
        refreshFriends(); // dòng xem trước, số chưa đọc, tiếng báo của bạn khác
    }
    const unlisten = onChat((event) => {
        if (!root!.isConnected) return unlisten(); // đã rời trang
        receive(event).catch(fail);
    }, () => void poll());
    // Xem tin chỉ tính khi cửa sổ đang dùng: quay lại tab thì đánh dấu đã xem.
    const seen = () => { if (root!.isConnected && active) markRead(active).catch(fail); };
    window.addEventListener('focus', seen);
    document.addEventListener('visibilitychange', seen);
    const timer = window.setInterval(() => { if (!live()) void poll(); }, 3000);
    renderLog(false);
    loadFriends()
        .then(() => {
            const id = location.pathname.match(/^\/tin-nhan\/([0-9a-f-]{36})$/)?.[1] ?? '';
            const wanted = id ? friends.find((f) => f.id === id)?.username : new URLSearchParams(location.search).get('voi');
            if (wanted) void open(wanted);
            else if (id) setAddress('/tin-nhan'); // không còn là bạn bè, hoặc địa chỉ sai
        })
        .catch(fail);
}
