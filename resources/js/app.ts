import '../css/app.css';
import * as SaolaRuntime from '@saolabs/client';
import { authMiddleware, guestMiddleware } from '@saolabs/client';
import { App, app, bootBundles, mergeBundles } from '@saolabs/client';
import sharedBundle from '@sao/_app/bootstrap';
import contextBundle from '@sao/web/app/bootstrap';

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

// View biên dịch từ resources/saola/<context>/themes/<theme>/views/**/*.sao (`npm run build:sao`).
// Khoá registry suy ra từ đường dẫn: saola/web/views/modules/auth/login.ts → 'web.modules.auth.login' (layout: 'web.layouts.platform').
const compiled = import.meta.glob('./saola/*/views/**/*.ts', { eager: true, import: 'default' }) as Record<string, any>;
const registry: Record<string, any> = Object.fromEntries(
    Object.entries(compiled).map(([path, view]) => [
        path.replace(/^\.\/saola\/([^/]+)\/views\//, '$1/').replace(/\.ts$/, '').replaceAll('/', '.'),
        view,
    ]),
);

// Bundle nguồn của chính app (provider/service/helper/boot), gộp theo thứ tự: chung trước, context sau — như app.web.js của bản PHP.
const own = mergeBundles([sharedBundle, contextBundle]);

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
            // Bundle nạp rời (theme) đè lên registry này, xử lý trong App.start.
            registry: { ...registry, ...own.views },
            ...(initialEnvelope?.data ? { initialData: initialEnvelope.data } : {}),
        },
        ...(initialEnvelope?.auth ? { auth: initialEnvelope.auth } : {}),
        services: own.services,
        helpers: own.helpers,
        providers: own.providers,
    });
    bootBundles(own, container as Parameters<typeof bootBundles>[1]);
    // Server chấm route cần đăng nhập / chỉ dành cho khách bằng `meta.middleware` ('auth' | 'guest'); trạng thái đăng nhập lấy từ phong bì ban đầu.
    App.Router.useMiddleware({
        aliases: {
            auth: authMiddleware({ redirect: '/dang-nhap' }),
            guest: guestMiddleware({ redirect: '/' }),
        },
    });
})();

export * from '@saolabs/client';
export { container as App, registry };
