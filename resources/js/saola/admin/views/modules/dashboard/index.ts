import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.modules.dashboard.index';
const __VIEW_NAMESPACE__ = 'admin.modules.dashboard.';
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
    stats?: Record<string, any>[];
    newestUsers?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], adminNav = [], stats = [], newestUsers = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; adminNav?: Record<string, any>[]; stats?: Record<string, any>[]; newestUsers?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('adminNav', adminNav);
        __STATE__.__.register('stats', stats);
        __STATE__.__.register('newestUsers', newestUsers);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.adminNav = (__next: any) => { adminNav = __next; updateStateByKey('adminNav', __next); };
        __UPDATE_DATA_TRAIT__.stats = (__next: any) => { stats = __next; updateStateByKey('stats', __next); };
        __UPDATE_DATA_TRAIT__.newestUsers = (__next: any) => { newestUsers = __next; updateStateByKey('newestUsers', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "adminNav", "stats", "newestUsers"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Tổng quan — Quản trị');
            this.superViewPath = `${__layout__+"shell"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "formErrors": formErrors, "adminNav": adminNav});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "adm-stats" }] };
            const __sc2 = { classes: [{ type: 'static', value: "adm-card" }] };
            const __sc3 = { classes: [{ type: 'static', value: "adm-table" }] };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "h1", parentElement, {}, (parentElement: any) => [
                this.text('Tổng quan')
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-2l1`, "foreach", parentReactive, parentElement, ["stats"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(stats, (s: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-2l11-${s['key']}`, "a", parentElement,
                            { classes: [{ type: 'static', value: "adm-stat" }], attrs: { "href": { type: 'binding', value: s['url'] !== '' ? s['url'] : '/admin', factory: () => s['url'] !== '' ? s['url'] : '/admin', stateKeys: [] } } },
                            (parentElement: any) => [
                            this.html(`scontent-2l111-${s['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-2l111o1-${s['key']}`, parentElement, true, [], (parentElement: any) => s['value'])
                            ]),
                            this.html(`scontent-2l112-${s['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-2l112o1-${s['key']}`, parentElement, true, [], (parentElement: any) => s['label'])
                            ])
                            ]),
                        this.text('\n')
                    ], (s: any) => s['key'], true, "block-content-div-2-foreach-1", 1, [])
                }),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-3`, "section", parentElement,
                __sc2,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-31`, "h2", parentElement, {}, (parentElement: any) => [
                    this.text('Thành viên mới')
                ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "table", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-321`, "tbody", parentElement, {}, (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-321l1`, "foreach", parentReactive, parentElement, ["newestUsers"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(newestUsers, (u: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-321l11-${u['id']}`, "tr", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-321l111-${u['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-321l1111-${u['id']}`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: `/admin/users/${u['id']}`, factory: () => `/admin/users/${u['id']}`, stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.output(`scontent-321l1111o1-${u['id']}`, parentElement, true, [], (parentElement: any) => '@' + u['username'])
                                            ])
                                    ]),
                                    this.html(`scontent-321l112-${u['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-321l112o1-${u['id']}`, parentElement, true, [], (parentElement: any) => u['created'])
                                    ])
                                ]),
                                this.text('\n')
                            ], (u: any) => u['id'], true, "block-content-section-3-table-2-tbody-1-foreach-1", 1, [])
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