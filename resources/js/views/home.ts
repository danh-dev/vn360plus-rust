import { defineSaolaView, renderPlatformShell } from './layout.js';

function renderSectionHeader(ctx: any, id: string, parent: any, title: string, moreHref?: string) {
    return ctx.html(
        id,
        'div',
        parent,
        { classes: [{ type: 'static', value: 'mb-3 flex items-center justify-between' }] },
        (headEl: any) => [
            ctx.html(
                `${id}-title`,
                'h2',
                headEl,
                { classes: [{ type: 'static', value: 'text-lg font-semibold text-slate-900' }] },
                () => [ctx.text(title)],
            ),
            ...(moreHref
                ? [
                      ctx.html(
                          `${id}-more`,
                          'a',
                          headEl,
                          {
                              attrs: { href: { type: 'static', value: moreHref } },
                              classes: [{ type: 'static', value: 'text-sm text-purple-700 hover:underline' }],
                          },
                          () => [ctx.text('Xem thêm →')],
                      ),
                  ]
                : []),
        ],
    );
}

const WebPagesHome = defineSaolaView('web.pages.home', (ctx, parentElement, data) => {
    const appName = String(data.app_name || 'VN360Plus');
    const laravelVersion = String(data.laravel_version || '');
    const community: Record<string, any> = data.community || {};
    const notices: any[] = Array.isArray(community.notices) ? community.notices : [];
    const dailyBlogs: any[] = Array.isArray(community.daily_blogs) ? community.daily_blogs : [];
    const hotTopics: any[] = Array.isArray(community.hot_topics) ? community.hot_topics : [];
    const featured: any[] = Array.isArray(community.featured_bloggers) ? community.featured_bloggers : [];
    const latestPosts: any[] = Array.isArray(community.latest_posts) ? community.latest_posts : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html(
            'home-hero',
            'section',
            mainEl,
            { classes: [{ type: 'static', value: 'rounded-xl border border-purple-200 bg-gradient-to-r from-purple-50 to-white p-6' }] },
            (heroEl: any) => [
                ctx.html(
                    'home-title',
                    'h1',
                    heroEl,
                    { classes: [{ type: 'static', value: 'text-2xl font-bold tracking-tight text-slate-900' }] },
                    () => [ctx.text(appName)],
                ),
                ctx.html(
                    'home-subtitle',
                    'p',
                    heroEl,
                    { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-600' }] },
                    () => [
                        ctx.text(
                            laravelVersion
                                ? `Cộng đồng blog VN360° Plus — Saola SPA trên Laravel Rust ${laravelVersion}.`
                                : 'Cộng đồng blog VN360° Plus — Saola SPA.',
                        ),
                    ],
                ),
                ctx.html(
                    'home-search-form',
                    'form',
                    heroEl,
                    {
                        attrs: {
                            action: { type: 'static', value: '/tim-kiem' },
                            method: { type: 'static', value: 'GET' },
                        },
                        classes: [{ type: 'static', value: 'mt-4 flex flex-wrap gap-2' }],
                    },
                    (formEl: any) => [
                        ctx.html(
                            'home-search-input',
                            'input',
                            formEl,
                            {
                                attrs: {
                                    type: { type: 'static', value: 'text' },
                                    name: { type: 'static', value: 'q' },
                                    placeholder: { type: 'static', value: 'Tìm bài viết, blog, hình ảnh, nickname...' },
                                },
                                classes: [
                                    {
                                        type: 'static',
                                        value: 'min-w-[240px] flex-1 rounded-md border border-slate-300 bg-white px-3 py-2 text-sm',
                                    },
                                ],
                            },
                            () => [],
                        ),
                        ctx.html(
                            'home-search-submit',
                            'button',
                            formEl,
                            {
                                attrs: { type: { type: 'static', value: 'submit' } },
                                classes: [
                                    {
                                        type: 'static',
                                        value: 'rounded-md bg-purple-700 px-4 py-2 text-sm font-medium text-white hover:bg-purple-800',
                                    },
                                ],
                            },
                            () => [ctx.text('Tìm kiếm')],
                        ),
                    ],
                ),
            ],
        ),
        ...(notices.length > 0
            ? [
                  ctx.html(
                      'home-notices',
                      'section',
                      mainEl,
                      { classes: [{ type: 'static', value: 'mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4' }] },
                      (secEl: any) => [
                          renderSectionHeader(ctx, 'notices-hd', secEl, 'Thông báo biên tập'),
                          ctx.html(
                              'notices-list',
                              'ul',
                              secEl,
                              { classes: [{ type: 'static', value: 'space-y-2' }] },
                              (ulEl: any) =>
                                  notices.map((n, idx) =>
                                      ctx.html(
                                          `notice-${idx}`,
                                          'li',
                                          ulEl,
                                          { classes: [{ type: 'static', value: 'text-sm text-amber-950' }] },
                                          (liEl: any) => [
                                              ctx.html(
                                                  `notice-title-${idx}`,
                                                  'strong',
                                                  liEl,
                                                  {},
                                                  () => [ctx.text(String(n.title || ''))],
                                              ),
                                              ...(n.body ? [ctx.text(` — ${String(n.body)}`)] : []),
                                          ],
                                      ),
                                  ),
                          ),
                      ],
                  ),
              ]
            : []),
        ctx.html(
            'home-grid',
            'div',
            mainEl,
            { classes: [{ type: 'static', value: 'mt-8 grid gap-6 md:grid-cols-3' }] },
            (gridEl: any) => [
                ctx.html(
                    'home-col-main',
                    'div',
                    gridEl,
                    { classes: [{ type: 'static', value: 'space-y-6 md:col-span-2' }] },
                    (colMain: any) => [
                        ctx.html(
                            'daily-section',
                            'section',
                            colMain,
                            { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-5' }] },
                            (secEl: any) => [
                                renderSectionHeader(ctx, 'daily-hd', secEl, 'Blog tiêu biểu trong ngày'),
                                dailyBlogs.length === 0
                                    ? ctx.html('daily-empty', 'p', secEl, { classes: [{ type: 'static', value: 'text-sm text-slate-500' }] }, () => [
                                          ctx.text('Chưa có bài viết nổi bật mới.'),
                                      ])
                                    : ctx.html(
                                          'daily-list',
                                          'div',
                                          secEl,
                                          { classes: [{ type: 'static', value: 'space-y-4' }] },
                                          (listEl: any) =>
                                              dailyBlogs.map((post, idx) =>
                                                  ctx.html(
                                                      `daily-card-${idx}`,
                                                      'article',
                                                      listEl,
                                                      { classes: [{ type: 'static', value: 'border-b border-slate-100 pb-3 last:border-b-0 last:pb-0' }] },
                                                      (artEl: any) => [
                                                          ctx.html(
                                                              `daily-link-${idx}`,
                                                              'a',
                                                              artEl,
                                                              {
                                                                  attrs: { href: { type: 'static', value: String(post.url || '#') } },
                                                                  classes: [{ type: 'static', value: 'font-semibold text-sky-700 hover:underline' }],
                                                              },
                                                              () => [ctx.text(String(post.title || ''))],
                                                          ),
                                                          ctx.html(
                                                              `daily-meta-${idx}`,
                                                              'p',
                                                              artEl,
                                                              { classes: [{ type: 'static', value: 'mt-0.5 text-xs text-slate-500' }] },
                                                              () => [ctx.text(`${String(post.author_name || '')} · ${post.comment_count || 0} bình luận`)],
                                                          ),
                                                      ],
                                                  ),
                                              ),
                                      ),
                            ],
                        ),
                        ctx.html(
                            'latest-section',
                            'section',
                            colMain,
                            { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-5' }] },
                            (secEl: any) => [
                                renderSectionHeader(ctx, 'latest-hd', secEl, 'Bài viết mới nhất'),
                                latestPosts.length === 0
                                    ? ctx.html('latest-empty', 'p', secEl, { classes: [{ type: 'static', value: 'text-sm text-slate-500' }] }, () => [
                                          ctx.text('Chưa có bài viết công khai.'),
                                      ])
                                    : ctx.html(
                                          'latest-list',
                                          'ul',
                                          secEl,
                                          { classes: [{ type: 'static', value: 'space-y-3' }] },
                                          (ulEl: any) =>
                                              latestPosts.map((post, idx) =>
                                                  ctx.html(
                                                      `latest-item-${idx}`,
                                                      'li',
                                                      ulEl,
                                                      { classes: [{ type: 'static', value: 'flex items-baseline justify-between gap-2 text-sm' }] },
                                                      (liEl: any) => [
                                                          ctx.html(
                                                              `latest-link-${idx}`,
                                                              'a',
                                                              liEl,
                                                              {
                                                                  attrs: { href: { type: 'static', value: String(post.url || '#') } },
                                                                  classes: [{ type: 'static', value: 'font-medium text-sky-700 hover:underline' }],
                                                              },
                                                              () => [ctx.text(String(post.title || ''))],
                                                          ),
                                                          ctx.html(
                                                              `latest-author-${idx}`,
                                                              'span',
                                                              liEl,
                                                              { classes: [{ type: 'static', value: 'shrink-0 text-xs text-slate-500' }] },
                                                              () => [ctx.text(String(post.author_name || ''))],
                                                          ),
                                                      ],
                                                  ),
                                              ),
                                      ),
                            ],
                        ),
                    ],
                ),
                ctx.html(
                    'home-col-side',
                    'aside',
                    gridEl,
                    { classes: [{ type: 'static', value: 'space-y-6' }] },
                    (sideEl: any) => [
                        ctx.html(
                            'featured-section',
                            'section',
                            sideEl,
                            { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] },
                            (secEl: any) => [
                                renderSectionHeader(ctx, 'featured-hd', secEl, 'Blogger nổi bật'),
                                featured.length === 0
                                    ? ctx.html('featured-empty', 'p', secEl, { classes: [{ type: 'static', value: 'text-sm text-slate-500' }] }, () => [
                                          ctx.text('Chưa có blogger nổi bật.'),
                                      ])
                                    : ctx.html(
                                          'featured-list',
                                          'ul',
                                          secEl,
                                          { classes: [{ type: 'static', value: 'space-y-2' }] },
                                          (ulEl: any) =>
                                              featured.map((person, idx) =>
                                                  ctx.html(
                                                      `featured-item-${idx}`,
                                                      'li',
                                                      ulEl,
                                                      { classes: [{ type: 'static', value: 'text-sm' }] },
                                                      (liEl: any) => [
                                                          ctx.html(
                                                              `featured-link-${idx}`,
                                                              'a',
                                                              liEl,
                                                              {
                                                                  attrs: { href: { type: 'static', value: String(person.url || '/') } },
                                                                  classes: [{ type: 'static', value: 'font-medium text-purple-700 hover:underline' }],
                                                              },
                                                              () => [ctx.text(String(person.title || ''))],
                                                          ),
                                                          ctx.html(
                                                              `featured-sub-${idx}`,
                                                              'p',
                                                              liEl,
                                                              { classes: [{ type: 'static', value: 'text-xs text-slate-500' }] },
                                                              () => [ctx.text(String(person.subtitle || ''))],
                                                          ),
                                                      ],
                                                  ),
                                              ),
                                      ),
                            ],
                        ),
                        ctx.html(
                            'hot-section',
                            'section',
                            sideEl,
                            { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] },
                            (secEl: any) => [
                                renderSectionHeader(ctx, 'hot-hd', secEl, 'Chủ đề nóng'),
                                hotTopics.length === 0
                                    ? ctx.html('hot-empty', 'p', secEl, { classes: [{ type: 'static', value: 'text-sm text-slate-500' }] }, () => [
                                          ctx.text('Chưa có chủ đề nổi bật.'),
                                      ])
                                    : ctx.html(
                                          'hot-list',
                                          'div',
                                          secEl,
                                          { classes: [{ type: 'static', value: 'space-y-3' }] },
                                          (divEl: any) =>
                                              hotTopics.map((topic, idx) =>
                                                  ctx.html(
                                                      `hot-item-${idx}`,
                                                      'div',
                                                      divEl,
                                                      { classes: [{ type: 'static', value: 'text-sm' }] },
                                                      (tEl: any) => [
                                                          ctx.html(
                                                              `hot-name-${idx}`,
                                                              'p',
                                                              tEl,
                                                              { classes: [{ type: 'static', value: 'font-semibold text-slate-800' }] },
                                                              () => [ctx.text(`#${String(topic.name || '')} (${topic.count || 0})`)],
                                                          ),
                                                      ],
                                                  ),
                                              ),
                                      ),
                            ],
                        ),
                    ],
                ),
            ],
        ),
    ]);
});

export default WebPagesHome;
