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
        let {csrf_token = '', profile = {}, status = ''} = __data__;
        __STATE__.__.register('csrf_token', csrf_token);
        __STATE__.__.register('profile', profile);
        __STATE__.__.register('status', status);
        __UPDATE_DATA_TRAIT__.csrf_token = __next => { csrf_token = __next; updateStateByKey('csrf_token', __next); };
        __UPDATE_DATA_TRAIT__.profile = __next => { profile = __next; updateStateByKey('profile', __next); };
        __UPDATE_DATA_TRAIT__.status = __next => { status = __next; updateStateByKey('status', __next); };
        const __VARIABLE_LIST__ = ["csrf_token", "profile", "status"];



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
            const __sc1 = { classes: [{ type: 'static', value: "mx-auto" }, { type: 'static', value: "max-w-2xl" }, { type: 'static', value: "rounded-xl" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "p-6" }] };
            const __sc2 = { classes: [{ type: 'static', value: "text-2xl" }, { type: 'static', value: "font-bold" }, { type: 'static', value: "text-slate-900" }] };
            const __sc3 = { classes: [{ type: 'static', value: "mt-1" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-600" }] };
            const __sc4 = { classes: [{ type: 'static', value: "mt-3" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-emerald-200" }, { type: 'static', value: "bg-emerald-50" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-emerald-800" }] };
            const __sc5 = { classes: [{ type: 'static', value: "mt-5" }, { type: 'static', value: "space-y-4" }], attrs: { "action": { type: 'static', value: "/cai-dat" }, "method": { type: 'static', value: "POST" } } };
            const __sc6 = { classes: [{ type: 'static', value: "block" }, { type: 'static', value: "space-y-1" }] };
            const __sc7 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }] };
            const __sc8 = { classes: [{ type: 'static', value: "rounded-md" }, { type: 'static', value: "bg-purple-700" }, { type: 'static', value: "px-5" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-white" }, { type: 'static', value: "hover:bg-purple-800" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Cài đặt tài khoản');
            this.block('block-content', 'content', (parentElement) => [
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement) => [
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-11`, "h1", parentElement,
                    __sc2,
                    (parentElement) => [
                    this.text('Cài đặt tài khoản & Hồ sơ')
                    ]),
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-12`, "p", parentElement,
                    __sc3,
                    (parentElement) => [
                    this.output(`scontent-12o1`, parentElement, true, ["profile"], (parentElement) => '@' + (profile['profile']?.['username'] || '')),
                    this.text(' · '),
                    this.output(`scontent-12o2`, parentElement, true, ["profile"], (parentElement) => profile['email'] || '')
                    ]),
                this.text('\n'),
                this.text('    '),
                this.reactive(`scontent-1r1`, "if", parentReactive, parentElement, ["status"], (parentReactive, parentElement) => {
                    const reactiveContents = [];
                    if (status) {
                        reactiveContents.push(
                        this.text('    '),
                        this.html(`scontent-1r1k11`, "div", parentElement,
                            __sc4,
                            (parentElement) => [
                            this.output(`scontent-1r1k11o1`, parentElement, true, ["status"], (parentElement) => status)
                            ]),
                        this.text('\n'),
                        this.text('    ')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('    '),
                this.html(`scontent-13`, "form", parentElement,
                    __sc5,
                    (parentElement) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-131`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrf_token, factory: () => csrf_token, stateKeys: ["csrf_token"] } } }),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-132`, "label", parentElement,
                        __sc6,
                        (parentElement) => [
                        this.html(`scontent-1321`, "span", parentElement,
                            __sc7,
                            (parentElement) => [
                            this.text('Tên hiển thị')
                            ]),
                        this.html(`scontent-1322`, "input", parentElement, { classes: [{ type: 'static', value: "w-full" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-300" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }], attrs: { "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "display_name" }, "value": { type: 'binding', value: profile['profile']?.['display_name'] || '', factory: () => profile['profile']?.['display_name'] || '', stateKeys: ["profile"] } } })
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-133`, "label", parentElement,
                        __sc6,
                        (parentElement) => [
                        this.html(`scontent-1331`, "span", parentElement,
                            __sc7,
                            (parentElement) => [
                            this.text('Câu giới thiệu ngắn (tagline)')
                            ]),
                        this.html(`scontent-1332`, "input", parentElement, { classes: [{ type: 'static', value: "w-full" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-300" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }], attrs: { "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "tagline" }, "value": { type: 'binding', value: profile['profile']?.['tagline'] || '', factory: () => profile['profile']?.['tagline'] || '', stateKeys: ["profile"] } } })
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-134`, "label", parentElement,
                        __sc6,
                        (parentElement) => [
                        this.html(`scontent-1341`, "span", parentElement,
                            __sc7,
                            (parentElement) => [
                            this.text('Nơi ở')
                            ]),
                        this.html(`scontent-1342`, "input", parentElement, { classes: [{ type: 'static', value: "w-full" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-300" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }], attrs: { "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "location" }, "value": { type: 'binding', value: profile['profile']?.['location'] || '', factory: () => profile['profile']?.['location'] || '', stateKeys: ["profile"] } } })
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-135`, "label", parentElement,
                        __sc6,
                        (parentElement) => [
                        this.html(`scontent-1351`, "span", parentElement,
                            __sc7,
                            (parentElement) => [
                            this.text('Giới thiệu bản thân')
                            ]),
                        this.html(`scontent-1352`, "textarea", parentElement, { classes: [{ type: 'static', value: "w-full" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-300" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }], attrs: { "name": { type: 'static', value: "about" }, "rows": { type: 'static', value: "4" } }, content: { factory: () => String((profile['profile']?.['about'] || '') ?? ''), stateKeys: ["profile"] } })
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-136`, "button", parentElement,
                        __sc8,
                        (parentElement) => [
                        this.text('Lưu hồ sơ')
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