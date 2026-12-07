import { toast } from './Toast';

/** Nút `data-copy="#id"`: sao chép giá trị ô nhập (hoặc chữ) của phần tử được trỏ tới. */
export function bindCopyButtons(root: Document = document): void {
    root.addEventListener('click', (event) => {
        const button = (event.target as Element | null)?.closest<HTMLElement>('[data-copy]');
        if (!button) return;
        const source = root.querySelector<HTMLElement>(button.dataset.copy || '');
        if (!source) return;
        const text = source instanceof HTMLTextAreaElement ? source.value : source.innerText;
        const done = (ok: boolean) => toast(ok ? 'Đã sao chép' : 'Không sao chép được', ok ? 'success' : 'error');
        // clipboard API chỉ có trên https hoặc localhost; nơi khác dùng ô tạm.
        const fallback = () => {
            const box = root.createElement('textarea');
            box.value = text;
            root.body.appendChild(box);
            box.select();
            const ok = typeof root.execCommand === 'function' && root.execCommand('copy');
            box.remove();
            done(ok);
        };
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(text).then(() => done(true), fallback);
        } else {
            fallback();
        }
    });
}
