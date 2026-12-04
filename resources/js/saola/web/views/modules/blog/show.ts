import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.blog.show';
const __VIEW_NAMESPACE__ = 'web.modules.blog.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    hasSuperView: true,
    viewType: 'view',
    sections: {
        "html:lang":{
            "type":"short",
            "preloader":false,
            "useVars":false,
            "script":{}
        },
        "meta:title":{
            "type":"short",
            "preloader":true,
            "useVars":true,
            "script":{}
        },
        "meta:description":{
            "type":"short",
            "preloader":true,
            "useVars":true,
            "script":{}
        },
        "meta:og:type":{
            "type":"short",
            "preloader":false,
            "useVars":false,
            "script":{}
        },
        "meta:og:image":{
            "type":"short",
            "preloader":true,
            "useVars":true,
            "script":{}
        }
    },
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: true,
    hasFetchData: false,
    usesVars: true,
    hasSections: true,
    hasSectionPreload: true,
    hasPrerender: true,
    renderLongSections: [],
    renderSections: [],
    prerenderSections: ["html:lang","meta:title","meta:description","meta:og:type","meta:og:image"]
};

/**
 * Props của view — sinh tự động từ @props/@vars, không sửa tay.
 * Optional hết vì khai báo nào cũng có default.
 */
export interface ViewProps {
    pageTheme?: string;
    authUser?: Record<string, any>;
    csrfToken?: string;
    flashNotice?: string;
    formErrors?: string[];
    pageContext?: string;
    blog?: Record<string, any>;
    audioConfig?: Record<string, any>;
    author?: Record<string, any>;
    blogSettings?: Record<string, any>;
    post?: Record<string, any>;
    comments?: Record<string, any>[];
    quoted?: Record<string, any>;
    quoteUrl?: string;
    canManage?: boolean;
    canComment?: boolean;
    /** viewId server gán khi hydrate */
    __SSR_VIEW_ID__?: string;
    [key: string]: any;
}


class ViewViewController extends ViewController {
    constructor(view: View) {
        super(view, __VIEW_PATH__, __VIEW_TYPE__);
        if (typeof (this as any).setStaticConfig === 'function') {
            (this as any).setStaticConfig(__VIEW_CONFIG__);
        } else {
            (this as any).config = __VIEW_CONFIG__;
        }
    }
}

