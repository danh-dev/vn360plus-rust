import { defineSaolaView, renderPlatformShell } from './layout.js';

function renderField(
    ctx: any,
    id: string,
    parent: any,
    label: string,
    name: string,
    type = 'text',
    defaultValue = '',
    required = true,
) {
    return ctx.html(
        id,
        'label',
        parent,
        { classes: [{ type: 'static', value: 'block space-y-1' }] },
        (labelEl: any) => [
            ctx.html(`${id}-lbl`, 'span', labelEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [
                ctx.text(label),
            ]),
            ctx.html(
                `${id}-inp`,
                'input',
                labelEl,
                {
                    attrs: {
                        type: { type: 'static', value: type },
                        name: { type: 'static', value: name },
                        value: { type: 'static', value: defaultValue },
                        ...(required ? { required: { type: 'static', value: 'true' } } : {}),
                    },
                    classes: [
                        {
                            type: 'static',
                            value: 'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900',
                        },
                    ],
                },
                () => [],
            ),
        ],
    );
}

function renderStatusBox(ctx: any, id: string, parent: any, text: unknown, tone: 'info' | 'error') {
    if (!text) return [];
    const classes =
        tone === 'error'
            ? 'rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-800'
            : 'rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800';
    return [ctx.html(id, 'div', parent, { classes: [{ type: 'static', value: classes }] }, () => [ctx.text(String(text))])];
}

export const WebPagesAuthLogin = defineSaolaView('web.pages.auth.login', (ctx, parentElement, data) =>
    renderPlatformShell(
        ctx,
        parentElement,
        data,
        (mainEl) => [
            ctx.html(
                'login-card',
                'div',
                mainEl,
                { classes: [{ type: 'static', value: 'mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xs' }] },
                (cardEl: any) => [
                    ctx.html('login-title', 'h1', cardEl, { classes: [{ type: 'static', value: 'text-xl font-semibold text-slate-900' }] }, () => [
                        ctx.text('Đăng nhập VN360° Plus'),
                    ]),
                    ...renderStatusBox(ctx, 'login-status', cardEl, data.status, 'info'),
                    ...renderStatusBox(ctx, 'login-error', cardEl, data.google_error, 'error'),
                    ctx.html(
                        'login-form',
                        'form',
                        cardEl,
                        {
                            attrs: { action: { type: 'static', value: '/dang-nhap' }, method: { type: 'static', value: 'POST' } },
                            classes: [{ type: 'static', value: 'mt-4 space-y-4' }],
                        },
                        (formEl: any) => [
                            ctx.html('login-csrf', 'input', formEl, {
                                attrs: {
                                    type: { type: 'static', value: 'hidden' },
                                    name: { type: 'static', value: '_token' },
                                    value: { type: 'static', value: String(data.csrf_token || '') },
                                },
                            }, () => []),
                            renderField(ctx, 'login-id', formEl, 'Tên đăng nhập hoặc Email', 'login', 'text'),
                            renderField(ctx, 'login-pw', formEl, 'Mật khẩu', 'password', 'password'),
                            ctx.html(
                                'login-submit',
                                'button',
                                formEl,
                                {
                                    attrs: { type: { type: 'static', value: 'submit' } },
                                    classes: [{ type: 'static', value: 'w-full rounded-md bg-purple-700 px-4 py-2 text-sm font-medium text-white hover:bg-purple-800' }],
                                },
                                () => [ctx.text('Đăng nhập')],
                            ),
                        ],
                    ),
                    ...(data.google_login
                        ? [
                              ctx.html(
                                  'google-btn',
                                  'a',
                                  cardEl,
                                  {
                                      attrs: { href: { type: 'static', value: '/auth/google' } },
                                      classes: [{ type: 'static', value: 'mt-3 block w-full rounded-md border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 hover:bg-slate-50' }],
                                  },
                                  () => [ctx.text('Tiếp tục với Google')],
                              ),
                          ]
                        : []),
                ],
            ),
        ],
    ),
);

