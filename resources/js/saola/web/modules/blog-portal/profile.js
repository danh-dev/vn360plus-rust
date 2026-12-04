import { View, ViewController, app, Application } from '@saolabs/client';


const __VIEW_PATH__ = 'parity.view';
const __VIEW_NAMESPACE__ = 'parity.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    hasSuperView: true,
    viewType: 'view',
    sections: {
        "meta:title":{
            "type":"short",
            "preloader":false,
            "useVars":true,
            "script":{}
        },
        "meta:stylesheet":{
            "type":"short",
            "preloader":false,
            "useVars":true,
            "script":{}
        },
        "content":{
            "type":"long",
            "preloader":false,
            "useVars":true,
            "script":{}
        }
    },
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: false,
    hasFetchData: false,
    usesVars: true,
    hasSections: true,
    hasSectionPreload: false,
    hasPrerender: false,
    renderLongSections: ["content"],
    renderSections: [],
    prerenderSections: []
};


class ViewViewController extends ViewController {
    constructor(view) {
        super(view, __VIEW_PATH__, __VIEW_TYPE__);
        if (typeof (this).setStaticConfig === 'function') {
            (this).setStaticConfig(__VIEW_CONFIG__);
        } else {
            (this).config = __VIEW_CONFIG__;
        }
    }
}

