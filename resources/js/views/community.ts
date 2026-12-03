import { defineSaolaView, renderPlatformShell } from './layout.js';

export const WebPagesCommunitySearch = defineSaolaView('web.pages.community.search', (ctx, parentElement, data) => {
    const q = String(data.query || '');
    const searchType = String(data.search_type || 'post');
    const results: any[] = Array.isArray(data.results) ? data.results : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html('search-h1', 'h1', mainEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
            ctx.text('Tìm kiếm cộng đồng'),
        ]),
        ctx.html(
            'search-form',
            'form',
            mainEl,
            {
                attrs: { action: { type: 'static', value: '/tim-kiem' }, method: { type: 'static', value: 'GET' } },
                classes: [{ type: 'static', value: 'mt-4 flex flex-wrap gap-2' }],
            },
            (formEl: any) => [
                ctx.html('search-q', 'input', formEl, {
                    attrs: { type: { type: 'static', value: 'text' }, name: { type: 'static', value: 'q' }, value: { type: 'static', value: q } },
                    classes: [{ type: 'static', value: 'min-w-[220px] flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm' }],
                }, () => []),
                ctx.html('search-type', 'input', formEl, {
                    attrs: { type: { type: 'static', value: 'hidden' }, name: { type: 'static', value: 'type' }, value: { type: 'static', value: searchType } },
                }, () => []),
                ctx.html(
                    'search-btn',
                    'button',
                    formEl,
                    {
                        attrs: { type: { type: 'static', value: 'submit' } },
                        classes: [{ type: 'static', value: 'rounded-md bg-purple-700 px-4 py-2 text-sm font-medium text-white' }],
                    },
                    () => [ctx.text('Tìm')],
                ),
            ],
        ),
        results.length === 0
            ? ctx.html('search-empty', 'p', mainEl, { classes: [{ type: 'static', value: 'mt-6 text-sm text-slate-500' }] }, () => [
                  ctx.text(q ? 'Không tìm thấy kết quả phù hợp.' : 'Nhập từ khóa để bắt đầu tìm kiếm.'),
              ])
            : ctx.html('search-list', 'ul', mainEl, { classes: [{ type: 'static', value: 'mt-6 space-y-3' }] }, (ulEl: any) =>
                  results.map((item, idx) =>
                      ctx.html(`search-item-${idx}`, 'li', ulEl, { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] }, (liEl: any) => [
                          ctx.html(
                              `search-link-${idx}`,
                              'a',
                              liEl,
                              { attrs: { href: { type: 'static', value: String(item.url || '#') } }, classes: [{ type: 'static', value: 'font-semibold text-sky-700 hover:underline' }] },
                              () => [ctx.text(String(item.title || ''))],
                          ),
                          ...(item.subtitle
                              ? [
                                    ctx.html(`search-sub-${idx}`, 'p', liEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-600' }] }, () => [
                                        ctx.text(String(item.subtitle)),
                                    ]),
                                ]
                              : []),
                      ]),
                  ),
              ),
    ]);
});

export const WebPagesGroupsIndex = defineSaolaView('web.pages.groups.index', (ctx, parentElement, data) => {
    const groups: any[] = Array.isArray(data.groups) ? data.groups : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html('groups-h1', 'h1', mainEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
            ctx.text('Nhóm sở thích'),
        ]),
        groups.length === 0
            ? ctx.html('groups-empty', 'p', mainEl, { classes: [{ type: 'static', value: 'mt-6 text-sm text-slate-500' }] }, () => [
                  ctx.text('Chưa có nhóm sở thích nào.'),
              ])
            : ctx.html('groups-list', 'div', mainEl, { classes: [{ type: 'static', value: 'mt-6 grid gap-4 md:grid-cols-2' }] }, (gridEl: any) =>
                  groups.map((g, idx) =>
                      ctx.html(`group-card-${idx}`, 'div', gridEl, { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] }, (cardEl: any) => [
                          ctx.html(
                              `group-link-${idx}`,
                              'a',
                              cardEl,
                              { attrs: { href: { type: 'static', value: String(g.url || '#') } }, classes: [{ type: 'static', value: 'text-lg font-semibold text-purple-700 hover:underline' }] },
                              () => [ctx.text(String(g.name || ''))],
                          ),
                          ctx.html(`group-desc-${idx}`, 'p', cardEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-600' }] }, () => [
                              ctx.text(String(g.description || '')),
                          ]),
                          ctx.html(`group-meta-${idx}`, 'p', cardEl, { classes: [{ type: 'static', value: 'mt-2 text-xs text-slate-500' }] }, () => [
                              ctx.text(`${g.member_count ?? 0} thành viên · ${g.topic_count ?? 0} chủ đề`),
                          ]),
                      ]),
                  ),
              ),
    ]);
});

