import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.blog-portal.guestbook';
const __VIEW_NAMESPACE__ = 'web.modules.blog-portal.';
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
    formErrors?: string[];
    pageContext?: string;
    blog?: Record<string, any>;
    owner?: Record<string, any>;
    blogSettings?: Record<string, any>;
    audioConfig?: Record<string, any>;
    guestbookEntries?: Record<string, any>[];
    isOwner?: boolean;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], pageContext = 'guestbook', blog = {}, owner = {}, blogSettings = {}, audioConfig = {}, guestbookEntries = [], isOwner = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; pageContext?: string; blog?: Record<string, any>; owner?: Record<string, any>; blogSettings?: Record<string, any>; audioConfig?: Record<string, any>; guestbookEntries?: Record<string, any>[]; isOwner?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('pageContext', pageContext);
        __STATE__.__.register('blog', blog);
        __STATE__.__.register('owner', owner);
        __STATE__.__.register('blogSettings', blogSettings);
        __STATE__.__.register('audioConfig', audioConfig);
        __STATE__.__.register('guestbookEntries', guestbookEntries);
        __STATE__.__.register('isOwner', isOwner);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.pageContext = (__next: any) => { pageContext = __next; updateStateByKey('pageContext', __next); };
        __UPDATE_DATA_TRAIT__.blog = (__next: any) => { blog = __next; updateStateByKey('blog', __next); };
        __UPDATE_DATA_TRAIT__.owner = (__next: any) => { owner = __next; updateStateByKey('owner', __next); };
        __UPDATE_DATA_TRAIT__.blogSettings = (__next: any) => { blogSettings = __next; updateStateByKey('blogSettings', __next); };
        __UPDATE_DATA_TRAIT__.audioConfig = (__next: any) => { audioConfig = __next; updateStateByKey('audioConfig', __next); };
        __UPDATE_DATA_TRAIT__.guestbookEntries = (__next: any) => { guestbookEntries = __next; updateStateByKey('guestbookEntries', __next); };
        __UPDATE_DATA_TRAIT__.isOwner = (__next: any) => { isOwner = __next; updateStateByKey('isOwner', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "pageContext", "blog", "owner", "blogSettings", "audioConfig", "guestbookEntries", "isOwner"];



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
            const __sc6 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "ycntmod" }], attrs: { "id": { type: 'static', value: "guestbook_box" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-box-head" }, { type: 'static', value: "rctop" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "mbd" }, { type: 'static', value: "bd" }] };
            const __sc9 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc11 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;" } } };
            const __sc12 = { attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:6px;margin:0;font-weight:400;" } } };
            const __sc13 = { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "is_private" }, "value": { type: 'static', value: "1" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc15 = { attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
            const __sc16 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);" } } };
            const __sc17 = { classes: [{ type: 'static', value: "y360-post-card" }], attrs: { "style": { type: 'static', value: "display:flex;gap:10px;align-items:flex-start;" } } };
            const __sc18 = { attrs: { "style": { type: 'static', value: "flex:1;" } } };
            const __sc19 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;gap:8px;" } } };
            const __sc20 = { classes: [{ type: 'static', value: "y360-badge" }] };
            const __sc21 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);margin-left:6px;" } } };
            const __sc22 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc23 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc24 = { attrs: { "style": { type: 'static', value: "margin:6px 0 0;white-space:pre-line;" } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => App.Helper.trans('y360.portal.guestbook_title') + ' — ' + blogSettings['blog_title']);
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
                            { classes: [{ type: 'static', value: "is-active" }], attrs: { "href": { type: 'binding', value: blog['guestbook_url'], factory: () => blog['guestbook_url'], stateKeys: ["blog"] } } },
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
                this.html(`scontent-12`, "section", parentElement,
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
                            this.text(String(App.Helper.trans('y360.portal.guestbook_title') ?? '')),
                            this.text(' ('),
                            this.output(`scontent-1211o1`, parentElement, true, ["guestbookEntries"], (parentElement: any) => App.Helper.count(guestbookEntries)),
                            this.text(')')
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
                        this.reactive(`scontent-122r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(formErrors) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r1k11`, "div", parentElement,
                                    __sc9,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-122r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-122r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-122r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                            ]),
                                            this.text('\n')
                                        ], undefined, true, "block-content-div-1-section-2-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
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
                        this.reactive(`scontent-122r2`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(authUser) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r2k11`, "form", parentElement,
                                    { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "margin-bottom:16px;" }, "action": { type: 'binding', value: `/${blog['slug']}/guestbook`, factory: () => `/${blog['slug']}/guestbook`, stateKeys: ["blog"] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k112`, "div", parentElement,
                                        __sc10,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-122r2k1121`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "name": { type: 'static', value: "content" }, "rows": { type: 'static', value: "3" }, "maxlength": { type: 'static', value: "600" }, "required": { type: 'static', value: true }, "placeholder": { type: 'binding', value: App.Helper.trans('y360.portal.guestbook_placeholder'), factory: () => App.Helper.trans('y360.portal.guestbook_placeholder'), stateKeys: [] } }, content: { factory: () => '', stateKeys: [] } }),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k113`, "div", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-122r2k1131`, "label", parentElement,
                                            __sc12,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-122r2k11311`, "input", parentElement, __sc13),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-122r2k11312`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Gửi riêng cho chủ nhà')
                                            ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-122r2k1132`, "button", parentElement,
                                            __sc14,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.portal.guestbook_submit') ?? ''))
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
                        this.reactive(`scontent-122r3`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(authUser) === 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r3k11`, "p", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-122r3k111`, "a", parentElement,
                                        __sc15,
                                        (parentElement: any) => [
                                        this.text('Đăng nhập để ký Sổ lưu bút →')
                                        ])
                                ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r4`, "if", parentReactive, parentElement, ["guestbookEntries"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(guestbookEntries) === 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r4k11`, "p", parentElement,
                                    __sc16,
                                    (parentElement: any) => [
                                    this.text('Chưa có lời nhắn nào trong Sổ lưu bút.')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122l5`, "foreach", parentReactive, parentElement, ["guestbookEntries"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(guestbookEntries, (entry: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-122l51-${entry['id']}`, "div", parentElement,
                                    __sc17,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122l511-${entry['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: entry['author_avatar'], factory: () => entry['author_avatar'], stateKeys: [] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122l512-${entry['id']}`, "div", parentElement,
                                        __sc18,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-122l5121-${entry['id']}`, "div", parentElement,
                                            __sc19,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-122l51211-${entry['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-122l512111-${entry['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-122l5121111-${entry['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: entry['author_url'], factory: () => entry['author_url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-122l5121111o1-${entry['id']}`, parentElement, true, [], (parentElement: any) => entry['author_name'])
                                                        ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-122l51211r1-${entry['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (entry['is_private']) {
                                                        reactiveContents.push(
                                                        this.html(`scontent-122l51211r1k11-${entry['id']}`, "span", parentElement,
                                                            __sc20,
                                                            (parentElement: any) => [
                                                            this.text('Riêng tư')
                                                            ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                                    '),
                                                this.html(`scontent-122l512112-${entry['id']}`, "small", parentElement,
                                                    __sc21,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-122l512112o1-${entry['id']}`, parentElement, true, [], (parentElement: any) => entry['created_label'])
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-122l5121r1-${entry['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (entry['can_delete']) {
                                                    reactiveContents.push(
                                                    this.html(`scontent-122l5121r1k11-${entry['id']}`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/guestbook/${entry['id']}`, factory: () => `/guestbook/${entry['id']}`, stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-122l5121r1k111-${entry['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-122l5121r1k112-${entry['id']}`, "input", parentElement, __sc22),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-122l5121r1k113-${entry['id']}`, "button", parentElement,
                                                            __sc23,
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
                                        this.html(`scontent-122l5122-${entry['id']}`, "p", parentElement,
                                            __sc24,
                                            (parentElement: any) => [
                                            this.output(`scontent-122l5122o1-${entry['id']}`, parentElement, false, [], (parentElement: any) => entry['content_html'])
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                            ], (entry: any) => entry['id'], true, "block-content-div-1-section-2-div-2-foreach-5", 1, ["csrfToken"])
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