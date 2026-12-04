import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.modules.roles.show';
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
    role?: Record<string, any>;
    groups?: Record<string, any>[];
    members?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], adminNav = [], role = {}, groups = [], members = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; adminNav?: Record<string, any>[]; role?: Record<string, any>; groups?: Record<string, any>[]; members?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('adminNav', adminNav);
        __STATE__.__.register('role', role);
        __STATE__.__.register('groups', groups);
        __STATE__.__.register('members', members);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.adminNav = (__next: any) => { adminNav = __next; updateStateByKey('adminNav', __next); };
        __UPDATE_DATA_TRAIT__.role = (__next: any) => { role = __next; updateStateByKey('role', __next); };
        __UPDATE_DATA_TRAIT__.groups = (__next: any) => { groups = __next; updateStateByKey('groups', __next); };
        __UPDATE_DATA_TRAIT__.members = (__next: any) => { members = __next; updateStateByKey('members', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "adminNav", "role", "groups", "members"];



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
            const __sc1 = { attrs: { "href": { type: 'static', value: "/admin/roles" } } };
            const __sc2 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc3 = { classes: [{ type: 'static', value: "adm-check" }] };
            const __sc4 = { classes: [{ type: 'static', value: "adm-btn" }, { type: 'static', value: "adm-primary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc5 = { classes: [{ type: 'static', value: "adm-card" }] };
            const __sc6 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc7 = { classes: [{ type: 'static', value: "adm-btn" }, { type: 'static', value: "adm-danger" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "p", parentElement, {}, (parentElement: any) => [
                this.html(`scontent-11`, "a", parentElement,
                    __sc1,
                    (parentElement: any) => [
                    this.text('‹ Vai trò')
                    ])
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "h1", parentElement, {}, (parentElement: any) => [
                this.text('Vai trò: '),
                this.output(`scontent-2o1`, parentElement, true, ["role"], (parentElement: any) => role['name'])
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-3`, "form", parentElement,
                { classes: [{ type: 'static', value: "adm-card" }, { type: 'static', value: "adm-form" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/admin/roles/${role['id']}`, factory: () => `/admin/roles/${role['id']}`, stateKeys: ["role"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-31`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "input", parentElement, __sc2),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-33`, "label", parentElement, {}, (parentElement: any) => [
                    this.text('Tên'),
                    this.html(`scontent-331`, "input", parentElement, { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "name" }, "maxlength": { type: 'static', value: "80" }, "required": { type: 'static', value: true }, "value": { type: 'binding', value: role['name'], factory: () => role['name'], stateKeys: ["role"] } } })
                ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-34`, "label", parentElement, {}, (parentElement: any) => [
                    this.text('Mô tả'),
                    this.html(`scontent-341`, "input", parentElement, { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "description" }, "maxlength": { type: 'static', value: "255" }, "value": { type: 'binding', value: role['description'], factory: () => role['description'], stateKeys: ["role"] } } })
                ]),
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-3l1`, "foreach", parentReactive, parentElement, ["groups"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(groups, (g: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-3l11-${g['key']}`, "fieldset", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-3l111-${g['key']}`, "legend", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-3l111o1-${g['key']}`, parentElement, true, [], (parentElement: any) => g['name'])
                            ]),
                            this.text('\n'),
                            this.text('                '),
                            ...this.__foreach(g['perms'], (p: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-3l11l11-${g['key']}-${p['id']}`, "label", parentElement,
                                        __sc3,
                                        (parentElement: any) => [
                                        this.html(`scontent-3l11l111-${g['key']}-${p['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "permissions[]" }, "value": { type: 'binding', value: p['id'], factory: () => p['id'], stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => p['checked'], stateKeys: [] } } }),
                                        this.text(' '),
                                        this.output(`scontent-3l11l11o1-${g['key']}-${p['id']}`, parentElement, true, [], (parentElement: any) => p['operation'])
                                        ]),
                                    this.text('\n')
                            ], (p: any) => p['id'], true, "block-content-form-3-foreach-1-fieldset-1-foreach-1", 0),
                            this.text('            ')
                        ]),
                        this.text('\n')
                    ], (g: any) => g['key'], true, "block-content-form-3-foreach-1", 1, [])
                }),
                this.text('            '),
                this.html(`scontent-35`, "div", parentElement, {}, (parentElement: any) => [
                    this.html(`scontent-351`, "button", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.text('Lưu vai trò')
                        ])
                ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-4`, "section", parentElement,
                __sc5,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-41`, "h2", parentElement, {}, (parentElement: any) => [
                    this.text('Thành viên ('),
                    this.output(`scontent-41o1`, parentElement, true, ["members"], (parentElement: any) => App.Helper.count(members)),
                    this.text(')')
                ]),
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-4r1`, "if", parentReactive, parentElement, ["members"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (App.Helper.count(members) === 0) {
                        reactiveContents.push(
                        this.html(`scontent-4r1k11`, "p", parentElement, {}, (parentElement: any) => [
                            this.text('Chưa có ai.')
                        ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('            '),
                this.reactive(`scontent-4l2`, "foreach", parentReactive, parentElement, ["members"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(members, (m: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-4l21-${m['username']}`, "a", parentElement,
                            { classes: [{ type: 'static', value: "adm-badge" }], attrs: { "href": { type: 'binding', value: m['url'], factory: () => m['url'], stateKeys: [] } } },
                            (parentElement: any) => [
                            this.output(`scontent-4l21o1-${m['username']}`, parentElement, true, [], (parentElement: any) => m['username'])
                            ]),
                        this.text('\n')
                    ], (m: any) => m['username'], true, "block-content-section-4-foreach-2", 1, [])
                }),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-5`, "form", parentElement,
                { classes: [{ type: 'static', value: "adm-card" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/admin/roles/${role['id']}`, factory: () => `/admin/roles/${role['id']}`, stateKeys: ["role"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-51`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-52`, "input", parentElement, __sc6),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-53`, "button", parentElement,
                    __sc7,
                    (parentElement: any) => [
                    this.text('Xóa vai trò')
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