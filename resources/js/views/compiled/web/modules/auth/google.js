import { View, ViewController, app, Application } from '@saolabs/client';


const __VIEW_PATH__ = 'parity.view';
const __VIEW_NAMESPACE__ = 'parity.';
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
        },
        "content":{
            "type":"long",
            "preloader":false,
            "useVars":true,
            "script":{}
        }
    },
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: false,
    hasFetchData: false,
    usesVars: true,
    hasSections: true,
    hasSectionPreload: false,
    hasPrerender: false,
    renderLongSections: ["content"],
    renderSections: [],
    prerenderSections: []
};


class ViewViewController extends ViewController {
    constructor(view) {
        super(view, __VIEW_PATH__, __VIEW_TYPE__);
        if (typeof (this).setStaticConfig === 'function') {
            (this).setStaticConfig(__VIEW_CONFIG__);
        } else {
            (this).config = __VIEW_CONFIG__;
        }
    }
}

class ViewView extends View {
    constructor(__data__ = {}, systemData = {}) {
        super(__VIEW_PATH__, __VIEW_TYPE__, ViewViewController);
        const App = app("App");
        const $view = this;
        const $app = App;
        const $controller = this.__ctrl__;
        const __STATE__ = this.__ctrl__.states;
        const {__base__, __layout__, __page__, __component__, __template__, __module__, __context__, __partial__, __system__, __env = {}, __helper = {}, __site = {}} = systemData;
        const __VIEW_ID__ = __data__.__SSR_VIEW_ID__ || App.View.generateViewId();

        const useState = (value) => {
            return __STATE__.__useState(value);
        };
        const updateRealState = (state) => {
            __STATE__.__.updateRealState(state);
        };

        const lockUpdateRealState = () => {
            __STATE__.__.lockUpdateRealState();
        };
        const updateStateByKey = (key, state) => {
            __STATE__.__.updateStateByKey(key, state);
        };


        const __UPDATE_DATA_TRAIT__ = {};
        let {csrf_token = '', email = '', suggested_username = '', display_name = ''} = __data__;
        __STATE__.__.register('csrf_token', csrf_token);
        __STATE__.__.register('email', email);
        __STATE__.__.register('suggested_username', suggested_username);
        __STATE__.__.register('display_name', display_name);
        __UPDATE_DATA_TRAIT__.csrf_token = __next => { csrf_token = __next; updateStateByKey('csrf_token', __next); };
        __UPDATE_DATA_TRAIT__.email = __next => { email = __next; updateStateByKey('email', __next); };
        __UPDATE_DATA_TRAIT__.suggested_username = __next => { suggested_username = __next; updateStateByKey('suggested_username', __next); };
        __UPDATE_DATA_TRAIT__.display_name = __next => { display_name = __next; updateStateByKey('display_name', __next); };
        const __VARIABLE_LIST__ = ["csrf_token", "email", "suggested_username", "display_name"];



        this.__ctrl__.setUserDefinedConfig({

        });

        this.__ctrl__.setup({
            superView: `${__layout__+'platform'}`,
            subscribe: true,
            fetch: null,
            data: __data__,
            viewId: __VIEW_ID__,
            path: __VIEW_PATH__,
            scripts: [],
            styles: [],
            resources: [],
            commitConstructorData: function() {
                // Then update states from data

                // Finally lock state updates

            },
            updateVariableData: function(data) {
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
            updateVariableItemData: function(key, value) {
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
            const __sc1 = { classes: [{ type: 'static', value: "mx-auto" }, { type: 'static', value: "max-w-md" }, { type: 'static', value: "rounded-xl" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "p-6" }, { type: 'static', value: "shadow-xs" }] };
            const __sc2 = { classes: [{ type: 'static', value: "text-xl" }, { type: 'static', value: "font-semibold" }, { type: 'static', value: "text-slate-900" }] };
            const __sc3 = { classes: [{ type: 'static', value: "mt-1" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-600" }] };
            const __sc4 = { classes: [{ type: 'static', value: "mt-4" }, { type: 'static', value: "space-y-4" }], attrs: { "action": { type: 'static', value: "/dang-ky-google" }, "method": { type: 'static', value: "POST" } } };
            const __sc5 = { classes: [{ type: 'static', value: "block" }, { type: 'static', value: "space-y-1" }] };
            const __sc6 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }] };
            const __sc7 = { classes: [{ type: 'static', value: "w-full" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-300" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-900" }], attrs: { "type": { type: 'static', value: "password" }, "name": { type: 'static', value: "password" }, "value": { type: 'static', value: "" }, "required": { type: 'static', value: true } } };
            const __sc8 = { classes: [{ type: 'static', value: "w-full" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "bg-purple-700" }, { type: 'static', value: "px-4" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-white" }, { type: 'static', value: "hover:bg-purple-800" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Hoàn tất đăng ký bằng Google');
            this.block('block-content', 'content', (parentElement) => [
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement) => [
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-11`, "h1", parentElement,
                    __sc2,
                    (parentElement) => [
                    this.text('Hoàn tất đăng ký bằng Google')
                    ]),
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-12`, "p", parentElement,
                    __sc3,
                    (parentElement) => [
                    this.text('Email: '),
                    this.output(`scontent-12o1`, parentElement, true, ["email"], (parentElement) => email)
                    ]),
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-13`, "form", parentElement,
                    __sc4,
                    (parentElement) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-131`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrf_token, factory: () => csrf_token, stateKeys: ["csrf_token"] } } }),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-132`, "label", parentElement,
                        __sc5,
                        (parentElement) => [
                        this.html(`scontent-1321`, "span", parentElement,
                            __sc6,
                            (parentElement) => [
                            this.text('Tên đăng nhập')
                            ]),
                        this.html(`scontent-1322`, "input", parentElement, { classes: [{ type: 'static', value: "w-full" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-300" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-900" }], attrs: { "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "username" }, "required": { type: 'static', value: true }, "value": { type: 'binding', value: suggested_username, factory: () => suggested_username, stateKeys: ["suggested_username"] } } })
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-133`, "label", parentElement,
                        __sc5,
                        (parentElement) => [
                        this.html(`scontent-1331`, "span", parentElement,
                            __sc6,
                            (parentElement) => [
                            this.text('Tên hiển thị')
                            ]),
                        this.html(`scontent-1332`, "input", parentElement, { classes: [{ type: 'static', value: "w-full" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-300" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-900" }], attrs: { "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "display_name" }, "value": { type: 'binding', value: display_name, factory: () => display_name, stateKeys: ["display_name"] } } })
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-134`, "label", parentElement,
                        __sc5,
                        (parentElement) => [
                        this.html(`scontent-1341`, "span", parentElement,
                            __sc6,
                            (parentElement) => [
                            this.text('Mật khẩu bảo vệ tài khoản')
                            ]),
                        this.html(`scontent-1342`, "input", parentElement, __sc7)
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-135`, "button", parentElement,
                        __sc8,
                        (parentElement) => [
                        this.text('Hoàn tất đăng ký')
                        ]),
                    this.text('\n'),
                    this.text('    ')
                    ]),
                this.text('\n')
                ]),
            this.text('\n')
            ]);
            this.superViewPath = `${__layout__+'platform'}`;
            return this.extendView(this.superViewPath, {"csrfToken": csrf_token});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}) {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;