/**
 * Bundle CHUNG cho mọi context.
 *
 * Nội dung ở đây được gộp vào `app.{ctx}.js` của TỪNG context — nó là khái niệm
 * ở tầng nguồn, không phải một file build riêng. Xem docs/EXTENSION_ARCHITECTURE.md §5.
 *
 * Thứ gì muốn theme dùng được thì phải đăng ký vào container ở đây; theme không
 * import được module của app (§7.4).
 */
import { authMiddleware, defineBundle, guestMiddleware, PROVIDER_NAMES, ServiceProvider } from '@saolabs/client';

/**
 * Middleware phía client: server chấm route cần đăng nhập / chỉ dành cho khách bằng `meta.middleware` ('auth' | 'guest').
 * Phải đăng ký trong `register()` (trước khi router chạy lượt điều hướng đầu ở `boot()`), nếu không lượt đầu báo "Unknown client middleware".
 */
class ClientMiddlewareProvider extends ServiceProvider {
    readonly name = 'app.middleware';
    readonly dependsOn = [PROVIDER_NAMES.ROUTER];

    register(): void {
        this.app.get<any>('Router').useMiddleware({
            aliases: {
                auth: authMiddleware({ redirect: '/dang-nhap' }),
                guest: guestMiddleware({ redirect: '/' }),
            },
        });
    }
}

export default defineBundle({
    name: 'app',
    providers: [ClientMiddlewareProvider],
    services: {},
    helpers: {},
});
