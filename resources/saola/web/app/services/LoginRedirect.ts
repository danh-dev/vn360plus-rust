/**
 * Khách bấm link tới trang cần đăng nhập: client chỉ nhận 401 và để trang trắng.
 * Tải lại thẳng URL đang tới để server chuyển sang đăng nhập (và nhớ trang cần quay lại).
 */
export function loginRedirect(targetUrl: () => string, go = (url: string) => location.assign(url)) {
    return {
        response<T extends { statusCode?: number; data?: any }>(response: T): T {
            // Đúng thông báo của middleware session.auth, không bắt các 401 khác.
            if (response.statusCode === 401 && response.data?.message === 'Authentication required.') {
                go(targetUrl());
            }
            return response;
        },
    };
}
