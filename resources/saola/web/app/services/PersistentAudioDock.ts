export interface AudioConfig {
    enabled: boolean;
    provider: 'none' | 'upload' | 'spotify' | 'soundcloud' | 'youtube';
    title: string;
    artist: string;
    source_url: string;
    embed_url: string;
    reference_url?: string;
    cover_url?: string;
    autoplay_opt_in: boolean;
    must_be_visible: boolean;
    min_width: number;
    min_height: number;
}

class PersistentAudioDockManager {
    private root: HTMLElement | null = null;
    private bodyEl: HTMLElement | null = null;
    private audioEl: HTMLAudioElement | null = null;
    private audioCtx: AudioContext | null = null;
    private analyser: AnalyserNode | null = null;
    private visualizerRaf = 0;
    private currentBlogSlug = '';
    private currentSignature = '';
    private hideTimer = 0;
    private minimized = false;

    private ensureDock(): HTMLElement {
        if (this.root && document.body.contains(this.root)) {
            return this.root;
        }

        const existing = document.getElementById('y360-persistent-audio-dock');
        if (existing) {
            this.root = existing;
            this.bodyEl = existing.querySelector('.y360-dock-body');
            return existing;
        }

        const dock = document.createElement('aside');
        dock.id = 'y360-persistent-audio-dock';
        dock.className = 'y360-audio-dock platform-protected-island';
        dock.setAttribute('aria-label', 'Trình phát nhạc Blog 360° Plus');
        dock.style.display = 'none';

        const header = document.createElement('div');
        header.className = 'y360-dock-head';

        const titleSpan = document.createElement('span');
        titleSpan.className = 'y360-dock-head-title';
        titleSpan.textContent = '🎵 Nhạc nền 360° Plus';

        const toggleBtn = document.createElement('button');
        toggleBtn.type = 'button';
        toggleBtn.className = 'y360-dock-min-btn';
        toggleBtn.textContent = '–';
        toggleBtn.title = 'Thu gọn / Mở rộng';
        toggleBtn.addEventListener('click', () => {
            if (dock.dataset.lockVisible === '1') {
                return;
            }
            this.minimized = !this.minimized;
            dock.classList.toggle('is-minimized', this.minimized);
            toggleBtn.textContent = this.minimized ? '+' : '–';
        });

        header.appendChild(titleSpan);
        header.appendChild(toggleBtn);

        const body = document.createElement('div');
        body.className = 'y360-dock-body';

        dock.appendChild(header);
        dock.appendChild(body);
        document.body.appendChild(dock);

        // Khung trang rộng tối đa ~1400px; hai lề không đủ chỗ thì thu gọn sẵn để không che nội dung.
        // (YouTube vẫn tự mở vì chính sách yêu cầu khung phát phải hiển thị.)
        if (window.innerWidth < 1900) {
            this.minimized = true;
            dock.classList.add('is-minimized');
            toggleBtn.textContent = '+';
        }

        this.root = dock;
        this.bodyEl = body;
        return dock;
    }

    public syncFromDom(): void {
        const canvas = document.getElementById('blog-canvas');
        const dock = this.ensureDock();

        if (!canvas) {
            // Giữa hai trang blog, view mới chưa dựng xong nên tạm không thấy khung blog; hạ trình phát ngay sẽ làm nhạc dừng rồi phát lại từ đầu.
            // Chờ một nhịp: nếu khung blog quay lại (cùng blog, cùng bài nhạc) thì giữ nguyên, ngược lại mới hạ.
            if (this.hideTimer === 0) {
                this.hideTimer = window.setTimeout(() => {
                    this.hideTimer = 0;
                    if (!document.getElementById('blog-canvas')) this.hideDock();
                }, 400);
            }
            return;
        }
        if (this.hideTimer !== 0) {
            window.clearTimeout(this.hideTimer);
            this.hideTimer = 0;
        }

        const blogSlug = canvas.dataset.blogSlug || '';
        const rawConfig = canvas.dataset.audioConfig || '';
        if (!blogSlug || !rawConfig) {
            this.hideDock();
            return;
        }

        let cfg: AudioConfig;
        try {
            cfg = JSON.parse(rawConfig) as AudioConfig;
        } catch {
            this.hideDock();
            return;
        }

        if (!cfg || !cfg.enabled || cfg.provider === 'none') {
            this.hideDock();
            return;
        }

        const signature = `${blogSlug}::${cfg.provider}::${cfg.source_url}::${cfg.embed_url}::${cfg.title}`;
        dock.style.display = '';

        // Giữ nguyên trình phát nếu vẫn điều hướng trong cùng một blog
        if (this.currentBlogSlug === blogSlug && this.currentSignature === signature) {
            return;
        }

        this.currentBlogSlug = blogSlug;
        this.currentSignature = signature;
        this.renderAdapter(dock, cfg, canvas.dataset.blogTitle || blogSlug);
    }

