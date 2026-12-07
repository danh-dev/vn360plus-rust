import { defineBundle, SectionManager, ServiceProvider } from '@saolabs/client';
import { persistentAudioDock } from './services/PersistentAudioDock';
import { portalLayoutEditor } from './services/PortalLayoutEditor';
import { blockEditor } from './services/BlockEditor';
import { initThemeStudio, syncBlogThemeStylesheet } from './services/ThemeStudioPreview';
import { bindCopyButtons } from './services/CopyButtons';
import { bindEmoticons } from './services/Emoticons';
import { bindImageShrink } from './services/ImageShrink';
import { bindWidgets } from './services/Widgets';
import { loginRedirect } from './services/LoginRedirect';
import { mountChatPage } from './services/ChatPage';
import { watchUnread } from './services/UnreadBadge';
import { startRealtime } from './services/Realtime';
import { showFlash } from './services/Toast';

type Language = { prefix: string; label: string; og: string };
const DEFAULT_LOCALES: Record<string, Language> = {
    vi: { prefix: '', label: 'Tiếng Việt', og: 'vi_VN' },
};

const locales = (): Record<string, Language> => {
    const configured = (window as any).APP_CONFIGS?.view?.systemData?.__site__?.locales;
    return (configured && Object.keys(configured).length > 0) ? configured : DEFAULT_LOCALES;
};

let activePathname = location.pathname;

const resolvePath = (pathname = activePathname): [string, string] => {
    const map = locales();
    const path = pathname.replace(/^\/+|\/+$/g, '').replace(/\.html$/, '');
    const fallback = Object.entries(map).find(([, language]) => language.prefix === '');
    return [fallback ? fallback[0] : 'vi', path];
};

const siteUrl = (slug = '', locale = resolvePath()[0]): string => {
    const language = locales()[locale];
    if (!language) return '/' + slug.replace(/^\/+/, '');
    const match = slug.match(/^([^?#]*)(.*)$/);
    const path = match ? match[1] : slug;
    const tail = match ? match[2] : '';
    const page = path.replace(/^\/+|\/+$/g, '');
    return '/' + (language.prefix + '/' + page).replace(/^\/+|\/+$/g, '') + tail;
};

class SiteLanguageProvider extends ServiceProvider {
    readonly name = 'site.language';
    readonly dependsOn = ['helper'];
    boot() {
        const configs = (window as any).APP_CONFIGS;
        const catalog = configs?.i18n;
        // Khu quản trị tự chọn ngôn ngữ giao diện (server gửi `i18n.locale`); chỉ trang công khai theo ngôn ngữ của site.
        if (catalog && configs?.router?.context !== 'admin') {
            this.app.Helper.initTranslations({ ...catalog, locale: resolvePath()[0] });
        }
    }
}

export default defineBundle({
    name: 'web',
    providers: [SiteLanguageProvider],
    services: {},
    helpers: {
        site_url: siteUrl,
        site_locale: () => resolvePath()[0],
        site_slug: () => resolvePath()[1],
        site_languages: () => Object.entries(locales()).map(([locale, language]) => ({
            locale,
            label: language.label,
            url: siteUrl(resolvePath()[1], locale),
            current: locale === resolvePath()[0],
        })),
    },
    boot(app) {
        bindCopyButtons();
        bindEmoticons();
        bindImageShrink();
        bindWidgets();
        startRealtime(app.Auth);
        watchUnread();
        app.Http.addInterceptor(loginRedirect(() => app.Router.getFullUrl()));

        // Tải trang có #neo (vd. form gửi xong chuyển về `/cai-dat#thong-bao`): nhảy thẳng tới neo. `:root { scroll-behavior: smooth }`
        // của Bootstrap làm trình duyệt trôi chậm từ đầu trang sau khi dựng xong, trông như không cuộn. Bấm neo trong trang vẫn mượt.
        let landingAnchor = location.hash.slice(1);

        app.Router.beforeEach((_to, _from, path) => {
            activePathname = new URL(path, location.href).pathname;
            if (activePathname !== location.pathname) landingAnchor = ''; // route ban đầu cũng qua đây
            return true;
        });

        const initializePage = () => {
            activePathname = location.pathname;
            const controller = app.View.getCurrentView()?.__ctrl__;
            if (controller) {
                for (const section of controller.sections.values()) {
                    if (section.name.startsWith('meta:') || section.name === 'html:lang') {
                        SectionManager.add(section);
                    }
                }
                SectionManager.mountViewSections(controller.viewId);
                // Khu quản trị: ngôn ngữ do người dùng chọn (Helper giữ `lang`), không theo ngôn ngữ site.
                if ((window as any).APP_CONFIGS?.router?.context !== 'admin') {
                    document.documentElement.lang = String(SectionManager.resolve('html:lang', resolvePath()[0]));
                }
            }

            // Menu đang chọn: đúng đường dẫn hoặc trang con của nó (`/` chỉ khớp chính nó).
            for (const link of document.querySelectorAll<HTMLAnchorElement>('.y360-nav a')) {
                const path = link.pathname;
                // Nhóm và Đánh giá là mục con của Cộng đồng.
                const current = path === '/cong-dong' ? location.pathname.replace(/^\/(nhom|danh-gia)(?=\/|$)/, path) : location.pathname;
                if (current === path || current.startsWith(`${path}/`)) {
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.removeAttribute('aria-current');
                }
            }
            showFlash();
            if (landingAnchor) {
                let id = landingAnchor;
                try { id = decodeURIComponent(id); } catch { /* neo hỏng: dùng nguyên văn */ }
                const target = document.getElementById(id);
                if (target) {
                    landingAnchor = '';
                    target.scrollIntoView({ behavior: 'instant', block: 'start' });
                }
            }
            syncBlogThemeStylesheet();
            persistentAudioDock.syncFromDom();
            portalLayoutEditor.mount();
            blockEditor.mount();
            mountChatPage();
            initThemeStudio();
            // Menu "Đổi theme", "Thêm module", "Dàn trang lại" mở trang blog kèm ?dlg=…: bật sẵn hộp thoại.
            const wanted = new URLSearchParams(location.search).get('dlg');
            if (wanted && /^(theme|module|layout)$/.test(wanted)) {
                const dialog = document.getElementById(`y360-dlg-${wanted}`);
                if (dialog && !document.querySelector('.y360-dlg:popover-open')) dialog.showPopover();
            }
        };

        // Hydration ghi lại thuộc tính tĩnh của view (class, style), nên chỉ khởi tạo sau khi nó xong;
        // trang có dữ liệu bất đồng bộ thì khởi tạo thêm khi nội dung thật đã vào DOM.
        const schedulePage = () => {
            window.setTimeout(initializePage, 0);
        };
        app.Router.afterEach(schedulePage);
        app.Event.on('view:settled', schedulePage);
        schedulePage();
    },
});
