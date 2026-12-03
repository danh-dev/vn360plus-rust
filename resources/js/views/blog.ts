import { defineSaolaView, renderPlatformShell } from './layout.js';

function renderBlogNav(ctx: any, prefix: string, parent: any, slug: string) {
    return ctx.html(
        `${prefix}-nav`,
        'nav',
        parent,
        { classes: [{ type: 'static', value: 'mt-4 flex flex-wrap gap-4 border-b border-slate-200 pb-3 text-sm font-medium' }] },
        (navEl: any) => [
            ctx.html(`${prefix}-home`, 'a', navEl, { attrs: { href: { type: 'static', value: `/${slug}` } } }, () => [
                ctx.text('Trang chính 360°'),
            ]),
            ctx.html(`${prefix}-posts`, 'a', navEl, { attrs: { href: { type: 'static', value: `/${slug}/blog` } } }, () => [
                ctx.text('Bài viết'),
            ]),
            ctx.html(`${prefix}-albums`, 'a', navEl, { attrs: { href: { type: 'static', value: `/${slug}/album` } } }, () => [
                ctx.text('Album ảnh'),
            ]),
            ctx.html(`${prefix}-gb`, 'a', navEl, { attrs: { href: { type: 'static', value: `/${slug}/guestbook` } } }, () => [
                ctx.text('Lưu bút'),
            ]),
        ],
    );
}

