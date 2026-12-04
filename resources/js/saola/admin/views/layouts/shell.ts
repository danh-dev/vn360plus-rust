import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.layouts.shell';
const __VIEW_NAMESPACE__ = 'admin.layouts.';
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
    formErrors?: string[];
    adminNav?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], adminNav = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; adminNav?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('adminNav', adminNav);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.adminNav = (__next: any) => { adminNav = __next; updateStateByKey('adminNav', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "adminNav"];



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
            styles: [{"type":"href","href":"/static/saola/admin.css?v=20261204a"}],
            resources: [{"tag":"link","uuid":"link-0","attrs":{"rel":"stylesheet","href":"/static/saola/admin.css?v=20261204a"}}],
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
            const __sc1 = { classes: [{ type: 'static', value: "adm" }] };
            const __sc2 = { classes: [{ type: 'static', value: "adm-side" }] };
            const __sc3 = { classes: [{ type: 'static', value: "adm-brand" }], attrs: { "href": { type: 'static', value: "/admin" } } };
            const __sc4 = { attrs: { "aria-label": { type: 'static', value: "Quản trị" } } };
            const __sc5 = { classes: [{ type: 'static', value: "adm-side-foot" }] };
            const __sc6 = { attrs: { "href": { type: 'static', value: "/" } } };
            const __sc7 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/dang-xuat" } } };
            const __sc8 = { classes: [{ type: 'static', value: "adm-link" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc9 = { classes: [{ type: 'static', value: "adm-main" }] };
            const __sc10 = { classes: [{ type: 'static', value: "adm-alert" }, { type: 'static', value: "adm-ok" }], attrs: { "role": { type: 'static', value: "status" } } };
            const __sc11 = { classes: [{ type: 'static', value: "adm-alert" }, { type: 'static', value: "adm-err" }], attrs: { "role": { type: 'static', value: "alert" } } };
            this.block('block-shell', 'shell', (parentElement: any) => [
            this.text('        '),
            this.html(`sshell-1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`sshell-11`, "aside", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`sshell-111`, "a", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('Quản trị')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`sshell-112`, "nav", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`sshell-112l1`, "foreach", parentReactive, parentElement, ["adminNav"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(adminNav, (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`sshell-112l11-${item['key']}`, "a", parentElement,
                                    { classes: [{ type: 'static', value: "adm-nav" }, { type: 'dynamic', factory: () => `${item['active'] ? 'is-active' : ''}`, stateKeys: [] }], attrs: { "href": { type: 'binding', value: item['url'], factory: () => item['url'], stateKeys: [] } } },
                                    (parentElement: any) => [
                                    this.output(`sshell-112l11o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['label'])
                                    ]),
                                this.text('\n')
                            ], (item: any) => item['key'], true, "block-shell-div-1-aside-1-nav-2-foreach-1", 1, [])
                        }),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`sshell-113`, "div", parentElement,
                        __sc5,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`sshell-1131`, "a", parentElement,
                            __sc6,
                            (parentElement: any) => [
                            this.text('← Về trang web')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`sshell-1132`, "span", parentElement, {}, (parentElement: any) => [
                            this.output(`sshell-1132o1`, parentElement, true, ["authUser"], (parentElement: any) => authUser['display_name'])
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`sshell-1133`, "form", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`sshell-11331`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`sshell-11332`, "button", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('Đăng xuất')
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
                this.text('            '),
                this.html(`sshell-12`, "main", parentElement,
                    __sc9,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`sshell-12r1`, "if", parentReactive, parentElement, ["flashNotice"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (flashNotice !== '') {
                            reactiveContents.push(
                            this.html(`sshell-12r1k11`, "div", parentElement,
                                __sc10,
                                (parentElement: any) => [
                                this.output(`sshell-12r1k11o1`, parentElement, true, ["flashNotice"], (parentElement: any) => flashNotice)
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.reactive(`sshell-12r2`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(formErrors) > 0) {
                            reactiveContents.push(
                            this.html(`sshell-12r2k11`, "div", parentElement,
                                __sc11,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`sshell-12r2k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`sshell-12r2k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                            this.output(`sshell-12r2k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                        ]),
                                        this.text('\n')
                                    ], undefined, true, "block-shell-div-1-main-2-rc-if-2-case_1-div-1-foreach-1", 1, [])
                                }),
                                this.text('                ')
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.blockOutlet(`sshell-12b1`, "content", parentElement),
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