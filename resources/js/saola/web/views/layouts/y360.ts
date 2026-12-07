import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.layouts.y360';
const __VIEW_NAMESPACE__ = 'web.layouts.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    hasSuperView: true,
    viewType: 'view',
    sections: {},
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: false,
    hasFetchData: false,
    usesVars: true,
    hasSections: false,
    hasSectionPreload: false,
    hasPrerender: false,
    renderLongSections: [],
    renderSections: [],
    prerenderSections: []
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
    blogCssUrl?: string;
    searchQuery?: string;
    searchType?: string;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', blogCssUrl = '', searchQuery = '', searchType = 'post'}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; blogCssUrl?: string; searchQuery?: string; searchType?: string } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('blogCssUrl', blogCssUrl);
        __STATE__.__.register('searchQuery', searchQuery);
        __STATE__.__.register('searchType', searchType);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.blogCssUrl = (__next: any) => { blogCssUrl = __next; updateStateByKey('blogCssUrl', __next); };
        __UPDATE_DATA_TRAIT__.searchQuery = (__next: any) => { searchQuery = __next; updateStateByKey('searchQuery', __next); };
        __UPDATE_DATA_TRAIT__.searchType = (__next: any) => { searchType = __next; updateStateByKey('searchType', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "blogCssUrl", "searchQuery", "searchType"];



        this.__ctrl__.setUserDefinedConfig({

        });

        this.__ctrl__.setup({
            superView: `${__layout__+"base"}`,
            subscribe: true,
            fetch: null,
            data: __data__,
            viewId: __VIEW_ID__,
            path: __VIEW_PATH__,
            scripts: [],
            styles: [{"type":"href","href":"/static/saola/y360.css?v=20261207b"}],
            resources: [{"tag":"link","uuid":"link-0","attrs":{"rel":"stylesheet","href":"/static/saola/y360.css?v=20261207b"}}],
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
            return null;
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-topbar" }, { type: 'static', value: "platform-shell" }, { type: 'static', value: "platform-protected-island" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-container" }, { type: 'static', value: "y360-topbar-inner" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-brand" }], attrs: { "href": { type: 'static', value: "/" } } };
            const __sc4 = { classes: [{ type: 'static', value: "y360-brand-360" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-brand-logo" }], attrs: { "src": { type: 'static', value: "/static/saola/decor/classic/360plus_w.png" }, "alt": { type: 'static', value: "Yahoo! Việt Nam 360plus" }, "width": { type: 'static', value: "250" }, "height": { type: 'static', value: "38" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-navbtn" }], attrs: { "type": { type: 'static', value: "button" }, "data-navtoggle": { type: 'static', value: true }, "aria-expanded": { type: 'static', value: "false" }, "aria-label": { type: 'static', value: "Mở menu" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-greeting" }] };
            const __sc8 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/dang-xuat" } } };
            const __sc9 = { attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc10 = { attrs: { "href": { type: 'static', value: "/cai-dat" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-toplinks" }] };
            const __sc12 = { attrs: { "href": { type: 'static', value: "/thong-bao" } } };
            const __sc13 = { attrs: { "href": { type: 'static', value: "/tin-nhan" } } };
            const __sc14 = { attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
            const __sc15 = { attrs: { "href": { type: 'static', value: "/dang-ky" } } };
            const __sc16 = { attrs: { "href": { type: 'static', value: "/gioi-thieu" } } };
            const __sc17 = { attrs: { "href": { type: 'static', value: "/huong-dan-css" } } };
            const __sc18 = { classes: [{ type: 'static', value: "y360-menubar" }] };
            const __sc19 = { classes: [{ type: 'static', value: "y360-container" }] };
            const __sc20 = { classes: [{ type: 'static', value: "y360-nav" }, { type: 'static', value: "y360-homenav" }], attrs: { "aria-label": { type: 'static', value: "Điều hướng chính" } } };
            const __sc21 = { classes: [{ type: 'static', value: "y360-navgroup" }] };
            const __sc22 = { classes: [{ type: 'static', value: "y360-nav-home" }], attrs: { "href": { type: 'static', value: "/" } } };
            const __sc23 = { classes: [{ type: 'static', value: "y360-menu" }] };
            const __sc24 = { attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc25 = { classes: [{ type: 'static', value: "y360-submenu" }] };
            const __sc26 = { attrs: { "href": { type: 'static', value: "/" } } };
            const __sc27 = { attrs: { "href": { type: 'static', value: "/cai-dat-blog#tab-identity" } } };
            const __sc28 = { attrs: { "href": { type: 'static', value: "/viet-bai" } } };
            const __sc29 = { attrs: { "href": { type: 'static', value: "/cai-dat-blog#tab-audio" } } };
            const __sc30 = { attrs: { "href": { type: 'static', value: "/cai-dat-blog/quan-ly-album" } } };
            const __sc31 = { attrs: { "href": { type: 'static', value: "/cong-dong" } } };
            const __sc32 = { attrs: { "href": { type: 'static', value: "/ban-be" } } };
            const __sc33 = { attrs: { "href": { type: 'static', value: "/nhom" } } };
            const __sc34 = { attrs: { "href": { type: 'static', value: "/danh-gia" } } };
            const __sc35 = { attrs: { "href": { type: 'static', value: "/tai-ve" } } };
            const __sc36 = { classes: [{ type: 'static', value: "y360-search" }, { type: 'static', value: "y360-homesearch" }], attrs: { "method": { type: 'static', value: "get" }, "action": { type: 'static', value: "/cong-dong" }, "role": { type: 'static', value: "search" } } };
            const __sc37 = { attrs: { "name": { type: 'static', value: "type" }, "aria-label": { type: 'static', value: "Tìm theo" } } };
            const __sc38 = { classes: [{ type: 'static', value: "y360-main" }] };
            const __sc39 = { classes: [{ type: 'static', value: "y360-footer" }, { type: 'static', value: "platform-shell" }, { type: 'static', value: "platform-protected-island" }] };
            const __sc40 = { classes: [{ type: 'static', value: "y360-footer-card" }] };
            const __sc41 = { classes: [{ type: 'static', value: "y360-footer-site" }] };
            const __sc42 = { classes: [{ type: 'static', value: "y360-footer-links" }], attrs: { "aria-label": { type: 'static', value: "Liên kết cuối trang" } } };
            const __sc43 = { attrs: { "href": { type: 'static', value: "/lien-he" } } };
            const __sc44 = { classes: [{ type: 'static', value: "y360-footer-inner" }] };
            const __sc45 = { attrs: { "href": { type: 'static', value: "https://saolabs.org" }, "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" } } };
            const __sc46 = { attrs: { "href": { type: 'static', value: "https://saola.saolabs.org" }, "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" } } };
            this.block('block-shell', 'shell', (parentElement: any) => [
            this.text('        '),
            this.html(`sshell-1`, "div", parentElement,
                { classes: [{ type: 'static', value: "y360-shell" }, { type: 'dynamic', factory: () => `theme-${pageTheme}`, stateKeys: ["pageTheme"] }] },
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`sshell-11`, "header", parentElement,
                    __sc1,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`sshell-111`, "div", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`sshell-111r1`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (__site.branding.logo_url !== '' || __site.branding.logo_dark_url !== '') {
                                reactiveContents.push(
                                this.html(`sshell-111r1k11`, "a", parentElement,
                                    { classes: [{ type: 'static', value: "y360-brand" }], attrs: { "href": { type: 'static', value: "/" }, "aria-label": { type: 'binding', value: __site.general.website_name, factory: () => __site.general.website_name, stateKeys: [] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`sshell-111r1k111`, "img", parentElement, { classes: [{ type: 'static', value: "y360-brand-logo" }], attrs: { "src": { type: 'binding', value: __site.branding.logo_dark_url !== '' ? __site.branding.logo_dark_url : __site.branding.logo_url, factory: () => __site.branding.logo_dark_url !== '' ? __site.branding.logo_dark_url : __site.branding.logo_url, stateKeys: [] }, "alt": { type: 'binding', value: __site.general.website_name, factory: () => __site.general.website_name, stateKeys: [] } } }),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    ')
                                );
                            }
                            else if (__site.branding.logo_text !== '' && __site.branding.show_logo_text) {
                                reactiveContents.push(
                                this.html(`sshell-111r1k21`, "a", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`sshell-111r1k211`, "span", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.text(String(__site.branding.logo_text ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.html(`sshell-111r1k31`, "a", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`sshell-111r1k311`, "img", parentElement, __sc5),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.html(`sshell-1111`, "button", parentElement,
                            __sc6,
                            (parentElement: any) => [
                            this.html(`sshell-11111`, "span", parentElement, {}),
                            this.html(`sshell-11112`, "span", parentElement, {}),
                            this.html(`sshell-11113`, "span", parentElement, {})
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`sshell-111r2`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(authUser) > 0) {
                                reactiveContents.push(
                                this.html(`sshell-111r2k11`, "div", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`sshell-111r2k111`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Xin chào, '),
                                        this.html(`sshell-111r2k1111`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.output(`sshell-111r2k1111o1`, parentElement, true, ["authUser"], (parentElement: any) => authUser['username'])
                                        ])
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`sshell-111r2k112`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('[')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`sshell-111r2k113`, "form", parentElement,
                                        __sc8,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`sshell-111r2k1131`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`sshell-111r2k1132`, "button", parentElement,
                                            __sc9,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.nav.logout') ?? ''))
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`sshell-111r2k114`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('|')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`sshell-111r2k115`, "a", parentElement,
                                        __sc10,
                                        (parentElement: any) => [
                                        this.text('Thông tin tài khoản')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`sshell-111r2k116`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text(']')
                                    ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.html(`sshell-1112`, "div", parentElement,
                            __sc11,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`sshell-1112r1`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(authUser) > 0) {
                                    reactiveContents.push(
                                    this.html(`sshell-1112r1k11`, "a", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.text('Thông báo'),
                                        this.html(`sshell-1112r1k111`, "b", parentElement, { classes: [{ type: 'static', value: "y360-msgcount" }], attrs: { "title": { type: 'static', value: "Thông báo chưa xem" }, "data-unread-notices": { type: 'binding', value: authUser['unread_notices'], factory: () => authUser['unread_notices'], stateKeys: ["authUser"] } } })
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`sshell-1112r2`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(authUser) > 0) {
                                    reactiveContents.push(
                                    this.html(`sshell-1112r2k11`, "a", parentElement,
                                        __sc13,
                                        (parentElement: any) => [
                                        this.text('Tin nhắn'),
                                        this.html(`sshell-1112r2k111`, "b", parentElement, { classes: [{ type: 'static', value: "y360-msgcount" }], attrs: { "title": { type: 'static', value: "Tin nhắn chưa đọc" }, "data-unread-messages": { type: 'binding', value: authUser['unread_messages'], factory: () => authUser['unread_messages'], stateKeys: ["authUser"] } } })
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`sshell-1112r3`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(authUser) === 0) {
                                    reactiveContents.push(
                                    this.html(`sshell-1112r3k11`, "a", parentElement,
                                        __sc14,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.nav.login') ?? ''))
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`sshell-1112r4`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(authUser) === 0) {
                                    reactiveContents.push(
                                    this.html(`sshell-1112r4k11`, "a", parentElement,
                                        __sc15,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.nav.register') ?? ''))
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.html(`sshell-11121`, "a", parentElement,
                                __sc16,
                                (parentElement: any) => [
                                this.text('Giới thiệu')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`sshell-11122`, "a", parentElement,
                                __sc17,
                                (parentElement: any) => [
                                this.text('Hướng dẫn')
                                ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`sshell-112`, "div", parentElement,
                        __sc18,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`sshell-1121`, "div", parentElement,
                            __sc19,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`sshell-11211`, "nav", parentElement,
                                __sc20,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`sshell-112111`, "div", parentElement,
                                    __sc21,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`sshell-1121111`, "a", parentElement,
                                        __sc22,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.nav.home') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`sshell-1121112`, "div", parentElement,
                                        __sc23,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`sshell-11211121`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: App.Helper.count(authUser) > 0 ? '/' + authUser['username'] : '/cai-dat-blog', factory: () => App.Helper.count(authUser) > 0 ? '/' + authUser['username'] : '/cai-dat-blog', stateKeys: ["authUser"] } } },
                                            (parentElement: any) => [
                                            this.text('Blog của tôi '),
                                            this.html(`sshell-112111211`, "i", parentElement,
                                                __sc24,
                                                (parentElement: any) => [
                                                this.text('▾')
                                                ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.reactive(`sshell-1121112r1`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(authUser) > 0) {
                                                reactiveContents.push(
                                                this.html(`sshell-1121112r1k11`, "div", parentElement,
                                                    __sc25,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k111`, "a", parentElement,
                                                        __sc26,
                                                        (parentElement: any) => [
                                                        this.text('Cập nhật')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k112`, "a", parentElement,
                                                        __sc26,
                                                        (parentElement: any) => [
                                                        this.text('Đổi câu blast')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k113`, "hr", parentElement, {}),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k114`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${authUser['username']}?edit_layout=1&dlg=module`, factory: () => `/${authUser['username']}?edit_layout=1&dlg=module`, stateKeys: ["authUser"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Thêm module')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k115`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${authUser['username']}?edit_layout=1`, factory: () => `/${authUser['username']}?edit_layout=1`, stateKeys: ["authUser"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Sửa trang')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k116`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${authUser['username']}?edit_layout=1&dlg=theme`, factory: () => `/${authUser['username']}?edit_layout=1&dlg=theme`, stateKeys: ["authUser"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Đổi theme')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k117`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${authUser['username']}?edit_layout=1&dlg=layout`, factory: () => `/${authUser['username']}?edit_layout=1&dlg=layout`, stateKeys: ["authUser"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Dàn trang lại')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k118`, "hr", parentElement, {}),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k119`, "a", parentElement,
                                                        __sc10,
                                                        (parentElement: any) => [
                                                        this.text('Sửa hồ sơ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k11e10_`, "a", parentElement,
                                                        __sc10,
                                                        (parentElement: any) => [
                                                        this.text('Đổi ảnh hiển thị')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k11e11_`, "a", parentElement,
                                                        __sc27,
                                                        (parentElement: any) => [
                                                        this.text('Sửa URL')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k11e12_`, "hr", parentElement, {}),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k11e13_`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${authUser['username']}`, factory: () => `/${authUser['username']}`, stateKeys: ["authUser"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Xem thống kê')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    ')
                                                );
                                            }
                                            else {
                                                reactiveContents.push(
                                                this.html(`sshell-1121112r1k21`, "div", parentElement,
                                                    __sc25,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k211`, "a", parentElement,
                                                        __sc14,
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.nav.login') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121112r1k212`, "a", parentElement,
                                                        __sc15,
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.nav.register') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                    ')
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
                                    this.html(`sshell-1121113`, "div", parentElement,
                                        __sc23,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`sshell-11211131`, "a", parentElement,
                                            __sc28,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.nav.write') ?? '')),
                                            this.text(' '),
                                            this.html(`sshell-112111311`, "i", parentElement,
                                                __sc24,
                                                (parentElement: any) => [
                                                this.text('▾')
                                                ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`sshell-11211132`, "div", parentElement,
                                            __sc25,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                        '),
                                            this.html(`sshell-112111321`, "a", parentElement,
                                                __sc28,
                                                (parentElement: any) => [
                                                this.text('Viết bài mới')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                        '),
                                            this.reactive(`sshell-11211132r1`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(authUser) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`sshell-11211132r1k11`, "a", parentElement,
                                                        __sc29,
                                                        (parentElement: any) => [
                                                        this.text('Quản lý thư mục')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                        '),
                                            this.reactive(`sshell-11211132r2`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(authUser) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`sshell-11211132r2k11`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${authUser['username']}/profile`, factory: () => `/${authUser['username']}/profile`, stateKeys: ["authUser"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Blog về tôi')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                    ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`sshell-1121114`, "div", parentElement,
                                        __sc23,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`sshell-11211141`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: App.Helper.count(authUser) > 0 ? '/' + authUser['username'] + '/album' : '/cai-dat-blog/quan-ly-album', factory: () => App.Helper.count(authUser) > 0 ? '/' + authUser['username'] + '/album' : '/cai-dat-blog/quan-ly-album', stateKeys: ["authUser"] } } },
                                            (parentElement: any) => [
                                            this.text('Hình ảnh '),
                                            this.html(`sshell-112111411`, "i", parentElement,
                                                __sc24,
                                                (parentElement: any) => [
                                                this.text('▾')
                                                ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.reactive(`sshell-1121114r1`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(authUser) > 0) {
                                                reactiveContents.push(
                                                this.html(`sshell-1121114r1k11`, "div", parentElement,
                                                    __sc25,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121114r1k111`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${authUser['username']}/album`, factory: () => `/${authUser['username']}/album`, stateKeys: ["authUser"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Tải ảnh')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`sshell-1121114r1k112`, "a", parentElement,
                                                        __sc30,
                                                        (parentElement: any) => [
                                                        this.text('Quản lý album')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                    ')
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
                                    this.html(`sshell-1121115`, "div", parentElement,
                                        __sc23,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`sshell-11211151`, "a", parentElement,
                                            __sc31,
                                            (parentElement: any) => [
                                            this.text('Kết nối '),
                                            this.html(`sshell-112111511`, "i", parentElement,
                                                __sc24,
                                                (parentElement: any) => [
                                                this.text('▾')
                                                ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`sshell-11211152`, "div", parentElement,
                                            __sc25,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                        '),
                                            this.reactive(`sshell-11211152r1`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(authUser) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`sshell-11211152r1k11`, "a", parentElement,
                                                        __sc13,
                                                        (parentElement: any) => [
                                                        this.text('Tin nhắn')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                        '),
                                            this.reactive(`sshell-11211152r2`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(authUser) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`sshell-11211152r2k11`, "a", parentElement,
                                                        __sc32,
                                                        (parentElement: any) => [
                                                        this.text('Ai kết mình')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                        '),
                                            this.reactive(`sshell-11211152r3`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(authUser) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`sshell-11211152r3k11`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${authUser['username']}#mod-mod_favorite_blogs`, factory: () => `/${authUser['username']}#mod-mod_favorite_blogs`, stateKeys: ["authUser"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Blog ưa thích')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                        '),
                                            this.reactive(`sshell-11211152r4`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(authUser) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`sshell-11211152r4k11`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${authUser['username']}#mod-mod_visitors`, factory: () => `/${authUser['username']}#mod-mod_visitors`, stateKeys: ["authUser"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Khách mới vào')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                        '),
                                            this.reactive(`sshell-11211152r5`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(authUser) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`sshell-11211152r5k11`, "hr", parentElement, {}),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                        '),
                                            this.reactive(`sshell-11211152r6`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(authUser) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`sshell-11211152r6k11`, "a", parentElement,
                                                        __sc32,
                                                        (parentElement: any) => [
                                                        this.text('Sổ đen')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                        '),
                                            this.reactive(`sshell-11211152r7`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(authUser) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`sshell-11211152r7k11`, "hr", parentElement, {}),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                        '),
                                            this.html(`sshell-112111521`, "a", parentElement,
                                                __sc31,
                                                (parentElement: any) => [
                                                this.text('Mạng lưới blog')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                        '),
                                            this.html(`sshell-112111522`, "a", parentElement,
                                                __sc33,
                                                (parentElement: any) => [
                                                this.text('Nhóm sở thích')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                        '),
                                            this.html(`sshell-112111523`, "a", parentElement,
                                                __sc34,
                                                (parentElement: any) => [
                                                this.text('Đánh giá')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                    ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`sshell-1121116`, "div", parentElement,
                                        __sc23,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`sshell-11211161`, "a", parentElement,
                                            __sc35,
                                            (parentElement: any) => [
                                            this.text('Tải về')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                            ')
                                    ]),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`sshell-11212`, "form", parentElement,
                                __sc36,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`sshell-112121`, "select", parentElement,
                                    __sc37,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`sshell-1121211`, "option", parentElement,
                                        { attrs: { "value": { type: 'static', value: "post" } }, props: { "selected": { type: 'binding', factory: () => searchType === 'post', stateKeys: ["searchType"] } } },
                                        (parentElement: any) => [
                                        this.text('Bài viết')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`sshell-1121212`, "option", parentElement,
                                        { attrs: { "value": { type: 'static', value: "blog" } }, props: { "selected": { type: 'binding', factory: () => searchType === 'blog', stateKeys: ["searchType"] } } },
                                        (parentElement: any) => [
                                        this.text('Tên blog')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`sshell-1121213`, "option", parentElement,
                                        { attrs: { "value": { type: 'static', value: "image" } }, props: { "selected": { type: 'binding', factory: () => searchType === 'image', stateKeys: ["searchType"] } } },
                                        (parentElement: any) => [
                                        this.text('Hình ảnh')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`sshell-1121214`, "option", parentElement,
                                        { attrs: { "value": { type: 'static', value: "nickname" } }, props: { "selected": { type: 'binding', factory: () => searchType === 'nickname', stateKeys: ["searchType"] } } },
                                        (parentElement: any) => [
                                        this.text('Nickname')
                                        ]),
                                    this.text('\n'),
                                    this.text('                            ')
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`sshell-112122`, "input", parentElement, { attrs: { "type": { type: 'static', value: "search" }, "name": { type: 'static', value: "q" }, "maxlength": { type: 'static', value: "80" }, "required": { type: 'static', value: true }, "placeholder": { type: 'static', value: "Nhập từ khóa cần tìm…" }, "aria-label": { type: 'static', value: "Tìm trong 360°plus" }, "value": { type: 'binding', value: searchQuery, factory: () => searchQuery, stateKeys: ["searchQuery"] } } }),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`sshell-112123`, "button", parentElement,
                                    __sc9,
                                    (parentElement: any) => [
                                    this.text('Tìm')
                                    ]),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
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
                this.html(`sshell-12`, "main", parentElement,
                    __sc38,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`sshell-121`, "div", parentElement,
                        __sc19,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`sshell-121r1`, "if", parentReactive, parentElement, ["flashNotice"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (flashNotice !== '') {
                                reactiveContents.push(
                                this.html(`sshell-121r1k11`, "div", parentElement, { attrs: { "hidden": { type: 'static', value: true }, "data-flash": { type: 'binding', value: flashNotice, factory: () => flashNotice, stateKeys: ["flashNotice"] } } }),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.blockOutlet(`sshell-121b1`, "content", parentElement),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`sshell-13`, "footer", parentElement,
                    __sc39,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`sshell-131`, "div", parentElement,
                        __sc40,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`sshell-1311`, "div", parentElement,
                            __sc41,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                    '),
                            this.reactive(`sshell-1311r1`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (__site.company.company_name !== '' || __site.company.tax_code !== '') {
                                    reactiveContents.push(
                                    this.html(`sshell-1311r1k11`, "address", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r1k11r1`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.company.company_name !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r1k11r1k11`, "strong", parentElement, {}, (parentElement: any) => [
                                                    this.text(String(__site.company.company_name ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r1k11r2`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.company.company_legal_name !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r1k11r2k11`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text(String(__site.company.company_legal_name ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r1k11r3`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.company.tax_code !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r1k11r3k11`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Mã số thuế: '),
                                                    this.text(String(__site.company.tax_code ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r1k11r4`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.company.business_registration_number !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r1k11r4k11`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Đăng ký kinh doanh: '),
                                                    this.text(String(__site.company.business_registration_number ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r1k11r5`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.company.legal_representative !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r1k11r5k11`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Đại diện: '),
                                                    this.text(String(__site.company.legal_representative ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r1k11r6`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.company.company_url !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r1k11r6k11`, "a", parentElement,
                                                    { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: __site.company.company_url, factory: () => __site.company.company_url, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('Trang công ty')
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
                            this.reactive(`sshell-1311r2`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (__site.contact.contact_email !== '' || __site.contact.contact_phone !== '' || __site.contact.address !== '' || __site.contact.support_email !== '') {
                                    reactiveContents.push(
                                    this.html(`sshell-1311r2k11`, "address", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r2k11r1`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.contact.address !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r2k11r1k11`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text(String(__site.contact.address ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r2k11r2`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.contact.contact_phone !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r2k11r2k11`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Điện thoại: '),
                                                    this.text(String(__site.contact.contact_phone ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r2k11r3`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.contact.contact_email !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r2k11r3k11`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Email: '),
                                                    this.html(`sshell-1311r2k11r3k111`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `mailto:${__site.contact.contact_email}`, factory: () => `mailto:${__site.contact.contact_email}`, stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(__site.contact.contact_email ?? ''))
                                                        ])
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r2k11r4`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.contact.support_email !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r2k11r4k11`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Hỗ trợ: '),
                                                    this.html(`sshell-1311r2k11r4k111`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `mailto:${__site.contact.support_email}`, factory: () => `mailto:${__site.contact.support_email}`, stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(__site.contact.support_email ?? ''))
                                                        ])
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                        '),
                                        this.reactive(`sshell-1311r2k11r5`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (__site.contact.business_hours !== '') {
                                                reactiveContents.push(
                                                this.html(`sshell-1311r2k11r5k11`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Giờ làm việc: '),
                                                    this.text(String(__site.contact.business_hours ?? ''))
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
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`sshell-1312`, "nav", parentElement,
                            __sc42,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`sshell-13121`, "a", parentElement,
                                { attrs: { "href": { type: 'binding', value: __site.general.about_url !== '' ? __site.general.about_url : '/gioi-thieu', factory: () => __site.general.about_url !== '' ? __site.general.about_url : '/gioi-thieu', stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('Giới thiệu')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`sshell-13122`, "a", parentElement,
                                { attrs: { "href": { type: 'binding', value: __site.general.privacy_policy_url !== '' ? __site.general.privacy_policy_url : '/chinh-sach-bao-mat', factory: () => __site.general.privacy_policy_url !== '' ? __site.general.privacy_policy_url : '/chinh-sach-bao-mat', stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('Chính sách Quyền Riêng tư')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`sshell-13123`, "a", parentElement,
                                { attrs: { "href": { type: 'binding', value: __site.general.terms_url !== '' ? __site.general.terms_url : '/dieu-khoan', factory: () => __site.general.terms_url !== '' ? __site.general.terms_url : '/dieu-khoan', stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('Điều khoản Sử dụng Dịch vụ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`sshell-13124`, "a", parentElement,
                                __sc43,
                                (parentElement: any) => [
                                this.text('Góp ý & Liên hệ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`sshell-1312r1`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (__site.contact.facebook_url !== '') {
                                    reactiveContents.push(
                                    this.html(`sshell-1312r1k11`, "a", parentElement,
                                        { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: __site.contact.facebook_url, factory: () => __site.contact.facebook_url, stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.text('Facebook')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`sshell-1312r2`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (__site.contact.x_url !== '') {
                                    reactiveContents.push(
                                    this.html(`sshell-1312r2k11`, "a", parentElement,
                                        { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: __site.contact.x_url, factory: () => __site.contact.x_url, stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.text('X')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`sshell-1312r3`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (__site.contact.youtube_url !== '') {
                                    reactiveContents.push(
                                    this.html(`sshell-1312r3k11`, "a", parentElement,
                                        { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: __site.contact.youtube_url, factory: () => __site.contact.youtube_url, stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.text('YouTube')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`sshell-1312r4`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (__site.contact.linkedin_url !== '') {
                                    reactiveContents.push(
                                    this.html(`sshell-1312r4k11`, "a", parentElement,
                                        { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: __site.contact.linkedin_url, factory: () => __site.contact.linkedin_url, stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.text('LinkedIn')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`sshell-1312r5`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (__site.contact.tiktok_url !== '') {
                                    reactiveContents.push(
                                    this.html(`sshell-1312r5k11`, "a", parentElement,
                                        { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: __site.contact.tiktok_url, factory: () => __site.contact.tiktok_url, stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.text('TikTok')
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
                        this.html(`sshell-1313`, "div", parentElement,
                            __sc44,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`sshell-1313r1`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (__site.general.copyright !== '') {
                                    reactiveContents.push(
                                    this.html(`sshell-1313r1k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.output(`sshell-1313r1k11o1`, parentElement, false, [], (parentElement: any) => __site.general.copyright)
                                    ]),
                                    this.text('\n'),
                                    this.text('                        ')
                                    );
                                }
                                else {
                                    reactiveContents.push(
                                    this.html(`sshell-1313r1k21`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('VN 360plus - Cộng đồng Blogger được phát triển bởi '),
                                        this.html(`sshell-1313r1k211`, "a", parentElement,
                                            __sc45,
                                            (parentElement: any) => [
                                            this.text('SaoLabs')
                                            ])
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.html(`sshell-13131`, "div", parentElement, {}, (parentElement: any) => [
                                this.text('Được xây dựng trên nền tảng '),
                                this.html(`sshell-131311`, "a", parentElement,
                                    __sc46,
                                    (parentElement: any) => [
                                    this.text('Saola Framework')
                                    ])
                            ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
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
            this.superViewPath = `${__layout__+"base"}`;
            return this.extendView(this.superViewPath, {});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;