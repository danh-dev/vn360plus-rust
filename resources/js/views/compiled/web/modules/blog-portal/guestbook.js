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
            "useVars":true,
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
        let {csrf_token = '', blog = {}, entries = []} = __data__;
        __STATE__.__.register('csrf_token', csrf_token);
        __STATE__.__.register('blog', blog);
        __STATE__.__.register('entries', entries);
        __UPDATE_DATA_TRAIT__.csrf_token = __next => { csrf_token = __next; updateStateByKey('csrf_token', __next); };
        __UPDATE_DATA_TRAIT__.blog = __next => { blog = __next; updateStateByKey('blog', __next); };
        __UPDATE_DATA_TRAIT__.entries = __next => { entries = __next; updateStateByKey('entries', __next); };
        const __VARIABLE_LIST__ = ["csrf_token", "blog", "entries"];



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
            const __sc2 = { classes: [{ type: 'static', value: "mt-4" }, { type: 'static', value: "flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-4" }, { type: 'static', value: "border-b" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "pb-3" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }] };
            const __sc3 = { classes: [{ type: 'static', value: "mt-6" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-500" }] };
            const __sc4 = { classes: [{ type: 'static', value: "mt-6" }, { type: 'static', value: "space-y-3" }] };
            const __sc5 = { classes: [{ type: 'static', value: "rounded-lg" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "p-4" }] };
            const __sc6 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-semibold" }, { type: 'static', value: "text-slate-900" }] };
            const __sc7 = { classes: [{ type: 'static', value: "mt-1" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-700" }] };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["blog"] }, () => 'Lưu bút - ' + (blog['title'] || ''));
            this.block('block-content', 'content', (parentElement) => [
            this.html(`scontent-1`, "h1", parentElement,
                __sc1,
                (parentElement) => [
                this.text('Lưu bút — '),
                this.output(`scontent-1o1`, parentElement, true, ["blog"], (parentElement) => blog['title'] || 'Lưu bút')
                ]),
            this.text('\n'),
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["blog"], (parentReactive, parentElement) => {
                const reactiveContents = [];
                if (blog['slug']) {
                    reactiveContents.push(
                    this.html(`scontent-r1k11`, "nav", parentElement,
                        __sc2,
                        (parentElement) => [
                        this.html(`scontent-r1k111`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `/${blog['slug']}`, factory: () => `/${blog['slug']}`, stateKeys: ["blog"] } } },
                            (parentElement) => [
                            this.text('Trang chính 360°')
                            ]),
                        this.html(`scontent-r1k112`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `/${blog['slug']}/blog`, factory: () => `/${blog['slug']}/blog`, stateKeys: ["blog"] } } },
                            (parentElement) => [
                            this.text('Bài viết')
                            ]),
                        this.html(`scontent-r1k113`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `/${blog['slug']}/album`, factory: () => `/${blog['slug']}/album`, stateKeys: ["blog"] } } },
                            (parentElement) => [
                            this.text('Album ảnh')
                            ]),
                        this.html(`scontent-r1k114`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `/${blog['slug']}/guestbook`, factory: () => `/${blog['slug']}/guestbook`, stateKeys: ["blog"] } } },
                            (parentElement) => [
                            this.text('Lưu bút')
                            ])
                        ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            }),
            this.reactive(`scontent-r2`, "if", parentReactive, parentElement, ["entries"], (parentReactive, parentElement) => {
                const reactiveContents = [];
                if (App.Helper.count(entries) === 0) {
                    reactiveContents.push(
                    this.html(`scontent-r2k11`, "p", parentElement,
                        __sc3,
                        (parentElement) => [
                        this.text('Chưa có lưu bút nào.')
                        ]),
                    this.text('\n')
                    );
                }
                else {
                    reactiveContents.push(
                    this.html(`scontent-r2k21`, "ul", parentElement,
                        __sc4,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('    '),
                        this.reactive(`scontent-r2k21l1`, "foreach", parentReactive, parentElement, ["entries"], (parentReactive, parentElement) => {
                            return this.__foreach(entries, (entry, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                this.text('    '),
                                this.html(`scontent-r2k21l11-${__loopIdentity}`, "li", parentElement,
                                    __sc5,
                                    (parentElement) => [
                                    this.text('\n'),
                                    this.text('        '),
                                    this.html(`scontent-r2k21l111-${__loopIdentity}`, "p", parentElement,
                                        __sc6,
                                        (parentElement) => [
                                        this.output(`scontent-r2k21l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => entry['author']?.['display_name'] || entry['author']?.['username'] || 'Thành viên')
                                        ]),
                                    this.text('\n'),
                                    this.text('        '),
                                    this.html(`scontent-r2k21l112-${__loopIdentity}`, "p", parentElement,
                                        __sc7,
                                        (parentElement) => [
                                        this.output(`scontent-r2k21l112o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => entry['body'] || '')
                                        ]),
                                    this.text('\n'),
                                    this.text('    ')
                                    ]),
                                this.text('\n'),
                                this.text('    ')
                            ], undefined, true, "block-content-rc-if-2-case_2-ul-1-foreach-1", 1, [])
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