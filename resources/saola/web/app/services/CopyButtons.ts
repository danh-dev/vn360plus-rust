/** Nút `data-copy="#id"`: sao chép giá trị ô nhập (hoặc chữ) của phần tử được trỏ tới. */
export function bindCopyButtons(root: Document = document): void {
    root.addEventListener('click', (event) => {
        const button = (event.target as Element | null)?.closest<HTMLElement>('[data-copy]');
        if (!button) return;
        const source = root.querySelector<HTMLElement>(button.dataset.copy || '');
        if (!source) return;
        const text = source instanceof HTMLTextAreaElement ? source.value : source.innerText;
        const label = button.dataset.label || button.textContent || '';
        button.dataset.label = label;
        const done = (message: string) => {
            button.textContent = message;
            setTimeout(() => { button.textContent = label; }, 1800);
        };
        // clipboard API chỉ có trên https hoặc localhost; nơi khác dùng ô tạm.
        const fallback = () => {
            const box = root.createElement('textarea');
            box.value = text;
            root.body.appendChild(box);
            box.select();
            const ok = typeof root.execCommand === 'function' && root.execCommand('copy');
            box.remove();
            done(ok ? 'Đã sao chép ✓' : 'Không sao chép được');
        };
        if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(text).then(() => done('Đã sao chép ✓'), fallback);
        } else {
            fallback();
        }
    });
}
