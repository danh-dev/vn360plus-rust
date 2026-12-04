interface LayoutSnapshot {
    preset: string;
    zones: Record<string, string[]>;
}

const PRESET_META: Record<string, string[]> = {
    '2col_narrow_wide': ['col_left', 'col_main'],
    '2col_wide_narrow': ['col_main', 'col_right'],
    '3col_narrow_wide_narrow': ['col_left', 'col_main', 'col_right'],
    '3col_narrow_narrow_wide': ['col_left', 'col_right', 'col_main'],
    '3col_wide_narrow_narrow': ['col_main', 'col_left', 'col_right'],
};

const ALL_ZONES = ['top', 'col_left', 'col_main', 'col_right', 'bottom'];

function getCsrfToken(): string {
    const input = document.querySelector<HTMLInputElement>('input[name="_token"]');
    if (input?.value) return input.value;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="csrf-token"]');
    return meta?.content || '';
}

// View bọc mỗi module trong một <div> riêng, nên di chuyển phải chuyển cả khối bọc (con trực tiếp của vùng).
function unitOf(mod: HTMLElement): HTMLElement {
    const parent = mod.parentElement;
    return parent && !parent.hasAttribute('data-portal-zone') ? parent : mod;
}

class PortalLayoutEditorManager {
    private editMode = false;
    private undoStack: LayoutSnapshot[] = [];
    private dragKey: string | null = null;
    private dragShim: HTMLElement | null = null;
    private initializedCanvasId = '';

    public mount(): void {
        const canvas = document.getElementById('blog-canvas');
        const toggleBtn = document.getElementById('y360-portal-edit-toggle');
        const toolbar = document.getElementById('y360-layout-toolbar');
        if (!canvas || !toggleBtn || !toolbar) {
            this.editMode = false;
            return;
        }

        const blogId = canvas.dataset.blogId || '';
        if (this.initializedCanvasId !== blogId) {
            this.undoStack = [];
            this.initializedCanvasId = blogId;
        }

        if (toggleBtn.dataset.bound === '1') {
            return;
        }
        toggleBtn.dataset.bound = '1';
        // Trang mới (điều hướng SPA) luôn bắt đầu ở chế độ xem.
        this.editMode = false;

        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('edit_layout') === '1') {
            this.setEditMode(canvas, toggleBtn, true);
        }

        toggleBtn.addEventListener('click', () => {
            this.setEditMode(canvas, toggleBtn, !this.editMode);
        });

