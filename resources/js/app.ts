import '../css/app.css';
import * as SaolaRuntime from '@saolabs/client';
import { App, app } from '@saolabs/client';

import { WebPagesAuthGoogle, WebPagesAuthLogin, WebPagesAuthRegister } from './views/auth.js';
import {
    WebPagesBlogCompose,
    WebPagesBlogGuestbook,
    WebPagesBlogIndex,
    WebPagesBlogPortal,
    WebPagesBlogSettings,
    WebPagesBlogShow,
} from './views/blog.js';
import {
    WebPagesCommunitySearch,
    WebPagesGroupsIndex,
    WebPagesGroupsShow,
    WebPagesGroupsTopic,
    WebPagesReviewsIndex,
} from './views/community.js';
import WebPagesHome from './views/home.js';
import { WebPagesMediaAlbum } from './views/media.js';
import MediaAlbums from './views/compiled/media-albums.js';
import PlatformLayout from './views/compiled/platform.js';
import { WebPagesFriendsIndex, WebPagesSettingsAccount } from './views/member.js';

declare global {
    interface Window {
        Saola?: typeof SaolaRuntime;
        APP_CONFIGS?: {
            container?: string;
            [key: string]: any;
        };
    }
}

const container = app();

if (typeof window !== 'undefined') {
    window.Saola = SaolaRuntime;
}

const registry = {
    'web.pages.home': WebPagesHome,
    'web.pages.auth.login': WebPagesAuthLogin,
    'web.pages.auth.register': WebPagesAuthRegister,
    'web.pages.auth.google': WebPagesAuthGoogle,
    'web.pages.blog.portal': WebPagesBlogPortal,
    'web.pages.blog.index': WebPagesBlogIndex,
    'web.pages.blog.show': WebPagesBlogShow,
    'web.pages.blog.guestbook': WebPagesBlogGuestbook,
    'web.pages.blog.compose': WebPagesBlogCompose,
    'web.pages.blog.settings': WebPagesBlogSettings,
    'web.pages.settings.account': WebPagesSettingsAccount,
    'web.pages.friends.index': WebPagesFriendsIndex,
    'web.pages.community.search': WebPagesCommunitySearch,
    'web.pages.groups.index': WebPagesGroupsIndex,
    'web.pages.groups.show': WebPagesGroupsShow,
    'web.pages.groups.topic': WebPagesGroupsTopic,
    'web.pages.reviews.index': WebPagesReviewsIndex,
    // view biên dịch từ .sao (`npm run build:sao`); `platform` là layout mà trang gọi bằng @extends(__layout__ + 'platform')
    'web.pages.media.albums': MediaAlbums,
    platform: PlatformLayout,
    'web.pages.media.album': WebPagesMediaAlbum,
};

function readInitialEnvelope(): Record<string, any> | null {
    if (typeof document === 'undefined') return null;
    const el = document.getElementById('saola-initial-envelope');
    if (!el || !el.textContent) return null;
    try {
        return JSON.parse(el.textContent);
    } catch {
        return null;
    }
}

void (async () => {
    const initialEnvelope = readInitialEnvelope();
    await App.start({
        view: {
            container: (typeof window !== 'undefined' && window.APP_CONFIGS?.container) || '#app-root',
            registry,
            ...(initialEnvelope?.data ? { initialData: initialEnvelope.data } : {}),
        },
        ...(initialEnvelope?.auth ? { auth: initialEnvelope.auth } : {}),
    });
})();

export * from '@saolabs/client';
export { container as App, registry };