export const WebPagesGroupsShow = defineSaolaView('web.pages.groups.show', (ctx, parentElement, data) => {
    const group: Record<string, any> = data.group || {};
    const topics: any[] = Array.isArray(data.topics) ? data.topics : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html('gshow-h1', 'h1', mainEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
            ctx.text(String(group.name || 'Nhóm')),
        ]),
        ctx.html('gshow-desc', 'p', mainEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-600' }] }, () => [
            ctx.text(String(group.description || '')),
        ]),
        ctx.html('gshow-topics', 'ul', mainEl, { classes: [{ type: 'static', value: 'mt-6 space-y-3' }] }, (ulEl: any) =>
            topics.map((topic, idx) =>
                ctx.html(`topic-card-${idx}`, 'li', ulEl, { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] }, (liEl: any) => [
                    ctx.html(
                        `topic-link-${idx}`,
                        'a',
                        liEl,
                        { attrs: { href: { type: 'static', value: String(topic.url || '#') } }, classes: [{ type: 'static', value: 'font-semibold text-sky-700 hover:underline' }] },
                        () => [ctx.text(String(topic.title || ''))],
                    ),
                    ctx.html(`topic-meta-${idx}`, 'p', liEl, { classes: [{ type: 'static', value: 'mt-1 text-xs text-slate-500' }] }, () => [
                        ctx.text(`${String(topic.author?.display_name || topic.author?.username || '')} · ${topic.reply_count ?? 0} trả lời`),
                    ]),
                ]),
            ),
        ),
    ]);
});

export const WebPagesGroupsTopic = defineSaolaView('web.pages.groups.topic', (ctx, parentElement, data) => {
    const group: Record<string, any> = data.group || {};
    const topic: Record<string, any> = data.topic || {};
    const replies: any[] = Array.isArray(data.replies) ? data.replies : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html(
            'topic-back',
            'a',
            mainEl,
            { attrs: { href: { type: 'static', value: String(group.url || '/nhom') } }, classes: [{ type: 'static', value: 'text-sm text-purple-700 hover:underline' }] },
            () => [ctx.text(`← ${String(group.name || 'Nhóm')}`)],
        ),
        ctx.html('topic-box', 'article', mainEl, { classes: [{ type: 'static', value: 'mt-3 rounded-xl border border-slate-200 bg-white p-6' }] }, (artEl: any) => [
            ctx.html('topic-h1', 'h1', artEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
                ctx.text(String(topic.title || '')),
            ]),
            ctx.html('topic-body', 'p', artEl, { classes: [{ type: 'static', value: 'mt-3 whitespace-pre-wrap text-sm text-slate-800' }] }, () => [
                ctx.text(String(data.body || '')),
            ]),
        ]),
        ctx.html('replies-list', 'ul', mainEl, { classes: [{ type: 'static', value: 'mt-6 space-y-3' }] }, (ulEl: any) =>
            replies.map((reply, idx) =>
                ctx.html(`reply-${idx}`, 'li', ulEl, { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] }, (liEl: any) => [
                    ctx.html(`reply-author-${idx}`, 'p', liEl, { classes: [{ type: 'static', value: 'text-xs font-semibold text-slate-700' }] }, () => [
                        ctx.text(String(reply.author?.display_name || reply.author?.username || '')),
                    ]),
                    ctx.html(`reply-body-${idx}`, 'p', liEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-800' }] }, () => [
                        ctx.text(String(reply.body || '')),
                    ]),
                ]),
            ),
        ),
    ]);
});

export const WebPagesReviewsIndex = defineSaolaView('web.pages.reviews.index', (ctx, parentElement, data) => {
    const kinds: any[] = Array.isArray(data.kinds) ? data.kinds : [];
    const reviews: any[] = Array.isArray(data.reviews) ? data.reviews : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html('reviews-h1', 'h1', mainEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
            ctx.text('Đánh giá cộng đồng'),
        ]),
        ctx.html('reviews-kinds', 'div', mainEl, { classes: [{ type: 'static', value: 'mt-4 flex flex-wrap gap-2' }] }, (kindsEl: any) =>
            kinds.map((k, idx) =>
                ctx.html(
                    `kind-pill-${idx}`,
                    'a',
                    kindsEl,
                    { attrs: { href: { type: 'static', value: String(k.url || '#') } }, classes: [{ type: 'static', value: 'rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:border-purple-400' }] },
                    () => [ctx.text(String(k.label || ''))],
                ),
            ),
        ),
        ctx.html('reviews-list', 'ul', mainEl, { classes: [{ type: 'static', value: 'mt-6 space-y-4' }] }, (ulEl: any) =>
            reviews.map((rev, idx) =>
                ctx.html(`rev-${idx}`, 'li', ulEl, { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] }, (liEl: any) => [
                    ctx.html(`rev-title-${idx}`, 'h2', liEl, { classes: [{ type: 'static', value: 'font-semibold text-slate-900' }] }, () => [
                        ctx.text(`${String(rev.title || '')} — ${String(rev.stars || '')}`),
                    ]),
                    ctx.html(`rev-body-${idx}`, 'p', liEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-700' }] }, () => [
                        ctx.text(String(rev.body || '')),
                    ]),
                ]),
            ),
        ),
    ]);
});