export const WebPagesBlogPortal = defineSaolaView('web.pages.blog.portal', (ctx, parentElement, data) => {
    const portal: Record<string, any> = data.portal || {};
    const blog: Record<string, any> = portal.blog || {};
    const owner: Record<string, any> = portal.owner || {};
    const theme: Record<string, any> = portal.theme || {};
    const stats: Record<string, any> = portal.stats || {};
    const favorites: any[] = Array.isArray(portal.favorites) ? portal.favorites : [];
    const modules: any[] = Array.isArray(portal.modules) ? portal.modules : [];
    const customModules = modules.filter((m) => m.module_type === 'custom_rich' && m.is_visible);
    const posts: any[] = Array.isArray(data.posts?.data) ? data.posts.data : [];
    const blast = data.latest_blast;
    const ownerSlug = String(owner.username || blog.slug || '');
    const themeCssUrl = theme.theme_css_url ? String(theme.theme_css_url) : '';

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ...(themeCssUrl
            ? [
                  ctx.html(
                      'blog-theme-css',
                      'link',
                      mainEl,
                      {
                          attrs: {
                              rel: { type: 'static', value: 'stylesheet' },
                              href: { type: 'static', value: themeCssUrl },
                          },
                      },
                      () => [],
                  ),
              ]
            : []),
        ctx.html(
            'blog-canvas',
            'div',
            mainEl,
            {
                attrs: {
                    id: { type: 'static', value: 'blog-canvas' },
                    'data-blog-id': { type: 'static', value: String(blog.id || '') },
                    'data-page-context': { type: 'static', value: 'home' },
                },
                classes: [{ type: 'static', value: 'rounded-xl border border-slate-200 p-6' }],
            },
            (canvasEl: any) => [
                ctx.html('portal-head', 'header', canvasEl, {}, (headEl: any) => [
                    ctx.html('portal-title', 'h1', headEl, { classes: [{ type: 'static', value: 'text-2xl font-bold' }] }, () => [
                        ctx.text(String(blog.title || 'Blog 360° Plus')),
                    ]),
                    ...(blog.subtitle
                        ? [
                              ctx.html('portal-sub', 'p', headEl, { classes: [{ type: 'static', value: 'mt-1 text-sm opacity-80' }] }, () => [
                                  ctx.text(String(blog.subtitle)),
                              ]),
                          ]
                        : []),
                    renderBlogNav(ctx, 'portal', headEl, ownerSlug),
                ]),
                ...(blast
                    ? [
                          ctx.html(
                              'portal-blast',
                              'div',
                              canvasEl,
                              { classes: [{ type: 'static', value: 'ycntmod mt-5 p-4' }] },
                              (bEl: any) => [
                                  ctx.html('blast-txt', 'p', bEl, { classes: [{ type: 'static', value: 'text-sm font-medium' }] }, () => [
                                      ctx.text(`${String(blast.mood_symbol || '💬')} ${String(blast.icon_symbol || '')} ${String(blast.content || '')}`),
                                  ]),
                              ],
                          ),
                      ]
                    : []),
                ctx.html(
                    'portal-cols',
                    'div',
                    canvasEl,
                    { classes: [{ type: 'static', value: 'mt-6 grid gap-6 md:grid-cols-3' }] },
                    (colsEl: any) => [
                        ctx.html(
                            'portal-entries-col',
                            'div',
                            colsEl,
                            { classes: [{ type: 'static', value: 'space-y-4 md:col-span-2' }] },
                            (entEl: any) =>
                                posts.length === 0
                                    ? [
                                          ctx.html('portal-no-posts', 'div', entEl, { classes: [{ type: 'static', value: 'ycntmod p-4 text-sm' }] }, () => [
                                              ctx.text('Chưa có bài viết nào.'),
                                          ]),
                                      ]
                                    : posts.map((post, idx) =>
                                          ctx.html(
                                              `portal-post-${idx}`,
                                              'article',
                                              entEl,
                                              { classes: [{ type: 'static', value: 'ycntmod p-4' }] },
                                              (pEl: any) => [
                                                  ctx.html(
                                                      `portal-post-link-${idx}`,
                                                      'a',
                                                      pEl,
                                                      {
                                                          attrs: { href: { type: 'static', value: String(post.url || '#') } },
                                                          classes: [{ type: 'static', value: 'text-base font-semibold hover:underline' }],
                                                      },
                                                      () => [ctx.text(String(post.title || ''))],
                                                  ),
                                                  ...(post.excerpt
                                                      ? [
                                                            ctx.html(`portal-post-ex-${idx}`, 'p', pEl, { classes: [{ type: 'static', value: 'mt-1 text-sm opacity-85' }] }, () => [
                                                                ctx.text(String(post.excerpt)),
                                                            ]),
                                                        ]
                                                      : []),
                                              ],
                                          ),
                                      ),
                        ),
                        ctx.html(
                            'portal-side-col',
                            'aside',
                            colsEl,
                            { classes: [{ type: 'static', value: 'space-y-4' }] },
                            (sideEl: any) => [
                                ctx.html('stats-mod', 'section', sideEl, { classes: [{ type: 'static', value: 'ycntmod' }] }, (modEl: any) => [
                                    ctx.html('stats-hd', 'div', modEl, { classes: [{ type: 'static', value: 'ycntmod-hd' }] }, () => [
                                        ctx.text('Thống kê Blog'),
                                    ]),
                                    ctx.html('stats-bd', 'div', modEl, { classes: [{ type: 'static', value: 'space-y-1 p-3 text-xs' }] }, (bdEl: any) => [
                                        ctx.html('stat-views', 'p', bdEl, {}, () => [ctx.text(`Tổng lượt xem: ${stats.total_views ?? 0}`)]),
                                        ctx.html('stat-today', 'p', bdEl, {}, () => [ctx.text(`Hôm nay: ${stats.today_views ?? 0}`)]),
                                        ctx.html('stat-posts', 'p', bdEl, {}, () => [ctx.text(`Bài viết: ${stats.posts_count ?? 0}`)]),
                                        ctx.html('stat-photos', 'p', bdEl, {}, () => [ctx.text(`Hình ảnh: ${stats.photos_count ?? 0}`)]),
                                    ]),
                                ]),
                                ...(favorites.length > 0
                                    ? [
                                          ctx.html('fav-mod', 'section', sideEl, { classes: [{ type: 'static', value: 'ycntmod' }] }, (modEl: any) => [
                                              ctx.html('fav-hd', 'div', modEl, { classes: [{ type: 'static', value: 'ycntmod-hd' }] }, () => [
                                                  ctx.text('Blog yêu thích'),
                                              ]),
                                              ctx.html('fav-bd', 'ul', modEl, { classes: [{ type: 'static', value: 'space-y-1.5 p-3 text-sm' }] }, (ulEl: any) =>
                                                  favorites.map((fav, idx) =>
                                                      ctx.html(`fav-item-${idx}`, 'li', ulEl, {}, (liEl: any) => [
                                                          ctx.html(
                                                              `fav-link-${idx}`,
                                                              'a',
                                                              liEl,
                                                              { attrs: { href: { type: 'static', value: `/${String(fav.target_username || '')}` } } },
                                                              () => [ctx.text(String(fav.target_title || fav.target_username || ''))],
                                                          ),
                                                      ]),
                                                  ),
                                              ),
                                          ]),
                                      ]
                                    : []),
                                ...customModules.map((mod, idx) =>
                                    ctx.html(`custom-mod-${idx}`, 'section', sideEl, { classes: [{ type: 'static', value: 'ycntmod' }] }, (mEl: any) => [
                                        ...(!mod.hide_title
                                            ? [
                                                  ctx.html(`custom-hd-${idx}`, 'div', mEl, { classes: [{ type: 'static', value: 'ycntmod-hd' }] }, () => [
                                                      ctx.text(String(mod.title || '')),
                                                  ]),
                                              ]
                                            : []),
                                        ctx.html(`custom-bd-${idx}`, 'div', mEl, { classes: [{ type: 'static', value: 'y360-prose p-3 text-sm' }] }, (bdEl: any) => [
                                            ctx.output(
                                                `custom-html-${idx}`,
                                                bdEl,
                                                false,
                                                [],
                                                () => String(mod.config?.rendered_html || ''),
                                            ),
                                        ]),
                                    ]),
                                ),
                            ],
                        ),
                    ],
                ),
            ],
        ),
    ]);
});