export const WebPagesAuthRegister = defineSaolaView('web.pages.auth.register', (ctx, parentElement, data) =>
    renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html(
            'reg-card',
            'div',
            mainEl,
            { classes: [{ type: 'static', value: 'mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xs' }] },
            (cardEl: any) => [
                ctx.html('reg-title', 'h1', cardEl, { classes: [{ type: 'static', value: 'text-xl font-semibold text-slate-900' }] }, () => [
                    ctx.text('Đăng ký tài khoản'),
                ]),
                ctx.html(
                    'reg-form',
                    'form',
                    cardEl,
                    {
                        attrs: { action: { type: 'static', value: '/dang-ky' }, method: { type: 'static', value: 'POST' } },
                        classes: [{ type: 'static', value: 'mt-4 space-y-4' }],
                    },
                    (formEl: any) => [
                        ctx.html('reg-csrf', 'input', formEl, {
                            attrs: {
                                type: { type: 'static', value: 'hidden' },
                                name: { type: 'static', value: '_token' },
                                value: { type: 'static', value: String(data.csrf_token || '') },
                            },
                        }, () => []),
                        renderField(ctx, 'reg-user', formEl, 'Tên đăng nhập (URL blog)', 'username', 'text'),
                        renderField(ctx, 'reg-email', formEl, 'Email', 'email', 'email'),
                        renderField(ctx, 'reg-display', formEl, 'Tên hiển thị', 'display_name', 'text', '', false),
                        renderField(ctx, 'reg-pw', formEl, 'Mật khẩu', 'password', 'password'),
                        ctx.html(
                            'reg-submit',
                            'button',
                            formEl,
                            {
                                attrs: { type: { type: 'static', value: 'submit' } },
                                classes: [{ type: 'static', value: 'w-full rounded-md bg-purple-700 px-4 py-2 text-sm font-medium text-white hover:bg-purple-800' }],
                            },
                            () => [ctx.text('Tạo tài khoản')],
                        ),
                    ],
                ),
            ],
        ),
    ]),
);

export const WebPagesAuthGoogle = defineSaolaView('web.pages.auth.google', (ctx, parentElement, data) =>
    renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html(
            'google-card',
            'div',
            mainEl,
            { classes: [{ type: 'static', value: 'mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xs' }] },
            (cardEl: any) => [
                ctx.html('google-title', 'h1', cardEl, { classes: [{ type: 'static', value: 'text-xl font-semibold text-slate-900' }] }, () => [
                    ctx.text('Hoàn tất đăng ký bằng Google'),
                ]),
                ctx.html('google-email', 'p', cardEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-600' }] }, () => [
                    ctx.text(`Email: ${String(data.email || '')}`),
                ]),
                ctx.html(
                    'google-form',
                    'form',
                    cardEl,
                    {
                        attrs: { action: { type: 'static', value: '/dang-ky-google' }, method: { type: 'static', value: 'POST' } },
                        classes: [{ type: 'static', value: 'mt-4 space-y-4' }],
                    },
                    (formEl: any) => [
                        ctx.html('google-csrf', 'input', formEl, {
                            attrs: {
                                type: { type: 'static', value: 'hidden' },
                                name: { type: 'static', value: '_token' },
                                value: { type: 'static', value: String(data.csrf_token || '') },
                            },
                        }, () => []),
                        renderField(ctx, 'g-user', formEl, 'Tên đăng nhập', 'username', 'text', String(data.suggested_username || '')),
                        renderField(ctx, 'g-display', formEl, 'Tên hiển thị', 'display_name', 'text', String(data.display_name || ''), false),
                        renderField(ctx, 'g-pw', formEl, 'Mật khẩu bảo vệ tài khoản', 'password', 'password'),
                        ctx.html(
                            'g-submit',
                            'button',
                            formEl,
                            {
                                attrs: { type: { type: 'static', value: 'submit' } },
                                classes: [{ type: 'static', value: 'w-full rounded-md bg-purple-700 px-4 py-2 text-sm font-medium text-white hover:bg-purple-800' }],
                            },
                            () => [ctx.text('Hoàn tất đăng ký')],
                        ),
                    ],
                ),
            ],
        ),
    ]),
);
