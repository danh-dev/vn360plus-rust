import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.reviews';
const __VIEW_NAMESPACE__ = 'web.modules.community.';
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
            "preloader":false,
            "useVars":false,
            "script":{}
        },
        "meta:description":{
            "type":"short",
            "preloader":false,
            "useVars":false,
            "script":{}
        }
    },
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: true,
    hasFetchData: false,
    usesVars: true,
    hasSections: true,
    hasSectionPreload: false,
    hasPrerender: true,
    renderLongSections: [],
    renderSections: [],
    prerenderSections: ["html:lang","meta:title","meta:description"]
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
    activeKind?: string;
    kinds?: Record<string, any>[];
    reviews?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], activeKind = '', kinds = [], reviews = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; activeKind?: string; kinds?: Record<string, any>[]; reviews?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('activeKind', activeKind);
        __STATE__.__.register('kinds', kinds);
        __STATE__.__.register('reviews', reviews);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.activeKind = (__next: any) => { activeKind = __next; updateStateByKey('activeKind', __next); };
        __UPDATE_DATA_TRAIT__.kinds = (__next: any) => { kinds = __next; updateStateByKey('kinds', __next); };
        __UPDATE_DATA_TRAIT__.reviews = (__next: any) => { reviews = __next; updateStateByKey('reviews', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "activeKind", "kinds", "reviews"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Đánh giá' + ' — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Đánh giá phim, sách, quán xá và đồ dùng do blogger viết.');
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-subtabs" }], attrs: { "aria-label": { type: 'static', value: "Mục trong Cộng đồng" } } };
            const __sc2 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "href": { type: 'static', value: "/cong-dong" } } };
            const __sc3 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "href": { type: 'static', value: "/nhom" } } };
            const __sc4 = { classes: [{ type: 'static', value: "y360-tab-link" }, { type: 'static', value: "is-active" }], attrs: { "href": { type: 'static', value: "/danh-gia" } } };
            const __sc5 = { classes: [{ type: 'static', value: "y360-community" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-box" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc9 = { classes: [{ type: 'static', value: "y360-inline-form" }] };
            const __sc10 = { classes: [{ type: 'static', value: "y360-badge" }], attrs: { "href": { type: 'static', value: "/danh-gia" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-latest" }] };
            const __sc12 = { attrs: { "style": { type: 'static', value: "flex:1;" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-badge" }] };
            const __sc14 = { attrs: { "style": { type: 'static', value: "white-space:pre-line;" } } };
            const __sc15 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc16 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc17 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc18 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/danh-gia" } } };
            const __sc19 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc20 = { attrs: { "for": { type: 'static', value: "rv-kind" } } };
            const __sc21 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "rv-kind" }, "name": { type: 'static', value: "kind" } } };
            const __sc22 = { attrs: { "for": { type: 'static', value: "rv-title" } } };
            const __sc23 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "rv-title" }, "name": { type: 'static', value: "title" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "160" } } };
            const __sc24 = { attrs: { "for": { type: 'static', value: "rv-rating" } } };
            const __sc25 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "rv-rating" }, "name": { type: 'static', value: "rating" } } };
            const __sc26 = { attrs: { "value": { type: 'static', value: "5" } } };
            const __sc27 = { attrs: { "value": { type: 'static', value: "4" } } };
            const __sc28 = { attrs: { "value": { type: 'static', value: "3" } } };
            const __sc29 = { attrs: { "value": { type: 'static', value: "2" } } };
            const __sc30 = { attrs: { "value": { type: 'static', value: "1" } } };
            const __sc31 = { attrs: { "for": { type: 'static', value: "rv-content" } } };
            const __sc32 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc33 = { attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "nav", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "a", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('Blog')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "a", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('Nhóm')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-13`, "a", parentElement,
                    __sc4,
                    (parentElement: any) => [
                    this.text('Đánh giá')
                    ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "div", parentElement,
                __sc5,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-21`, "section", parentElement,
                    __sc6,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-211`, "div", parentElement,
                        __sc7,
                        (parentElement: any) => [
                        this.html(`scontent-2111`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Đánh giá mới')
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-212`, "div", parentElement,
                        __sc8,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-2121`, "div", parentElement,
                            __sc9,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-21211`, "a", parentElement,
                                __sc10,
                                (parentElement: any) => [
                                this.text('Tất cả')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-2121l1`, "foreach", parentReactive, parentElement, ["kinds"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(kinds, (k: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-2121l11-${k['key']}`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "y360-badge" }, { type: 'dynamic', factory: () => `${activeKind === k['key'] ? 'is-active' : ''}`, stateKeys: ["activeKind"] }], attrs: { "href": { type: 'binding', value: k['url'], factory: () => k['url'], stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.output(`scontent-2121l11o1-${k['key']}`, parentElement, true, [], (parentElement: any) => k['label'])
                                        ]),
                                    this.text('\n')
                                ], (k: any) => k['key'], true, "block-content-div-2-section-1-div-2-div-1-foreach-1", 1, [])
                            }),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-212r1`, "if", parentReactive, parentElement, ["reviews"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(reviews) === 0) {
                                reactiveContents.push(
                                this.html(`scontent-212r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                    this.text('Chưa có bài đánh giá nào.')
                                ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-212l2`, "foreach", parentReactive, parentElement, ["reviews"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(reviews, (r: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-212l21-${r['id']}`, "article", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-212l211-${r['id']}`, "a", parentElement,
                                        { attrs: { "href": { type: 'binding', value: r['author_url'], factory: () => r['author_url'], stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.html(`scontent-212l2111-${r['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "src": { type: 'binding', value: r['avatar'], factory: () => r['avatar'], stateKeys: [] }, "alt": { type: 'binding', value: r['author'], factory: () => r['author'], stateKeys: [] } } })
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-212l212-${r['id']}`, "div", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-212l2121-${r['id']}`, "h3", parentElement, {}, (parentElement: any) => [
                                            this.output(`scontent-212l2121o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['title']),
                                            this.text(' '),
                                            this.html(`scontent-212l21211-${r['id']}`, "span", parentElement,
                                                { classes: [{ type: 'static', value: "y360-stars" }], attrs: { "title": { type: 'binding', value: `${r['rating']} trên 5`, factory: () => `${r['rating']} trên 5`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.output(`scontent-212l21211o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['stars'])
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-212l2122-${r['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-212l21221-${r['id']}`, "span", parentElement,
                                                __sc13,
                                                (parentElement: any) => [
                                                this.output(`scontent-212l21221o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['kind_label'])
                                                ]),
                                            this.text(' '),
                                            this.html(`scontent-212l21222-${r['id']}`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: r['author_url'], factory: () => r['author_url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.output(`scontent-212l21222o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['author'])
                                                ]),
                                            this.text(' · '),
                                            this.output(`scontent-212l2122o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['time_label'])
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-212l2123-${r['id']}`, "p", parentElement,
                                            __sc14,
                                            (parentElement: any) => [
                                            this.output(`scontent-212l2123o1-${r['id']}`, parentElement, false, [], (parentElement: any) => r['content_html'])
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-212l212r1-${r['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (r['can_delete']) {
                                                reactiveContents.push(
                                                this.html(`scontent-212l212r1k11-${r['id']}`, "form", parentElement,
                                                    { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/danh-gia/${r['id']}`, factory: () => `/danh-gia/${r['id']}`, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-212l212r1k111-${r['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-212l212r1k112-${r['id']}`, "input", parentElement, __sc15),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-212l212r1k113-${r['id']}`, "button", parentElement,
                                                        __sc16,
                                                        (parentElement: any) => [
                                                        this.text('Xóa')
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
                            ], (r: any) => r['id'], true, "block-content-div-2-section-1-div-2-foreach-2", 1, ["csrfToken"])
                        }),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-22`, "aside", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-221`, "section", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-2211`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.html(`scontent-22111`, "span", parentElement, {}, (parentElement: any) => [
                                this.text('Viết đánh giá')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-2212`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-2212r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(formErrors) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-2212r1k11`, "div", parentElement,
                                        __sc17,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`scontent-2212r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-2212r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-2212r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                                ]),
                                                this.text('\n')
                                            ], undefined, true, "block-content-div-2-aside-2-section-1-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-2212r2`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(authUser) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-2212r2k11`, "form", parentElement,
                                        __sc18,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k112`, "div", parentElement,
                                            __sc19,
                                            (parentElement: any) => [
                                            this.html(`scontent-2212r2k1121`, "label", parentElement,
                                                __sc20,
                                                (parentElement: any) => [
                                                this.text('Loại')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-2212r2k1122`, "select", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.reactive(`scontent-2212r2k1122l1`, "foreach", parentReactive, parentElement, ["kinds"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(kinds, (k: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-2212r2k1122l11-${k['key']}`, "option", parentElement,
                                                            { attrs: { "value": { type: 'binding', value: k['key'], factory: () => k['key'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`scontent-2212r2k1122l11o1-${k['key']}`, parentElement, true, [], (parentElement: any) => k['label'])
                                                            ]),
                                                        this.text('\n')
                                                    ], (k: any) => k['key'], true, "block-content-div-2-aside-2-section-1-div-2-rc-if-2-case_1-form-1-div-2-select-2-foreach-1", 1, [])
                                                })
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k113`, "div", parentElement,
                                            __sc19,
                                            (parentElement: any) => [
                                            this.html(`scontent-2212r2k1131`, "label", parentElement,
                                                __sc22,
                                                (parentElement: any) => [
                                                this.text('Tên phim, sách, quán…')
                                                ]),
                                            this.html(`scontent-2212r2k1132`, "input", parentElement, __sc23)
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k114`, "div", parentElement,
                                            __sc19,
                                            (parentElement: any) => [
                                            this.html(`scontent-2212r2k1141`, "label", parentElement,
                                                __sc24,
                                                (parentElement: any) => [
                                                this.text('Số sao')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-2212r2k1142`, "select", parentElement,
                                                __sc25,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-2212r2k11421`, "option", parentElement,
                                                    __sc26,
                                                    (parentElement: any) => [
                                                    this.text('★★★★★ Tuyệt')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-2212r2k11422`, "option", parentElement,
                                                    __sc27,
                                                    (parentElement: any) => [
                                                    this.text('★★★★☆ Hay')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-2212r2k11423`, "option", parentElement,
                                                    __sc28,
                                                    (parentElement: any) => [
                                                    this.text('★★★☆☆ Tạm')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-2212r2k11424`, "option", parentElement,
                                                    __sc29,
                                                    (parentElement: any) => [
                                                    this.text('★★☆☆☆ Dở')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-2212r2k11425`, "option", parentElement,
                                                    __sc30,
                                                    (parentElement: any) => [
                                                    this.text('★☆☆☆☆ Rất dở')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k115`, "div", parentElement,
                                            __sc19,
                                            (parentElement: any) => [
                                            this.html(`scontent-2212r2k1151`, "label", parentElement,
                                                __sc31,
                                                (parentElement: any) => [
                                                this.text('Cảm nhận')
                                                ]),
                                            this.html(`scontent-2212r2k1152`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "id": { type: 'static', value: "rv-content" }, "name": { type: 'static', value: "content" }, "rows": { type: 'static', value: "5" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "2000" } }, content: { factory: () => '', stateKeys: [] } })
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k116`, "button", parentElement,
                                            __sc32,
                                            (parentElement: any) => [
                                            this.text('Đăng đánh giá')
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
                            this.reactive(`scontent-2212r3`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(authUser) === 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-2212r3k11`, "p", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-2212r3k111`, "a", parentElement,
                                            __sc33,
                                            (parentElement: any) => [
                                            this.text('Đăng nhập để viết đánh giá →')
                                            ])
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
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('    ')
            ]);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;