export const WebPagesBlogIndex = defineSaolaView('web.pages.blog.index', (ctx, parentElement, data) => {
    const blogTitle = String(data.blog?.title || 'Blog');
    const blogSlug = String(data.blog?.slug || '');
    const subtitle = data.blog?.subtitle ? String(data.blog.subtitle) : '';
    const posts: Array<Record<string, any>> = Array.isArray(data.posts?.data) ? data.posts.data : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html('blog-heading', 'h1', mainEl, { classes: [{ type: 'static', value: 'text-3xl font-semibold text-slate-900' }] }, () => [
            ctx.text(blogTitle),
        ]),
        ...(subtitle
            ? [
                  ctx.html('blog-subtitle', 'p', mainEl, { classes: [{ type: 'static', value: 'mt-2 text-slate-600' }] }, () => [
                      ctx.text(subtitle),
                  ]),
              ]
            : []),
        ...(blogSlug ? [renderBlogNav(ctx, 'bidx', mainEl, blogSlug)] : []),
        ctx.html('blog-list', 'ul', mainEl, { classes: [{ type: 'static', value: 'mt-6 space-y-4' }] }, (listEl: any) =>
            posts.map((post, idx) =>
                ctx.html(
                    `blog-item-${idx}`,
                    'li',
                    listEl,
                    { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] },
                    (itemEl: any) => [
                        ctx.html(
                            `blog-link-${idx}`,
                            'a',
                            itemEl,
                            {
                                attrs: { href: { type: 'static', value: String(post.url || '#') } },
                                classes: [{ type: 'static', value: 'text-lg font-medium text-sky-700 hover:underline' }],
                            },
                            () => [ctx.text(String(post.title || 'Untitled'))],
                        ),
                        ...(post.excerpt
                            ? [
                                  ctx.html(`blog-excerpt-${idx}`, 'p', itemEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-600' }] }, () => [
                                      ctx.text(String(post.excerpt)),
                                  ]),
                              ]
                            : []),
                    ],
                ),
            ),
        ),
    ]);
});

