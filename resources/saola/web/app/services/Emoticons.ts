import faces from './emoticons.json';

/**
 * Bảng mặt cười Yahoo! Messenger hiện dưới ô đang gõ: bấm hình để chèn mã (":)", "=))"…).
 * Server đổi mã thành ảnh khi hiển thị (App\\Support\\Emoticons dùng chung bảng mã).
 */
const TARGETS = 'textarea[name="content"], #y360-block-list textarea, #y360-editor-area, [data-chat-input]';

function insert(field: HTMLElement, code: string): void {
    field.focus();
    if (field instanceof HTMLTextAreaElement) {
        const start = field.selectionStart;
        const text = (start > 0 && !/\s/.test(field.value[start - 1]) ? ' ' : '') + code;
        const length = field.value.length - (field.selectionEnd - start) + text.length;
        if (field.maxLength > 0 && length > field.maxLength) return;
        field.setRangeText(text, start, field.selectionEnd, 'end');
    } else if (!field.ownerDocument.execCommand?.('insertText', false, ` ${code}`)) {
        field.append(` ${code}`);
    }
    field.dispatchEvent(new Event('input', { bubbles: true }));
}

export function bindEmoticons(root: Document = document): void {
    root.addEventListener('focusin', (event) => {
        const field = (event.target as Element | null)?.closest?.<HTMLElement>(TARGETS);
        if (!field || field.nextElementSibling?.classList.contains('y360-emo')) return;
        const bar = root.createElement('div');
        bar.className = 'y360-emo';
        bar.setAttribute('role', 'toolbar');
        bar.setAttribute('aria-label', 'Chèn mặt cười');
        for (const face of faces) {
            const button = root.createElement('button');
            button.type = 'button';
            button.title = `${face.title} ${face.codes[0]}`;
            button.setAttribute('aria-label', button.title);
            const image = root.createElement('img');
            image.src = `/static/saola/emoticons/${face.id}.gif`;
            image.alt = '';
            image.loading = 'lazy';
            button.appendChild(image);
            // Giữ con trỏ trong ô đang gõ.
            button.addEventListener('mousedown', (e) => e.preventDefault());
            button.addEventListener('click', () => insert(field, face.codes[0]));
            bar.appendChild(button);
        }
        field.after(bar);
    });
}