    private hideDock(): void {
        if (this.audioEl) {
            this.audioEl.pause();
        }
        if (this.visualizerRaf) {
            cancelAnimationFrame(this.visualizerRaf);
            this.visualizerRaf = 0;
        }
        this.currentBlogSlug = '';
        this.currentSignature = '';
        if (this.root) {
            this.root.style.display = 'none';
            if (this.bodyEl) {
                while (this.bodyEl.firstChild) {
                    this.bodyEl.removeChild(this.bodyEl.firstChild);
                }
            }
        }
    }

    private renderAdapter(dock: HTMLElement, cfg: AudioConfig, blogTitle: string): void {
        const body = this.bodyEl;
        if (!body) return;

        if (this.audioEl) {
            this.audioEl.pause();
            this.audioEl = null;
        }
        if (this.visualizerRaf) {
            cancelAnimationFrame(this.visualizerRaf);
            this.visualizerRaf = 0;
        }

        while (body.firstChild) {
            body.removeChild(body.firstChild);
        }

        const metaRow = document.createElement('div');
        metaRow.className = 'y360-dock-meta';

        const songTitle = document.createElement('div');
        songTitle.className = 'y360-dock-song';
        songTitle.textContent = cfg.title || 'Nhạc nền Blog';

        const subTitle = document.createElement('div');
        subTitle.className = 'y360-dock-sub';
        subTitle.textContent = cfg.artist ? `${cfg.artist} · ${blogTitle}` : blogTitle;

        metaRow.appendChild(songTitle);
        metaRow.appendChild(subTitle);
        body.appendChild(metaRow);

        if (cfg.provider === 'youtube') {
            // Chính sách YouTube API: luôn hiển thị tối thiểu 200x200px và có Referer đầy đủ
            dock.dataset.lockVisible = '1';
            dock.classList.remove('is-minimized');
            this.minimized = false;

            const frame = document.createElement('iframe');
            frame.src = cfg.embed_url;
            frame.title = cfg.title || 'YouTube Player';
            frame.width = String(Math.max(240, cfg.min_width || 240));
            frame.height = String(Math.max(200, cfg.min_height || 200));
            frame.style.width = '100%';
            frame.style.minWidth = '220px';
            frame.style.minHeight = '200px';
            frame.style.border = '0';
            frame.style.borderRadius = '4px';
            frame.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
            frame.setAttribute('allowfullscreen', '');
            frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
            body.appendChild(frame);
            return;
        }

        dock.dataset.lockVisible = '0';

        if (cfg.provider === 'spotify' || cfg.provider === 'soundcloud') {
            const frame = document.createElement('iframe');
            frame.src = cfg.embed_url;
            frame.title = cfg.title || (cfg.provider === 'spotify' ? 'Spotify Player' : 'SoundCloud Player');
            frame.width = '100%';
            frame.height = String(Math.max(152, cfg.min_height || 152));
            frame.style.border = '0';
            frame.style.borderRadius = '4px';
            frame.loading = 'lazy';
            frame.setAttribute('allow', 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture');
            body.appendChild(frame);
            return;
        }

        // Upload / HTML5 Audio + Web Audio Visualizer + Media Session API
        if (!cfg.source_url) {
            if (cfg.reference_url) {
                const link = document.createElement('a');
                link.href = cfg.reference_url;
                link.target = '_blank';
                link.rel = 'noopener noreferrer';
                link.className = 'y360-btn y360-btn-secondary';
                link.textContent = 'Mở liên kết nhạc →';
                body.appendChild(link);
            }
            return;
        }

        const audio = document.createElement('audio');
        audio.src = cfg.source_url;
        audio.preload = 'metadata';
        audio.loop = true;
        this.audioEl = audio;

        const controls = document.createElement('div');
        controls.className = 'y360-dock-controls';

        const playBtn = document.createElement('button');
        playBtn.type = 'button';
        playBtn.className = 'y360-btn y360-dock-play';
        playBtn.textContent = '▶ Phát nhạc';

        const statusEl = document.createElement('span');
        statusEl.className = 'y360-dock-status';
        statusEl.textContent = 'Sẵn sàng (Opt-In)';

        const canvasViz = document.createElement('canvas');
        canvasViz.width = 220;
        canvasViz.height = 28;
        canvasViz.className = 'y360-dock-viz';

        const setPlayingState = (playing: boolean) => {
            playBtn.textContent = playing ? '⏸ Tạm dừng' : '▶ Phát nhạc';
            statusEl.textContent = playing ? 'Đang phát liên tục' : 'Đã tạm dừng';
            if ('mediaSession' in navigator) {
                navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
            }
        };

        const initVisualizer = () => {
            try {
                if (!this.audioCtx) {
                    const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
                    if (!AudioCtor) return;
                    this.audioCtx = new AudioCtor();
                    const src = this.audioCtx.createMediaElementSource(audio);
                    this.analyser = this.audioCtx.createAnalyser();
                    this.analyser.fftSize = 32;
                    src.connect(this.analyser);
                    this.analyser.connect(this.audioCtx.destination);
                }
                if (this.audioCtx.state === 'suspended') {
                    void this.audioCtx.resume();
                }
                const ctx = canvasViz.getContext('2d');
                const analyser = this.analyser;
                if (!ctx || !analyser) return;

                const data = new Uint8Array(analyser.frequencyBinCount);
                const draw = () => {
                    this.visualizerRaf = requestAnimationFrame(draw);
                    analyser.getByteFrequencyData(data);
                    ctx.clearRect(0, 0, canvasViz.width, canvasViz.height);
                    const barW = Math.max(6, Math.floor(canvasViz.width / data.length) - 2);
                    for (let i = 0; i < data.length; i++) {
                        const h = Math.max(2, Math.floor((data[i] / 255) * canvasViz.height));
                        ctx.fillStyle = '#6d28d9';
                        ctx.fillRect(i * (barW + 2), canvasViz.height - h, barW, h);
                    }
                };
                if (!this.visualizerRaf) {
                    draw();
                }
            } catch {
                // Bỏ qua nếu trình duyệt hạn chế AudioContext
            }
        };

        const tryPlay = () => {
            initVisualizer();
            const playPromise = audio.play();
            if (playPromise && typeof playPromise.then === 'function') {
                playPromise
                    .then(() => {
                        setPlayingState(true);
                    })
                    .catch((err: unknown) => {
                        setPlayingState(false);
                        const name = err instanceof DOMException ? err.name : '';
                        if (name === 'NotAllowedError') {
                            statusEl.textContent = 'Bấm ▶ để phát (trình duyệt chặn Autoplay)';
                        }
                    });
            }
        };

        playBtn.addEventListener('click', () => {
            if (audio.paused) {
                tryPlay();
            } else {
                audio.pause();
                setPlayingState(false);
            }
        });

        audio.addEventListener('pause', () => setPlayingState(false));
        audio.addEventListener('play', () => setPlayingState(true));

        if ('mediaSession' in navigator && typeof MediaMetadata !== 'undefined') {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: cfg.title || 'Nhạc nền Blog',
                artist: cfg.artist || blogTitle,
                album: 'Yahoo! 360° Plus',
            });
            navigator.mediaSession.setActionHandler('play', () => tryPlay());
            navigator.mediaSession.setActionHandler('pause', () => {
                audio.pause();
                setPlayingState(false);
            });
        }

        controls.appendChild(playBtn);
        controls.appendChild(statusEl);
        body.appendChild(controls);
        body.appendChild(canvasViz);
        body.appendChild(audio);

        if (cfg.autoplay_opt_in) {
            tryPlay();
        }
    }
}

export const persistentAudioDock = new PersistentAudioDockManager();
