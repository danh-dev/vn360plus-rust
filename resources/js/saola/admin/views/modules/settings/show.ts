import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.modules.settings.show';
const __VIEW_NAMESPACE__ = 'admin.modules.settings.';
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
    group?: string;
    groupTitle?: string;
    revision?: number;
    fields?: Record<string, any>[];
    tabs?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], adminNav = [], group = '', groupTitle = '', revision = 0, fields = [], tabs = [], canUpdate = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; adminNav?: Record<string, any>[]; group?: string; groupTitle?: string; revision?: number; fields?: Record<string, any>[]; tabs?: Record<string, any>[]; canUpdate?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('adminNav', adminNav);
        __STATE__.__.register('group', group);
        __STATE__.__.register('groupTitle', groupTitle);
        __STATE__.__.register('revision', revision);
        __STATE__.__.register('fields', fields);
        __STATE__.__.register('tabs', tabs);
        __STATE__.__.register('canUpdate', canUpdate);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.adminNav = (__next: any) => { adminNav = __next; updateStateByKey('adminNav', __next); };
        __UPDATE_DATA_TRAIT__.group = (__next: any) => { group = __next; updateStateByKey('group', __next); };
        __UPDATE_DATA_TRAIT__.groupTitle = (__next: any) => { groupTitle = __next; updateStateByKey('groupTitle', __next); };
        __UPDATE_DATA_TRAIT__.revision = (__next: any) => { revision = __next; updateStateByKey('revision', __next); };
        __UPDATE_DATA_TRAIT__.fields = (__next: any) => { fields = __next; updateStateByKey('fields', __next); };
        __UPDATE_DATA_TRAIT__.tabs = (__next: any) => { tabs = __next; updateStateByKey('tabs', __next); };
        __UPDATE_DATA_TRAIT__.canUpdate = (__next: any) => { canUpdate = __next; updateStateByKey('canUpdate', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "adminNav", "group", "groupTitle", "revision", "fields", "tabs", "canUpdate"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Cài đặt — Quản trị');
            this.superViewPath = `${__layout__+"shell"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "formErrors": formErrors, "adminNav": adminNav});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "adm-tabs" }], attrs: { "aria-label": { type: 'static', value: "Nhóm cài đặt" } } };
            const __sc2 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc3 = { classes: [{ type: 'static', value: "adm-field" }] };
            const __sc4 = { classes: [{ type: 'static', value: "adm-check" }] };
            const __sc5 = { classes: [{ type: 'static', value: "adm-btn" }, { type: 'static', value: "adm-primary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "h1", parentElement, {}, (parentElement: any) => [
                this.text('Cài đặt: '),
                this.output(`scontent-1o1`, parentElement, true, ["groupTitle"], (parentElement: any) => groupTitle)
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "nav", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-2l1`, "foreach", parentReactive, parentElement, ["tabs"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(tabs, (t: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-2l11-${t['key']}`, "a", parentElement,
                            { classes: [{ type: 'static', value: "adm-tab" }, { type: 'dynamic', factory: () => `${t['active'] ? 'is-active' : ''}`, stateKeys: [] }], attrs: { "href": { type: 'binding', value: t['url'], factory: () => t['url'], stateKeys: [] } } },
                            (parentElement: any) => [
                            this.output(`scontent-2l11o1-${t['key']}`, parentElement, true, [], (parentElement: any) => t['label'])
                            ]),
                        this.text('\n')
                    ], (t: any) => t['key'], true, "block-content-nav-2-foreach-1", 1, [])
                }),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-3`, "form", parentElement,
                { classes: [{ type: 'static', value: "adm-card" }, { type: 'static', value: "adm-form" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/admin/settings/${group}`, factory: () => `/admin/settings/${group}`, stateKeys: ["group"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-31`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "input", parentElement, __sc2),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-33`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "revision" }, "value": { type: 'binding', value: revision, factory: () => revision, stateKeys: ["revision"] } } }),
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-3l1`, "foreach", parentReactive, parentElement, ["fields"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(fields, (f: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-3l11-${f['name']}`, "div", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            ...this.__foreach(f['values'], (v: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-3l11l11-${f['name']}-${f['name'] + v['locale']}`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`scontent-3l11l11r1-${f['name']}-${f['name'] + v['locale']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (f['kind'] === 'checkbox') {
                                                reactiveContents.push(
                                                this.html(`scontent-3l11l11r1k11-${f['name']}-${f['name'] + v['locale']}`, "label", parentElement,
                                                    __sc4,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.html(`scontent-3l11l11r1k111-${f['name']}-${f['name'] + v['locale']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "value": { type: 'static', value: "0" }, "name": { type: 'binding', value: `f[${f['name']}]`, factory: () => `f[${f['name']}]`, stateKeys: [] } } }),
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.html(`scontent-3l11l11r1k112-${f['name']}-${f['name'] + v['locale']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "value": { type: 'static', value: "1" }, "name": { type: 'binding', value: `f[${f['name']}]`, factory: () => `f[${f['name']}]`, stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => v['value'] === true, stateKeys: [] }, "disabled": { type: 'binding', factory: () => !canUpdate, stateKeys: ["canUpdate"] } } }),
                                                    this.text(' '),
                                                    this.output(`scontent-3l11l11r1k11o1-${f['name']}-${f['name'] + v['locale']}`, parentElement, true, [], (parentElement: any) => f['label']),
                                                    this.text('\n'),
                                                    this.text('                    ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                    '),
                                        this.reactive(`scontent-3l11l11r2-${f['name']}-${f['name'] + v['locale']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (f['kind'] === 'text' && !f['localized']) {
                                                reactiveContents.push(
                                                this.html(`scontent-3l11l11r2k11-${f['name']}-${f['name'] + v['locale']}`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-3l11l11r2k11o1-${f['name']}-${f['name'] + v['locale']}`, parentElement, true, [], (parentElement: any) => f['label']),
                                                    this.html(`scontent-3l11l11r2k111-${f['name']}-${f['name'] + v['locale']}`, "input", parentElement, { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'binding', value: `f[${f['name']}]`, factory: () => `f[${f['name']}]`, stateKeys: [] }, "value": { type: 'binding', value: v['value'], factory: () => v['value'], stateKeys: [] }, "maxlength": { type: 'binding', value: f['max'], factory: () => f['max'], stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => !canUpdate, stateKeys: ["canUpdate"] } } })
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                    '),
                                        this.reactive(`scontent-3l11l11r3-${f['name']}-${f['name'] + v['locale']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (f['kind'] === 'text' && f['localized']) {
                                                reactiveContents.push(
                                                this.html(`scontent-3l11l11r3k11-${f['name']}-${f['name'] + v['locale']}`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-3l11l11r3k11o1-${f['name']}-${f['name'] + v['locale']}`, parentElement, true, [], (parentElement: any) => f['label']),
                                                    this.text(' ('),
                                                    this.output(`scontent-3l11l11r3k11o2-${f['name']}-${f['name'] + v['locale']}`, parentElement, true, [], (parentElement: any) => v['label']),
                                                    this.text(')'),
                                                    this.html(`scontent-3l11l11r3k111-${f['name']}-${f['name'] + v['locale']}`, "input", parentElement, { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'binding', value: `l[${v['locale']}][${f['name']}]`, factory: () => `l[${v['locale']}][${f['name']}]`, stateKeys: [] }, "value": { type: 'binding', value: v['value'], factory: () => v['value'], stateKeys: [] }, "maxlength": { type: 'binding', value: f['max'], factory: () => f['max'], stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => !canUpdate, stateKeys: ["canUpdate"] } } })
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                    '),
                                        this.reactive(`scontent-3l11l11r4-${f['name']}-${f['name'] + v['locale']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (f['kind'] === 'textarea' && !f['localized']) {
                                                reactiveContents.push(
                                                this.html(`scontent-3l11l11r4k11-${f['name']}-${f['name'] + v['locale']}`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-3l11l11r4k11o1-${f['name']}-${f['name'] + v['locale']}`, parentElement, true, [], (parentElement: any) => f['label']),
                                                    this.html(`scontent-3l11l11r4k111-${f['name']}-${f['name'] + v['locale']}`, "textarea", parentElement, { classes: [{ type: 'static', value: "adm-input" }], attrs: { "rows": { type: 'static', value: "4" }, "name": { type: 'binding', value: `f[${f['name']}]`, factory: () => `f[${f['name']}]`, stateKeys: [] }, "maxlength": { type: 'binding', value: f['max'], factory: () => f['max'], stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => !canUpdate, stateKeys: ["canUpdate"] } }, content: { factory: () => String(v['value'] ?? ''), stateKeys: [] } })
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                    '),
                                        this.reactive(`scontent-3l11l11r5-${f['name']}-${f['name'] + v['locale']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (f['kind'] === 'textarea' && f['localized']) {
                                                reactiveContents.push(
                                                this.html(`scontent-3l11l11r5k11-${f['name']}-${f['name'] + v['locale']}`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-3l11l11r5k11o1-${f['name']}-${f['name'] + v['locale']}`, parentElement, true, [], (parentElement: any) => f['label']),
                                                    this.text(' ('),
                                                    this.output(`scontent-3l11l11r5k11o2-${f['name']}-${f['name'] + v['locale']}`, parentElement, true, [], (parentElement: any) => v['label']),
                                                    this.text(')'),
                                                    this.html(`scontent-3l11l11r5k111-${f['name']}-${f['name'] + v['locale']}`, "textarea", parentElement, { classes: [{ type: 'static', value: "adm-input" }], attrs: { "rows": { type: 'static', value: "4" }, "name": { type: 'binding', value: `l[${v['locale']}][${f['name']}]`, factory: () => `l[${v['locale']}][${f['name']}]`, stateKeys: [] }, "maxlength": { type: 'binding', value: f['max'], factory: () => f['max'], stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => !canUpdate, stateKeys: ["canUpdate"] } }, content: { factory: () => String(v['value'] ?? ''), stateKeys: [] } })
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                    '),
                                        this.reactive(`scontent-3l11l11r6-${f['name']}-${f['name'] + v['locale']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (f['kind'] === 'number') {
                                                reactiveContents.push(
                                                this.html(`scontent-3l11l11r6k11-${f['name']}-${f['name'] + v['locale']}`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-3l11l11r6k11o1-${f['name']}-${f['name'] + v['locale']}`, parentElement, true, [], (parentElement: any) => f['label']),
                                                    this.html(`scontent-3l11l11r6k111-${f['name']}-${f['name'] + v['locale']}`, "input", parentElement, { classes: [{ type: 'static', value: "adm-input" }], attrs: { "type": { type: 'static', value: "number" }, "name": { type: 'binding', value: `f[${f['name']}]`, factory: () => `f[${f['name']}]`, stateKeys: [] }, "value": { type: 'binding', value: v['value'], factory: () => v['value'], stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => !canUpdate, stateKeys: ["canUpdate"] } } })
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                    '),
                                        this.reactive(`scontent-3l11l11r7-${f['name']}-${f['name'] + v['locale']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (f['kind'] === 'select') {
                                                reactiveContents.push(
                                                this.html(`scontent-3l11l11r7k11-${f['name']}-${f['name'] + v['locale']}`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-3l11l11r7k11o1-${f['name']}-${f['name'] + v['locale']}`, parentElement, true, [], (parentElement: any) => f['label']),
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.html(`scontent-3l11l11r7k111-${f['name']}-${f['name'] + v['locale']}`, "select", parentElement,
                                                        { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'binding', value: `f[${f['name']}]`, factory: () => `f[${f['name']}]`, stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => !canUpdate, stateKeys: ["canUpdate"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                            '),
                                                        ...this.__foreach(f['options'], (o: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                this.html(`scontent-3l11l11r7k111l11-${f['name']}-${f['name'] + v['locale']}-${o['key']}`, "option", parentElement,
                                                                    { attrs: { "value": { type: 'binding', value: o['value'], factory: () => o['value'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => v['value'] === o['value'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.output(`scontent-3l11l11r7k111l11o1-${f['name']}-${f['name'] + v['locale']}-${o['key']}`, parentElement, true, [], (parentElement: any) => o['value'])
                                                                    ]),
                                                                this.text('\n')
                                                        ], (o: any) => o['key'], true, "block-content-form-3-foreach-1-div-1-foreach-1-div-1-rc-if-7-case_1-label-1-select-1-foreach-1", 0),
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
                                    this.text('\n')
                            ], (v: any) => f['name'] + v['locale'], true, "block-content-form-3-foreach-1-div-1-foreach-1", 0),
                            this.text('            ')
                            ]),
                        this.text('\n')
                    ], (f: any) => f['name'], true, "block-content-form-3-foreach-1", 1, [])
                }),
                this.text('            '),
                this.html(`scontent-34`, "div", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.reactive(`scontent-34r1`, "if", parentReactive, parentElement, ["canUpdate"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (canUpdate) {
                            reactiveContents.push(
                            this.html(`scontent-34r1k11`, "button", parentElement,
                                __sc5,
                                (parentElement: any) => [
                                this.text('Lưu cài đặt')
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    })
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