class ViewView extends View {
    constructor(__data__: any = {}, systemData: any = {}) {
        super(__VIEW_PATH__, __VIEW_TYPE__, ViewViewController);
        const App: Application = app("App") as Application;
        const $view: ViewView = this;
        const $app: Application = App;
        const $controller: ViewViewController = this.__ctrl__;
        const __STATE__ = this.__ctrl__.states;
        const {__base__, __layout__, __page__, __component__, __template__, __module__, __context__, __partial__, __system__, __env = {}, __helper = {}, __site = {}} = systemData;
        const __VIEW_ID__ = __data__.__SSR_VIEW_ID__ || App.View.generateViewId();

        const useState = (value: any) => {
            return __STATE__.__useState(value);
        };
        const updateRealState = (state: any) => {
            __STATE__.__.updateRealState(state);
        };

        const lockUpdateRealState = () => {
            __STATE__.__.lockUpdateRealState();
        };
        const updateStateByKey = (key: string, state: any) => {
            __STATE__.__.updateStateByKey(key, state);
        };


        const __UPDATE_DATA_TRAIT__: any = {};
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], pageContext = 'blog', blog = {}, audioConfig = {}, author = {}, blogSettings = {}, post = {}, comments = [], quoted = {}, quoteUrl = '', canManage = false, canComment = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; pageContext?: string; blog?: Record<string, any>; audioConfig?: Record<string, any>; author?: Record<string, any>; blogSettings?: Record<string, any>; post?: Record<string, any>; comments?: Record<string, any>[]; quoted?: Record<string, any>; quoteUrl?: string; canManage?: boolean; canComment?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('pageContext', pageContext);
        __STATE__.__.register('blog', blog);
        __STATE__.__.register('audioConfig', audioConfig);
        __STATE__.__.register('author', author);
        __STATE__.__.register('blogSettings', blogSettings);
        __STATE__.__.register('post', post);
        __STATE__.__.register('comments', comments);
        __STATE__.__.register('quoted', quoted);
        __STATE__.__.register('quoteUrl', quoteUrl);
        __STATE__.__.register('canManage', canManage);
        __STATE__.__.register('canComment', canComment);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.pageContext = (__next: any) => { pageContext = __next; updateStateByKey('pageContext', __next); };
        __UPDATE_DATA_TRAIT__.blog = (__next: any) => { blog = __next; updateStateByKey('blog', __next); };
        __UPDATE_DATA_TRAIT__.audioConfig = (__next: any) => { audioConfig = __next; updateStateByKey('audioConfig', __next); };
        __UPDATE_DATA_TRAIT__.author = (__next: any) => { author = __next; updateStateByKey('author', __next); };
        __UPDATE_DATA_TRAIT__.blogSettings = (__next: any) => { blogSettings = __next; updateStateByKey('blogSettings', __next); };
        __UPDATE_DATA_TRAIT__.post = (__next: any) => { post = __next; updateStateByKey('post', __next); };
        __UPDATE_DATA_TRAIT__.comments = (__next: any) => { comments = __next; updateStateByKey('comments', __next); };
        __UPDATE_DATA_TRAIT__.quoted = (__next: any) => { quoted = __next; updateStateByKey('quoted', __next); };
        __UPDATE_DATA_TRAIT__.quoteUrl = (__next: any) => { quoteUrl = __next; updateStateByKey('quoteUrl', __next); };
        __UPDATE_DATA_TRAIT__.canManage = (__next: any) => { canManage = __next; updateStateByKey('canManage', __next); };
        __UPDATE_DATA_TRAIT__.canComment = (__next: any) => { canComment = __next; updateStateByKey('canComment', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "pageContext", "blog", "audioConfig", "author", "blogSettings", "post", "comments", "quoted", "quoteUrl", "canManage", "canComment"];



        this.__ctrl__.setUserDefinedConfig({

        });

        this.__ctrl__.setup({
            superView: `${__layout__+"y360"}`,
            subscribe: true,
            fetch: null,
            data: __data__,
            viewId: __VIEW_ID__,
            path: __VIEW_PATH__,
            scripts: [],
            styles: [],
            resources: [],
            commitConstructorData: function(this: ViewConfigThis) {
                // Then update states from data

                // Finally lock state updates

            },
            updateVariableData: function(this: ViewConfigThis, data: any) {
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
            updateVariableItemData: function(this: ViewConfigThis, key: string, value: any) {
                (this.data ??= {})[key] = value;
                if (typeof __UPDATE_DATA_TRAIT__[key] === "function") {
                    __UPDATE_DATA_TRAIT__[key](value);
                }
            },
            prerender: function() {
            let parentElement = this.parentElement;
            let parentReactive = null;
            this.section('html:lang', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'vi');
            this.section('meta:og:type', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'article');
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "blogCssUrl": blog['css_url']});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-blog-banner" }], attrs: { "id": { type: 'static', value: "yblogtitle" } } };
            const __sc2 = { classes: [{ type: 'static', value: "y360-blog-banner-bar" }, { type: 'static', value: "mbd" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-blog-banner-title" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-blog-banner-desc" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-blog-subnav" }], attrs: { "aria-label": { type: 'static', value: "Điều hướng trong Blog" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "ycntmod" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-box-head" }, { type: 'static', value: "rctop" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "mbd" }, { type: 'static', value: "bd" }] };
            const __sc9 = { attrs: { "style": { type: 'static', value: "margin:0 0 6px;font-size:22px;" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-highlight-star" }] };
            const __sc11 = { classes: [{ type: 'static', value: "y360-post-meta" }] };
            const __sc12 = { classes: [{ type: 'static', value: "y360-badge" }] };
            const __sc13 = { classes: [{ type: 'static', value: "platform-protected-island" }], attrs: { "style": { type: 'static', value: "display:flex;gap:8px;margin-bottom:14px;" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'static', value: "/cai-dat-blog" } } };
            const __sc15 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc16 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-danger" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc17 = { classes: [{ type: 'static', value: "y360-prose" }] };
            const __sc18 = { classes: [{ type: 'static', value: "y360-quote-source" }] };
            const __sc19 = { classes: [{ type: 'static', value: "platform-protected-island" }] };
            const __sc20 = { classes: [{ type: 'static', value: "y360-signature" }] };
            const __sc21 = { attrs: { "style": { type: 'static', value: "display:flex;gap:6px;flex-wrap:wrap;margin-top:16px;" } } };
            const __sc22 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "ycntmod" }], attrs: { "id": { type: 'static', value: "comments" } } };
            const __sc23 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc24 = { attrs: { "style": { type: 'static', value: "flex:1;" } } };
            const __sc25 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;gap:8px;" } } };
            const __sc26 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);margin-left:6px;" } } };
            const __sc27 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc28 = { attrs: { "style": { type: 'static', value: "margin:6px 0 0;white-space:pre-line;" } } };
            const __sc29 = { attrs: { "style": { type: 'static', value: "margin-top:6px;" } } };
            const __sc30 = { attrs: { "style": { type: 'static', value: "cursor:pointer;font-size:12px;" } } };
            const __sc31 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc32 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc33 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);margin-top:10px;" } } };
            const __sc34 = { attrs: { "style": { type: 'static', value: "margin-top:10px;" } } };
            const __sc35 = { attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings", "post"] }, () => post['title'] + ' — ' + blogSettings['blog_title']);
            this.section('meta:description', { type: 'reactive', contentType: 'text', stateKeys: ["post"] }, () => post['excerpt'] !== '' ? post['excerpt'] : __site['seo']['meta_description']);
            this.section('meta:og:image', { type: 'reactive', contentType: 'text', stateKeys: ["post"] }, () => post['cover_url'] !== '' ? post['cover_url'] : __site['seo']['og_image_url']);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                { classes: [{ type: 'static', value: "y360-blog-canvas" }, { type: 'dynamic', factory: () => `y360-font-${blogSettings['blog_font']}`, stateKeys: ["blogSettings"] }, { type: 'dynamic', factory: () => `y360-pattern-${blogSettings['blog_bg_pattern']}`, stateKeys: ["blogSettings"] }], attrs: { "id": { type: 'static', value: "blog-canvas" }, "data-blog-id": { type: 'binding', value: blog['id'], factory: () => blog['id'], stateKeys: ["blog"] }, "data-blog-slug": { type: 'binding', value: blog['slug'], factory: () => blog['slug'], stateKeys: ["blog"] }, "data-blog-title": { type: 'binding', value: blogSettings['blog_title'], factory: () => blogSettings['blog_title'], stateKeys: ["blogSettings"] }, "data-page-context": { type: 'binding', value: pageContext, factory: () => pageContext, stateKeys: ["pageContext"] }, "data-theme-css-url": { type: 'binding', value: blog['css_url'], factory: () => blog['css_url'], stateKeys: ["blog"] }, "data-audio-config": { type: 'binding', value: App.Helper.json_encode(audioConfig), factory: () => App.Helper.json_encode(audioConfig), stateKeys: ["audioConfig"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "div", parentElement,
                    __sc1,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-11r1`, "if", parentReactive, parentElement, ["blogSettings"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (blogSettings['header_image_url'] !== '') {
                            reactiveContents.push(
                            this.html(`scontent-11r1k11`, "div", parentElement, { classes: [{ type: 'static', value: "y360-profile-cover" }], attrs: { "style": { type: 'binding', value: `background-image:url('${blogSettings['header_image_url']}')`, factory: () => `background-image:url('${blogSettings['header_image_url']}')`, stateKeys: ["blogSettings"] } } }),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.html(`scontent-111`, "div", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1111`, "div", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-11111`, "div", parentElement,
                                __sc3,
                                (parentElement: any) => [
                                this.output(`scontent-11111o1`, parentElement, true, ["blogSettings"], (parentElement: any) => blogSettings['blog_title'])
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1111r1`, "if", parentReactive, parentElement, ["blogSettings"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (blogSettings['blog_description'] !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1111r1k11`, "p", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.output(`scontent-1111r1k11o1`, parentElement, true, ["blogSettings"], (parentElement: any) => blogSettings['blog_description'])
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                    ')
                        ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-112`, "nav", parentElement,
                        __sc5,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1121`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: blog['home_url'], factory: () => blog['home_url'], stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text(String(App.Helper.trans('y360.portal.nav_home') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1122`, "a", parentElement,
                            { classes: [{ type: 'static', value: "is-active" }], attrs: { "href": { type: 'binding', value: blog['entries_url'], factory: () => blog['entries_url'], stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text(String(App.Helper.trans('y360.portal.nav_entries') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1123`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `${blog['home_url']}/album`, factory: () => `${blog['home_url']}/album`, stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text('Album ảnh')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1124`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: blog['guestbook_url'], factory: () => blog['guestbook_url'], stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text(String(App.Helper.trans('y360.portal.nav_guestbook') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1125`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: blog['profile_url'], factory: () => blog['profile_url'], stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text(String(App.Helper.trans('y360.portal.nav_profile') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "article", parentElement,
                    __sc6,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "div", parentElement,
                        __sc7,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1211`, "span", parentElement, {}, (parentElement: any) => [
                            this.output(`scontent-1211o1`, parentElement, true, ["post"], (parentElement: any) => post['title'])
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1212`, "span", parentElement, {}, (parentElement: any) => [
                            this.output(`scontent-1212o1`, parentElement, true, ["post"], (parentElement: any) => post['published_label'])
                        ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-122`, "div", parentElement,
                        __sc8,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1221`, "h1", parentElement,
                            __sc9,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1221r1`, "if", parentReactive, parentElement, ["post"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (post['is_highlighted']) {
                                    reactiveContents.push(
                                    this.html(`scontent-1221r1k11`, "span", parentElement,
                                        __sc10,
                                        (parentElement: any) => [
                                        this.text('★')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.output(`scontent-1221o1`, parentElement, true, ["post"], (parentElement: any) => post['title']),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1222`, "div", parentElement,
                            __sc11,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12221`, "span", parentElement, {}, (parentElement: any) => [
                                this.text('Tác giả: '),
                                this.html(`scontent-122211`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: blog['home_url'], factory: () => blog['home_url'], stateKeys: ["blog"] } } },
                                    (parentElement: any) => [
                                    this.output(`scontent-122211o1`, parentElement, true, ["author"], (parentElement: any) => author['display_name'])
                                    ])
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12222`, "span", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-12222o1`, parentElement, true, ["post"], (parentElement: any) => post['published_label'])
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12223`, "span", parentElement,
                                __sc12,
                                (parentElement: any) => [
                                this.output(`scontent-12223o1`, parentElement, true, ["post"], (parentElement: any) => post['visibility_label'])
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1222r1`, "if", parentReactive, parentElement, ["post"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (post['is_scheduled']) {
                                    reactiveContents.push(
                                    this.html(`scontent-1222r1k11`, "span", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.text('⏰ Đang hẹn giờ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1222r2`, "if", parentReactive, parentElement, ["post"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if ((post['folder_name'] ?? '') !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1222r2k11`, "span", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.text('📁 '),
                                        this.output(`scontent-1222r2k11o1`, parentElement, true, ["post"], (parentElement: any) => post['folder_name'])
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1222r3`, "if", parentReactive, parentElement, ["post"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (post['mood'] !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1222r3k11`, "span", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.output(`scontent-1222r3k11o1`, parentElement, true, ["post"], (parentElement: any) => post['mood'])
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.html(`scontent-12224`, "span", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-12224o1`, parentElement, true, ["post"], (parentElement: any) => post['view_count']),
                                this.text(' '),
                                this.text(String(App.Helper.trans('y360.blog.views') ?? ''))
                            ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r1`, "if", parentReactive, parentElement, ["canManage"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (canManage) {
                                reactiveContents.push(
                                this.html(`scontent-122r1k11`, "div", parentElement,
                                    __sc13,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r1k111`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: post['edit_url'], factory: () => post['edit_url'], stateKeys: ["post"] } } },
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.blog.edit') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r1k112`, "a", parentElement,
                                        __sc14,
                                        (parentElement: any) => [
                                        this.text('🎨 Blog Studio')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r1k113`, "form", parentElement,
                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/blog/${post['id']}`, factory: () => `/blog/${post['id']}`, stateKeys: ["post"] } } },
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-122r1k1131`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-122r1k1132`, "input", parentElement, __sc15),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-122r1k1133`, "button", parentElement,
                                            __sc16,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.blog.delete') ?? ''))
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1223`, "div", parentElement,
                            __sc17,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.output(`scontent-1223o1`, parentElement, false, ["post"], (parentElement: any) => post['content_html']),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r2`, "if", parentReactive, parentElement, ["quoted"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(quoted) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r2k11`, "p", parentElement,
                                    __sc18,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        ❝'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-122r2k11r1`, "if", parentReactive, parentElement, ["quoted"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (quoted['url'] !== '') {
                                            reactiveContents.push(
                                            this.html(`scontent-122r2k11r1k11`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Trích từ bài '),
                                                this.html(`scontent-122r2k11r1k111`, "a", parentElement,
                                                    { attrs: { "href": { type: 'binding', value: quoted['url'], factory: () => quoted['url'], stateKeys: ["quoted"] } } },
                                                    (parentElement: any) => [
                                                    this.output(`scontent-122r2k11r1k111o1`, parentElement, true, ["quoted"], (parentElement: any) => quoted['title'])
                                                    ]),
                                                this.text(' của '),
                                                this.output(`scontent-122r2k11r1k11o1`, parentElement, true, ["quoted"], (parentElement: any) => quoted['author'])
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-122r2k11r2`, "if", parentReactive, parentElement, ["quoted"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (quoted['url'] === '') {
                                            reactiveContents.push(
                                            this.html(`scontent-122r2k11r2k11`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Bài được trích dẫn không còn xem được.')
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-122r3`, "if", parentReactive, parentElement, ["quoteUrl"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (quoteUrl !== '') {
                                reactiveContents.push(
                                this.html(`scontent-122r3k11`, "p", parentElement,
                                    __sc19,
                                    (parentElement: any) => [
                                    this.html(`scontent-122r3k111`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: quoteUrl, factory: () => quoteUrl, stateKeys: ["quoteUrl"] } } },
                                        (parentElement: any) => [
                                        this.text('❝ Trích dẫn về blog')
                                        ])
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r4`, "if", parentReactive, parentElement, ["blogSettings"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (blogSettings['blog_signature'] !== '') {
                                reactiveContents.push(
                                this.html(`scontent-122r4k11`, "div", parentElement,
                                    __sc20,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.output(`scontent-122r4k11o1`, parentElement, true, ["blogSettings"], (parentElement: any) => blogSettings['blog_signature']),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r5`, "if", parentReactive, parentElement, ["post"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(post['tags']) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r5k11`, "div", parentElement,
                                    __sc21,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-122r5k11l1`, "foreach", parentReactive, parentElement, ["post"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(post['tags'], (tag: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-122r5k11l11-${tag['slug']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-badge" }], attrs: { "href": { type: 'binding', value: `${blog['entries_url']}?tag=${tag['slug']}`, factory: () => `${blog['entries_url']}?tag=${tag['slug']}`, stateKeys: ["blog"] } } },
                                                (parentElement: any) => [
                                                this.text('#'),
                                                this.output(`scontent-122r5k11l11o1-${tag['slug']}`, parentElement, true, [], (parentElement: any) => tag['name'])
                                                ]),
                                            this.text('\n')
                                        ], (tag: any) => tag['slug'], true, "block-content-div-1-article-2-div-2-rc-if-5-case_1-div-1-foreach-1", 1, ["blog"])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-13`, "section", parentElement,
                    __sc22,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-131`, "div", parentElement,
                        __sc7,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1311`, "span", parentElement, {}, (parentElement: any) => [
                            this.text(String(App.Helper.trans('y360.blog.comments_heading') ?? '')),
                            this.text(' ('),
                            this.output(`scontent-1311o1`, parentElement, true, ["comments"], (parentElement: any) => App.Helper.count(comments)),
                            this.text(')')
                        ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-132`, "div", parentElement,
                        __sc8,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-132r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(formErrors) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-132r1k11`, "div", parentElement,
                                    __sc23,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-132r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-132r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-132r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                            ]),
                                            this.text('\n')
                                        ], undefined, true, "block-content-div-1-section-3-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-132l2`, "foreach", parentReactive, parentElement, ["comments"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(comments, (comment: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-132l21-${comment['id']}`, "div", parentElement,
                                    { classes: [{ type: 'static', value: "y360-post-card" }, { type: 'dynamic', factory: () => `${comment['is_reply'] ? 'y360-comment-reply' : ''}`, stateKeys: [] }], attrs: { "style": { type: 'static', value: "display:flex;gap:10px;align-items:flex-start;" } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132l211-${comment['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: comment['author_avatar'], factory: () => comment['author_avatar'], stateKeys: [] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132l212-${comment['id']}`, "div", parentElement,
                                        __sc24,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-132l2121-${comment['id']}`, "div", parentElement,
                                            __sc25,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-132l21211-${comment['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-132l212111-${comment['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-132l2121111-${comment['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: comment['author_url'], factory: () => comment['author_url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-132l2121111o1-${comment['id']}`, parentElement, true, [], (parentElement: any) => comment['author_name'])
                                                        ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-132l212112-${comment['id']}`, "small", parentElement,
                                                    __sc26,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-132l212112o1-${comment['id']}`, parentElement, true, [], (parentElement: any) => comment['created_label'])
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-132l2121r1-${comment['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (comment['can_delete']) {
                                                    reactiveContents.push(
                                                    this.html(`scontent-132l2121r1k11-${comment['id']}`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/binh-luan/${comment['id']}`, factory: () => `/binh-luan/${comment['id']}`, stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-132l2121r1k111-${comment['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-132l2121r1k112-${comment['id']}`, "input", parentElement, __sc15),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-132l2121r1k113-${comment['id']}`, "button", parentElement,
                                                            __sc27,
                                                            (parentElement: any) => [
                                                            this.text('Xóa')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-132l2122-${comment['id']}`, "p", parentElement,
                                            __sc28,
                                            (parentElement: any) => [
                                            this.output(`scontent-132l2122o1-${comment['id']}`, parentElement, false, [], (parentElement: any) => comment['content_html'])
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-132l212r1-${comment['id']}`, "if", parentReactive, parentElement, ["canComment"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (canComment && !comment['is_reply']) {
                                                reactiveContents.push(
                                                this.html(`scontent-132l212r1k11-${comment['id']}`, "details", parentElement,
                                                    __sc29,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-132l212r1k111-${comment['id']}`, "summary", parentElement,
                                                        __sc30,
                                                        (parentElement: any) => [
                                                        this.text('Trả lời')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-132l212r1k112-${comment['id']}`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "margin-top:6px;" }, "action": { type: 'binding', value: `/blog/${post['id']}/binh-luan`, factory: () => `/blog/${post['id']}/binh-luan`, stateKeys: ["post"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-132l212r1k1121-${comment['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-132l212r1k1122-${comment['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "parent_id" }, "value": { type: 'binding', value: comment['id'], factory: () => comment['id'], stateKeys: [] } } }),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-132l212r1k1123-${comment['id']}`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "name": { type: 'static', value: "content" }, "rows": { type: 'static', value: "2" }, "maxlength": { type: 'static', value: "2000" }, "required": { type: 'static', value: true }, "aria-label": { type: 'static', value: "Nội dung trả lời" } }, content: { factory: () => '', stateKeys: [] } }),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-132l212r1k1124-${comment['id']}`, "button", parentElement,
                                                            __sc31,
                                                            (parentElement: any) => [
                                                            this.text('Gửi trả lời')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                            ], (comment: any) => comment['id'], true, "block-content-div-1-section-3-div-2-foreach-2", 1, ["canComment", "csrfToken", "post"])
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-132r3`, "if", parentReactive, parentElement, ["canComment"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (canComment) {
                                reactiveContents.push(
                                this.html(`scontent-132r3k11`, "form", parentElement,
                                    { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "margin-top:14px;" }, "action": { type: 'binding', value: `/blog/${post['id']}/binh-luan`, factory: () => `/blog/${post['id']}/binh-luan`, stateKeys: ["post"] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132r3k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132r3k112`, "div", parentElement,
                                        __sc32,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-132r3k1121`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "name": { type: 'static', value: "content" }, "rows": { type: 'static', value: "3" }, "maxlength": { type: 'static', value: "2000" }, "required": { type: 'static', value: true }, "placeholder": { type: 'binding', value: App.Helper.trans('y360.blog.comment_placeholder'), factory: () => App.Helper.trans('y360.blog.comment_placeholder'), stateKeys: [] } }, content: { factory: () => '', stateKeys: [] } }),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132r3k113`, "button", parentElement,
                                        __sc31,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.blog.comment_submit') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-132r4`, "if", parentReactive, parentElement, ["post"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (!post['allow_comments']) {
                                reactiveContents.push(
                                this.html(`scontent-132r4k11`, "p", parentElement,
                                    __sc33,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.blog.comment_disabled') ?? ''))
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-132r5`, "if", parentReactive, parentElement, ["authUser", "post"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (post['allow_comments'] && App.Helper.count(authUser) === 0) {
                                reactiveContents.push(
                                this.html(`scontent-132r5k11`, "p", parentElement,
                                    __sc34,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132r5k111`, "a", parentElement,
                                        __sc35,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.blog.comment_login') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('    ')
            ]);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "blogCssUrl": blog['css_url']});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;