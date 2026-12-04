import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.modules.roles.index';
const __VIEW_NAMESPACE__ = 'admin.modules.roles.';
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
    roles?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], adminNav = [], roles = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; adminNav?: Record<string, any>[]; roles?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('adminNav', adminNav);
        __STATE__.__.register('roles', roles);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.adminNav = (__next: any) => { adminNav = __next; updateStateByKey('adminNav', __next); };
        __UPDATE_DATA_TRAIT__.roles = (__next: any) => { roles = __next; updateStateByKey('roles', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "adminNav", "roles"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Vai trò — Quản trị');
            this.superViewPath = `${__layout__+"shell"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "formErrors": formErrors, "adminNav": adminNav});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "adm-table" }] };
            const __sc2 = { attrs: { "colspan": { type: 'static', value: "4" } } };
            const __sc3 = { classes: [{ type: 'static', value: "adm-card" }, { type: 'static', value: "adm-form" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/admin/roles" } } };
            const __sc4 = { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "name" }, "maxlength": { type: 'static', value: "80" }, "required": { type: 'static', value: true } } };
            const __sc5 = { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "description" }, "maxlength": { type: 'static', value: "255" } } };
            const __sc6 = { classes: [{ type: 'static', value: "adm-btn" }, { type: 'static', value: "adm-primary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "h1", parentElement, {}, (parentElement: any) => [
                this.text('Vai trò & quyền')
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "table", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-21`, "thead", parentElement, {}, (parentElement: any) => [
                    this.html(`scontent-211`, "tr", parentElement, {}, (parentElement: any) => [
                        this.html(`scontent-2111`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Vai trò')
                        ]),
                        this.html(`scontent-2112`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Mô tả')
                        ]),
                        this.html(`scontent-2113`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Quyền')
                        ]),
                        this.html(`scontent-2114`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Thành viên')
                        ])
                    ])
                ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-22`, "tbody", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-22l1`, "foreach", parentReactive, parentElement, ["roles"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(roles, (r: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-22l11-${r['id']}`, "tr", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-22l111-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-22l1111-${r['id']}`, "a", parentElement,
                                        { attrs: { "href": { type: 'binding', value: r['url'], factory: () => r['url'], stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.output(`scontent-22l1111o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['name'])
                                        ])
                                ]),
                                this.html(`scontent-22l112-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-22l112o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['description'])
                                ]),
                                this.html(`scontent-22l113-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-22l113o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['permissions'])
                                ]),
                                this.html(`scontent-22l114-${r['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-22l114o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['members'])
                                ])
                            ]),
                            this.text('\n')
                        ], (r: any) => r['id'], true, "block-content-table-2-tbody-2-foreach-1", 1, [])
                    }),
                    this.text('                '),
                    this.reactive(`scontent-22r2`, "if", parentReactive, parentElement, ["roles"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(roles) === 0) {
                            reactiveContents.push(
                            this.html(`scontent-22r2k11`, "tr", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-22r2k111`, "td", parentElement,
                                    __sc2,
                                    (parentElement: any) => [
                                    this.text('Chưa có vai trò nào.')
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
            this.text('        '),
            this.html(`scontent-3`, "form", parentElement,
                __sc3,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-31`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "h2", parentElement, {}, (parentElement: any) => [
                    this.text('Tạo vai trò')
                ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-33`, "label", parentElement, {}, (parentElement: any) => [
                    this.text('Tên'),
                    this.html(`scontent-331`, "input", parentElement, __sc4)
                ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-34`, "label", parentElement, {}, (parentElement: any) => [
                    this.text('Mô tả'),
                    this.html(`scontent-341`, "input", parentElement, __sc5)
                ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-35`, "div", parentElement, {}, (parentElement: any) => [
                    this.html(`scontent-351`, "button", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.text('Tạo')
                        ])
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