export const WebPagesBlogShow = defineSaolaView('web.pages.blog.show', (ctx, parentElement, data) => {
    const title = String(data.title || 'Post');
    const contentHtml = String(data.content_html || '');
    const blogSlug = data.blog?.slug ? String(data.blog.slug) : '';
    const tags: Array<Record<string, any>> = Array.isArray(data.tags) ? data.tags : [];
    const comments: Array<Record<string, any>> = Array.isArray(data.comments) ? data.comments : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ...(blogSlug ? [renderBlogNav(ctx, 'bshow', mainEl, blogSlug)] : []),
        ctx.html(
            'blog-article',
            'article',
            mainEl,
            { classes: [{ type: 'static', value: 'mt-4 rounded-xl border border-slate-200 bg-white p-6' }] },
            (articleEl: any) => [
                ctx.html('post-title', 'h1', articleEl, { classes: [{ type: 'static', value: 'text-3xl font-semibold text-slate-900' }] }, () => [
                    ctx.text(title),
                ]),
                ...(tags.length > 0
                    ? [
                          ctx.html('post-tags', 'div', articleEl, { classes: [{ type: 'static', value: 'mt-3 flex flex-wrap gap-2' }] }, (tagsEl: any) =>
                              tags.map((tag, idx) =>
                                  ctx.html(
                                      `post-tag-${idx}`,
                                      'span',
                                      tagsEl,
                                      { classes: [{ type: 'static', value: 'rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-700' }] },
                                      () => [ctx.text(`#${String(tag.name || '')}`)],
                                  ),
                              ),
                          ),
                      ]
                    : []),
                ctx.html(
                    'post-body',
                    'div',
                    articleEl,
                    { classes: [{ type: 'static', value: 'y360-prose mt-6 text-slate-800' }] },
                    (bodyEl: any) => [ctx.output('post-html', bodyEl, false, [], () => contentHtml)],
                ),
            ],
        ),
        ctx.html(
            'post-comments-sec',
            'section',
            mainEl,
            { classes: [{ type: 'static', value: 'mt-6 rounded-xl border border-slate-200 bg-white p-6' }] },
            (secEl: any) => [
                ctx.html('comments-hd', 'h2', secEl, { classes: [{ type: 'static', value: 'text-lg font-semibold text-slate-900' }] }, () => [
                    ctx.text(`Bình luận (${comments.length})`),
                ]),
                comments.length === 0
                    ? ctx.html('comments-empty', 'p', secEl, { classes: [{ type: 'static', value: 'mt-3 text-sm text-slate-500' }] }, () => [
                          ctx.text('Chưa có bình luận nào.'),
                      ])
                    : ctx.html('comments-list', 'ul', secEl, { classes: [{ type: 'static', value: 'mt-4 space-y-3' }] }, (ulEl: any) =>
                          comments.map((c, idx) =>
                              ctx.html(
                                  `comment-${idx}`,
                                  'li',
                                  ulEl,
                                  {
                                      classes: [
                                          {
                                              type: 'static',
                                              value: c.parent_id
                                                  ? 'ml-6 rounded-lg border border-slate-100 bg-slate-50 p-3'
                                                  : 'rounded-lg border border-slate-200 bg-white p-3',
                                          },
                                      ],
                                  },
                                  (liEl: any) => [
                                      ctx.html(`c-author-${idx}`, 'p', liEl, { classes: [{ type: 'static', value: 'text-xs font-semibold text-slate-700' }] }, () => [
                                          ctx.text(String(c.author?.display_name || c.author?.username || 'Thành viên')),
                                      ]),
                                      ctx.html(`c-body-${idx}`, 'p', liEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-800' }] }, () => [
                                          ctx.text(String(c.body || '')),
                                      ]),
                                  ],
                              ),
                          ),
                      ),
            ],
        ),
    ]);
});

