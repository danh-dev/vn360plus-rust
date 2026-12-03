import { Application, View, ViewController, app, auth } from '@saolabs/client';

export function defineSaolaView(
    viewPath: string,
    renderContent: (ctx: any, parentElement: any, data: Record<string, any>) => any[],
) {
    class GeneratedController extends ViewController {
        constructor(view: View) {
            super(view, viewPath, 'view');
        }
    }

    class GeneratedView extends View {
        constructor(data: Record<string, any> = {}) {
            super(viewPath, 'view', GeneratedController);
            const container = app('App') as Application;
            const viewId = data.__SSR_VIEW_ID__ || container.View.generateViewId();

            this.__ctrl__.setUserDefinedConfig({});
            this.__ctrl__.setup({
                superView: null,
                subscribe: true,
                fetch: null,
                data,
                viewId,
                path: viewPath,
                scripts: [],
                styles: [],
                resources: [],
                render: function (this: any) {
                    return this.wrapper((parentElement: any) => renderContent(this, parentElement, data));
                },
            });
        }
    }

    return (data: Record<string, any> = {}): View => new GeneratedView(data);
}

export function navLink(
    ctx: any,
    id: string,
    parent: any,
    href: string,
    label: string,
    extraClass = '',
) {
    return ctx.html(
        id,
        'a',
        parent,
        {
            attrs: {
                href: { type: 'static', value: href },
                'data-nav-link': { type: 'static', value: 'true' },
            },
            classes: [
                {
                    type: 'static',
                    value: `text-sm font-medium text-slate-700 hover:text-purple-700 ${extraClass}`.trim(),
                },
            ],
        },
        () => [ctx.text(label)],
    );
}

export function renderPlatformShell(
    ctx: any,
    parentElement: any,
    data: Record<string, any>,
    bodyBuilder: (mainEl: any) => any[],
    mainClass = 'mx-auto max-w-5xl px-4 py-8',
) {
    const currentUser = typeof auth === 'function' ? auth().user() : null;
    const username = currentUser && typeof currentUser === 'object' ? (currentUser as any).username : null;
    const csrfToken = data.csrf_token ? String(data.csrf_token) : '';

    return [
        ctx.html(
            'y360-shell',
            'div',
            parentElement,
            { classes: [{ type: 'static', value: 'y360-shell flex min-h-screen flex-col' }] },
            (shellEl: any) => [
                ctx.html(
                    'platform-header',
                    'header',
                    shellEl,
                    {
                        classes: [
                            {
                                type: 'static',
                                value: 'platform-shell platform-protected-island border-b border-purple-200 bg-white/95 backdrop-blur',
                            },
                        ],
                    },
                    (headerEl: any) => [
                        ctx.html(
                            'header-inner',
                            'div',
                            headerEl,
                            {
                                classes: [
                                    {
                                        type: 'static',
                                        value: 'mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-3',
                                    },
                                ],
                            },
                            (innerEl: any) => [
                                ctx.html(
                                    'brand-group',
                                    'div',
                                    innerEl,
                                    { classes: [{ type: 'static', value: 'flex items-center gap-5' }] },
                                    (brandEl: any) => [
                                        ctx.html(
                                            'brand-link',
                                            'a',
                                            brandEl,
                                            {
                                                attrs: { href: { type: 'static', value: '/' } },
                                                classes: [
                                                    {
                                                        type: 'static',
                                                        value: 'text-lg font-bold tracking-tight text-purple-700',
                                                    },
                                                ],
                                            },
                                            () => [ctx.text('VN360° Plus')],
                                        ),
                                        navLink(ctx, 'nav-cong-dong', brandEl, '/cong-dong', 'Cộng đồng'),
                                        navLink(ctx, 'nav-nhom', brandEl, '/nhom', 'Nhóm sở thích'),
                                        navLink(ctx, 'nav-danh-gia', brandEl, '/danh-gia', 'Đánh giá'),
                                        navLink(ctx, 'nav-tim-kiem', brandEl, '/tim-kiem', 'Tìm kiếm'),
                                    ],
                                ),
                                ctx.html(
                                    'auth-links',
                                    'div',
                                    innerEl,
                                    { classes: [{ type: 'static', value: 'flex items-center gap-3' }] },
                                    (authEl: any) =>
                                        username
                                            ? [
                                                  navLink(
                                                      ctx,
                                                      'nav-my-portal',
                                                      authEl,
                                                      `/${username}`,
                                                      `@${username}`,
                                                      'text-purple-700',
                                                  ),
                                                  navLink(ctx, 'nav-compose', authEl, '/viet-bai', 'Viết bài'),
                                                  navLink(ctx, 'nav-friends', authEl, '/ban-be', 'Bạn bè'),
                                                  navLink(ctx, 'nav-settings', authEl, '/cai-dat', 'Cài đặt'),
                                                  navLink(ctx, 'nav-blog-settings', authEl, '/cai-dat-blog', 'Blog'),
                                                  ctx.html(
                                                      'nav-logout-form',
                                                      'form',
                                                      authEl,
                                                      {
                                                          attrs: {
                                                              action: { type: 'static', value: '/dang-xuat' },
                                                              method: { type: 'static', value: 'POST' },
                                                          },
                                                          classes: [{ type: 'static', value: 'inline' }],
                                                      },
                                                      (fEl: any) => [
                                                          ...(csrfToken
                                                              ? [
                                                                    ctx.html(
                                                                        'nav-logout-csrf',
                                                                        'input',
                                                                        fEl,
                                                                        {
                                                                            attrs: {
                                                                                type: { type: 'static', value: 'hidden' },
                                                                                name: { type: 'static', value: '_token' },
                                                                                value: { type: 'static', value: csrfToken },
                                                                            },
                                                                        },
                                                                        () => [],
                                                                    ),
                                                                ]
                                                              : []),
                                                          ctx.html(
                                                              'nav-logout-btn',
                                                              'button',
                                                              fEl,
                                                              {
                                                                  attrs: { type: { type: 'static', value: 'submit' } },
                                                                  classes: [
                                                                      {
                                                                          type: 'static',
                                                                          value: 'text-xs font-medium text-slate-500 hover:text-rose-600',
                                                                      },
                                                                  ],
                                                              },
                                                              () => [ctx.text('Thoát')],
                                                          ),
                                                      ],
                                                  ),
                                              ]
                                            : [
                                                  navLink(ctx, 'nav-login', authEl, '/dang-nhap', 'Đăng nhập'),
                                                  ctx.html(
                                                      'nav-register',
                                                      'a',
                                                      authEl,
                                                      {
                                                          attrs: { href: { type: 'static', value: '/dang-ky' } },
                                                          classes: [
                                                              {
                                                                  type: 'static',
                                                                  value: 'rounded-md bg-purple-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-purple-800',
                                                              },
                                                          ],
                                                      },
                                                      () => [ctx.text('Đăng ký')],
                                                  ),
                                              ],
                                ),
                            ],
                        ),
                    ],
                ),
                ctx.html(
                    'y360-main',
                    'main',
                    shellEl,
                    { classes: [{ type: 'static', value: `y360-main flex-1 ${mainClass}`.trim() }] },
                    bodyBuilder,
                ),
                ctx.html(
                    'platform-footer',
                    'footer',
                    shellEl,
                    {
                        classes: [
                            {
                                type: 'static',
                                value: 'platform-protected-island border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500',
                            },
                        ],
                    },
                    () => [ctx.text('VN360° Plus — Saola SPA Runtime trên Laravel Rust')],
                ),
            ],
        ),
    ];
}
