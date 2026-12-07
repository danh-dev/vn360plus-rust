/**
 * Thông báo nổi ở cuối màn hình, tự tắt và đóng được bằng tay (cùng cách với lamson.ai).
 * Thông báo flash của server (`flashNotice`) đi qua phần tử ẩn `[data-flash]` trong layout; [`showFlash`] đọc nó sau mỗi lần dựng trang.
 */
export type ToastKind = 'success' | 'error' | 'info';

const DURATION = 6000;

let stack: HTMLElement | null = null;

export function toast(message: string, kind: ToastKind = 'info', ms = kind === 'error' ? 10_000 : DURATION): void {
    if (typeof document === 'undefined' || !message) return;
    if (!stack || !stack.isConnected) {
        stack = document.createElement('div');
        stack.className = 'y360-toasts';
        stack.setAttribute('aria-live', 'polite');
        document.body.appendChild(stack);
    }
    const same = [...stack.children].find((c) => (c as HTMLElement).dataset.msg === message) as (HTMLElement & { timer?: number }) | undefined;
    if (same) { // cùng nội dung: chỉ gia hạn, không xếp thêm
        clearTimeout(same.timer);
        same.timer = window.setTimeout(() => same.remove(), ms);
        return;
    }
    const item = document.createElement('div') as HTMLElement & { timer?: number };
    item.className = `y360-toast is-${kind}`;
    item.dataset.msg = message;
    item.setAttribute('role', kind === 'error' ? 'alert' : 'status');
    const text = document.createElement('span');
    text.textContent = message;
    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'Đóng thông báo');
    close.textContent = '×';
    close.addEventListener('click', () => { clearTimeout(item.timer); item.remove(); });
    item.append(text, close);
    stack.appendChild(item);
    item.timer = window.setTimeout(() => item.remove(), ms);
}

const shown = new WeakSet<Element>();

/** Hiện flash của trang vừa dựng; mỗi phần tử chỉ hiện một lần (trang được khởi tạo lại nhiều lần sau hydrate/dữ liệu muộn). */
export function showFlash(root: ParentNode = document): void {
    for (const el of root.querySelectorAll<HTMLElement>('[data-flash]')) {
        if (shown.has(el)) continue;
        shown.add(el);
        toast(el.dataset.flash || '', 'success');
    }
}
