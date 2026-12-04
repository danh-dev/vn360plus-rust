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
        let {csrf_token = '', groups = []} = __data__;
        __STATE__.__.register('csrf_token', csrf_token);
        __STATE__.__.register('groups', groups);
        __UPDATE_DATA_TRAIT__.csrf_token = __next => { csrf_token = __next; updateStateByKey('csrf_token', __next); };
        __UPDATE_DATA_TRAIT__.groups = __next => { groups = __next; updateStateByKey('groups', __next); };
        const __VARIABLE_LIST__ = ["csrf_token", "groups"];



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
            const __sc2 = { classes: [{ type: 'static', value: "mt-6" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-500" }] };
            const __sc3 = { classes: [{ type: 'static', value: "mt-6" }, { type: 'static', value: "grid" }, { type: 'static', value: "gap-4" }, { type: 'static', value: "md:grid-cols-2" }] };
            const __sc4 = { classes: [{ type: 'static', value: "rounded-lg" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "p-4" }] };
            const __sc5 = { classes: [{ type: 'static', value: "mt-1" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-600" }] };
            const __sc6 = { classes: [{ type: 'static', value: "mt-2" }, { type: 'static', value: "text-xs" }, { type: 'static', value: "text-slate-500" }] };
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Nhóm sở thích');
            this.block('block-content', 'content', (parentElement) => [
            this.html(`scontent-1`, "h1", parentElement,
                __sc1,
                (parentElement) => [
                this.text('Nhóm sở thích')
                ]),
            this.text('\n'),
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["groups"], (parentReactive, parentElement) => {
                const reactiveContents = [];
                if (App.Helper.count(groups) === 0) {
                    reactiveContents.push(
                    this.html(`scontent-r1k11`, "p", parentElement,
                        __sc2,
                        (parentElement) => [
                        this.text('Chưa có nhóm sở thích nào.')
                        ]),
                    this.text('\n')
                    );
                }
                else {
                    reactiveContents.push(
                    this.html(`scontent-r1k21`, "div", parentElement,
                        __sc3,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('    '),
                        this.reactive(`scontent-r1k21l1`, "foreach", parentReactive, parentElement, ["groups"], (parentReactive, parentElement) => {
                            return this.__foreach(groups, (g, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                this.text('    '),
                                this.html(`scontent-r1k21l11-${__loopIdentity}`, "div", parentElement,
                                    __sc4,
                                    (parentElement) => [
                                    this.text('\n'),
                                    this.text('        '),
                                    this.html(`scontent-r1k21l111-${__loopIdentity}`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "text-lg" }, { type: 'static', value: "font-semibold" }, { type: 'static', value: "text-purple-700" }, { type: 'static', value: "hover:underline" }], attrs: { "href": { type: 'binding', value: g['url'] || '#', factory: () => g['url'] || '#', stateKeys: [] } } },
                                        (parentElement) => [
                                        this.output(`scontent-r1k21l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => g['name'] ?? '')
                                        ]),
                                    this.text('\n'),
                                    this.text('        '),
                                    this.html(`scontent-r1k21l112-${__loopIdentity}`, "p", parentElement,
                                        __sc5,
                                        (parentElement) => [
                                        this.output(`scontent-r1k21l112o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => g['description'] ?? '')
                                        ]),
                                    this.text('\n'),
                                    this.text('        '),
                                    this.html(`scontent-r1k21l113-${__loopIdentity}`, "p", parentElement,
                                        __sc6,
                                        (parentElement) => [
                                        this.output(`scontent-r1k21l113o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => g['member_count'] ?? 0),
                                        this.text(' thành viên · '),
                                        this.output(`scontent-r1k21l113o2-${__loopIdentity}`, parentElement, true, [], (parentElement) => g['topic_count'] ?? 0),
                                        this.text(' chủ đề')
                                        ]),
                                    this.text('\n'),
                                    this.text('    ')
                                    ]),
                                this.text('\n'),
                                this.text('    ')
                            ], undefined, true, "block-content-rc-if-1-case_2-div-1-foreach-1", 1, [])
                        })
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