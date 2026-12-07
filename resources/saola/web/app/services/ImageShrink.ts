import { toast } from './Toast';
/**
 * Kiểm tra mọi tệp ngay khi chọn, trước khi tải lên; ảnh còn được thu nhỏ để đỡ băng thông và dung lượng.
 * Máy chủ vẫn kiểm tra lại vì không tin phía gửi. Giới hạn phải khớp App\\Support\\Images
 * (con trỏ chuột, nhạc: BlogPortalController và MediaAssetService).
 */
const MB = 1024 * 1024;
const MAX_BYTES = 5 * MB;
const MAX_ANIMATED_BYTES = 2 * MB; // ảnh động giữ nguyên, không nén
const MAX_PIXELS = 24_000_000;
const MAX_CURSOR_BYTES = MB / 2;
const MAX_CURSOR_SIDE = 32;
const MAX_AUDIO_BYTES = 15 * MB;
const SIDE = 1920;
const SKIP_BELOW = 300 * 1024;
const QUALITY = 0.82;

export function fitSide(width: number, height: number, side = SIDE): [number, number] {
    const scale = Math.min(1, side / Math.max(width, height));
    return [Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale))];
}

/** Ảnh động (cùng luật với Images::animated): GIF, WebP và PNG có cờ chuyển động. */
export async function isAnimated(file: File): Promise<boolean> {
    if (file.type === 'image/gif') return true;
    if (file.type !== 'image/png' && file.type !== 'image/webp') return false;
    const head = new Uint8Array(await file.slice(0, 64 * 1024).arrayBuffer());
    const text = new TextDecoder('latin1').decode(head);
    return file.type === 'image/webp' ? text.slice(12, 16) === 'VP8X' && (head[20] & 2) !== 0 : text.split('IDAT')[0].includes('acTL');
}

/** Lý do không được tải lên; rỗng là được. */
export async function refuse(file: File, kind: 'image' | 'cursor' | 'audio'): Promise<string> {
    if (kind === 'audio') {
        if (!/\.(mp3|ogg|wav|m4a)$/i.test(file.name)) return 'chỉ nhận MP3, OGG, WAV, M4A';
        return file.size > MAX_AUDIO_BYTES ? 'tối đa 15 MB' : '';
    }
    if (!/^image\/(png|jpeg|gif|webp)$/.test(file.type)) return 'chỉ nhận ảnh PNG, JPEG, GIF, WebP';
    if (kind === 'cursor' && file.size > MAX_CURSOR_BYTES) return 'ảnh con trỏ tối đa 512 KB';
    if (file.size > MAX_BYTES) return 'ảnh tối đa 5 MB';
    if (kind === 'image' && file.size > MAX_ANIMATED_BYTES && (await isAnimated(file))) return 'ảnh động tối đa 2 MB';
    if (typeof createImageBitmap !== 'function') return '';
    try {
        const { width, height } = await createImageBitmap(file);
        if (kind === 'cursor' && Math.max(width, height) > MAX_CURSOR_SIDE) return 'ảnh con trỏ tối đa 32×32px';
        return width * height > MAX_PIXELS ? 'ảnh tối đa 24 triệu điểm ảnh' : '';
    } catch {
        return 'không đọc được nội dung ảnh';
    }
}

/** Bản nhỏ hơn của ảnh; không làm được hoặc không lợi thì trả chính tệp gốc. */
export async function shrink(file: File): Promise<File> {
    if (!/^image\/(jpeg|png)$/.test(file.type) || file.size < SKIP_BELOW) return file; // GIF, WebP có thể là ảnh động
    if (await isAnimated(file)) return file;
    try {
        const bitmap = await createImageBitmap(file); // trình duyệt tự xoay theo EXIF
        const canvas = document.createElement('canvas');
        [canvas.width, canvas.height] = fitSide(bitmap.width, bitmap.height);
        canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        bitmap.close();
        const encode = (type: string) => new Promise<Blob | null>((done) => canvas.toBlob(done, type, QUALITY));
        // Safari cũ không xuất được WebP (trả về PNG): ảnh chụp thì dùng JPEG.
        let blob = await encode('image/webp');
        if (blob?.type !== 'image/webp' && file.type === 'image/jpeg') blob = await encode('image/jpeg');
        if (!blob || blob.size >= file.size) return file;
        const ext = blob.type.split('/')[1].replace('jpeg', 'jpg');
        return new File([blob], file.name.replace(/\.[^.]*$/, '') + '.' + ext, { type: blob.type });
    } catch {
        return file;
    }
}

export function bindImageShrink(root: Document = document): void {
    const done = new WeakSet<HTMLInputElement>();
    const pending = new Map<HTMLInputElement, HTMLFormElement | null>();

    root.addEventListener('change', (event) => {
        const input = event.target as HTMLInputElement;
        if (!(input instanceof HTMLInputElement) || input.type !== 'file' || !/(image|audio)\//.test(input.accept)
            || !input.closest('.y360-shell') || !input.files?.length) return;
        if (done.delete(input)) return; // sự kiện do chính mình phát lại
        event.stopImmediatePropagation();
        pending.set(input, input.form);
        const kind = input.name === 'cursor_image' ? 'cursor' : input.accept.includes('image/') ? 'image' : 'audio';
        const prepare = async (original: File) => {
            const file = kind === 'image' ? await shrink(original) : original;
            return { file, reason: await refuse(file, kind) };
        };
        void Promise.all([...input.files].map(prepare)).then((results) => {
            const files = results.map(({ file }) => file);
            const bad = results.filter(({ reason }) => reason);
            pending.delete(input);
            if (bad.length) {
                input.value = '';
                toast('Không tải lên được:\n' + bad.map(({ file, reason }) => `${file.name}: ${reason}.`).join('\n'), 'error');
                return;
            }
            const list = new DataTransfer();
            files.forEach((file) => list.items.add(file));
            input.files = list.files;
            done.add(input);
            input.dispatchEvent(new Event('change', { bubbles: true }));
        });
    }, true);

    // Bấm lưu khi ảnh chưa xử lý xong: chờ rồi gửi lại.
    root.addEventListener('submit', (event) => {
        const form = event.target as HTMLFormElement;
        if (![...pending.values()].includes(form)) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        const submitter = (event as SubmitEvent).submitter;
        const wait = window.setInterval(() => {
            if ([...pending.values()].includes(form)) return;
            window.clearInterval(wait);
            if (form.isConnected) form.requestSubmit(submitter);
        }, 100);
    }, true);
}