export const WebPagesBlogCompose = defineSaolaView('web.pages.blog.compose', (ctx, parentElement, data) => {
    const folders: any[] = Array.isArray(data.folders) ? data.folders : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html(
            'compose-card',
            'div',
            mainEl,
            { classes: [{ type: 'static', value: 'mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6' }] },
            (cardEl: any) => [
                ctx.html('compose-h1', 'h1', cardEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
                    ctx.text('Viết bài mới'),
                ]),
                ctx.html(
                    'compose-form',
                    'form',
                    cardEl,
                    {
                        attrs: { action: { type: 'static', value: '/viet-bai' }, method: { type: 'static', value: 'POST' } },
                        classes: [{ type: 'static', value: 'mt-5 space-y-4' }],
                    },
                    (formEl: any) => [
                        ctx.html('compose-csrf', 'input', formEl, {
                            attrs: {
                                type: { type: 'static', value: 'hidden' },
                                name: { type: 'static', value: '_token' },
                                value: { type: 'static', value: String(data.csrf_token || '') },
                            },
                        }, () => []),
                        ctx.html('compose-title-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                            ctx.html('ct-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Tiêu đề')]),
                            ctx.html('ct-i', 'input', lEl, {
                                attrs: { type: { type: 'static', value: 'text' }, name: { type: 'static', value: 'title' }, required: { type: 'static', value: 'true' } },
                                classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm' }],
                            }, () => []),
                        ]),
                        ctx.html('compose-body-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                            ctx.html('cb-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Nội dung (hỗ trợ HTML an toàn)')]),
                            ctx.html('cb-t', 'textarea', lEl, {
                                attrs: { name: { type: 'static', value: 'content_html' }, rows: { type: 'static', value: '8' }, required: { type: 'static', value: 'true' } },
                                classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm' }],
                            }, () => []),
                        ]),
                        ctx.html('compose-row', 'div', formEl, { classes: [{ type: 'static', value: 'grid gap-4 sm:grid-cols-2' }] }, (rEl: any) => [
                            ctx.html('cvis-lbl', 'label', rEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                                ctx.html('cvis-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Quyền xem')]),
                                ctx.html('cvis-sel', 'select', lEl, {
                                    attrs: { name: { type: 'static', value: 'visibility' } },
                                    classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm' }],
                                }, (sEl: any) =>
                                    [
                                        ['public', 'Công khai'],
                                        ['friends', 'Bạn bè'],
                                        ['family', 'Gia đình'],
                                        ['close', 'Bạn thân'],
                                        ['private', 'Riêng tư'],
                                    ].map(([val, lbl], idx) =>
                                        ctx.html(`vis-opt-${idx}`, 'option', sEl, { attrs: { value: { type: 'static', value: val } } }, () => [ctx.text(lbl)]),
                                    ),
                                ),
                            ]),
                            ctx.html('cfold-lbl', 'label', rEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                                ctx.html('cfold-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Thư mục')]),
                                ctx.html('cfold-sel', 'select', lEl, {
                                    attrs: { name: { type: 'static', value: 'folder_id' } },
                                    classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm' }],
                                }, (sEl: any) => [
                                    ctx.html('fold-none', 'option', sEl, { attrs: { value: { type: 'static', value: '' } } }, () => [ctx.text('— Không chọn —')]),
                                    ...folders.map((f, idx) =>
                                        ctx.html(`fold-opt-${idx}`, 'option', sEl, { attrs: { value: { type: 'static', value: String(f.id) } } }, () => [ctx.text(String(f.name || ''))]),
                                    ),
                                ]),
                            ]),
                        ]),
                        ctx.html('ctags-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                            ctx.html('ctags-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Thẻ (phân tách bằng dấu phẩy)')]),
                            ctx.html('ctags-i', 'input', lEl, {
                                attrs: { type: { type: 'static', value: 'text' }, name: { type: 'static', value: 'tags' }, placeholder: { type: 'static', value: 'Nhật ký, Sài Gòn' } },
                                classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm' }],
                            }, () => []),
                        ]),
                        ctx.html('compose-btn', 'button', formEl, {
                            attrs: { type: { type: 'static', value: 'submit' } },
                            classes: [{ type: 'static', value: 'rounded-md bg-purple-700 px-5 py-2 text-sm font-medium text-white hover:bg-purple-800' }],
                        }, () => [ctx.text('Đăng bài viết')]),
                    ],
                ),
            ],
        ),
    ]);
});

