import { toast } from './Toast';
export interface ContentBlock {
    type: 'paragraph' | 'heading' | 'quote' | 'list' | 'image' | 'divider';
    data: Record<string, unknown>;
}

interface BlockDocument {
    version: number;
    blocks: ContentBlock[];
}

function getCsrfToken(): string {
    const input = document.querySelector<HTMLInputElement>('input[name="_token"]');
    return input?.value || '';
}

export class BlockEditorManager {
    private doc: BlockDocument = { version: 1, blocks: [] };
    private mode: 'blocks' | 'html' = 'blocks';

    public mount(): void {
        const root = document.getElementById('y360-block-editor-root');
        const listEl = document.getElementById('y360-block-list');
        const blocksInput = document.getElementById('y360-blocks-input') as HTMLInputElement | null;
        const modeInput = document.getElementById('y360-editor-mode-input') as HTMLInputElement | null;
        const htmlPane = document.getElementById('y360-html-mode-pane');
        const blocksPane = document.getElementById('y360-blocks-mode-pane');
        const btnBlocksMode = document.getElementById('y360-mode-blocks-btn');
        const btnHtmlMode = document.getElementById('y360-mode-html-btn');

        if (!root || !listEl || !blocksInput) return;
        if (root.dataset.mounted === '1') return;
        root.dataset.mounted = '1';

        const rawJson = blocksInput.value.trim();
        if (rawJson !== '') {
            try {
                const parsed = JSON.parse(rawJson) as BlockDocument;
                if (parsed && Array.isArray(parsed.blocks)) {
                    this.doc = { version: 1, blocks: parsed.blocks };
                }
            } catch {
                this.doc = { version: 1, blocks: [] };
            }
        }

        if (this.doc.blocks.length === 0) {
            const legacyHtml = (document.getElementById('y360-content-input') as HTMLInputElement | null)?.value || '';
            const tmp = document.createElement('div');
            tmp.textContent = legacyHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
            this.doc = {
                version: 1,
                blocks: [{ type: 'paragraph', data: { text: tmp.textContent || '' } }],
            };
        }

        const setMode = (nextMode: 'blocks' | 'html') => {
            this.mode = nextMode;
            if (modeInput) modeInput.value = nextMode;
            if (blocksPane) blocksPane.style.display = nextMode === 'blocks' ? '' : 'none';
            if (htmlPane) htmlPane.style.display = nextMode === 'html' ? '' : 'none';
            btnBlocksMode?.classList.toggle('is-active', nextMode === 'blocks');
            btnHtmlMode?.classList.toggle('is-active', nextMode === 'html');
        };

        btnBlocksMode?.addEventListener('click', () => setMode('blocks'));
        btnHtmlMode?.addEventListener('click', () => setMode('html'));

        root.querySelectorAll<HTMLButtonElement>('[data-add-block]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const type = (btn.dataset.addBlock || 'paragraph') as ContentBlock['type'];
                this.addBlock(type, listEl, blocksInput);
            });
        });

        // Bấm ảnh trong album: thêm khối ảnh. Ủy quyền trên root vì danh sách ảnh do view vẽ.
        root.addEventListener('click', (event) => {
            const pick = (event.target as Element).closest<HTMLElement>('[data-album-photo]');
            if (!pick) return;
            this.doc.blocks.push({ type: 'image', data: { url: pick.dataset.albumPhoto || '', caption: pick.dataset.caption || '' } });
            this.sync(blocksInput);
            this.renderBlocks(listEl, blocksInput);
            pick.closest('details')?.removeAttribute('open');
        });

        const imgUploadInput = document.getElementById('y360-block-image-upload') as HTMLInputElement | null;
        imgUploadInput?.addEventListener('change', async () => {
            const file = imgUploadInput.files?.[0];
            if (!file) return;
            const form = new FormData();
            form.append('file', file);
            form.append('kind', 'image');
            try {
                const res = await fetch('/cai-dat-blog/media', {
                    method: 'POST',
                    headers: { 'X-CSRF-TOKEN': getCsrfToken(), Accept: 'application/json' },
                    body: form,
                });
                if (res.ok) {
                    const data = (await res.json()) as { url: string; width?: number; height?: number };
                    this.doc.blocks.push({
                        type: 'image',
                        data: { url: data.url, caption: file.name, width: data.width || null, height: data.height || null },
                    });
                    this.sync(blocksInput);
                    this.renderBlocks(listEl, blocksInput);
                } else {
                    const reason = (await res.json().catch(() => null)) as { errors?: Record<string, string[]> } | null;
                    toast(Object.values(reason?.errors ?? {})[0]?.[0] ?? 'Không tải được ảnh, thử lại nhé.', 'error');
                }
            } finally {
                imgUploadInput.value = '';
            }
        });

        const parentForm = root.closest('form');
        parentForm?.addEventListener('submit', () => {
            if (this.mode === 'blocks') {
                this.sync(blocksInput);
            }
        });

        this.renderBlocks(listEl, blocksInput);
        this.sync(blocksInput);
    }

    private addBlock(type: ContentBlock['type'], listEl: HTMLElement, blocksInput: HTMLInputElement): void {
        if (type === 'heading') {
            this.doc.blocks.push({ type: 'heading', data: { level: 2, text: '' } });
        } else if (type === 'quote') {
            this.doc.blocks.push({ type: 'quote', data: { text: '', caption: '' } });
        } else if (type === 'list') {
            this.doc.blocks.push({ type: 'list', data: { style: 'unordered', items: [''] } });
        } else if (type === 'image') {
            const url = window.prompt('Nhập URL hình ảnh (https://... hoặc tải ảnh từ máy):', 'https://');
            if (!url) return;
            this.doc.blocks.push({ type: 'image', data: { url, caption: '' } });
        } else if (type === 'divider') {
            this.doc.blocks.push({ type: 'divider', data: {} });
        } else {
            this.doc.blocks.push({ type: 'paragraph', data: { text: '' } });
        }
        this.sync(blocksInput);
        this.renderBlocks(listEl, blocksInput);
    }

    private sync(blocksInput: HTMLInputElement): void {
        blocksInput.value = JSON.stringify(this.doc);
        const hiddenHtml = document.getElementById('y360-content-input') as HTMLInputElement | null;
        if (hiddenHtml && this.mode === 'blocks') {
            const plain = this.doc.blocks
                .map((b) => String(b.data.text || (Array.isArray(b.data.items) ? b.data.items.join(', ') : b.data.url || '')))
                .filter((s) => s.trim() !== '')
                .join('\n');
            if (plain !== '') {
                hiddenHtml.value = `<p>${plain.replace(/[<>&]/g, '')}</p>`;
            }
        }
    }

    private renderBlocks(listEl: HTMLElement, blocksInput: HTMLInputElement): void {
        while (listEl.firstChild) {
            listEl.removeChild(listEl.firstChild);
        }

        this.doc.blocks.forEach((block, index) => {
            const card = document.createElement('div');
            card.className = 'y360-block-item';

            const head = document.createElement('div');
            head.className = 'y360-block-item-head';

            const badge = document.createElement('span');
            badge.className = 'y360-badge';
            badge.textContent = `#${index + 1} · ${block.type.toUpperCase()}`;

            const actions = document.createElement('div');
            actions.style.display = 'flex';
            actions.style.gap = '4px';

            const mkBtn = (label: string, onClick: () => void) => {
                const b = document.createElement('button');
                b.type = 'button';
                b.className = 'y360-mini-btn';
                b.textContent = label;
                b.addEventListener('click', onClick);
                return b;
            };

            if (index > 0) {
                actions.appendChild(mkBtn('↑', () => {
                    const tmp = this.doc.blocks[index - 1];
                    this.doc.blocks[index - 1] = this.doc.blocks[index];
                    this.doc.blocks[index] = tmp;
                    this.sync(blocksInput);
                    this.renderBlocks(listEl, blocksInput);
                }));
            }
            if (index < this.doc.blocks.length - 1) {
                actions.appendChild(mkBtn('↓', () => {
                    const tmp = this.doc.blocks[index + 1];
                    this.doc.blocks[index + 1] = this.doc.blocks[index];
                    this.doc.blocks[index] = tmp;
                    this.sync(blocksInput);
                    this.renderBlocks(listEl, blocksInput);
                }));
            }
            actions.appendChild(mkBtn('Xóa', () => {
                this.doc.blocks.splice(index, 1);
                this.sync(blocksInput);
                this.renderBlocks(listEl, blocksInput);
            }));

            head.appendChild(badge);
            head.appendChild(actions);
            card.appendChild(head);

            if (block.type === 'paragraph' || block.type === 'heading' || block.type === 'quote') {
                const textarea = document.createElement('textarea');
                textarea.className = 'y360-textarea';
                textarea.rows = block.type === 'heading' ? 1 : 3;
                textarea.placeholder = block.type === 'heading' ? 'Nhập tiêu đề mục...' : 'Nhập nội dung khối...';
                textarea.value = String(block.data.text || '');
                textarea.addEventListener('input', () => {
                    block.data.text = textarea.value;
                    this.sync(blocksInput);
                });
                card.appendChild(textarea);

                if (block.type === 'quote') {
                    const cap = document.createElement('input');
                    cap.type = 'text';
                    cap.className = 'y360-input';
                    cap.style.marginTop = '6px';
                    cap.placeholder = 'Tác giả trích dẫn (không bắt buộc)';
                    cap.value = String(block.data.caption || '');
                    cap.addEventListener('input', () => {
                        block.data.caption = cap.value;
                        this.sync(blocksInput);
                    });
                    card.appendChild(cap);
                }
            } else if (block.type === 'list') {
                const ta = document.createElement('textarea');
                ta.className = 'y360-textarea';
                ta.rows = 3;
                ta.placeholder = 'Mỗi dòng là 1 mục danh sách...';
                const items = Array.isArray(block.data.items) ? (block.data.items as string[]) : [''];
                ta.value = items.join('\n');
                ta.addEventListener('input', () => {
                    block.data.items = ta.value.split('\n');
                    this.sync(blocksInput);
                });
                card.appendChild(ta);
            } else if (block.type === 'image') {
                const urlInput = document.createElement('input');
                urlInput.type = 'text';
                urlInput.className = 'y360-input';
                urlInput.value = String(block.data.url || '');
                urlInput.placeholder = 'URL hình ảnh';
                urlInput.addEventListener('input', () => {
                    block.data.url = urlInput.value;
                    this.sync(blocksInput);
                });
                const capInput = document.createElement('input');
                capInput.type = 'text';
                capInput.className = 'y360-input';
                capInput.style.marginTop = '6px';
                capInput.value = String(block.data.caption || '');
                capInput.placeholder = 'Chú thích ảnh';
                capInput.addEventListener('input', () => {
                    block.data.caption = capInput.value;
                    this.sync(blocksInput);
                });
                card.appendChild(urlInput);
                card.appendChild(capInput);
            } else if (block.type === 'divider') {
                const hr = document.createElement('hr');
                card.appendChild(hr);
            }

            listEl.appendChild(card);
        });
    }
}

export const blockEditor = new BlockEditorManager();
