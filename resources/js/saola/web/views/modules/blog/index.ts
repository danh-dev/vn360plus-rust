import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.blog.index';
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
    prerenderSections: ["html:lang","meta:title","meta:description","meta:og:image"]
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
    pageContext?: string;
    blog?: Record<string, any>;
    audioConfig?: Record<string, any>;
    author?: Record<string, any>;
    blogSettings?: Record<string, any>;
    isOwner?: boolean;
    latestBlast?: Record<string, any>;
    authorTags?: Record<string, any>[];
    folders?: Record<string, any>[];
    recentVisitors?: Record<string, any>[];
    posts?: Record<string, any>[];
    activeTag?: string;
    activeFolder?: string;
    activeMonth?: string;
    activeQuery?: string;
    currentPage?: number;
    lastPage?: number;
    prevUrl?: string;
    nextUrl?: string;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', pageContext = 'blog', blog = {}, audioConfig = {}, author = {}, blogSettings = {}, isOwner = false, latestBlast = {}, authorTags = [], folders = [], recentVisitors = [], posts = [], activeTag = '', activeFolder = '', activeMonth = '', activeQuery = '', currentPage = 1, lastPage = 1, prevUrl = '', nextUrl = ''}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; pageContext?: string; blog?: Record<string, any>; audioConfig?: Record<string, any>; author?: Record<string, any>; blogSettings?: Record<string, any>; isOwner?: boolean; latestBlast?: Record<string, any>; authorTags?: Record<string, any>[]; folders?: Record<string, any>[]; recentVisitors?: Record<string, any>[]; posts?: Record<string, any>[]; activeTag?: string; activeFolder?: string; activeMonth?: string; activeQuery?: string; currentPage?: number; lastPage?: number; prevUrl?: string; nextUrl?: string } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('pageContext', pageContext);
        __STATE__.__.register('blog', blog);
        __STATE__.__.register('audioConfig', audioConfig);
        __STATE__.__.register('author', author);
        __STATE__.__.register('blogSettings', blogSettings);
        __STATE__.__.register('isOwner', isOwner);
        __STATE__.__.register('latestBlast', latestBlast);
        __STATE__.__.register('authorTags', authorTags);
        __STATE__.__.register('folders', folders);
        __STATE__.__.register('recentVisitors', recentVisitors);
        __STATE__.__.register('posts', posts);
        __STATE__.__.register('activeTag', activeTag);
        __STATE__.__.register('activeFolder', activeFolder);
        __STATE__.__.register('activeMonth', activeMonth);
        __STATE__.__.register('activeQuery', activeQuery);
        __STATE__.__.register('currentPage', currentPage);
        __STATE__.__.register('lastPage', lastPage);
        __STATE__.__.register('prevUrl', prevUrl);
        __STATE__.__.register('nextUrl', nextUrl);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.pageContext = (__next: any) => { pageContext = __next; updateStateByKey('pageContext', __next); };
        __UPDATE_DATA_TRAIT__.blog = (__next: any) => { blog = __next; updateStateByKey('blog', __next); };
        __UPDATE_DATA_TRAIT__.audioConfig = (__next: any) => { audioConfig = __next; updateStateByKey('audioConfig', __next); };
        __UPDATE_DATA_TRAIT__.author = (__next: any) => { author = __next; updateStateByKey('author', __next); };
        __UPDATE_DATA_TRAIT__.blogSettings = (__next: any) => { blogSettings = __next; updateStateByKey('blogSettings', __next); };
        __UPDATE_DATA_TRAIT__.isOwner = (__next: any) => { isOwner = __next; updateStateByKey('isOwner', __next); };
        __UPDATE_DATA_TRAIT__.latestBlast = (__next: any) => { latestBlast = __next; updateStateByKey('latestBlast', __next); };
        __UPDATE_DATA_TRAIT__.authorTags = (__next: any) => { authorTags = __next; updateStateByKey('authorTags', __next); };
        __UPDATE_DATA_TRAIT__.folders = (__next: any) => { folders = __next; updateStateByKey('folders', __next); };
        __UPDATE_DATA_TRAIT__.recentVisitors = (__next: any) => { recentVisitors = __next; updateStateByKey('recentVisitors', __next); };
        __UPDATE_DATA_TRAIT__.posts = (__next: any) => { posts = __next; updateStateByKey('posts', __next); };
        __UPDATE_DATA_TRAIT__.activeTag = (__next: any) => { activeTag = __next; updateStateByKey('activeTag', __next); };
        __UPDATE_DATA_TRAIT__.activeFolder = (__next: any) => { activeFolder = __next; updateStateByKey('activeFolder', __next); };
        __UPDATE_DATA_TRAIT__.activeMonth = (__next: any) => { activeMonth = __next; updateStateByKey('activeMonth', __next); };
        __UPDATE_DATA_TRAIT__.activeQuery = (__next: any) => { activeQuery = __next; updateStateByKey('activeQuery', __next); };
        __UPDATE_DATA_TRAIT__.currentPage = (__next: any) => { currentPage = __next; updateStateByKey('currentPage', __next); };
        __UPDATE_DATA_TRAIT__.lastPage = (__next: any) => { lastPage = __next; updateStateByKey('lastPage', __next); };
        __UPDATE_DATA_TRAIT__.prevUrl = (__next: any) => { prevUrl = __next; updateStateByKey('prevUrl', __next); };
        __UPDATE_DATA_TRAIT__.nextUrl = (__next: any) => { nextUrl = __next; updateStateByKey('nextUrl', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "pageContext", "blog", "audioConfig", "author", "blogSettings", "isOwner", "latestBlast", "authorTags", "folders", "recentVisitors", "posts", "activeTag", "activeFolder", "activeMonth", "activeQuery", "currentPage", "lastPage", "prevUrl", "nextUrl"];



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
            const __sc5 = { classes: [{ type: 'static', value: "platform-protected-island" }], attrs: { "style": { type: 'static', value: "display:flex;gap:8px;flex-wrap:wrap;align-items:center;" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'static', value: "/viet-bai" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'static', value: "/cai-dat-blog" } } };
            const __sc8 = { classes: [{ type: 'static', value: "y360-blog-subnav" }], attrs: { "aria-label": { type: 'static', value: "Điều hướng trong Blog" } } };
            const __sc9 = { classes: [{ type: 'static', value: "y360-col-primary" }] };
            const __sc10 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "ycntmod" }] };
            const __sc11 = { classes: [{ type: 'static', value: "y360-box-head" }, { type: 'static', value: "rctop" }] };
            const __sc12 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "mbd" }, { type: 'static', value: "bd" }], attrs: { "style": { type: 'static', value: "display:flex;gap:10px;align-items:center;" } } };
            const __sc13 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "ycntmod" }], attrs: { "id": { type: 'static', value: "folder" } } };
            const __sc15 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "mbd" }, { type: 'static', value: "bd" }] };
            const __sc16 = { classes: [{ type: 'static', value: "list" }, { type: 'static', value: "y360-module-list" }] };
            const __sc17 = { classes: [{ type: 'static', value: "y360-badge" }] };
            const __sc18 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "mbd" }, { type: 'static', value: "bd" }], attrs: { "style": { type: 'static', value: "display:flex;gap:6px;flex-wrap:wrap;" } } };
            const __sc19 = { classes: [{ type: 'static', value: "y360-col-main" }] };
            const __sc20 = { classes: [{ type: 'static', value: "y360-blast-banner" }] };
            const __sc21 = { classes: [{ type: 'static', value: "y360-blast-icon" }] };
            const __sc22 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-ok" }], attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;" } } };
            const __sc23 = { attrs: { "style": { type: 'static', value: "margin:0 0 4px;font-size:17px;" } } };
            const __sc24 = { classes: [{ type: 'static', value: "y360-post-meta" }] };
            const __sc25 = { attrs: { "style": { type: 'static', value: "margin:0 0 8px;" } } };
            const __sc26 = { attrs: { "style": { type: 'static', value: "display:flex;gap:6px;flex-wrap:wrap;" } } };
            const __sc27 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;margin-top:16px;" } } };
            const __sc28 = { classes: [{ type: 'static', value: "y360-col-secondary" }] };
            const __sc29 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "mbd" }, { type: 'static', value: "bd" }], attrs: { "style": { type: 'static', value: "white-space:pre-line;" } } };
            const __sc30 = { attrs: { "style": { type: 'static', value: "display:flex;align-items:center;gap:8px;margin-bottom:8px;" } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['blog_title'] + ' — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['blog_description'] !== '' ? blogSettings['blog_description'] : __site['seo']['meta_description']);
            this.section('meta:og:image', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['header_image_url'] !== '' ? blogSettings['header_image_url'] : __site['seo']['og_image_url']);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                { classes: [{ type: 'static', value: "y360-blog-canvas" }, { type: 'dynamic', factory: () => `y360-font-${blogSettings['blog_font']}`, stateKeys: ["blogSettings"] }, { type: 'dynamic', factory: () => `y360-pattern-${blogSettings['blog_bg_pattern']}`, stateKeys: ["blogSettings"] }, { type: 'dynamic', factory: () => `y360-preset-${blog['layout_preset']}`, stateKeys: ["blog"] }, { type: 'dynamic', factory: () => `y360-layout-${blogSettings['blog_layout']}`, stateKeys: ["blogSettings"] }], attrs: { "id": { type: 'static', value: "blog-canvas" }, "data-blog-id": { type: 'binding', value: blog['id'], factory: () => blog['id'], stateKeys: ["blog"] }, "data-blog-slug": { type: 'binding', value: blog['slug'], factory: () => blog['slug'], stateKeys: ["blog"] }, "data-blog-title": { type: 'binding', value: blogSettings['blog_title'], factory: () => blogSettings['blog_title'], stateKeys: ["blogSettings"] }, "data-page-context": { type: 'binding', value: pageContext, factory: () => pageContext, stateKeys: ["pageContext"] }, "data-theme-css-url": { type: 'binding', value: blog['css_url'], factory: () => blog['css_url'], stateKeys: ["blog"] }, "data-audio-config": { type: 'binding', value: App.Helper.json_encode(audioConfig), factory: () => App.Helper.json_encode(audioConfig), stateKeys: ["audioConfig"] } } },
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
                            this.html(`scontent-11111`, "h1", parentElement,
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
                        this.text('                    '),
                        this.html(`scontent-1112`, "div", parentElement,
                            __sc5,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1112r1`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (isOwner) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r1k11`, "a", parentElement,
                                        __sc6,
                                        (parentElement: any) => [
                                        this.text('✍️ '),
                                        this.text(String(App.Helper.trans('y360.nav.write') ?? ''))
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1112r2`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (isOwner) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r2k11`, "a", parentElement,
                                        __sc7,
                                        (parentElement: any) => [
                                        this.text('🎨 Blog Studio')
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
                        __sc8,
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
                this.html(`scontent-12`, "div", parentElement,
                    { classes: [{ type: 'static', value: "y360-layout" }, { type: 'dynamic', factory: () => `y360-layout-${blogSettings['blog_layout']}`, stateKeys: ["blogSettings"] }] },
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "aside", parentElement,
                        __sc9,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1211`, "section", parentElement,
                            __sc10,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12111`, "div", parentElement,
                                __sc11,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121111`, "span", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-121111o1`, parentElement, true, ["author"], (parentElement: any) => author['display_name'])
                                ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121112`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: blog['rss_url'], factory: () => blog['rss_url'], stateKeys: ["blog"] } } },
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.profile.rss_feed') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12112`, "div", parentElement,
                                __sc12,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121121`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: author['avatar_url'], factory: () => author['avatar_url'], stateKeys: ["author"] } } }),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121122`, "div", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1211221`, "div", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-12112211`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: blog['home_url'], factory: () => blog['home_url'], stateKeys: ["blog"] } } },
                                            (parentElement: any) => [
                                            this.html(`scontent-121122111`, "strong", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-121122111o1`, parentElement, true, ["author"], (parentElement: any) => author['display_name'])
                                            ])
                                            ])
                                    ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1211222`, "div", parentElement,
                                        __sc13,
                                        (parentElement: any) => [
                                        this.output(`scontent-1211222o1`, parentElement, true, ["author"], (parentElement: any) => '@' + author['username'])
                                        ]),
                                    this.text('\n'),
                                    this.text('                            ')
                                ]),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-121r1`, "if", parentReactive, parentElement, ["folders"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(folders) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-121r1k11`, "section", parentElement,
                                    __sc14,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-121r1k111`, "div", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.html(`scontent-121r1k1111`, "span", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.portal.folder_label') ?? ''))
                                        ])
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-121r1k112`, "div", parentElement,
                                        __sc15,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-121r1k1121`, "ul", parentElement,
                                            __sc16,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-121r1k1121l1`, "foreach", parentReactive, parentElement, ["folders"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(folders, (f: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-121r1k1121l11-${f['id']}`, "li", parentElement, {}, (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-121r1k1121l111-${f['id']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: f['url'], factory: () => f['url'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.text('📁 '),
                                                            this.output(`scontent-121r1k1121l111o1-${f['id']}`, parentElement, true, [], (parentElement: any) => f['name'])
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-121r1k1121l112-${f['id']}`, "span", parentElement,
                                                            __sc17,
                                                            (parentElement: any) => [
                                                            this.output(`scontent-121r1k1121l112o1-${f['id']}`, parentElement, true, [], (parentElement: any) => f['count'])
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                    ]),
                                                    this.text('\n')
                                                ], (f: any) => f['id'], true, "block-content-div-1-div-2-aside-1-rc-if-1-case_1-section-1-div-2-ul-1-foreach-1", 1, [])
                                            }),
                                            this.text('                            ')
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
                        this.reactive(`scontent-121r2`, "if", parentReactive, parentElement, ["authorTags", "blogSettings"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (blogSettings['show_tags'] && App.Helper.count(authorTags) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-121r2k11`, "section", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-121r2k111`, "div", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.html(`scontent-121r2k1111`, "span", parentElement, {}, (parentElement: any) => [
                                            this.text('Thẻ bài viết')
                                        ])
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-121r2k112`, "div", parentElement,
                                        __sc18,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-121r2k112l1`, "foreach", parentReactive, parentElement, ["authorTags"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(authorTags, (tag: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-121r2k112l11-${tag['slug']}`, "a", parentElement,
                                                    { classes: [{ type: 'static', value: "y360-badge" }], attrs: { "href": { type: 'binding', value: `${blog['entries_url']}?tag=${tag['slug']}`, factory: () => `${blog['entries_url']}?tag=${tag['slug']}`, stateKeys: ["blog"] } } },
                                                    (parentElement: any) => [
                                                    this.text('#'),
                                                    this.output(`scontent-121r2k112l11o1-${tag['slug']}`, parentElement, true, [], (parentElement: any) => tag['name'])
                                                    ]),
                                                this.text('\n')
                                            ], (tag: any) => tag['slug'], true, "block-content-div-1-div-2-aside-1-rc-if-2-case_1-section-1-div-2-foreach-1", 1, ["blog"])
                                        }),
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
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-122`, "div", parentElement,
                        __sc19,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r1`, "if", parentReactive, parentElement, ["blogSettings", "latestBlast"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (blogSettings['show_blast'] && App.Helper.count(latestBlast) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r1k11`, "div", parentElement,
                                    __sc20,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r1k111`, "span", parentElement,
                                        __sc21,
                                        (parentElement: any) => [
                                        this.output(`scontent-122r1k111o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['symbol'])
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r1k112`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-122r1k1121`, "span", parentElement,
                                            __sc17,
                                            (parentElement: any) => [
                                            this.output(`scontent-122r1k1121o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['mood_symbol']),
                                            this.text(' '),
                                            this.output(`scontent-122r1k1121o2`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['mood_label'])
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-122r1k1122`, "span", parentElement, {}, (parentElement: any) => [
                                            this.output(`scontent-122r1k1122o1`, parentElement, false, ["latestBlast"], (parentElement: any) => latestBlast['content_html'])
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
                        this.html(`scontent-1221`, "section", parentElement,
                            __sc10,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12211`, "div", parentElement,
                                __sc11,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-122111`, "span", parentElement, {}, (parentElement: any) => [
                                    this.text('Danh sách bài viết')
                                ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-122112`, "span", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-122112o1`, parentElement, true, ["blogSettings"], (parentElement: any) => blogSettings['posts_per_page']),
                                    this.text(' bài/trang')
                                ]),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12212`, "div", parentElement,
                                __sc15,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.reactive(`scontent-12212r1`, "if", parentReactive, parentElement, ["activeFolder", "activeMonth", "activeQuery", "activeTag"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (activeTag !== '' || activeFolder !== '' || activeMonth !== '' || activeQuery !== '') {
                                        reactiveContents.push(
                                        this.html(`scontent-12212r1k11`, "div", parentElement,
                                            __sc22,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-12212r1k111`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    Đang lọc:'),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-12212r1k111r1`, "if", parentReactive, parentElement, ["activeTag"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (activeTag !== '') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-12212r1k111r1k11`, "strong", parentElement, {}, (parentElement: any) => [
                                                            this.text('#'),
                                                            this.output(`scontent-12212r1k111r1k11o1`, parentElement, true, ["activeTag"], (parentElement: any) => activeTag),
                                                            this.text(' ')
                                                        ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                                    '),
                                                this.reactive(`scontent-12212r1k111r2`, "if", parentReactive, parentElement, ["activeFolder"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (activeFolder !== '') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-12212r1k111r2k11`, "strong", parentElement, {}, (parentElement: any) => [
                                                            this.text('📁 '),
                                                            this.output(`scontent-12212r1k111r2k11o1`, parentElement, true, ["activeFolder"], (parentElement: any) => activeFolder),
                                                            this.text(' ')
                                                        ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                                    '),
                                                this.reactive(`scontent-12212r1k111r3`, "if", parentReactive, parentElement, ["activeMonth"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (activeMonth !== '') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-12212r1k111r3k11`, "strong", parentElement, {}, (parentElement: any) => [
                                                            this.text('📅 '),
                                                            this.output(`scontent-12212r1k111r3k11o1`, parentElement, true, ["activeMonth"], (parentElement: any) => activeMonth),
                                                            this.text(' ')
                                                        ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                                    '),
                                                this.reactive(`scontent-12212r1k111r4`, "if", parentReactive, parentElement, ["activeQuery"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (activeQuery !== '') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-12212r1k111r4k11`, "strong", parentElement, {}, (parentElement: any) => [
                                                            this.text('"'),
                                                            this.output(`scontent-12212r1k111r4k11o1`, parentElement, true, ["activeQuery"], (parentElement: any) => activeQuery),
                                                            this.text('"')
                                                        ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                                ')
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-12212r1k112`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: blog['entries_url'], factory: () => blog['entries_url'], stateKeys: ["blog"] } } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.blog.clear_filter') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('\n'),
                                this.text('                            '),
                                this.reactive(`scontent-12212r2`, "if", parentReactive, parentElement, ["posts"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (App.Helper.count(posts) === 0) {
                                        reactiveContents.push(
                                        this.html(`scontent-12212r2k11`, "p", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.profile.no_posts') ?? ''))
                                        ]),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('\n'),
                                this.text('                            '),
                                this.reactive(`scontent-12212l3`, "foreach", parentReactive, parentElement, ["posts"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(posts, (post: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`scontent-12212l31-${post['id']}`, "article", parentElement,
                                            { classes: [{ type: 'static', value: "y360-post-card" }, { type: 'dynamic', factory: () => `${post['is_highlighted'] ? 'is-highlighted' : ''}`, stateKeys: [] }] },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-12212l311-${post['id']}`, "h2", parentElement,
                                                __sc23,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-12212l311r1-${post['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (post['is_highlighted']) {
                                                        reactiveContents.push(
                                                        this.html(`scontent-12212l311r1k11-${post['id']}`, "span", parentElement,
                                                            { classes: [{ type: 'static', value: "y360-highlight-star" }], attrs: { "title": { type: 'binding', value: App.Helper.trans('y360.portal.highlighted_badge'), factory: () => App.Helper.trans('y360.portal.highlighted_badge'), stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.text('★')
                                                            ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                                    '),
                                                this.html(`scontent-12212l3111-${post['id']}`, "a", parentElement,
                                                    { attrs: { "href": { type: 'binding', value: post['url'], factory: () => post['url'], stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.output(`scontent-12212l3111o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['title'])
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-12212l312-${post['id']}`, "div", parentElement,
                                                __sc24,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-12212l3121-${post['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-12212l3121o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['published_label'])
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-12212l3122-${post['id']}`, "span", parentElement,
                                                    __sc17,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-12212l3122o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['visibility_label'])
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-12212l312r1-${post['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (post['folder_name'] !== '') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-12212l312r1k11-${post['id']}`, "span", parentElement,
                                                            __sc17,
                                                            (parentElement: any) => [
                                                            this.text('📁 '),
                                                            this.output(`scontent-12212l312r1k11o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['folder_name'])
                                                            ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                                    '),
                                                this.reactive(`scontent-12212l312r2-${post['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (post['mood'] !== '') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-12212l312r2k11-${post['id']}`, "span", parentElement,
                                                            __sc17,
                                                            (parentElement: any) => [
                                                            this.output(`scontent-12212l312r2k11o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['mood'])
                                                            ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                                    '),
                                                this.html(`scontent-12212l3123-${post['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-12212l3123o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['view_count']),
                                                    this.text(' '),
                                                    this.output(`scontent-12212l3123o2-${post['id']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.views'))
                                                ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-12212l313-${post['id']}`, "p", parentElement,
                                                __sc25,
                                                (parentElement: any) => [
                                                this.output(`scontent-12212l313o1-${post['id']}`, parentElement, false, [], (parentElement: any) => post['excerpt_html'])
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-12212l31r1-${post['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(post['tags']) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`scontent-12212l31r1k11-${post['id']}`, "div", parentElement,
                                                        __sc26,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        ...this.__foreach(post['tags'], (tag: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                this.html(`scontent-12212l31r1k11l11-${post['id']}-${tag['slug']}`, "a", parentElement,
                                                                    { classes: [{ type: 'static', value: "y360-badge" }], attrs: { "href": { type: 'binding', value: `${blog['entries_url']}?tag=${tag['slug']}`, factory: () => `${blog['entries_url']}?tag=${tag['slug']}`, stateKeys: ["blog"] } } },
                                                                    (parentElement: any) => [
                                                                    this.text('#'),
                                                                    this.output(`scontent-12212l31r1k11l11o1-${post['id']}-${tag['slug']}`, parentElement, true, [], (parentElement: any) => tag['name'])
                                                                    ]),
                                                                this.text('\n')
                                                        ], (tag: any) => tag['slug'], true, "block-content-div-1-div-2-div-2-section-1-div-2-foreach-3-article-1-rc-if-1-case_1-div-1-foreach-1", 0),
                                                        this.text('                                ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n')
                                    ], (post: any) => post['id'], true, "block-content-div-1-div-2-div-2-section-1-div-2-foreach-3", 1, ["blog"])
                                }),
                                this.text('\n'),
                                this.text('                            '),
                                this.reactive(`scontent-12212r4`, "if", parentReactive, parentElement, ["lastPage"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (lastPage > 1) {
                                        reactiveContents.push(
                                        this.html(`scontent-12212r4k11`, "div", parentElement,
                                            __sc27,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-12212r4k11r1`, "if", parentReactive, parentElement, ["prevUrl"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (prevUrl !== '') {
                                                    reactiveContents.push(
                                                    this.html(`scontent-12212r4k11r1k11`, "a", parentElement,
                                                        { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: prevUrl, factory: () => prevUrl, stateKeys: ["prevUrl"] } } },
                                                        (parentElement: any) => [
                                                        this.text('‹ Trang trước')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                '),
                                            this.reactive(`scontent-12212r4k11r2`, "if", parentReactive, parentElement, ["prevUrl"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (prevUrl === '') {
                                                    reactiveContents.push(
                                                    this.html(`scontent-12212r4k11r2k11`, "span", parentElement, {}),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                '),
                                            this.html(`scontent-12212r4k111`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Trang '),
                                                this.output(`scontent-12212r4k111o1`, parentElement, true, ["currentPage"], (parentElement: any) => currentPage),
                                                this.text(' / '),
                                                this.output(`scontent-12212r4k111o2`, parentElement, true, ["lastPage"], (parentElement: any) => lastPage)
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-12212r4k11r3`, "if", parentReactive, parentElement, ["nextUrl"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (nextUrl !== '') {
                                                    reactiveContents.push(
                                                    this.html(`scontent-12212r4k11r3k11`, "a", parentElement,
                                                        { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: nextUrl, factory: () => nextUrl, stateKeys: ["nextUrl"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Trang sau ›')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                '),
                                            this.reactive(`scontent-12212r4k11r4`, "if", parentReactive, parentElement, ["nextUrl"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (nextUrl === '') {
                                                    reactiveContents.push(
                                                    this.html(`scontent-12212r4k11r4k11`, "span", parentElement, {}),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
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
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-123`, "aside", parentElement,
                        __sc28,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-123r1`, "if", parentReactive, parentElement, ["blogSettings"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (blogSettings['show_custom_box'] && blogSettings['custom_box_content'] !== '') {
                                reactiveContents.push(
                                this.html(`scontent-123r1k11`, "section", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-123r1k111`, "div", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.html(`scontent-123r1k1111`, "span", parentElement, {}, (parentElement: any) => [
                                            this.output(`scontent-123r1k1111o1`, parentElement, true, ["blogSettings"], (parentElement: any) => blogSettings['custom_box_title'])
                                        ])
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-123r1k112`, "div", parentElement,
                                        __sc29,
                                        (parentElement: any) => [
                                        this.output(`scontent-123r1k112o1`, parentElement, true, ["blogSettings"], (parentElement: any) => blogSettings['custom_box_content'])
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
                        this.reactive(`scontent-123r2`, "if", parentReactive, parentElement, ["blogSettings"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (blogSettings['show_visitors']) {
                                reactiveContents.push(
                                this.html(`scontent-123r2k11`, "section", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-123r2k111`, "div", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.html(`scontent-123r2k1111`, "span", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.profile.visitors') ?? ''))
                                        ])
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-123r2k112`, "div", parentElement,
                                        __sc15,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-123r2k112r1`, "if", parentReactive, parentElement, ["recentVisitors"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(recentVisitors) === 0) {
                                                reactiveContents.push(
                                                this.html(`scontent-123r2k112r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.profile.no_visitors') ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                            '),
                                        this.reactive(`scontent-123r2k112l2`, "foreach", parentReactive, parentElement, ["recentVisitors"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(recentVisitors, (visitor: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-123r2k112l21-${visitor['id']}`, "div", parentElement,
                                                    __sc30,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-123r2k112l211-${visitor['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: visitor['avatar_url'], factory: () => visitor['avatar_url'], stateKeys: [] } } }),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-123r2k112l212-${visitor['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: visitor['profile_url'], factory: () => visitor['profile_url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-123r2k112l212o1-${visitor['id']}`, parentElement, true, [], (parentElement: any) => visitor['display_name'])
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n')
                                            ], (visitor: any) => visitor['id'], true, "block-content-div-1-div-2-aside-3-rc-if-2-case_1-section-1-div-2-foreach-2", 1, [])
                                        }),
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