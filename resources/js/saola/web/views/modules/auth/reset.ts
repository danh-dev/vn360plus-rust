import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.auth.reset';
const __VIEW_NAMESPACE__ = 'web.modules.auth.';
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
    token?: string;
    email?: string;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], token = '', email = ''}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; token?: string; email?: string } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('token', token);
        __STATE__.__.register('email', email);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.token = (__next: any) => { token = __next; updateStateByKey('token', __next); };
        __UPDATE_DATA_TRAIT__.email = (__next: any) => { email = __next; updateStateByKey('email', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "token", "email"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Đặt mật khẩu mới — ' + __site['general']['website_name']);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-community" }, { type: 'static', value: "y360-welcome" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-auth" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc6 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/dat-lai-mat-khau" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc8 = { attrs: { "for": { type: 'static', value: "reset-email" } } };
            const __sc9 = { attrs: { "for": { type: 'static', value: "reset-password" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "reset-password" }, "type": { type: 'static', value: "password" }, "name": { type: 'static', value: "password" }, "required": { type: 'static', value: true }, "minlength": { type: 'static', value: "8" }, "autocomplete": { type: 'static', value: "new-password" } } };
            const __sc11 = { attrs: { "for": { type: 'static', value: "reset-password2" } } };
            const __sc12 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "reset-password2" }, "type": { type: 'static', value: "password" }, "name": { type: 'static', value: "password_confirmation" }, "required": { type: 'static', value: true }, "minlength": { type: 'static', value: "8" }, "autocomplete": { type: 'static', value: "new-password" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-auth-actions" }] };
            const __sc14 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc15 = { attrs: { "href": { type: 'static', value: "/quen-mat-khau" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "div", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-111`, "section", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1111`, "div", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.html(`scontent-11111`, "span", parentElement, {}, (parentElement: any) => [
                                this.text('Đặt mật khẩu mới')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1112`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1112r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(formErrors) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r1k11`, "div", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-1112r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-1112r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-1112r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                                ]),
                                                this.text('\n')
                                            ], undefined, true, "block-content-div-1-div-1-section-1-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.html(`scontent-11121`, "form", parentElement,
                                __sc6,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-111211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-111212`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "token" }, "value": { type: 'binding', value: token, factory: () => token, stateKeys: ["token"] } } }),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-111213`, "div", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1112131`, "label", parentElement,
                                        __sc8,
                                        (parentElement: any) => [
                                        this.text('Email')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1112132`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "reset-email" }, "type": { type: 'static', value: "email" }, "name": { type: 'static', value: "email" }, "required": { type: 'static', value: true }, "autocomplete": { type: 'static', value: "email" }, "value": { type: 'binding', value: email, factory: () => email, stateKeys: ["email"] } } }),
                                    this.text('\n'),
                                    this.text('                            ')
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-111214`, "div", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1112141`, "label", parentElement,
                                        __sc9,
                                        (parentElement: any) => [
                                        this.text('Mật khẩu mới (ít nhất 8 ký tự)')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1112142`, "input", parentElement, __sc10),
                                    this.text('\n'),
                                    this.text('                            ')
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-111215`, "div", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1112151`, "label", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.text('Nhập lại mật khẩu mới')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1112152`, "input", parentElement, __sc12),
                                    this.text('\n'),
                                    this.text('                            ')
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-111216`, "div", parentElement,
                                    __sc13,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1112161`, "button", parentElement,
                                        __sc14,
                                        (parentElement: any) => [
                                        this.text('Lưu mật khẩu mới')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1112162`, "a", parentElement,
                                        __sc15,
                                        (parentElement: any) => [
                                        this.text('Yêu cầu thư mới')
                                        ]),
                                    this.text('\n'),
                                    this.text('                            ')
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
                this.text('            '),
                this.html(`scontent-12`, "aside", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.include(`scontent-12c1`, __base__+'components.auth-aside', parentElement, [], (parentElement: any) => ({"showLogin": false})),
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