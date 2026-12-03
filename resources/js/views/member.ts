import { defineSaolaView, renderPlatformShell } from './layout.js';

export const WebPagesSettingsAccount = defineSaolaView(
    'web.pages.settings.account',
    (ctx, parentElement, data) => {
        const myProfile: Record<string, any> = data.profile || {};
        const pub: Record<string, any> = myProfile.profile || {};

        return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
            ctx.html(
                'acc-card',
                'div',
                mainEl,
                { classes: [{ type: 'static', value: 'mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6' }] },
                (cardEl: any) => [
                    ctx.html('acc-h1', 'h1', cardEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
                        ctx.text('Cài đặt tài khoản & Hồ sơ'),
                    ]),
                    ctx.html('acc-email', 'p', cardEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-600' }] }, () => [
                        ctx.text(`@${String(pub.username || '')} · ${String(myProfile.email || '')}`),
                    ]),
                    ...(data.status
                        ? [
                              ctx.html('acc-ok', 'div', cardEl, { classes: [{ type: 'static', value: 'mt-3 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800' }] }, () => [
                                  ctx.text(String(data.status)),
                              ]),
                          ]
                        : []),
                    ctx.html(
                        'acc-form',
                        'form',
                        cardEl,
                        {
                            attrs: { action: { type: 'static', value: '/cai-dat' }, method: { type: 'static', value: 'POST' } },
                            classes: [{ type: 'static', value: 'mt-5 space-y-4' }],
                        },
                        (formEl: any) => [
                            ctx.html('acc-csrf', 'input', formEl, {
                                attrs: {
                                    type: { type: 'static', value: 'hidden' },
                                    name: { type: 'static', value: '_token' },
                                    value: { type: 'static', value: String(data.csrf_token || '') },
                                },
                            }, () => []),
                            ctx.html('acc-dn-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                                ctx.html('adn-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Tên hiển thị')]),
                                ctx.html('adn-i', 'input', lEl, {
                                    attrs: { type: { type: 'static', value: 'text' }, name: { type: 'static', value: 'display_name' }, value: { type: 'static', value: String(pub.display_name || '') } },
                                    classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm' }],
                                }, () => []),
                            ]),
                            ctx.html('acc-tag-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                                ctx.html('atag-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Câu giới thiệu ngắn (tagline)')]),
                                ctx.html('atag-i', 'input', lEl, {
                                    attrs: { type: { type: 'static', value: 'text' }, name: { type: 'static', value: 'tagline' }, value: { type: 'static', value: String(pub.tagline || '') } },
                                    classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm' }],
                                }, () => []),
                            ]),
                            ctx.html('acc-loc-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                                ctx.html('aloc-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Nơi ở')]),
                                ctx.html('aloc-i', 'input', lEl, {
                                    attrs: { type: { type: 'static', value: 'text' }, name: { type: 'static', value: 'location' }, value: { type: 'static', value: String(pub.location || '') } },
                                    classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm' }],
                                }, () => []),
                            ]),
                            ctx.html('acc-about-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                                ctx.html('aab-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Giới thiệu bản thân')]),
                                ctx.html('aab-t', 'textarea', lEl, {
                                    attrs: { name: { type: 'static', value: 'about' }, rows: { type: 'static', value: '4' } },
                                    classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm' }],
                                }, () => [ctx.text(String(pub.about || ''))]),
                            ]),
                            ctx.html('acc-btn', 'button', formEl, {
                                attrs: { type: { type: 'static', value: 'submit' } },
                                classes: [{ type: 'static', value: 'rounded-md bg-purple-700 px-5 py-2 text-sm font-medium text-white hover:bg-purple-800' }],
                            }, () => [ctx.text('Lưu hồ sơ')]),
                        ],
                    ),
                ],
            ),
        ]);
    },
);

export const WebPagesFriendsIndex = defineSaolaView(
    'web.pages.friends.index',
    (ctx, parentElement, data) => {
        const overview: Record<string, any> = data.overview || {};
        const friends: any[] = Array.isArray(overview.friends) ? overview.friends : [];
        const incoming: any[] = Array.isArray(overview.incoming_requests) ? overview.incoming_requests : [];
        const blocked: any[] = Array.isArray(overview.blocked) ? overview.blocked : [];

        return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
            ctx.html('fr-h1', 'h1', mainEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
                ctx.text(`Bạn bè (${friends.length})`),
            ]),
            ...(incoming.length > 0
                ? [
                      ctx.html('fr-inc', 'section', mainEl, { classes: [{ type: 'static', value: 'mt-5 rounded-lg border border-amber-200 bg-amber-50 p-4' }] }, (sEl: any) => [
                          ctx.html('fr-inc-hd', 'h2', sEl, { classes: [{ type: 'static', value: 'text-sm font-semibold text-amber-950' }] }, () => [
                              ctx.text(`Lời mời kết bạn (${incoming.length})`),
                          ]),
                          ctx.html('fr-inc-list', 'ul', sEl, { classes: [{ type: 'static', value: 'mt-2 space-y-1 text-sm' }] }, (ulEl: any) =>
                              incoming.map((req, idx) =>
                                  ctx.html(`fr-req-${idx}`, 'li', ulEl, {}, () => [
                                      ctx.text(String(req.member?.display_name || req.member?.username || '')),
                                  ]),
                              ),
                          ),
                      ]),
                  ]
                : []),
            friends.length === 0
                ? ctx.html('fr-empty', 'p', mainEl, { classes: [{ type: 'static', value: 'mt-5 text-sm text-slate-500' }] }, () => [
                      ctx.text('Chưa có bạn bè nào.'),
                  ])
                : ctx.html('fr-grid', 'div', mainEl, { classes: [{ type: 'static', value: 'mt-5 grid gap-3 sm:grid-cols-2' }] }, (gEl: any) =>
                      friends.map((f, idx) =>
                          ctx.html(`fr-card-${idx}`, 'div', gEl, { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] }, (cEl: any) => [
                              ctx.html(
                                  `fr-link-${idx}`,
                                  'a',
                                  cEl,
                                  { attrs: { href: { type: 'static', value: `/${String(f.member?.username || '')}` } }, classes: [{ type: 'static', value: 'font-semibold text-purple-700 hover:underline' }] },
                                  () => [ctx.text(String(f.member?.display_name || f.member?.username || ''))],
                              ),
                              ctx.html(`fr-meta-${idx}`, 'p', cEl, { classes: [{ type: 'static', value: 'mt-1 text-xs text-slate-500' }] }, () => [
                                  ctx.text(`${f.online ? '🟢 Đang trực tuyến' : '⚪ Ngoại tuyến'}${f.circle ? ` · Nhóm: ${String(f.circle)}` : ''}`),
                              ]),
                          ]),
                      ),
                  ),
            ...(blocked.length > 0
                ? [
                      ctx.html('fr-blk', 'p', mainEl, { classes: [{ type: 'static', value: 'mt-6 text-xs text-slate-500' }] }, () => [
                          ctx.text(`Đang chặn: ${blocked.length} tài khoản.`),
                      ]),
                  ]
                : []),
        ]);
    },
);