class ViewView extends View {
    constructor(__data__ = {}, systemData = {}) {
        super(__VIEW_PATH__, __VIEW_TYPE__, ViewViewController);
        const App = app("App");
        const $view = this;
        const $app = App;
        const $controller = this.__ctrl__;
        const __STATE__ = this.__ctrl__.states;
        const {__base__, __layout__, __page__, __component__, __template__, __module__, __context__, __partial__, __system__, __env = {}, __helper = {}, __site = {}} = systemData;
        const __VIEW_ID__ = __data__.__SSR_VIEW_ID__ || App.View.generateViewId();

        const useState = (value) => {
            return __STATE__.__useState(value);
        };
        const updateRealState = (state) => {
            __STATE__.__.updateRealState(state);
        };

        const lockUpdateRealState = () => {
            __STATE__.__.lockUpdateRealState();
        };
        const updateStateByKey = (key, state) => {
            __STATE__.__.updateStateByKey(key, state);
        };


        const __UPDATE_DATA_TRAIT__ = {};
        let {csrf_token = '', portal = {}, posts = {}, latest_blast = null} = __data__;
        __STATE__.__.register('csrf_token', csrf_token);
        __STATE__.__.register('portal', portal);
        __STATE__.__.register('posts', posts);
        __STATE__.__.register('latest_blast', latest_blast);
        __UPDATE_DATA_TRAIT__.csrf_token = __next => { csrf_token = __next; updateStateByKey('csrf_token', __next); };
        __UPDATE_DATA_TRAIT__.portal = __next => { portal = __next; updateStateByKey('portal', __next); };
        __UPDATE_DATA_TRAIT__.posts = __next => { posts = __next; updateStateByKey('posts', __next); };
        __UPDATE_DATA_TRAIT__.latest_blast = __next => { latest_blast = __next; updateStateByKey('latest_blast', __next); };
        const __VARIABLE_LIST__ = ["csrf_token", "portal", "posts", "latest_blast"];


        // CSS riêng của chủ blog: SSR lấy từ meta:stylesheet (vỏ in <link> trong <head>); SPA điều hướng vào trang thì gắn ở đây và gỡ khi rời đi.
            function mounted() {
                const url = portal?.['theme']?.['theme_css_url'];
                if (url && !document.head.querySelector('link[data-blog-theme]')) {
                    const link = document.createElement('link');
                    link.rel = 'stylesheet';
                    link.href = url;
                    link.setAttribute('data-blog-theme', '1');
                    document.head.appendChild(link);
                }
            }
            function unmounted() {
                document.head.querySelector('link[data-blog-theme]')?.remove();
            }



        this.__ctrl__.setUserDefinedConfig({
            mounted,
            unmounted
        });

        this.__ctrl__.setup({
            superView: `${__layout__+'platform'}`,
            subscribe: true,
            fetch: null,
            data: __data__,
            viewId: __VIEW_ID__,
            path: __VIEW_PATH__,
            scripts: [],
            styles: [],
            resources: [],
            commitConstructorData: function() {
                // Then update states from data

                // Finally lock state updates

            },
            updateVariableData: function(data) {
                // Update all variables first
                for (const key in data) {
                    if (data.hasOwnProperty(key)) {
                        // Call updateVariableItemData directly from config
                        if (typeof this.config.updateVariableItemData === 'function') {
                            this.config.updateVariableItemData.call(this, key, data[key]);
                        }
                    }
                }
                // Re-derive CHỈ state phụ thuộc data — state literal của instance KHÔNG reset

                // Finally lock state updates

            },
            updateVariableItemData: function(key, value) {
                (this.data ??= {})[key] = value;
                if (typeof __UPDATE_DATA_TRAIT__[key] === "function") {
                    __UPDATE_DATA_TRAIT__[key](value);
                }
            },
            prerender: function() {
            return null;
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "text-2xl" }, { type: 'static', value: "font-bold" }] };
            const __sc2 = { classes: [{ type: 'static', value: "mt-1" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "opacity-80" }] };
            const __sc3 = { classes: [{ type: 'static', value: "mt-4" }, { type: 'static', value: "flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-4" }, { type: 'static', value: "border-b" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "pb-3" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }] };
            const __sc4 = { classes: [{ type: 'static', value: "ycntmod" }, { type: 'static', value: "mt-5" }, { type: 'static', value: "p-4" }] };
            const __sc5 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }] };
            const __sc6 = { classes: [{ type: 'static', value: "mt-6" }, { type: 'static', value: "grid" }, { type: 'static', value: "gap-6" }, { type: 'static', value: "md:grid-cols-3" }] };
            const __sc7 = { classes: [{ type: 'static', value: "space-y-4" }, { type: 'static', value: "md:col-span-2" }] };
            const __sc8 = { classes: [{ type: 'static', value: "ycntmod" }, { type: 'static', value: "p-4" }, { type: 'static', value: "text-sm" }] };
            const __sc9 = { classes: [{ type: 'static', value: "ycntmod" }, { type: 'static', value: "p-4" }] };
            const __sc10 = { classes: [{ type: 'static', value: "mt-1" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "opacity-85" }] };
            const __sc11 = { classes: [{ type: 'static', value: "space-y-4" }] };
            const __sc12 = { classes: [{ type: 'static', value: "ycntmod" }] };
            const __sc13 = { classes: [{ type: 'static', value: "ycntmod-hd" }] };
            const __sc14 = { classes: [{ type: 'static', value: "space-y-1" }, { type: 'static', value: "p-3" }, { type: 'static', value: "text-xs" }] };
            const __sc15 = { classes: [{ type: 'static', value: "space-y-1.5" }, { type: 'static', value: "p-3" }, { type: 'static', value: "text-sm" }] };
            const __sc16 = { classes: [{ type: 'static', value: "y360-prose" }, { type: 'static', value: "p-3" }, { type: 'static', value: "text-sm" }] };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["portal"] }, () => portal['blog']?.['title'] || 'Blog 360° Plus');
            this.section('meta:stylesheet', { type: 'reactive', contentType: 'text', stateKeys: ["portal"] }, () => portal['theme']?.['theme_css_url'] || '');
            this.block('block-content', 'content', (parentElement) => [
            this.html(`scontent-1`, "div", parentElement,
                { classes: [{ type: 'static', value: "rounded-xl" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "p-6" }], attrs: { "id": { type: 'static', value: "blog-canvas" }, "data-page-context": { type: 'static', value: "home" }, "data-blog-id": { type: 'binding', value: portal['blog']?.['id'] || '', factory: () => portal['blog']?.['id'] || '', stateKeys: ["portal"] } } },
                (parentElement) => [
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-11`, "header", parentElement, {}, (parentElement) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-111`, "h1", parentElement,
                        __sc1,
                        (parentElement) => [
                        this.output(`scontent-111o1`, parentElement, true, ["portal"], (parentElement) => portal['blog']?.['title'] || 'Blog 360° Plus')
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.reactive(`scontent-11r1`, "if", parentReactive, parentElement, ["portal"], (parentReactive, parentElement) => {
                        const reactiveContents = [];
                        if (portal['blog']?.['subtitle']) {
                            reactiveContents.push(
                            this.text('        '),
                            this.html(`scontent-11r1k11`, "p", parentElement,
                                __sc2,
                                (parentElement) => [
                                this.output(`scontent-11r1k11o1`, parentElement, true, ["portal"], (parentElement) => portal['blog']['subtitle'])
                                ]),
                            this.text('\n'),
                            this.text('        ')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('        '),
                    this.html(`scontent-112`, "nav", parentElement,
                        __sc3,
                        (parentElement) => [
                        this.html(`scontent-1121`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `/${(portal['owner']?.['username'] || portal['blog']?.['slug'] || '')}`, factory: () => `/${(portal['owner']?.['username'] || portal['blog']?.['slug'] || '')}`, stateKeys: ["portal"] } } },
                            (parentElement) => [
                            this.text('Trang chính 360°')
                            ]),
                        this.html(`scontent-1122`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `/${(portal['owner']?.['username'] || portal['blog']?.['slug'] || '')}/blog`, factory: () => `/${(portal['owner']?.['username'] || portal['blog']?.['slug'] || '')}/blog`, stateKeys: ["portal"] } } },
                            (parentElement) => [
                            this.text('Bài viết')
                            ]),
                        this.html(`scontent-1123`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `/${(portal['owner']?.['username'] || portal['blog']?.['slug'] || '')}/album`, factory: () => `/${(portal['owner']?.['username'] || portal['blog']?.['slug'] || '')}/album`, stateKeys: ["portal"] } } },
                            (parentElement) => [
                            this.text('Album ảnh')
                            ]),
                        this.html(`scontent-1124`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `/${(portal['owner']?.['username'] || portal['blog']?.['slug'] || '')}/guestbook`, factory: () => `/${(portal['owner']?.['username'] || portal['blog']?.['slug'] || '')}/guestbook`, stateKeys: ["portal"] } } },
                            (parentElement) => [
                            this.text('Lưu bút')
                            ])
                        ]),
                    this.text('\n'),
                    this.text('    ')
                ]),
                this.text('\n'),
                this.text('    '),
                this.reactive(`scontent-1r1`, "if", parentReactive, parentElement, ["latest_blast"], (parentReactive, parentElement) => {
                    const reactiveContents = [];
                    if (latest_blast) {
                        reactiveContents.push(
                        this.text('    '),
                        this.html(`scontent-1r1k11`, "div", parentElement,
                            __sc4,
                            (parentElement) => [
                            this.html(`scontent-1r1k111`, "p", parentElement,
                                __sc5,
                                (parentElement) => [
                                this.output(`scontent-1r1k111o1`, parentElement, true, ["latest_blast"], (parentElement) => (latest_blast['mood_symbol'] || '💬') + ' ' + (latest_blast['icon_symbol'] || '') + ' ' + (latest_blast['content'] || ''))
                                ])
                            ]),
                        this.text('\n'),
                        this.text('    ')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('    '),
                this.html(`scontent-12`, "div", parentElement,
                    __sc6,
                    (parentElement) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-121`, "div", parentElement,
                        __sc7,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`scontent-121r1`, "if", parentReactive, parentElement, ["posts"], (parentReactive, parentElement) => {
                            const reactiveContents = [];
                            if (App.Helper.count(posts['data'] ?? []) === 0) {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-121r1k11`, "div", parentElement,
                                    __sc8,
                                    (parentElement) => [
                                    this.text('Chưa có bài viết nào.')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.text('            '),
                                this.reactive(`scontent-121r1k2l1`, "foreach", parentReactive, parentElement, ["posts"], (parentReactive, parentElement) => {
                                    return this.__foreach(posts['data'], (post, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                        this.text('            '),
                                        this.html(`scontent-121r1k2l11-${__loopIdentity}`, "article", parentElement,
                                            __sc9,
                                            (parentElement) => [
                                            this.text('\n'),
                                            this.text('                '),
                                            this.html(`scontent-121r1k2l111-${__loopIdentity}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "text-base" }, { type: 'static', value: "font-semibold" }, { type: 'static', value: "hover:underline" }], attrs: { "href": { type: 'binding', value: post['url'] || '#', factory: () => post['url'] || '#', stateKeys: [] } } },
                                                (parentElement) => [
                                                this.output(`scontent-121r1k2l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => post['title'] ?? '')
                                                ]),
                                            this.text('\n'),
                                            this.text('                '),
                                            this.reactive(`scontent-121r1k2l11r1-${__loopIdentity}`, "if", parentReactive, parentElement, [], (parentReactive, parentElement) => {
                                                const reactiveContents = [];
                                                if (post['excerpt']) {
                                                    reactiveContents.push(
                                                    this.text('                '),
                                                    this.html(`scontent-121r1k2l11r1k11-${__loopIdentity}`, "p", parentElement,
                                                        __sc10,
                                                        (parentElement) => [
                                                        this.output(`scontent-121r1k2l11r1k11o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => post['excerpt'])
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('            ')
                                    ], undefined, true, "block-content-div-1-div-2-div-1-rc-if-1-case_2-foreach-1", 1, [])
                                }),
                                this.text('            ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-122`, "aside", parentElement,
                        __sc11,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-1221`, "section", parentElement,
                            __sc12,
                            (parentElement) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-12211`, "div", parentElement,
                                __sc13,
                                (parentElement) => [
                                this.text('Thống kê Blog')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-12212`, "div", parentElement,
                                __sc14,
                                (parentElement) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-122121`, "p", parentElement, {}, (parentElement) => [
                                    this.text('Tổng lượt xem: '),
                                    this.output(`scontent-122121o1`, parentElement, true, ["portal"], (parentElement) => portal['stats']?.['total_views'] ?? 0)
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-122122`, "p", parentElement, {}, (parentElement) => [
                                    this.text('Hôm nay: '),
                                    this.output(`scontent-122122o1`, parentElement, true, ["portal"], (parentElement) => portal['stats']?.['today_views'] ?? 0)
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-122123`, "p", parentElement, {}, (parentElement) => [
                                    this.text('Bài viết: '),
                                    this.output(`scontent-122123o1`, parentElement, true, ["portal"], (parentElement) => portal['stats']?.['posts_count'] ?? 0)
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-122124`, "p", parentElement, {}, (parentElement) => [
                                    this.text('Hình ảnh: '),
                                    this.output(`scontent-122124o1`, parentElement, true, ["portal"], (parentElement) => portal['stats']?.['photos_count'] ?? 0)
                                ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`scontent-122r1`, "if", parentReactive, parentElement, ["portal"], (parentReactive, parentElement) => {
                            const reactiveContents = [];
                            if (App.Helper.count(portal['favorites'] ?? []) > 0) {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-122r1k11`, "section", parentElement,
                                    __sc12,
                                    (parentElement) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`scontent-122r1k111`, "div", parentElement,
                                        __sc13,
                                        (parentElement) => [
                                        this.text('Blog yêu thích')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`scontent-122r1k112`, "ul", parentElement,
                                        __sc15,
                                        (parentElement) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`scontent-122r1k112l1`, "foreach", parentReactive, parentElement, ["portal"], (parentReactive, parentElement) => {
                                            return this.__foreach(portal['favorites'], (fav, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                                this.text('                    '),
                                                this.html(`scontent-122r1k112l11-${__loopIdentity}`, "li", parentElement, {}, (parentElement) => [
                                                    this.html(`scontent-122r1k112l111-${__loopIdentity}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${fav['target_username'] || ''}`, factory: () => `/${fav['target_username'] || ''}`, stateKeys: [] } } },
                                                        (parentElement) => [
                                                        this.output(`scontent-122r1k112l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => fav['target_title'] || fav['target_username'] || '')
                                                        ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                    ')
                                            ], undefined, true, "block-content-div-1-div-2-aside-2-rc-if-1-case_1-section-1-ul-2-foreach-1", 1, [])
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('            ')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            '),
                        this.reactive(`scontent-122l2`, "foreach", parentReactive, parentElement, ["portal"], (parentReactive, parentElement) => {
                            return this.__foreach(portal['modules'] ?? [], (mod, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                this.text('            '),
                                this.reactive(`scontent-122l2r1-${__loopIdentity}`, "if", parentReactive, parentElement, [], (parentReactive, parentElement) => {
                                    const reactiveContents = [];
                                    if (mod['module_type'] === 'custom_rich' && mod['is_visible']) {
                                        reactiveContents.push(
                                        this.text('            '),
                                        this.html(`scontent-122l2r1k11-${__loopIdentity}`, "section", parentElement,
                                            __sc12,
                                            (parentElement) => [
                                            this.text('\n'),
                                            this.text('                '),
                                            this.reactive(`scontent-122l2r1k11r1-${__loopIdentity}`, "if", parentReactive, parentElement, [], (parentReactive, parentElement) => {
                                                const reactiveContents = [];
                                                if (!mod['hide_title']) {
                                                    reactiveContents.push(
                                                    this.text('                '),
                                                    this.html(`scontent-122l2r1k11r1k11-${__loopIdentity}`, "div", parentElement,
                                                        __sc13,
                                                        (parentElement) => [
                                                        this.output(`scontent-122l2r1k11r1k11o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => mod['title'] || '')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                '),
                                            this.html(`scontent-122l2r1k111-${__loopIdentity}`, "div", parentElement,
                                                __sc16,
                                                (parentElement) => [
                                                this.output(`scontent-122l2r1k111o1-${__loopIdentity}`, parentElement, false, [], (parentElement) => mod['config']?.['rendered_html'] || '')
                                                ]),
                                            this.text('\n'),
                                            this.text('            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('            ')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('            ')
                            ], undefined, true, "block-content-div-1-div-2-aside-2-foreach-2", 1, [])
                        }),
                        this.text('        ')
                        ]),
                    this.text('\n'),
                    this.text('    ')
                    ]),
                this.text('\n')
                ]),
            this.text('\n')
            ]);
            this.superViewPath = `${__layout__+'platform'}`;
            return this.extendView(this.superViewPath, {"csrfToken": csrf_token});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}) {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;