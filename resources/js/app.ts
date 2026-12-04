import '../css/app.css';
import * as SaolaRuntime from '@saolabs/client';
import { App, app } from '@saolabs/client';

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
// Khoá registry suy ra từ đường dẫn: compiled/web/modules/auth/login.js → 'web.modules.auth.login' (layout: 'web.layouts.platform').
const compiled = import.meta.glob('./views/compiled/**/*.js', { eager: true, import: 'default' }) as Record<string, any>;
const registry: Record<string, any> = Object.fromEntries(
    Object.entries(compiled).map(([path, view]) => [
        path.replace('./views/compiled/', '').replace(/\.js$/, '').replaceAll('/', '.'),
        view,
    ]),
);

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
