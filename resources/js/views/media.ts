import { defineSaolaView, renderPlatformShell } from './layout.js';

export const WebPagesMediaAlbum = defineSaolaView('web.pages.media.album', (ctx, parentElement, data) => {
    const album: Record<string, any> = data.album || {};
    const assets: any[] = Array.isArray(data.assets) ? data.assets : [];

    return renderPlatformShell(ctx, parentElement, data, (mainEl) => [
        ctx.html('album-h1', 'h1', mainEl, { classes: [{ type: 'static', value: 'text-2xl font-bold text-slate-900' }] }, () => [
            ctx.text(String(album.name || 'Album ảnh')),
        ]),
        ...(album.description
            ? [
                  ctx.html('album-desc', 'p', mainEl, { classes: [{ type: 'static', value: 'mt-1 text-sm text-slate-600' }] }, () => [
                      ctx.text(String(album.description)),
                  ]),
              ]
            : []),
        ctx.html('assets-grid', 'div', mainEl, { classes: [{ type: 'static', value: 'mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3' }] }, (gridEl: any) =>
            assets.map((asset, idx) =>
                ctx.html(`asset-${idx}`, 'figure', gridEl, { classes: [{ type: 'static', value: 'overflow-hidden rounded-lg border border-slate-200 bg-white' }] }, (figEl: any) => [
                    ctx.html(
                        `asset-img-${idx}`,
                        'img',
                        figEl,
                        {
                            attrs: {
                                src: { type: 'static', value: String(asset.url || '') },
                                alt: { type: 'static', value: String(asset.caption || asset.original_name || 'Ảnh') },
                            },
                            classes: [{ type: 'static', value: 'h-48 w-full object-cover' }],
                        },
                        () => [],
                    ),
                    ...(asset.caption
                        ? [
                              ctx.html(`asset-cap-${idx}`, 'figcaption', figEl, { classes: [{ type: 'static', value: 'p-2 text-xs text-slate-600' }] }, () => [
                                  ctx.text(String(asset.caption)),
                              ]),
                          ]
                        : []),
                ]),
            ),
        ),
    ]);
});
