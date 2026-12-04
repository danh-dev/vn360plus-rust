/** Widget nhỏ trên trang blog: đồng hồ kim và đổi ảnh hiển thị. Chạy một lần cho cả vòng đời trang. */
function tickClocks(): void {
    const now = new Date();
    const seconds = now.getSeconds();
    const minutes = now.getMinutes() + seconds / 60;
    const hours = (now.getHours() % 12) + minutes / 60;
    const angles: Array<[string, number]> = [['.is-hour', hours * 30], ['.is-minute', minutes * 6], ['.is-second', seconds * 6]];
    document.querySelectorAll('.y360-clock').forEach((clock) => {
        for (const [hand, angle] of angles) {
            const el = clock.querySelector<HTMLElement>(hand);
            if (el) el.style.transform = `rotate(${angle}deg)`;
        }
    });
}

/** Nút menu trên điện thoại: mở/đóng bảng menu ở đầu trang; bấm một liên kết trong đó thì đóng lại. */
function bindMobileMenu(): void {
    document.addEventListener('click', (event) => {
        const target = event.target as Element;
        const toggle = target.closest('[data-navtoggle]');
        const bar = (toggle ?? target.closest('.y360-topbar a'))?.closest('.y360-topbar');
        if (!bar) return;
        const open = toggle ? !bar.classList.contains('is-menu-open') : false;
        bar.classList.toggle('is-menu-open', open);
        bar.querySelector('[data-navtoggle]')?.setAttribute('aria-expanded', String(open));
    }, true);
}

/** Chuyển bước trong hộp thoại trên blog: đóng hộp đang mở rồi mới mở hộp kế, không chồng lên nhau. */
function bindDialogSteps(): void {
    document.addEventListener('click', (event) => {
        const button = (event.target as Element).closest('.y360-dlg [popovertarget]:not([popovertargetaction])');
        const next = button && document.getElementById(button.getAttribute('popovertarget') || '');
        if (!next) return;
        event.preventDefault();
        document.querySelectorAll<HTMLElement>('.y360-dlg:popover-open').forEach((dialog) => dialog.hidePopover());
        next.showPopover();
    }, true);
}

export function bindWidgets(): void {
    bindDialogSteps();
    bindMobileMenu();
    window.setInterval(tickClocks, 1000);
    window.setTimeout(tickClocks, 0);
    document.addEventListener('click', (event) => {
        const thumb = (event.target as Element).closest<HTMLElement>('[data-avatar]');
        const main = thumb?.closest('.y360-profile-card')?.querySelector<HTMLImageElement>('img.y360-avatar');
        if (thumb && main) main.src = thumb.dataset.avatar || main.src;
    });
}
