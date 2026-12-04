import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.modules.reports.index';
const __VIEW_NAMESPACE__ = 'admin.modules.reports.';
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
    prerenderSections: ["html:lang","meta:title"]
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
    adminNav?: Record<string, any>[];
    status?: string;
    reports?: Record<string, any>[];
    canUpdate?: boolean;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], adminNav = [], status = '', reports = [], canUpdate = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; adminNav?: Record<string, any>[]; status?: string; reports?: Record<string, any>[]; canUpdate?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('adminNav', adminNav);
        __STATE__.__.register('status', status);
        __STATE__.__.register('reports', reports);
        __STATE__.__.register('canUpdate', canUpdate);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.adminNav = (__next: any) => { adminNav = __next; updateStateByKey('adminNav', __next); };
        __UPDATE_DATA_TRAIT__.status = (__next: any) => { status = __next; updateStateByKey('status', __next); };
        __UPDATE_DATA_TRAIT__.reports = (__next: any) => { reports = __next; updateStateByKey('reports', __next); };
        __UPDATE_DATA_TRAIT__.canUpdate = (__next: any) => { canUpdate = __next; updateStateByKey('canUpdate', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "adminNav", "status", "reports", "canUpdate"];



        this.__ctrl__.setUserDefinedConfig({

        });

        this.__ctrl__.setup({
            superView: `${__layout__+"shell"}`,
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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Báo cáo — Quản trị');
            this.superViewPath = `${__layout__+"shell"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "formErrors": formErrors, "adminNav": adminNav});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "adm-filter" }], attrs: { "method": { type: 'static', value: "get" }, "action": { type: 'static', value: "/admin/reports" } } };
            const __sc2 = { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "status" }, "aria-label": { type: 'static', value: "Trạng thái" } } };
            const __sc3 = { attrs: { "value": { type: 'static', value: "" } } };
            const __sc4 = { classes: [{ type: 'static', value: "adm-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc5 = { classes: [{ type: 'static', value: "adm-table" }] };
            const __sc6 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc7 = { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "status" }, "aria-label": { type: 'static', value: "Trạng thái báo cáo" } } };
            const __sc8 = { attrs: { "colspan": { type: 'static', value: "6" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "h1", parentElement, {}, (parentElement: any) => [
                this.text('Báo cáo blog')
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "form", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-21`, "select", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-211`, "option", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('Mọi trạng thái')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-212`, "option", parentElement,
                        { attrs: { "value": { type: 'static', value: "open" } }, props: { "selected": { type: 'binding', factory: () => status === 'open', stateKeys: ["status"] } } },
                        (parentElement: any) => [
                        this.text('Đang mở')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-213`, "option", parentElement,
                        { attrs: { "value": { type: 'static', value: "resolved" } }, props: { "selected": { type: 'binding', factory: () => status === 'resolved', stateKeys: ["status"] } } },
                        (parentElement: any) => [
                        this.text('Đã xử lý')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-214`, "option", parentElement,
                        { attrs: { "value": { type: 'static', value: "dismissed" } }, props: { "selected": { type: 'binding', factory: () => status === 'dismissed', stateKeys: ["status"] } } },
                        (parentElement: any) => [
                        this.text('Bỏ qua')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-22`, "button", parentElement,
                    __sc4,
                    (parentElement: any) => [
                    this.text('Lọc')
                    ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-3`, "table", parentElement,
                __sc5,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-31`, "thead", parentElement, {}, (parentElement: any) => [
                    this.html(`scontent-311`, "tr", parentElement, {}, (parentElement: any) => [
                        this.html(`scontent-3111`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Blog')
                        ]),
                        this.html(`scontent-3112`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Người báo')
                        ]),
                        this.html(`scontent-3113`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Lý do')
                        ]),
                        this.html(`scontent-3114`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Chi tiết')
                        ]),
                        this.html(`scontent-3115`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Lúc')
                        ]),
                        this.html(`scontent-3116`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Trạng thái')
                        ])
                    ])
                ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "tbody", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-32l1`, "foreach", parentReactive, parentElement, ["reports"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(reports, (r: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-32l11-${r['id']}`, "tr", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32l111-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-32l1111-${r['id']}`, "a", parentElement,
                                        { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: r['blog_url'], factory: () => r['blog_url'], stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.output(`scontent-32l1111o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['blog'])
                                        ])
                                ]),
                                this.html(`scontent-32l112-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l112o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['reporter'])
                                ]),
                                this.html(`scontent-32l113-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l113o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['reason'])
                                ]),
                                this.html(`scontent-32l114-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l114o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['details'])
                                ]),
                                this.html(`scontent-32l115-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l115o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['created'])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32l116-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-32l116r1-${r['id']}`, "if", parentReactive, parentElement, ["canUpdate"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (canUpdate) {
                                            reactiveContents.push(
                                            this.html(`scontent-32l116r1k11-${r['id']}`, "form", parentElement,
                                                { classes: [{ type: 'static', value: "adm-inline" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/admin/reports/${r['id']}`, factory: () => `/admin/reports/${r['id']}`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r1k111-${r['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.html(`scontent-32l116r1k112-${r['id']}`, "input", parentElement, __sc6),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r1k113-${r['id']}`, "select", parentElement,
                                                    __sc7,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-32l116r1k1131-${r['id']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "open" } }, props: { "selected": { type: 'binding', factory: () => r['status'] === 'open', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('Đang mở')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-32l116r1k1132-${r['id']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "resolved" } }, props: { "selected": { type: 'binding', factory: () => r['status'] === 'resolved', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('Đã xử lý')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-32l116r1k1133-${r['id']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "dismissed" } }, props: { "selected": { type: 'binding', factory: () => r['status'] === 'dismissed', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('Bỏ qua')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r1k114-${r['id']}`, "button", parentElement,
                                                    __sc4,
                                                    (parentElement: any) => [
                                                    this.text('Lưu')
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
                                    this.reactive(`scontent-32l116r2-${r['id']}`, "if", parentReactive, parentElement, ["canUpdate"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (!canUpdate) {
                                            reactiveContents.push(
                                            this.html(`scontent-32l116r2k11-${r['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-32l116r2k11o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['status'])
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
                            this.text('\n')
                        ], (r: any) => r['id'], true, "block-content-table-3-tbody-2-foreach-1", 1, ["canUpdate", "csrfToken"])
                    }),
                    this.text('                '),
                    this.reactive(`scontent-32r2`, "if", parentReactive, parentElement, ["reports"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(reports) === 0) {
                            reactiveContents.push(
                            this.html(`scontent-32r2k11`, "tr", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-32r2k111`, "td", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.text('Không có báo cáo nào.')
                                    ])
                            ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('            ')
                ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('    ')
            ]);
            this.superViewPath = `${__layout__+"shell"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "formErrors": formErrors, "adminNav": adminNav});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;