import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.blog.profile';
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
    owner?: Record<string, any>;
    blogSettings?: Record<string, any>;
    audioConfig?: Record<string, any>;
    friends?: Record<string, any>[];
    lists?: Record<string, any>[];
    favoriteBlogs?: Record<string, any>[];
    isOwner?: boolean;
    testimonials?: Record<string, any>[];
    canWriteTestimonial?: boolean;
    reviews?: Record<string, any>[];
    reviewsUrl?: string;
    formErrors?: string[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', pageContext = 'profile', blog = {}, owner = {}, blogSettings = {}, audioConfig = {}, friends = [], lists = [], favoriteBlogs = [], isOwner = false, testimonials = [], canWriteTestimonial = false, reviews = [], reviewsUrl = '', formErrors = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; pageContext?: string; blog?: Record<string, any>; owner?: Record<string, any>; blogSettings?: Record<string, any>; audioConfig?: Record<string, any>; friends?: Record<string, any>[]; lists?: Record<string, any>[]; favoriteBlogs?: Record<string, any>[]; isOwner?: boolean; testimonials?: Record<string, any>[]; canWriteTestimonial?: boolean; reviews?: Record<string, any>[]; reviewsUrl?: string; formErrors?: string[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('pageContext', pageContext);
        __STATE__.__.register('blog', blog);
        __STATE__.__.register('owner', owner);
        __STATE__.__.register('blogSettings', blogSettings);
        __STATE__.__.register('audioConfig', audioConfig);
        __STATE__.__.register('friends', friends);
        __STATE__.__.register('lists', lists);
        __STATE__.__.register('favoriteBlogs', favoriteBlogs);
        __STATE__.__.register('isOwner', isOwner);
        __STATE__.__.register('testimonials', testimonials);
        __STATE__.__.register('canWriteTestimonial', canWriteTestimonial);
        __STATE__.__.register('reviews', reviews);
        __STATE__.__.register('reviewsUrl', reviewsUrl);
        __STATE__.__.register('formErrors', formErrors);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.pageContext = (__next: any) => { pageContext = __next; updateStateByKey('pageContext', __next); };
        __UPDATE_DATA_TRAIT__.blog = (__next: any) => { blog = __next; updateStateByKey('blog', __next); };
        __UPDATE_DATA_TRAIT__.owner = (__next: any) => { owner = __next; updateStateByKey('owner', __next); };
        __UPDATE_DATA_TRAIT__.blogSettings = (__next: any) => { blogSettings = __next; updateStateByKey('blogSettings', __next); };
        __UPDATE_DATA_TRAIT__.audioConfig = (__next: any) => { audioConfig = __next; updateStateByKey('audioConfig', __next); };
        __UPDATE_DATA_TRAIT__.friends = (__next: any) => { friends = __next; updateStateByKey('friends', __next); };
        __UPDATE_DATA_TRAIT__.lists = (__next: any) => { lists = __next; updateStateByKey('lists', __next); };
        __UPDATE_DATA_TRAIT__.favoriteBlogs = (__next: any) => { favoriteBlogs = __next; updateStateByKey('favoriteBlogs', __next); };
        __UPDATE_DATA_TRAIT__.isOwner = (__next: any) => { isOwner = __next; updateStateByKey('isOwner', __next); };
        __UPDATE_DATA_TRAIT__.testimonials = (__next: any) => { testimonials = __next; updateStateByKey('testimonials', __next); };
        __UPDATE_DATA_TRAIT__.canWriteTestimonial = (__next: any) => { canWriteTestimonial = __next; updateStateByKey('canWriteTestimonial', __next); };
        __UPDATE_DATA_TRAIT__.reviews = (__next: any) => { reviews = __next; updateStateByKey('reviews', __next); };
        __UPDATE_DATA_TRAIT__.reviewsUrl = (__next: any) => { reviewsUrl = __next; updateStateByKey('reviewsUrl', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "pageContext", "blog", "owner", "blogSettings", "audioConfig", "friends", "lists", "favoriteBlogs", "isOwner", "testimonials", "canWriteTestimonial", "reviews", "reviewsUrl", "formErrors"];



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
            const __sc5 = { classes: [{ type: 'static', value: "y360-blog-subnav" }], attrs: { "aria-label": { type: 'static', value: "Điều hướng trong Blog" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-form-grid-2" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "ycntmod" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-box-head" }, { type: 'static', value: "rctop" }] };
            const __sc9 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "mbd" }, { type: 'static', value: "bd" }] };
            const __sc10 = { attrs: { "style": { type: 'static', value: "display:flex;gap:12px;align-items:center;margin-bottom:12px;" } } };
            const __sc11 = { attrs: { "style": { type: 'static', value: "margin:0 0 4px;" } } };
            const __sc12 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-video" }] };
            const __sc14 = { attrs: { "style": { type: 'static', value: "white-space:pre-line;" } } };
            const __sc15 = { classes: [{ type: 'static', value: "y360-interests" }] };
            const __sc16 = { classes: [{ type: 'static', value: "y360-badge" }] };
            const __sc17 = { attrs: { "style": { type: 'static', value: "margin-bottom:12px;" } } };
            const __sc18 = { attrs: { "style": { type: 'static', value: "margin:4px 0 0 18px;padding:0;" } } };
            const __sc19 = { attrs: { "style": { type: 'static', value: "border:none;border-top:1px dashed var(--y360-border);margin:12px 0;" } } };
            const __sc20 = { classes: [{ type: 'static', value: "list" }, { type: 'static', value: "y360-module-list" }] };
            const __sc21 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "ycntmod" }], attrs: { "id": { type: 'static', value: "loi-gioi-thieu" } } };
            const __sc22 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc23 = { classes: [{ type: 'static', value: "y360-activity" }] };
            const __sc24 = { attrs: { "style": { type: 'static', value: "flex:1;" } } };
            const __sc25 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc26 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc27 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc28 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc29 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc30 = { classes: [{ type: 'static', value: "y360-notice" }] };
            const __sc31 = { classes: [{ type: 'static', value: "y360-stars" }] };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["owner"] }, () => owner['display_name'] + ' — Hồ sơ — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['blog_description'] !== '' ? blogSettings['blog_description'] : __site['seo']['meta_description']);
            this.section('meta:og:image', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['header_image_url'] !== '' ? blogSettings['header_image_url'] : __site['seo']['og_image_url']);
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
                                this.output(`scontent-11111o1`, parentElement, true, ["owner"], (parentElement: any) => owner['display_name']),
                                this.text(' — '),
                                this.text(String(App.Helper.trans('y360.portal.nav_profile') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1111r1`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (owner['tagline'] !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1111r1k11`, "p", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.output(`scontent-1111r1k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['tagline'])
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
                            { attrs: { "href": { type: 'binding', value: blog['entries_url'], factory: () => blog['entries_url'], stateKeys: ["blog"] } } },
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
                            { classes: [{ type: 'static', value: "is-active" }], attrs: { "href": { type: 'binding', value: blog['profile_url'], factory: () => blog['profile_url'], stateKeys: ["blog"] } } },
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
                    __sc6,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "section", parentElement,
                        __sc7,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1211`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.html(`scontent-12111`, "span", parentElement, {}, (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.profile.about_me') ?? ''))
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1212`, "div", parentElement,
                            __sc9,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12121`, "div", parentElement,
                                __sc10,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121211`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar" }], attrs: { "width": { type: 'static', value: "88" }, "height": { type: 'static', value: "88" }, "src": { type: 'binding', value: owner['avatar_url'], factory: () => owner['avatar_url'], stateKeys: ["owner"] }, "alt": { type: 'binding', value: owner['display_name'], factory: () => owner['display_name'], stateKeys: ["owner"] } } }),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121212`, "div", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1212121`, "h2", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.output(`scontent-1212121o1`, parentElement, true, ["owner"], (parentElement: any) => owner['display_name'])
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1212122`, "div", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.output(`scontent-1212122o1`, parentElement, true, ["owner"], (parentElement: any) => '@' + owner['username'])
                                        ]),
                                    this.text('\n'),
                                    this.text('                            ')
                                ]),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1212r1`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if ((owner['video_id'] ?? '') !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1212r1k11`, "span", parentElement,
                                        __sc13,
                                        (parentElement: any) => [
                                        this.html(`scontent-1212r1k111`, "iframe", parentElement, { attrs: { "title": { type: 'static', value: "Video giới thiệu" }, "allow": { type: 'static', value: "encrypted-media; picture-in-picture; fullscreen" }, "allowfullscreen": { type: 'static', value: true }, "referrerpolicy": { type: 'static', value: "strict-origin-when-cross-origin" }, "src": { type: 'binding', value: `https://www.youtube-nocookie.com/embed/${owner['video_id']}`, factory: () => `https://www.youtube-nocookie.com/embed/${owner['video_id']}`, stateKeys: ["owner"] } } })
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1212r2`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (owner['about'] !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1212r2k11`, "p", parentElement,
                                        __sc14,
                                        (parentElement: any) => [
                                        this.output(`scontent-1212r2k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['about'])
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1212r3`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (owner['location'] !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1212r3k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-1212r3k111`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.profile.location') ?? '')),
                                            this.text(':')
                                        ]),
                                        this.text(' '),
                                        this.output(`scontent-1212r3k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['location'])
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1212r4`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (owner['birthday'] !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1212r4k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-1212r4k111`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.profile.birthday') ?? '')),
                                            this.text(':')
                                        ]),
                                        this.text(' '),
                                        this.output(`scontent-1212r4k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['birthday'])
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1212r5`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (owner['gender'] !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1212r5k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-1212r5k111`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.profile.gender') ?? '')),
                                            this.text(':')
                                        ]),
                                        this.text(' '),
                                        this.output(`scontent-1212r5k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['gender'])
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1212r6`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(owner['interests'] ?? []) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1212r6k11`, "div", parentElement,
                                        __sc15,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1212r6k111`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.text('Sở thích:')
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-1212r6k11l1`, "foreach", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(owner['interests'], (interest: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-1212r6k11l11-${__loopIdentity}`, "span", parentElement,
                                                    __sc16,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-1212r6k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => interest)
                                                    ]),
                                                this.text('\n')
                                            ], undefined, true, "block-content-div-1-div-2-section-1-div-2-rc-if-6-case_1-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                        ')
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
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-122`, "section", parentElement,
                        __sc7,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1221`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.html(`scontent-12211`, "span", parentElement, {}, (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.profile.lists') ?? '')),
                                this.text(' & Blog Yêu Thích')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1222`, "div", parentElement,
                            __sc9,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1222l1`, "foreach", parentReactive, parentElement, ["lists"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(lists, (list: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-1222l11-${list['type']}`, "div", parentElement,
                                        __sc17,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1222l111-${list['type']}`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.output(`scontent-1222l111o1-${list['type']}`, parentElement, true, [], (parentElement: any) => list['title'])
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1222l112-${list['type']}`, "ul", parentElement,
                                            __sc18,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            ...this.__foreach(list['items'], (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-1222l112l11-${list['type']}-${__loopIdentity}`, "li", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-1222l112l11o1-${list['type']}-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => item)
                                                    ]),
                                                    this.text('\n')
                                            ], undefined, true, "block-content-div-1-div-2-section-2-div-2-foreach-1-div-1-ul-2-foreach-1", 0),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                ], (list: any) => list['type'], true, "block-content-div-1-div-2-section-2-div-2-foreach-1", 1, [])
                            }),
                            this.text('                        '),
                            this.html(`scontent-12221`, "hr", parentElement, __sc19),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12222`, "strong", parentElement, {}, (parentElement: any) => [
                                this.text('Blog Yêu Thích ('),
                                this.output(`scontent-12222o1`, parentElement, true, ["favoriteBlogs"], (parentElement: any) => App.Helper.count(favoriteBlogs)),
                                this.text(')')
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1222r2`, "if", parentReactive, parentElement, ["favoriteBlogs"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(favoriteBlogs) === 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1222r2k11`, "p", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.text('Chưa có Blog yêu thích.')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1222r3`, "if", parentReactive, parentElement, ["favoriteBlogs"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(favoriteBlogs) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1222r3k11`, "ul", parentElement,
                                        __sc20,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-1222r3k11l1`, "foreach", parentReactive, parentElement, ["favoriteBlogs"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(favoriteBlogs, (fb: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-1222r3k11l11-${fb['id']}`, "li", parentElement, {}, (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-1222r3k11l111-${fb['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: fb['url'], factory: () => fb['url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('★ '),
                                                        this.output(`scontent-1222r3k11l111o1-${fb['id']}`, parentElement, true, [], (parentElement: any) => fb['title']),
                                                        this.text(' ('),
                                                        this.output(`scontent-1222r3k11l111o2-${fb['id']}`, parentElement, true, [], (parentElement: any) => fb['owner_name']),
                                                        this.text(')')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                ]),
                                                this.text('\n')
                                            ], (fb: any) => fb['id'], true, "block-content-div-1-div-2-section-2-div-2-rc-if-3-case_1-ul-1-foreach-1", 1, [])
                                        }),
                                        this.text('                        ')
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
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-13`, "section", parentElement,
                    __sc21,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-131`, "div", parentElement,
                        __sc8,
                        (parentElement: any) => [
                        this.html(`scontent-1311`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Lời giới thiệu từ bạn bè ('),
                            this.output(`scontent-1311o1`, parentElement, true, ["testimonials"], (parentElement: any) => App.Helper.count(testimonials)),
                            this.text(')')
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-132`, "div", parentElement,
                        __sc9,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-132r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(formErrors) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-132r1k11`, "div", parentElement,
                                    __sc22,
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
                        this.text('                    '),
                        this.reactive(`scontent-132r2`, "if", parentReactive, parentElement, ["testimonials"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(testimonials) === 0) {
                                reactiveContents.push(
                                this.html(`scontent-132r2k11`, "p", parentElement,
                                    __sc12,
                                    (parentElement: any) => [
                                    this.text('Chưa có lời giới thiệu nào.')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-132l3`, "foreach", parentReactive, parentElement, ["testimonials"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(testimonials, (t: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-132l31-${t['id']}`, "div", parentElement,
                                    __sc23,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132l311-${t['id']}`, "a", parentElement,
                                        { attrs: { "href": { type: 'binding', value: t['url'], factory: () => t['url'], stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.html(`scontent-132l3111-${t['id']}`, "img", parentElement, { attrs: { "src": { type: 'binding', value: t['avatar'], factory: () => t['avatar'], stateKeys: [] }, "alt": { type: 'binding', value: t['name'], factory: () => t['name'], stateKeys: [] } } })
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132l312-${t['id']}`, "span", parentElement,
                                        __sc24,
                                        (parentElement: any) => [
                                        this.html(`scontent-132l3121-${t['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-132l31211-${t['id']}`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: t['url'], factory: () => t['url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.output(`scontent-132l31211o1-${t['id']}`, parentElement, true, [], (parentElement: any) => t['name'])
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.reactive(`scontent-132l312r1-${t['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (t['pending']) {
                                                reactiveContents.push(
                                                this.html(`scontent-132l312r1k11-${t['id']}`, "span", parentElement,
                                                    __sc16,
                                                    (parentElement: any) => [
                                                    this.text('Chờ duyệt')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text(' '),
                                        this.html(`scontent-132l3122-${t['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                            this.output(`scontent-132l3122o1-${t['id']}`, parentElement, false, [], (parentElement: any) => t['content_html'])
                                        ])
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-132l31r1-${t['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (t['can_approve']) {
                                            reactiveContents.push(
                                            this.html(`scontent-132l31r1k11-${t['id']}`, "form", parentElement,
                                                { classes: [{ type: 'static', value: "platform-protected-island" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/loi-gioi-thieu/${t['id']}`, factory: () => `/loi-gioi-thieu/${t['id']}`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-132l31r1k111-${t['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-132l31r1k112-${t['id']}`, "input", parentElement, __sc25),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-132l31r1k113-${t['id']}`, "button", parentElement,
                                                    __sc26,
                                                    (parentElement: any) => [
                                                    this.text('Duyệt')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-132l31r2-${t['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (t['can_delete']) {
                                            reactiveContents.push(
                                            this.html(`scontent-132l31r2k11-${t['id']}`, "form", parentElement,
                                                { classes: [{ type: 'static', value: "platform-protected-island" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/loi-gioi-thieu/${t['id']}`, factory: () => `/loi-gioi-thieu/${t['id']}`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-132l31r2k111-${t['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-132l31r2k112-${t['id']}`, "input", parentElement, __sc27),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-132l31r2k113-${t['id']}`, "button", parentElement,
                                                    __sc26,
                                                    (parentElement: any) => [
                                                    this.text('Xóa')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                            ], (t: any) => t['id'], true, "block-content-div-1-section-3-div-2-foreach-3", 1, ["csrfToken"])
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-132r4`, "if", parentReactive, parentElement, ["canWriteTestimonial"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (canWriteTestimonial) {
                                reactiveContents.push(
                                this.html(`scontent-132r4k11`, "form", parentElement,
                                    { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "margin-top:10px;" }, "action": { type: 'binding', value: `/${blog['slug']}/loi-gioi-thieu`, factory: () => `/${blog['slug']}/loi-gioi-thieu`, stateKeys: ["blog"] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132r4k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132r4k112`, "div", parentElement,
                                        __sc28,
                                        (parentElement: any) => [
                                        this.html(`scontent-132r4k1121`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "name": { type: 'static', value: "content" }, "rows": { type: 'static', value: "3" }, "maxlength": { type: 'static', value: "600" }, "required": { type: 'static', value: true }, "aria-label": { type: 'static', value: "Lời giới thiệu" }, "placeholder": { type: 'binding', value: `Viết vài lời về ${owner['display_name']}…`, factory: () => `Viết vài lời về ${owner['display_name']}…`, stateKeys: ["owner"] } }, content: { factory: () => '', stateKeys: [] } })
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132r4k113`, "button", parentElement,
                                        __sc29,
                                        (parentElement: any) => [
                                        this.text('Gửi lời giới thiệu')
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
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-1r1`, "if", parentReactive, parentElement, ["reviews"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (App.Helper.count(reviews) > 0) {
                        reactiveContents.push(
                        this.html(`scontent-1r1k11`, "section", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r1k111`, "div", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.html(`scontent-1r1k1111`, "span", parentElement, {}, (parentElement: any) => [
                                    this.text('Đánh giá gần đây')
                                ])
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r1k112`, "div", parentElement,
                                __sc9,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-1r1k112l1`, "foreach", parentReactive, parentElement, ["reviews"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(reviews, (r: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`scontent-1r1k112l11-${r['id']}`, "div", parentElement,
                                            __sc30,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-1r1k112l111-${r['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-1r1k112l111o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['title'])
                                            ]),
                                            this.text(' '),
                                            this.html(`scontent-1r1k112l112-${r['id']}`, "span", parentElement,
                                                __sc31,
                                                (parentElement: any) => [
                                                this.output(`scontent-1r1k112l112o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['stars'])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-1r1k112l113-${r['id']}`, "p", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-1r1k112l113o1-${r['id']}`, parentElement, false, [], (parentElement: any) => r['content_html'])
                                            ]),
                                            this.text('\n'),
                                            this.text('                    ')
                                            ]),
                                        this.text('\n')
                                    ], (r: any) => r['id'], true, "block-content-div-1-rc-if-1-case_1-section-1-div-2-foreach-1", 1, [])
                                }),
                                this.text('                    '),
                                this.html(`scontent-1r1k1121`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: reviewsUrl, factory: () => reviewsUrl, stateKeys: ["reviewsUrl"] } } },
                                    (parentElement: any) => [
                                    this.text('Xem tất cả →')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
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