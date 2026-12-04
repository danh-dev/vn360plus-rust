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
        let {csrf_token = '', query = '', search_type = 'post', results = []} = __data__;
        __STATE__.__.register('csrf_token', csrf_token);
        __STATE__.__.register('query', query);
        __STATE__.__.register('search_type', search_type);
        __STATE__.__.register('results', results);
        __UPDATE_DATA_TRAIT__.csrf_token = __next => { csrf_token = __next; updateStateByKey('csrf_token', __next); };
        __UPDATE_DATA_TRAIT__.query = __next => { query = __next; updateStateByKey('query', __next); };
        __UPDATE_DATA_TRAIT__.search_type = __next => { search_type = __next; updateStateByKey('search_type', __next); };
        __UPDATE_DATA_TRAIT__.results = __next => { results = __next; updateStateByKey('results', __next); };
        const __VARIABLE_LIST__ = ["csrf_token", "query", "search_type", "results"];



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
            const __sc2 = { classes: [{ type: 'static', value: "mt-4" }, { type: 'static', value: "flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-2" }], attrs: { "action": { type: 'static', value: "/tim-kiem" }, "method": { type: 'static', value: "GET" } } };
            const __sc3 = { classes: [{ type: 'static', value: "rounded-md" }, { type: 'static', value: "bg-purple-700" }, { type: 'static', value: "px-4" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-white" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc4 = { classes: [{ type: 'static', value: "mt-6" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-500" }] };
            const __sc5 = { classes: [{ type: 'static', value: "mt-6" }, { type: 'static', value: "space-y-3" }] };
            const __sc6 = { classes: [{ type: 'static', value: "rounded-lg" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "p-4" }] };
            const __sc7 = { classes: [{ type: 'static', value: "mt-1" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-600" }] };
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Tìm kiếm cộng đồng');
            this.block('block-content', 'content', (parentElement) => [
            this.html(`scontent-1`, "h1", parentElement,
                __sc1,
                (parentElement) => [
                this.text('Tìm kiếm cộng đồng')
                ]),
            this.text('\n'),
            this.html(`scontent-2`, "form", parentElement,
                __sc2,
                (parentElement) => [
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-21`, "input", parentElement, { classes: [{ type: 'static', value: "min-w-[220px]" }, { type: 'static', value: "flex-1" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-300" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }], attrs: { "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "q" }, "value": { type: 'binding', value: query, factory: () => query, stateKeys: ["query"] } } }),
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-22`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "type" }, "value": { type: 'binding', value: search_type, factory: () => search_type, stateKeys: ["search_type"] } } }),
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-23`, "button", parentElement,
                    __sc3,
                    (parentElement) => [
                    this.text('Tìm')
                    ]),
                this.text('\n')
                ]),
            this.text('\n'),
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["results"], (parentReactive, parentElement) => {
                const reactiveContents = [];
                if (App.Helper.count(results) === 0) {
                    reactiveContents.push(
                    this.html(`scontent-r1k11`, "p", parentElement,
                        __sc4,
                        (parentElement) => [
                        this.output(`scontent-r1k11o1`, parentElement, true, ["query"], (parentElement) => query ? 'Không tìm thấy kết quả phù hợp.' : 'Nhập từ khóa để bắt đầu tìm kiếm.')
                        ]),
                    this.text('\n')
                    );
                }
                else {
                    reactiveContents.push(
                    this.html(`scontent-r1k21`, "ul", parentElement,
                        __sc5,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('    '),
                        this.reactive(`scontent-r1k21l1`, "foreach", parentReactive, parentElement, ["results"], (parentReactive, parentElement) => {
                            return this.__foreach(results, (item, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                this.text('    '),
                                this.html(`scontent-r1k21l11-${__loopIdentity}`, "li", parentElement,
                                    __sc6,
                                    (parentElement) => [
                                    this.text('\n'),
                                    this.text('        '),
                                    this.html(`scontent-r1k21l111-${__loopIdentity}`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "font-semibold" }, { type: 'static', value: "text-sky-700" }, { type: 'static', value: "hover:underline" }], attrs: { "href": { type: 'binding', value: item['url'] || '#', factory: () => item['url'] || '#', stateKeys: [] } } },
                                        (parentElement) => [
                                        this.output(`scontent-r1k21l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => item['title'] ?? '')
                                        ]),
                                    this.text('\n'),
                                    this.text('        '),
                                    this.reactive(`scontent-r1k21l11r1-${__loopIdentity}`, "if", parentReactive, parentElement, [], (parentReactive, parentElement) => {
                                        const reactiveContents = [];
                                        if (item['subtitle']) {
                                            reactiveContents.push(
                                            this.text('        '),
                                            this.html(`scontent-r1k21l11r1k11-${__loopIdentity}`, "p", parentElement,
                                                __sc7,
                                                (parentElement) => [
                                                this.output(`scontent-r1k21l11r1k11o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => item['subtitle'])
                                                ]),
                                            this.text('\n'),
                                            this.text('        ')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('    ')
                                    ]),
                                this.text('\n'),
                                this.text('    ')
                            ], undefined, true, "block-content-rc-if-1-case_2-ul-1-foreach-1", 1, [])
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