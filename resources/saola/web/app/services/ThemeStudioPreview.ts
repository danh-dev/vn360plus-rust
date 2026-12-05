export function initThemeStudio(): void {
    const tabRoot = document.getElementById('y360-studio-tabs');
    if (tabRoot && tabRoot.dataset.bound !== '1') {
        tabRoot.dataset.bound = '1';
        const buttons = Array.from(tabRoot.querySelectorAll<HTMLButtonElement>('[data-studio-tab]'));
        const panels = Array.from(document.querySelectorAll<HTMLElement>('[data-studio-panel]'));

        const activate = (tabKey: string) => {
            buttons.forEach((b) => b.classList.toggle('is-active', b.dataset.studioTab === tabKey));
            panels.forEach((p) => {
                p.style.display = p.dataset.studioPanel === tabKey ? '' : 'none';
            });
            try {
                sessionStorage.setItem('y360-studio-tab', tabKey);
                history.replaceState(null, '', `#tab-${tabKey}`);
            } catch {
                // ignore
            }
        };

        buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.dataset.studioTab || 'identity';
                activate(key);
            });
        });

        // Lưu form xong server chuyển về không kèm #tab, nên nhớ tab vừa mở.
        let remembered = '';
        try {
            remembered = sessionStorage.getItem('y360-studio-tab') || '';
        } catch {
            // ignore
        }
        const hash = window.location.hash.replace(/^#tab-/, '') || remembered;
        const valid = buttons.some((b) => b.dataset.studioTab === hash);
        activate(valid ? hash : 'identity');
    }

    const previewBox = document.getElementById('y360-live-preview-box');
    const themeForm = document.getElementById('y360-theme-studio-form');
    if (previewBox && themeForm && themeForm.dataset.previewBound !== '1') {
        themeForm.dataset.previewBound = '1';

        const syncPreview = () => {
            const val = (name: string, fallback: string): string => {
                const el = themeForm.querySelector<HTMLInputElement | HTMLSelectElement>(`[name="${name}"]`);
                return el?.value || fallback;
            };
            previewBox.style.setProperty('--blog-bg-color', val('blog_bg_color', '#eef2f9'));
            previewBox.style.setProperty('--module-title-color', val('module_title_color', '#dde6f5'));
            previewBox.style.setProperty('--module-title-text-color', val('module_title_text_color', '#1e3a8a'));
            previewBox.style.setProperty('--blog-text-color', val('blog_text_color', '#1f2937'));
            previewBox.style.setProperty('--blog-link-color', val('blog_link_color', '#1d4ed8'));
            previewBox.style.setProperty('--blog-border-color', val('blog_border_color', '#b9c9e4'));
            const blurVal = Number(val('module_backdrop_blur', '0')) || 0;
            previewBox.style.setProperty('--module-backdrop-blur', `${blurVal}px`);
        };

        themeForm.querySelectorAll('input, select').forEach((el) => {
            el.addEventListener('input', syncPreview);
            el.addEventListener('change', syncPreview);
        });
        syncPreview();
    }
}

const THEME_LINK_ID = 'y360-blog-theme-link';
/** Địa chỉ CSS đang được nạp dở; chặn nạp trùng khi sync chạy nhiều lần liên tiếp (afterEach + view:settled). */
let pendingHref = '';

/**
 * Giữ đúng một `<link>` CSS giao diện cho trang blog đang hiển thị. SPA không tải lại trang nên phải tự quản lý:
 * trang không có blog → gỡ; địa chỉ đổi (đổi theme, đổi blog, vào/ra xem thử) → nạp bản mới, xong mới gỡ bản cũ để không chớp.
 */
export function syncBlogThemeStylesheet(): void {
    const desiredHref = document.getElementById('blog-canvas')?.dataset.themeCssUrl || '';
    const current = document.getElementById(THEME_LINK_ID) as HTMLLinkElement | null;

    if (!desiredHref) {
        pendingHref = '';
        document.querySelectorAll(`link[data-theme-next], #${THEME_LINK_ID}`).forEach((el) => el.remove());
        return;
    }
    if (current?.getAttribute('href') === desiredHref || pendingHref === desiredHref) return;

    // bản nạp dở của địa chỉ cũ không còn cần
    document.querySelectorAll('link[data-theme-next]').forEach((el) => el.remove());
    pendingHref = desiredHref;

    const next = document.createElement('link');
    next.rel = 'stylesheet';
    next.href = desiredHref;
    next.dataset.themeNext = '1';
    const commit = (ok: boolean) => {
        if (pendingHref !== desiredHref) {
            next.remove();
            return;
        }
        pendingHref = '';
        if (!ok) {
            next.remove();
            return;
        }
        document.getElementById(THEME_LINK_ID)?.remove();
        next.id = THEME_LINK_ID;
        delete next.dataset.themeNext;
    };
    next.addEventListener('load', () => commit(true), { once: true });
    next.addEventListener('error', () => commit(false), { once: true });
    document.head.appendChild(next);
}
