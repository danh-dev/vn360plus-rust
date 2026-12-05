import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import { submitUserForm } from '@sao/_app/UserForms';

const __VIEW_PATH__ = 'web.modules.profile.account';
const __VIEW_NAMESPACE__ = 'web.modules.profile.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    hasSuperView: true,
    viewType: 'view',
    sections: {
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
    prerenderSections: ["meta:title"]
};

/**
 * Props của view — sinh tự động từ @props/@vars, không sửa tay.
 * Optional hết vì khai báo nào cũng có default.
 */
export interface ViewProps {
    user?: {id: string; name: string; email: string};
    profileUrl?: string;
    passwordUrl?: string;
    csrf?: string;
    notice?: string;
    formErrors?: string[];
    authUser?: Record<string, any>;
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
        let {user = {"id": "", "name": "", "email": ""}, profileUrl = '', passwordUrl = '', csrf = '', notice = '', formErrors = [], authUser = {}}: { user?: {id: string; name: string; email: string}; profileUrl?: any; passwordUrl?: any; csrf?: any; notice?: any; formErrors?: string[]; authUser?: Record<string, any> } = __data__;
        __STATE__.__.register('user', user);
        __STATE__.__.register('profileUrl', profileUrl);
        __STATE__.__.register('passwordUrl', passwordUrl);
        __STATE__.__.register('csrf', csrf);
        __STATE__.__.register('notice', notice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('authUser', authUser);
        const set$error = __STATE__.__.register('error');
        let error: any = '';
        const setError = (state: any) => {
            error = state;
            set$error(state);
        };
        __STATE__.__.setters.setError = setError;
        __STATE__.__.setters.error = setError;
        const update$error = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('error', value);
                error = value;
            }
        };
        const set$busy = __STATE__.__.register('busy');
        let busy: any = false;
        const setBusy = (state: any) => {
            busy = state;
            set$busy(state);
        };
        __STATE__.__.setters.setBusy = setBusy;
        __STATE__.__.setters.busy = setBusy;
        const update$busy = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('busy', value);
                busy = value;
            }
        };
        __UPDATE_DATA_TRAIT__.user = (__next: any) => { user = __next; updateStateByKey('user', __next); };
        __UPDATE_DATA_TRAIT__.profileUrl = (__next: any) => { profileUrl = __next; updateStateByKey('profileUrl', __next); };
        __UPDATE_DATA_TRAIT__.passwordUrl = (__next: any) => { passwordUrl = __next; updateStateByKey('passwordUrl', __next); };
        __UPDATE_DATA_TRAIT__.csrf = (__next: any) => { csrf = __next; updateStateByKey('csrf', __next); };
        __UPDATE_DATA_TRAIT__.notice = (__next: any) => { notice = __next; updateStateByKey('notice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        const __VARIABLE_LIST__: any = ["user", "profileUrl", "passwordUrl", "csrf", "notice", "formErrors", "authUser"];


        async function save(event: Event) {
            if (busy) { event.preventDefault(); return; }
            setBusy(true); setError('');
            setError(await submitUserForm(event, profileUrl));
            setBusy(false);
        }



        this.__ctrl__.setUserDefinedConfig({
            save
        });

        this.__ctrl__.setup({
            superView: `${__layout__+'y360'}`,
            subscribe: true,
            fetch: null,
            data: __data__,
            viewId: __VIEW_ID__,
            path: __VIEW_PATH__,
            scripts: [],
            styles: [{"type":"code","content":".user-panel.s5fc86222 { max-width: 560px; margin: 0 auto; }\n    .user-panel label.s5fc86222 { display: grid; gap: 4px; margin: 10px 0; }"}],
            resources: [],
            commitConstructorData: function(this: ViewConfigThis) {
                // Then update states from data
                update$error('');
                update$busy(false);
                // Finally lock state updates
                lockUpdateRealState();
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
                lockUpdateRealState();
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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => App.Helper.trans('site.profile.title'));
            this.superViewPath = `${__layout__+'y360'}`;
            return this.extendView(this.superViewPath, {"authUser": authUser, "csrfToken": csrf});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "s5fc86222" }, { type: 'static', value: "y360-box" }, { type: 'static', value: "y360-box-body" }, { type: 'static', value: "user-panel" }] };
            const __sc2 = { classes: [{ type: 'static', value: "s5fc86222" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc3 = { classes: [{ type: 'static', value: "s5fc86222" }] };
            const __sc4 = { classes: [{ type: 'static', value: "s5fc86222" }], attrs: { "role": { type: 'static', value: "status" } } };
            const __sc5 = { classes: [{ type: 'static', value: "s5fc86222" }], attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc6 = { classes: [{ type: 'static', value: "s5fc86222" }, { type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "password" }, "name": { type: 'static', value: "current_password" }, "required": { type: 'static', value: true }, "autocomplete": { type: 'static', value: "current-password" } } };
            const __sc7 = { classes: [{ type: 'static', value: "s5fc86222" }, { type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "password" }, "name": { type: 'static', value: "password" }, "required": { type: 'static', value: true }, "minlength": { type: 'static', value: "12" }, "maxlength": { type: 'static', value: "255" }, "autocomplete": { type: 'static', value: "new-password" } } };
            const __sc8 = { classes: [{ type: 'static', value: "s5fc86222" }, { type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "password" }, "name": { type: 'static', value: "password_confirmation" }, "required": { type: 'static', value: true }, "autocomplete": { type: 'static', value: "new-password" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "section", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-1l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(formErrors, (formError: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-1l11-${__loopIdentity}`, "p", parentElement,
                            __sc2,
                            (parentElement: any) => [
                            this.output(`scontent-1l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => formError)
                            ]),
                        this.text('\n')
                    ], undefined, true, "block-content-section-1-foreach-1", 1, [])
                }),
                this.text('            '),
                this.html(`scontent-11`, "h1", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text(String(App.Helper.trans('site.profile.heading') ?? ''))
                    ]),
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-1r2`, "if", parentReactive, parentElement, ["notice"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (notice !== '') {
                        reactiveContents.push(
                        this.html(`scontent-1r2k11`, "p", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.output(`scontent-1r2k11o1`, parentElement, true, ["notice"], (parentElement: any) => notice)
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('            '),
                this.reactive(`scontent-1r3`, "if", parentReactive, parentElement, ["error"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (error !== '') {
                        reactiveContents.push(
                        this.html(`scontent-1r3k11`, "p", parentElement,
                            __sc2,
                            (parentElement: any) => [
                            this.output(`scontent-1r3k11o1`, parentElement, true, ["error"], (parentElement: any) => error)
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "form", parentElement,
                    { classes: [{ type: 'static', value: "s5fc86222" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: profileUrl, factory: () => profileUrl, stateKeys: ["profileUrl"] } }, events: { submit: [{"handler":"save","params":[(event: any) => event]}] } },
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "input", parentElement, { classes: [{ type: 'static', value: "s5fc86222" }], attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrf, factory: () => csrf, stateKeys: ["csrf"] } } }),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-122`, "input", parentElement, __sc5),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-123`, "label", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text(String(App.Helper.trans('site.profile.name') ?? '')),
                        this.html(`scontent-1231`, "input", parentElement, { classes: [{ type: 'static', value: "s5fc86222" }, { type: 'static', value: "y360-input" }], attrs: { "name": { type: 'static', value: "name" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "255" }, "autocomplete": { type: 'static', value: "name" }, "value": { type: 'binding', value: user['name'], factory: () => user['name'], stateKeys: ["user"] } } })
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-124`, "label", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text(String(App.Helper.trans('site.profile.email') ?? '')),
                        this.html(`scontent-1241`, "input", parentElement, { classes: [{ type: 'static', value: "s5fc86222" }, { type: 'static', value: "y360-input" }], attrs: { "name": { type: 'static', value: "email" }, "type": { type: 'static', value: "email" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "255" }, "autocomplete": { type: 'static', value: "email" }, "value": { type: 'binding', value: user['email'], factory: () => user['email'], stateKeys: ["user"] } } })
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-125`, "button", parentElement,
                        { classes: [{ type: 'static', value: "s5fc86222" }, { type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } },
                        (parentElement: any) => [
                        this.text(String(App.Helper.trans('site.profile.save_profile') ?? ''))
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-13`, "h2", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text(String(App.Helper.trans('site.profile.change_password') ?? ''))
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-14`, "form", parentElement,
                    { classes: [{ type: 'static', value: "s5fc86222" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: passwordUrl, factory: () => passwordUrl, stateKeys: ["passwordUrl"] } }, events: { submit: [{"handler":"save","params":[(event: any) => event]}] } },
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-141`, "input", parentElement, { classes: [{ type: 'static', value: "s5fc86222" }], attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrf, factory: () => csrf, stateKeys: ["csrf"] } } }),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-142`, "input", parentElement, __sc5),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-143`, "label", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text(String(App.Helper.trans('site.profile.current_password') ?? '')),
                        this.html(`scontent-1431`, "input", parentElement, __sc6)
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-144`, "label", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text(String(App.Helper.trans('site.profile.new_password') ?? '')),
                        this.html(`scontent-1441`, "input", parentElement, __sc7)
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-145`, "label", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text(String(App.Helper.trans('site.profile.confirm_password') ?? '')),
                        this.html(`scontent-1451`, "input", parentElement, __sc8)
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-146`, "button", parentElement,
                        { classes: [{ type: 'static', value: "s5fc86222" }, { type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } },
                        (parentElement: any) => [
                        this.text(String(App.Helper.trans('site.profile.save_password') ?? ''))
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
            this.superViewPath = `${__layout__+'y360'}`;
            return this.extendView(this.superViewPath, {"authUser": authUser, "csrfToken": csrf});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;