export const WebPagesBlogSettings = defineSaolaView('web.pages.blog.settings', (ctx, parentElement, data) => {
    const portal: Record<string, any> = data.portal || {};
    const blog: Record<string, any> = portal.blog || {};
    const theme: Record<string, any> = portal.theme || {};
    const presets: any[] = Array.isArray(data.presets) ? data.presets : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html(
            'bset-card',
            'div',
            mainEl,
            { classes: [{ type: 'static', value: 'mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6' }] },
            (cardEl: any) => [
                ctx.html('bset-h1', 'h1', cardEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
                    ctx.text('Cài đặt Blog 360° Plus'),
                ]),
                ...(data.status
                    ? [
                          ctx.html('bset-ok', 'div', cardEl, { classes: [{ type: 'static', value: 'mt-3 rounded-md border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800' }] }, () => [
                              ctx.text(String(data.status)),
                          ]),
                      ]
                    : []),
                ctx.html(
                    'bset-form',
                    'form',
                    cardEl,
                    {
                        attrs: { action: { type: 'static', value: '/cai-dat-blog' }, method: { type: 'static', value: 'POST' } },
                        classes: [{ type: 'static', value: 'mt-5 space-y-4' }],
                    },
                    (formEl: any) => [
                        ctx.html('bset-csrf', 'input', formEl, {
                            attrs: {
                                type: { type: 'static', value: 'hidden' },
                                name: { type: 'static', value: '_token' },
                                value: { type: 'static', value: String(data.csrf_token || '') },
                            },
                        }, () => []),
                        ctx.html('bs-title-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                            ctx.html('bst-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Tiêu đề Blog')]),
                            ctx.html('bst-i', 'input', lEl, {
                                attrs: { type: { type: 'static', value: 'text' }, name: { type: 'static', value: 'title' }, value: { type: 'static', value: String(blog.title || '') }, required: { type: 'static', value: 'true' } },
                                classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm' }],
                            }, () => []),
                        ]),
                        ctx.html('bs-sub-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                            ctx.html('bss-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Mô tả ngắn')]),
                            ctx.html('bss-i', 'input', lEl, {
                                attrs: { type: { type: 'static', value: 'text' }, name: { type: 'static', value: 'subtitle' }, value: { type: 'static', value: String(blog.subtitle || '') } },
                                classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 text-sm' }],
                            }, () => []),
                        ]),
                        ctx.html('bs-preset-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                            ctx.html('bsp-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Giao diện mẫu')]),
                            ctx.html('bsp-sel', 'select', lEl, {
                                attrs: { name: { type: 'static', value: 'base_preset_id' } },
                                classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm' }],
                            }, (sEl: any) =>
                                presets.map((p, idx) =>
                                    ctx.html(
                                        `preset-opt-${idx}`,
                                        'option',
                                        sEl,
                                        {
                                            attrs: {
                                                value: { type: 'static', value: String(p.id || 'classic') },
                                                ...(p.id === theme.base_preset_id ? { selected: { type: 'static', value: 'selected' } } : {}),
                                            },
                                        },
                                        () => [ctx.text(String(p.label || p.id || ''))],
                                    ),
                                ),
                            ),
                        ]),
                        ctx.html('bs-css-lbl', 'label', formEl, { classes: [{ type: 'static', value: 'block space-y-1' }] }, (lEl: any) => [
                            ctx.html('bsc-s', 'span', lEl, { classes: [{ type: 'static', value: 'text-sm font-medium text-slate-700' }] }, () => [ctx.text('Custom CSS (được kiểm duyệt bằng CssAstSanitizer)')]),
                            ctx.html('bsc-t', 'textarea', lEl, {
                                attrs: { name: { type: 'static', value: 'raw_custom_css' }, rows: { type: 'static', value: '5' } },
                                classes: [{ type: 'static', value: 'w-full rounded-md border border-slate-300 px-3 py-2 font-mono text-xs' }],
                            }, () => [ctx.text(String(theme.raw_custom_css || ''))]),
                        ]),
                        ctx.html('bset-btn', 'button', formEl, {
                            attrs: { type: { type: 'static', value: 'submit' } },
                            classes: [{ type: 'static', value: 'rounded-md bg-purple-700 px-5 py-2 text-sm font-medium text-white hover:bg-purple-800' }],
                        }, () => [ctx.text('Lưu cài đặt Blog')]),
                    ],
                ),
            ],
        ),
    ]);
});

export const WebPagesBlogGuestbook = defineSaolaView('web.pages.blog.guestbook', (ctx, parentElement, data) => {
    const blogTitle = String(data.blog?.title || 'Lưu bút');
    const blogSlug = String(data.blog?.slug || '');
    const entries: any[] = Array.isArray(data.entries) ? data.entries : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html('gb-title', 'h1', mainEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
            ctx.text(`Lưu bút — ${blogTitle}`),
        ]),
        ...(blogSlug ? [renderBlogNav(ctx, 'gb', mainEl, blogSlug)] : []),
        entries.length === 0
            ? ctx.html('gb-empty', 'p', mainEl, { classes: [{ type: 'static', value: 'mt-6 text-sm text-slate-500' }] }, () => [
                  ctx.text('Chưa có lưu bút nào.'),
              ])
            : ctx.html('gb-list', 'ul', mainEl, { classes: [{ type: 'static', value: 'mt-6 space-y-3' }] }, (ulEl: any) =>
                  entries.map((entry, idx) =>
                      ctx.html(
                          `gb-item-${idx}`,
                          'li',
                          ulEl,
                          { classes: [{ type: 'static', value: 'rounded-lg border border-slate-200 bg-white p-4' }] },
                          (liEl: any) => [
                              ctx.html(`gb-author-${idx}`, 'p', liEl, { classes: [{ type: 'static', value: 'text-sm font-semibold text-slate-900' }] }, () => [
                                  ctx.text(String(entry.author?.display_name || entry.author?.username || 'Thành viên')),
                              ]),
                              ctx.html(`gb-body-${idx}`, 'p', liEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-700' }] }, () => [
                                  ctx.text(String(entry.body || '')),
                              ]),
                          ],
                      ),
                  ),
              ),
    ]);
});
