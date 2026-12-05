import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.groups';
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
    query?: string;
    groups?: Record<string, any>[];
    myGroups?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], query = '', groups = [], myGroups = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; query?: string; groups?: Record<string, any>[]; myGroups?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('query', query);
        __STATE__.__.register('groups', groups);
        __STATE__.__.register('myGroups', myGroups);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.query = (__next: any) => { query = __next; updateStateByKey('query', __next); };
        __UPDATE_DATA_TRAIT__.groups = (__next: any) => { groups = __next; updateStateByKey('groups', __next); };
        __UPDATE_DATA_TRAIT__.myGroups = (__next: any) => { myGroups = __next; updateStateByKey('myGroups', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "query", "groups", "myGroups"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Nhóm' + ' — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Nhóm blogger cùng sở thích: tham gia, mở chủ đề và trò chuyện.');
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-subtabs" }], attrs: { "aria-label": { type: 'static', value: "Mục trong Cộng đồng" } } };
            const __sc2 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "href": { type: 'static', value: "/cong-dong" } } };
            const __sc3 = { classes: [{ type: 'static', value: "y360-tab-link" }, { type: 'static', value: "is-active" }], attrs: { "href": { type: 'static', value: "/nhom" } } };
            const __sc4 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "href": { type: 'static', value: "/danh-gia" } } };
            const __sc5 = { classes: [{ type: 'static', value: "y360-community" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-box" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc9 = { classes: [{ type: 'static', value: "y360-inline-form" }], attrs: { "method": { type: 'static', value: "get" }, "action": { type: 'static', value: "/nhom" }, "role": { type: 'static', value: "search" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-notice" }] };
            const __sc12 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc13 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/nhom" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc15 = { attrs: { "for": { type: 'static', value: "group-name" } } };
            const __sc16 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "group-name" }, "name": { type: 'static', value: "name" }, "required": { type: 'static', value: true }, "minlength": { type: 'static', value: "3" }, "maxlength": { type: 'static', value: "80" } } };
            const __sc17 = { attrs: { "for": { type: 'static', value: "group-desc" } } };
            const __sc18 = { attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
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
                            this.text('Các nhóm')
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-212`, "div", parentElement,
                        __sc8,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-2121`, "form", parentElement,
                            __sc9,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-21211`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "search" }, "name": { type: 'static', value: "q" }, "maxlength": { type: 'static', value: "80" }, "aria-label": { type: 'static', value: "Tìm nhóm" }, "placeholder": { type: 'static', value: "Tìm nhóm theo tên" }, "value": { type: 'binding', value: query, factory: () => query, stateKeys: ["query"] } } }),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-21212`, "button", parentElement,
                                __sc10,
                                (parentElement: any) => [
                                this.text('Tìm')
                                ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-212r1`, "if", parentReactive, parentElement, ["groups"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(groups) === 0) {
                                reactiveContents.push(
                                this.html(`scontent-212r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                    this.text('Chưa có nhóm nào.')
                                ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-212l2`, "foreach", parentReactive, parentElement, ["groups"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(groups, (g: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-212l21-${g['slug']}`, "div", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-212l211-${g['slug']}`, "strong", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-212l2111-${g['slug']}`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: g['url'], factory: () => g['url'], stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.output(`scontent-212l2111o1-${g['slug']}`, parentElement, true, [], (parentElement: any) => g['name'])
                                            ])
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-212l21r1-${g['slug']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (g['description'] !== '') {
                                            reactiveContents.push(
                                            this.html(`scontent-212l21r1k11-${g['slug']}`, "p", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-212l21r1k11o1-${g['slug']}`, parentElement, true, [], (parentElement: any) => g['description'])
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.html(`scontent-212l212-${g['slug']}`, "small", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-212l212o1-${g['slug']}`, parentElement, true, [], (parentElement: any) => g['members']),
                                        this.text(' thành viên · '),
                                        this.output(`scontent-212l212o2-${g['slug']}`, parentElement, true, [], (parentElement: any) => g['topic_count']),
                                        this.text(' chủ đề')
                                    ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                            ], (g: any) => g['slug'], true, "block-content-div-2-section-1-div-2-foreach-2", 1, [])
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
                    this.reactive(`scontent-22r1`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(authUser) > 0) {
                            reactiveContents.push(
                            this.html(`scontent-22r1k11`, "section", parentElement,
                                __sc6,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-22r1k111`, "div", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.html(`scontent-22r1k1111`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Nhóm của tôi')
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-22r1k112`, "div", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-22r1k112r1`, "if", parentReactive, parentElement, ["myGroups"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(myGroups) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-22r1k112r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text('Bạn chưa vào nhóm nào.')
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-22r1k112l2`, "foreach", parentReactive, parentElement, ["myGroups"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(myGroups, (m: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-22r1k112l21-${m['slug']}`, "div", parentElement,
                                                __sc11,
                                                (parentElement: any) => [
                                                this.html(`scontent-22r1k112l211-${m['slug']}`, "a", parentElement,
                                                    { attrs: { "href": { type: 'binding', value: m['url'], factory: () => m['url'], stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.output(`scontent-22r1k112l211o1-${m['slug']}`, parentElement, true, [], (parentElement: any) => m['name'])
                                                    ])
                                                ]),
                                            this.text('\n')
                                        ], (m: any) => m['slug'], true, "block-content-div-2-aside-2-rc-if-1-case_1-section-1-div-2-foreach-2", 1, [])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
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
                                this.text('Lập nhóm mới')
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
                                        __sc12,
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
                                        __sc13,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k112`, "div", parentElement,
                                            __sc14,
                                            (parentElement: any) => [
                                            this.html(`scontent-2212r2k1121`, "label", parentElement,
                                                __sc15,
                                                (parentElement: any) => [
                                                this.text('Tên nhóm')
                                                ]),
                                            this.html(`scontent-2212r2k1122`, "input", parentElement, __sc16)
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k113`, "div", parentElement,
                                            __sc14,
                                            (parentElement: any) => [
                                            this.html(`scontent-2212r2k1131`, "label", parentElement,
                                                __sc17,
                                                (parentElement: any) => [
                                                this.text('Giới thiệu')
                                                ]),
                                            this.html(`scontent-2212r2k1132`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "id": { type: 'static', value: "group-desc" }, "name": { type: 'static', value: "description" }, "rows": { type: 'static', value: "3" }, "maxlength": { type: 'static', value: "500" } }, content: { factory: () => '', stateKeys: [] } })
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-2212r2k114`, "button", parentElement,
                                            __sc10,
                                            (parentElement: any) => [
                                            this.text('Lập nhóm')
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
                                            __sc18,
                                            (parentElement: any) => [
                                            this.text('Đăng nhập để lập nhóm →')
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