        const presets = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="y360-preset"]'));
        presets.forEach((radio) => {
            radio.addEventListener('change', () => {
                this.pushSnapshot(canvas);
                this.applyPresetReflow(canvas, radio.value);
            });
        });

        const undoLocalBtn = document.getElementById('y360-layout-undo-local');
        if (undoLocalBtn) {
            undoLocalBtn.addEventListener('click', () => {
                const snap = this.undoStack.pop();
                if (snap) {
                    this.restoreSnapshot(canvas, snap);
                    presets.forEach((radio) => {
                        radio.checked = radio.value === snap.preset;
                    });
                }
            });
        }

        const saveBtn = document.getElementById('y360-layout-save-btn');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                void this.persistLayout(canvas);
            });
        }

        this.bindZoneDropTargets(canvas);
        this.bindModuleControls(canvas);
        this.bindAutosaveForms(canvas);
    }

    private setEditMode(canvas: HTMLElement, toggleBtn: HTMLElement, active: boolean): void {
        this.editMode = active;
        canvas.classList.toggle('y360-edit-mode', active);
        toggleBtn.textContent = active ? '✕ Thoát Bố trí' : '⚙ Bố trí';

        canvas.querySelectorAll<HTMLElement>('.y360-portal-module').forEach((modEl) => {
            modEl.draggable = active;
        });
    }

    private collectSnapshot(canvas: HTMLElement): LayoutSnapshot {
        const preset = canvas.dataset.layoutPreset || '3col_narrow_wide_narrow';
        const zones: Record<string, string[]> = {};
        ALL_ZONES.forEach((z) => {
            const container = canvas.querySelector<HTMLElement>(`[data-portal-zone="${z}"]`);
            zones[z] = [];
            if (container) {
                container.querySelectorAll<HTMLElement>('.y360-portal-module').forEach((el) => {
                    const key = el.dataset.moduleKey;
                    if (key) zones[z].push(key);
                });
            }
        });
        return { preset, zones };
    }

    private pushSnapshot(canvas: HTMLElement): void {
        this.undoStack.push(this.collectSnapshot(canvas));
        if (this.undoStack.length > 25) {
            this.undoStack.shift();
        }
    }

    private applyPresetReflow(canvas: HTMLElement, newPreset: string): void {
        const oldPreset = canvas.dataset.layoutPreset || '3col_narrow_wide_narrow';
        canvas.classList.remove(`y360-preset-${oldPreset}`);
        canvas.classList.add(`y360-preset-${newPreset}`);
        canvas.dataset.layoutPreset = newPreset;

        const cols = PRESET_META[newPreset] || PRESET_META['3col_narrow_wide_narrow'];
        const leftEl = canvas.querySelector<HTMLElement>('[data-portal-zone="col_left"]');
        const rightEl = canvas.querySelector<HTMLElement>('[data-portal-zone="col_right"]');

        if (!cols.includes('col_right') && rightEl && leftEl) {
            Array.from(rightEl.querySelectorAll<HTMLElement>('.y360-portal-module')).forEach((m) => {
                leftEl.appendChild(unitOf(m));
            });
            rightEl.style.display = 'none';
        } else if (rightEl) {
            rightEl.style.display = '';
        }

        if (!cols.includes('col_left') && leftEl && rightEl) {
            Array.from(leftEl.querySelectorAll<HTMLElement>('.y360-portal-module')).forEach((m) => {
                rightEl.appendChild(unitOf(m));
            });
            leftEl.style.display = 'none';
        } else if (leftEl) {
            leftEl.style.display = '';
        }
    }

    private restoreSnapshot(canvas: HTMLElement, snap: LayoutSnapshot): void {
        this.applyPresetReflow(canvas, snap.preset);
        ALL_ZONES.forEach((zone) => {
            const container = canvas.querySelector<HTMLElement>(`[data-portal-zone="${zone}"]`);
            if (!container) return;
            (snap.zones[zone] || []).forEach((key) => {
                const mod = canvas.querySelector<HTMLElement>(`.y360-portal-module[data-module-key="${key}"]`);
                if (mod) container.appendChild(unitOf(mod));
            });
        });
    }

    private bindModuleControls(canvas: HTMLElement): void {
        canvas.querySelectorAll<HTMLElement>('.y360-portal-module').forEach((mod) => {
            if (mod.dataset.dndBound === '1') return;
            mod.dataset.dndBound = '1';

            const key = mod.dataset.moduleKey || '';

            mod.addEventListener('dragstart', (ev) => {
                if (!this.editMode) {
                    ev.preventDefault();
                    return;
                }
                const target = ev.target as HTMLElement | null;
                if (target && target.closest('a, button, input, select, textarea')) {
                    ev.preventDefault();
                    return;
                }
                this.pushSnapshot(canvas);
                this.dragKey = key;
                mod.classList.add('is-dragging');
                ev.dataTransfer?.setData('text/plain', key);
                this.enableDragShim();
            });

            mod.addEventListener('dragend', () => {
                this.dragKey = null;
                mod.classList.remove('is-dragging');
                this.disableDragShim();
                canvas.querySelectorAll('.is-drop-over').forEach((el) => el.classList.remove('is-drop-over'));
            });

            const upBtn = mod.querySelector<HTMLElement>('[data-mod-action="up"]');
            const downBtn = mod.querySelector<HTMLElement>('[data-mod-action="down"]');
            const moveColBtn = mod.querySelector<HTMLElement>('[data-mod-action="switch-col"]');
            const toggleTitleBtn = mod.querySelector<HTMLElement>('[data-mod-action="toggle-title"]');
            const toggleVisBtn = mod.querySelector<HTMLElement>('[data-mod-action="toggle-visible"]');

            upBtn?.addEventListener('click', () => {
                const unit = unitOf(mod);
                const prev = unit.previousElementSibling;
                if (prev) {
                    this.pushSnapshot(canvas);
                    prev.before(unit);
                }
            });

            downBtn?.addEventListener('click', () => {
                const unit = unitOf(mod);
                const next = unit.nextElementSibling;
                if (next) {
                    this.pushSnapshot(canvas);
                    next.after(unit);
                }
            });

            moveColBtn?.addEventListener('click', () => {
                const activeCols = PRESET_META[canvas.dataset.layoutPreset || '3col_narrow_wide_narrow'] || ['col_left', 'col_main', 'col_right'];
                const currentZone = mod.closest<HTMLElement>('[data-portal-zone]')?.dataset.portalZone || 'col_main';
                const idx = activeCols.indexOf(currentZone);
                const nextZone = activeCols[(idx + 1) % activeCols.length];
                const nextContainer = canvas.querySelector<HTMLElement>(`[data-portal-zone="${nextZone}"]`);
                if (nextContainer) {
                    this.pushSnapshot(canvas);
                    nextContainer.appendChild(unitOf(mod));
                }
            });

            // biểu tượng là <span role="button">: Enter/Space cũng kích hoạt như nút
            [toggleTitleBtn, toggleVisBtn].forEach((el) => el?.addEventListener('keydown', (ev) => {
                if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); el.click(); }
            }));

            toggleTitleBtn?.addEventListener('click', () => {
                const hidden = mod.dataset.hideTitle === '1';
                mod.dataset.hideTitle = hidden ? '0' : '1';
                mod.classList.toggle('is-title-hidden', !hidden);
                // biểu tượng con mắt: mờ + gạch khi tiêu đề đang ẩn
                toggleTitleBtn.classList.toggle('is-off', !hidden);
                const label = !hidden ? 'Hiện tiêu đề' : 'Ẩn tiêu đề';
                toggleTitleBtn.dataset.tip = label;
                toggleTitleBtn.setAttribute('aria-label', label);
            });

            toggleVisBtn?.addEventListener('click', () => {
                const visible = mod.dataset.isVisible !== '0';
                mod.dataset.isVisible = visible ? '0' : '1';
                mod.classList.toggle('is-module-hidden', visible);
                // thùng rác = gỡ khỏi trang; đã gỡ thì hiện nút hoàn tác
                toggleVisBtn.textContent = visible ? '↩' : '🗑';
                const label = visible ? 'Thêm lại' : 'Gỡ khỏi trang';
                toggleVisBtn.dataset.tip = label;
                toggleVisBtn.setAttribute('aria-label', label);
            });
        });
    }

    // Thêm/xóa module tải lại trang, nên lưu bố cục đang sửa trước khi gửi form.
    private bindAutosaveForms(canvas: HTMLElement): void {
        canvas.querySelectorAll<HTMLFormElement>('form[data-layout-autosave]').forEach((form) => {
            if (form.dataset.bound === '1') return;
            form.dataset.bound = '1';
            form.addEventListener('submit', (ev) => {
                ev.preventDefault();
                ev.stopPropagation();
                if (form.dataset.confirm && !window.confirm(form.dataset.confirm)) return;
                void this.persistLayout(canvas).then((saved) => {
                    if (saved) form.submit();
                });
            });
        });
    }

    private bindZoneDropTargets(canvas: HTMLElement): void {
        canvas.querySelectorAll<HTMLElement>('[data-portal-zone]').forEach((zoneEl) => {
            if (zoneEl.dataset.dropBound === '1') return;
            zoneEl.dataset.dropBound = '1';

            zoneEl.addEventListener('dragover', (ev) => {
                if (!this.editMode || !this.dragKey) return;
                ev.preventDefault();
                zoneEl.classList.add('is-drop-over');
            });

            zoneEl.addEventListener('dragleave', () => {
                zoneEl.classList.remove('is-drop-over');
            });

            zoneEl.addEventListener('drop', (ev) => {
                if (!this.editMode || !this.dragKey) return;
                ev.preventDefault();
                zoneEl.classList.remove('is-drop-over');

                const dragged = canvas.querySelector<HTMLElement>(`.y360-portal-module[data-module-key="${this.dragKey}"]`);
                if (!dragged) return;

                const afterEl = this.findDropAfterElement(zoneEl, ev.clientY);
                if (afterEl) {
                    unitOf(afterEl).before(unitOf(dragged));
                } else {
                    zoneEl.appendChild(unitOf(dragged));
                }
            });
        });
    }

    private findDropAfterElement(container: HTMLElement, y: number): HTMLElement | null {
        const cards = Array.from(container.querySelectorAll<HTMLElement>('.y360-portal-module:not(.is-dragging)'));
        let closestOffset = Number.NEGATIVE_INFINITY;
        let closestEl: HTMLElement | null = null;

        for (const card of cards) {
            const box = card.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closestOffset) {
                closestOffset = offset;
                closestEl = card;
            }
        }
        return closestEl;
    }

    private enableDragShim(): void {
        if (this.dragShim) return;
        const iframes = document.querySelectorAll('iframe');
        if (iframes.length === 0) return;
        const shim = document.createElement('div');
        shim.className = 'y360-drag-shim';
        shim.style.position = 'fixed';
        shim.style.inset = '0';
        shim.style.zIndex = '45';
        shim.style.pointerEvents = 'none';
        document.body.appendChild(shim);
        this.dragShim = shim;
    }

    private disableDragShim(): void {
        if (this.dragShim) {
            this.dragShim.remove();
            this.dragShim = null;
        }
    }

    private async persistLayout(canvas: HTMLElement): Promise<boolean> {
        const statusEl = document.getElementById('y360-layout-save-status');
        const snap = this.collectSnapshot(canvas);
        const modulesMeta: Record<string, { hide_title: boolean; is_visible: boolean }> = {};

        canvas.querySelectorAll<HTMLElement>('.y360-portal-module').forEach((mod) => {
            const key = mod.dataset.moduleKey;
            if (!key) return;
            modulesMeta[key] = {
                hide_title: mod.dataset.hideTitle === '1',
                is_visible: mod.dataset.isVisible !== '0',
            };
        });

        if (statusEl) statusEl.textContent = 'Đang lưu...';

        try {
            const res = await fetch('/cai-dat-blog/layout', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                    'X-CSRF-TOKEN': getCsrfToken(),
                },
                body: JSON.stringify({
                    layout_preset: snap.preset,
                    zones: snap.zones,
                    modules: modulesMeta,
                }),
            });
            if (!res.ok) {
                throw new Error(`HTTP ${res.status}`);
            }
            if (statusEl) statusEl.textContent = '✓ Đã lưu bố cục thành công!';
            return true;
        } catch {
            if (statusEl) statusEl.textContent = '✗ Lỗi khi lưu bố cục.';
            return false;
        }
    }
}

export const portalLayoutEditor = new PortalLayoutEditorManager();
