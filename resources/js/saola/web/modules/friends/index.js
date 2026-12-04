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
        let {csrf_token = '', overview = {}} = __data__;
        __STATE__.__.register('csrf_token', csrf_token);
        __STATE__.__.register('overview', overview);
        __UPDATE_DATA_TRAIT__.csrf_token = __next => { csrf_token = __next; updateStateByKey('csrf_token', __next); };
        __UPDATE_DATA_TRAIT__.overview = __next => { overview = __next; updateStateByKey('overview', __next); };
        const __VARIABLE_LIST__ = ["csrf_token", "overview"];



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
            const __sc1 = { classes: [{ type: 'static', value: "text-2xl" }, { type: 'static', value: "font-bold" }, { type: 'static', value: "text-slate-900" }] };
            const __sc2 = { classes: [{ type: 'static', value: "mt-5" }, { type: 'static', value: "rounded-lg" }, { type: 'static', value: "border" }, { type: 'static', value: "border-amber-200" }, { type: 'static', value: "bg-amber-50" }, { type: 'static', value: "p-4" }] };
            const __sc3 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-semibold" }, { type: 'static', value: "text-amber-950" }] };
            const __sc4 = { classes: [{ type: 'static', value: "mt-2" }, { type: 'static', value: "space-y-1" }, { type: 'static', value: "text-sm" }] };
            const __sc5 = { classes: [{ type: 'static', value: "mt-5" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-500" }] };
            const __sc6 = { classes: [{ type: 'static', value: "mt-5" }, { type: 'static', value: "grid" }, { type: 'static', value: "gap-3" }, { type: 'static', value: "sm:grid-cols-2" }] };
            const __sc7 = { classes: [{ type: 'static', value: "rounded-lg" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "p-4" }] };
            const __sc8 = { classes: [{ type: 'static', value: "mt-1" }, { type: 'static', value: "text-xs" }, { type: 'static', value: "text-slate-500" }] };
            const __sc9 = { classes: [{ type: 'static', value: "mt-6" }, { type: 'static', value: "text-xs" }, { type: 'static', value: "text-slate-500" }] };
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Bạn bè');
            this.block('block-content', 'content', (parentElement) => [
            this.html(`scontent-1`, "h1", parentElement,
                __sc1,
                (parentElement) => [
                this.text('Bạn bè ('),
                this.output(`scontent-1o1`, parentElement, true, ["overview"], (parentElement) => App.Helper.count(overview['friends'] ?? [])),
                this.text(')')
                ]),
            this.text('\n'),
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["overview"], (parentReactive, parentElement) => {
                const reactiveContents = [];
                if (App.Helper.count(overview['incoming_requests'] ?? []) > 0) {
                    reactiveContents.push(
                    this.html(`scontent-r1k11`, "section", parentElement,
                        __sc2,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('    '),
                        this.html(`scontent-r1k111`, "h2", parentElement,
                            __sc3,
                            (parentElement) => [
                            this.text('Lời mời kết bạn ('),
                            this.output(`scontent-r1k111o1`, parentElement, true, ["overview"], (parentElement) => App.Helper.count(overview['incoming_requests'])),
                            this.text(')')
                            ]),
                        this.text('\n'),
                        this.text('    '),
                        this.html(`scontent-r1k112`, "ul", parentElement,
                            __sc4,
                            (parentElement) => [
                            this.text('\n'),
                            this.text('        '),
                            this.reactive(`scontent-r1k112l1`, "foreach", parentReactive, parentElement, ["overview"], (parentReactive, parentElement) => {
                                return this.__foreach(overview['incoming_requests'], (req, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                    this.text('        '),
                                    this.html(`scontent-r1k112l11-${__loopIdentity}`, "li", parentElement, {}, (parentElement) => [
                                        this.output(`scontent-r1k112l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => req['member']?.['display_name'] || req['member']?.['username'] || '')
                                    ]),
                                    this.text('\n'),
                                    this.text('        ')
                                ], undefined, true, "block-content-rc-if-1-case_1-section-1-ul-2-foreach-1", 1, [])
                            }),
                            this.text('    ')
                            ]),
                        this.text('\n')
                        ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            }),
            this.reactive(`scontent-r2`, "if", parentReactive, parentElement, ["overview"], (parentReactive, parentElement) => {
                const reactiveContents = [];
                if (App.Helper.count(overview['friends'] ?? []) === 0) {
                    reactiveContents.push(
                    this.html(`scontent-r2k11`, "p", parentElement,
                        __sc5,
                        (parentElement) => [
                        this.text('Chưa có bạn bè nào.')
                        ]),
                    this.text('\n')
                    );
                }
                else {
                    reactiveContents.push(
                    this.html(`scontent-r2k21`, "div", parentElement,
                        __sc6,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('    '),
                        this.reactive(`scontent-r2k21l1`, "foreach", parentReactive, parentElement, ["overview"], (parentReactive, parentElement) => {
                            return this.__foreach(overview['friends'], (f, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                this.text('    '),
                                this.html(`scontent-r2k21l11-${__loopIdentity}`, "div", parentElement,
                                    __sc7,
                                    (parentElement) => [
                                    this.text('\n'),
                                    this.text('        '),
                                    this.html(`scontent-r2k21l111-${__loopIdentity}`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "font-semibold" }, { type: 'static', value: "text-purple-700" }, { type: 'static', value: "hover:underline" }], attrs: { "href": { type: 'binding', value: `/${f['member']?.['username'] || ''}`, factory: () => `/${f['member']?.['username'] || ''}`, stateKeys: [] } } },
                                        (parentElement) => [
                                        this.output(`scontent-r2k21l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => f['member']?.['display_name'] || f['member']?.['username'] || '')
                                        ]),
                                    this.text('\n'),
                                    this.text('        '),
                                    this.html(`scontent-r2k21l112-${__loopIdentity}`, "p", parentElement,
                                        __sc8,
                                        (parentElement) => [
                                        this.output(`scontent-r2k21l112o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => f['online'] ? '🟢 Đang trực tuyến' : '⚪ Ngoại tuyến'),
                                        this.output(`scontent-r2k21l112o2-${__loopIdentity}`, parentElement, true, [], (parentElement) => f['circle'] ? ' · Nhóm: ' + f['circle'] : '')
                                        ]),
                                    this.text('\n'),
                                    this.text('    ')
                                    ]),
                                this.text('\n'),
                                this.text('    ')
                            ], undefined, true, "block-content-rc-if-2-case_2-div-1-foreach-1", 1, [])
                        })
                        ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            }),
            this.reactive(`scontent-r3`, "if", parentReactive, parentElement, ["overview"], (parentReactive, parentElement) => {
                const reactiveContents = [];
                if (App.Helper.count(overview['blocked'] ?? []) > 0) {
                    reactiveContents.push(
                    this.html(`scontent-r3k11`, "p", parentElement,
                        __sc9,
                        (parentElement) => [
                        this.text('Đang chặn: '),
                        this.output(`scontent-r3k11o1`, parentElement, true, ["overview"], (parentElement) => App.Helper.count(overview['blocked'])),
                        this.text(' tài khoản.')
                        ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            })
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