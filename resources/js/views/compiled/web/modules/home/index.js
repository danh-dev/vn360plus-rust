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
        let {app_name = 'VN360Plus', laravel_version = '', csrf_token = '', community = {}} = __data__;
        __STATE__.__.register('app_name', app_name);
        __STATE__.__.register('laravel_version', laravel_version);
        __STATE__.__.register('csrf_token', csrf_token);
        __STATE__.__.register('community', community);
        __UPDATE_DATA_TRAIT__.app_name = __next => { app_name = __next; updateStateByKey('app_name', __next); };
        __UPDATE_DATA_TRAIT__.laravel_version = __next => { laravel_version = __next; updateStateByKey('laravel_version', __next); };
        __UPDATE_DATA_TRAIT__.csrf_token = __next => { csrf_token = __next; updateStateByKey('csrf_token', __next); };
        __UPDATE_DATA_TRAIT__.community = __next => { community = __next; updateStateByKey('community', __next); };
        const __VARIABLE_LIST__ = ["app_name", "laravel_version", "csrf_token", "community"];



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
            const __sc1 = { classes: [{ type: 'static', value: "rounded-xl" }, { type: 'static', value: "border" }, { type: 'static', value: "border-purple-200" }, { type: 'static', value: "bg-gradient-to-r" }, { type: 'static', value: "from-purple-50" }, { type: 'static', value: "to-white" }, { type: 'static', value: "p-6" }] };
            const __sc2 = { classes: [{ type: 'static', value: "text-2xl" }, { type: 'static', value: "font-bold" }, { type: 'static', value: "tracking-tight" }, { type: 'static', value: "text-slate-900" }] };
            const __sc3 = { classes: [{ type: 'static', value: "mt-1" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-600" }] };
            const __sc4 = { classes: [{ type: 'static', value: "mt-4" }, { type: 'static', value: "flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-2" }], attrs: { "action": { type: 'static', value: "/tim-kiem" }, "method": { type: 'static', value: "GET" } } };
            const __sc5 = { classes: [{ type: 'static', value: "min-w-[240px]" }, { type: 'static', value: "flex-1" }, { type: 'static', value: "rounded-md" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-300" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }], attrs: { "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "q" }, "placeholder": { type: 'static', value: "Tìm bài viết, blog, hình ảnh, nickname..." } } };
            const __sc6 = { classes: [{ type: 'static', value: "rounded-md" }, { type: 'static', value: "bg-purple-700" }, { type: 'static', value: "px-4" }, { type: 'static', value: "py-2" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-white" }, { type: 'static', value: "hover:bg-purple-800" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc7 = { classes: [{ type: 'static', value: "mt-6" }, { type: 'static', value: "rounded-lg" }, { type: 'static', value: "border" }, { type: 'static', value: "border-amber-200" }, { type: 'static', value: "bg-amber-50" }, { type: 'static', value: "p-4" }] };
            const __sc8 = { classes: [{ type: 'static', value: "mb-3" }, { type: 'static', value: "flex" }, { type: 'static', value: "items-center" }, { type: 'static', value: "justify-between" }] };
            const __sc9 = { classes: [{ type: 'static', value: "text-lg" }, { type: 'static', value: "font-semibold" }, { type: 'static', value: "text-slate-900" }] };
            const __sc10 = { classes: [{ type: 'static', value: "space-y-2" }] };
            const __sc11 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "text-amber-950" }] };
            const __sc12 = { classes: [{ type: 'static', value: "mt-8" }, { type: 'static', value: "grid" }, { type: 'static', value: "gap-6" }, { type: 'static', value: "md:grid-cols-3" }] };
            const __sc13 = { classes: [{ type: 'static', value: "space-y-6" }, { type: 'static', value: "md:col-span-2" }] };
            const __sc14 = { classes: [{ type: 'static', value: "rounded-lg" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "p-5" }] };
            const __sc15 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "text-slate-500" }] };
            const __sc16 = { classes: [{ type: 'static', value: "space-y-4" }] };
            const __sc17 = { classes: [{ type: 'static', value: "border-b" }, { type: 'static', value: "border-slate-100" }, { type: 'static', value: "pb-3" }, { type: 'static', value: "last:border-b-0" }, { type: 'static', value: "last:pb-0" }] };
            const __sc18 = { classes: [{ type: 'static', value: "mt-0.5" }, { type: 'static', value: "text-xs" }, { type: 'static', value: "text-slate-500" }] };
            const __sc19 = { classes: [{ type: 'static', value: "space-y-3" }] };
            const __sc20 = { classes: [{ type: 'static', value: "flex" }, { type: 'static', value: "items-baseline" }, { type: 'static', value: "justify-between" }, { type: 'static', value: "gap-2" }, { type: 'static', value: "text-sm" }] };
            const __sc21 = { classes: [{ type: 'static', value: "shrink-0" }, { type: 'static', value: "text-xs" }, { type: 'static', value: "text-slate-500" }] };
            const __sc22 = { classes: [{ type: 'static', value: "space-y-6" }] };
            const __sc23 = { classes: [{ type: 'static', value: "rounded-lg" }, { type: 'static', value: "border" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "p-4" }] };
            const __sc24 = { classes: [{ type: 'static', value: "text-sm" }] };
            const __sc25 = { classes: [{ type: 'static', value: "text-xs" }, { type: 'static', value: "text-slate-500" }] };
            const __sc26 = { classes: [{ type: 'static', value: "font-semibold" }, { type: 'static', value: "text-slate-800" }] };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["app_name"] }, () => app_name);
            this.block('block-content', 'content', (parentElement) => [
            this.html(`scontent-1`, "section", parentElement,
                __sc1,
                (parentElement) => [
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-11`, "h1", parentElement,
                    __sc2,
                    (parentElement) => [
                    this.output(`scontent-11o1`, parentElement, true, ["app_name"], (parentElement) => app_name)
                    ]),
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-12`, "p", parentElement,
                    __sc3,
                    (parentElement) => [
                    this.text('\n'),
                    this.reactive(`scontent-12r1`, "if", parentReactive, parentElement, ["laravel_version"], (parentReactive, parentElement) => {
                        const reactiveContents = [];
                        if (laravel_version) {
                            reactiveContents.push(
                            this.text('Cộng đồng blog VN360° Plus — Saola SPA trên Laravel Rust '),
                            this.output(`scontent-12r1k1o1`, parentElement, true, ["laravel_version"], (parentElement) => laravel_version),
                            this.text('.'),
                            this.text('\n')
                            );
                        }
                        else {
                            reactiveContents.push(
                            this.text(' Cộng đồng blog VN360° Plus — Saola SPA.'),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    })
                    ]),
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-13`, "form", parentElement,
                    __sc4,
                    (parentElement) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-131`, "input", parentElement, __sc5),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-132`, "button", parentElement,
                        __sc6,
                        (parentElement) => [
                        this.text('Tìm kiếm')
                        ]),
                    this.text('\n'),
                    this.text('    ')
                    ]),
                this.text('\n')
                ]),
            this.text('\n'),
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                const reactiveContents = [];
                if (App.Helper.count(community['notices'] ?? []) > 0) {
                    reactiveContents.push(
                    this.html(`scontent-r1k11`, "section", parentElement,
                        __sc7,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('    '),
                        this.html(`scontent-r1k111`, "div", parentElement,
                            __sc8,
                            (parentElement) => [
                            this.html(`scontent-r1k1111`, "h2", parentElement,
                                __sc9,
                                (parentElement) => [
                                this.text('Thông báo biên tập')
                                ])
                            ]),
                        this.text('\n'),
                        this.text('    '),
                        this.html(`scontent-r1k112`, "ul", parentElement,
                            __sc10,
                            (parentElement) => [
                            this.text('\n'),
                            this.text('        '),
                            this.reactive(`scontent-r1k112l1`, "foreach", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                                return this.__foreach(community['notices'], (n, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                    this.text('        '),
                                    this.html(`scontent-r1k112l11-${__loopIdentity}`, "li", parentElement,
                                        __sc11,
                                        (parentElement) => [
                                        this.html(`scontent-r1k112l111-${__loopIdentity}`, "strong", parentElement, {}, (parentElement) => [
                                            this.output(`scontent-r1k112l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => n['title'] ?? '')
                                        ]),
                                        this.text('\n'),
                                        this.reactive(`scontent-r1k112l11r1-${__loopIdentity}`, "if", parentReactive, parentElement, [], (parentReactive, parentElement) => {
                                            const reactiveContents = [];
                                            if (n['body']) {
                                                reactiveContents.push(
                                                this.text(' — '),
                                                this.output(`scontent-r1k112l11r1k1o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => n['body']),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        })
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
            this.html(`scontent-2`, "div", parentElement,
                __sc12,
                (parentElement) => [
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-21`, "div", parentElement,
                    __sc13,
                    (parentElement) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-211`, "section", parentElement,
                        __sc14,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-2111`, "div", parentElement,
                            __sc8,
                            (parentElement) => [
                            this.html(`scontent-21111`, "h2", parentElement,
                                __sc9,
                                (parentElement) => [
                                this.text('Blog tiêu biểu trong ngày')
                                ])
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`scontent-211r1`, "if", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                            const reactiveContents = [];
                            if (App.Helper.count(community['daily_blogs'] ?? []) === 0) {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-211r1k11`, "p", parentElement,
                                    __sc15,
                                    (parentElement) => [
                                    this.text('Chưa có bài viết nổi bật mới.')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-211r1k21`, "div", parentElement,
                                    __sc16,
                                    (parentElement) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.reactive(`scontent-211r1k21l1`, "foreach", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                                        return this.__foreach(community['daily_blogs'], (post, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                            this.text('                '),
                                            this.html(`scontent-211r1k21l11-${__loopIdentity}`, "article", parentElement,
                                                __sc17,
                                                (parentElement) => [
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.html(`scontent-211r1k21l111-${__loopIdentity}`, "a", parentElement,
                                                    { classes: [{ type: 'static', value: "font-semibold" }, { type: 'static', value: "text-sky-700" }, { type: 'static', value: "hover:underline" }], attrs: { "href": { type: 'binding', value: post['url'] || '#', factory: () => post['url'] || '#', stateKeys: [] } } },
                                                    (parentElement) => [
                                                    this.output(`scontent-211r1k21l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => post['title'] ?? '')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.html(`scontent-211r1k21l112-${__loopIdentity}`, "p", parentElement,
                                                    __sc18,
                                                    (parentElement) => [
                                                    this.output(`scontent-211r1k21l112o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => post['author_name'] ?? ''),
                                                    this.text(' · '),
                                                    this.output(`scontent-211r1k21l112o2-${__loopIdentity}`, parentElement, true, [], (parentElement) => post['comment_count'] || 0),
                                                    this.text(' bình luận')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                ')
                                        ], undefined, true, "block-content-div-2-div-1-section-1-rc-if-1-case_2-div-1-foreach-1", 1, [])
                                    }),
                                    this.text('            ')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-212`, "section", parentElement,
                        __sc14,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-2121`, "div", parentElement,
                            __sc8,
                            (parentElement) => [
                            this.html(`scontent-21211`, "h2", parentElement,
                                __sc9,
                                (parentElement) => [
                                this.text('Bài viết mới nhất')
                                ])
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`scontent-212r1`, "if", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                            const reactiveContents = [];
                            if (App.Helper.count(community['latest_posts'] ?? []) === 0) {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-212r1k11`, "p", parentElement,
                                    __sc15,
                                    (parentElement) => [
                                    this.text('Chưa có bài viết công khai.')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-212r1k21`, "ul", parentElement,
                                    __sc19,
                                    (parentElement) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.reactive(`scontent-212r1k21l1`, "foreach", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                                        return this.__foreach(community['latest_posts'], (post, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                            this.text('                '),
                                            this.html(`scontent-212r1k21l11-${__loopIdentity}`, "li", parentElement,
                                                __sc20,
                                                (parentElement) => [
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.html(`scontent-212r1k21l111-${__loopIdentity}`, "a", parentElement,
                                                    { classes: [{ type: 'static', value: "font-medium" }, { type: 'static', value: "text-sky-700" }, { type: 'static', value: "hover:underline" }], attrs: { "href": { type: 'binding', value: post['url'] || '#', factory: () => post['url'] || '#', stateKeys: [] } } },
                                                    (parentElement) => [
                                                    this.output(`scontent-212r1k21l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => post['title'] ?? '')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.html(`scontent-212r1k21l112-${__loopIdentity}`, "span", parentElement,
                                                    __sc21,
                                                    (parentElement) => [
                                                    this.output(`scontent-212r1k21l112o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => post['author_name'] ?? '')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                ')
                                        ], undefined, true, "block-content-div-2-div-1-section-2-rc-if-1-case_2-ul-1-foreach-1", 1, [])
                                    }),
                                    this.text('            ')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
                        ]),
                    this.text('\n'),
                    this.text('    ')
                    ]),
                this.text('\n'),
                this.text('    '),
                this.html(`scontent-22`, "aside", parentElement,
                    __sc22,
                    (parentElement) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-221`, "section", parentElement,
                        __sc23,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-2211`, "div", parentElement,
                            __sc8,
                            (parentElement) => [
                            this.html(`scontent-22111`, "h2", parentElement,
                                __sc9,
                                (parentElement) => [
                                this.text('Blogger nổi bật')
                                ])
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`scontent-221r1`, "if", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                            const reactiveContents = [];
                            if (App.Helper.count(community['featured_bloggers'] ?? []) === 0) {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-221r1k11`, "p", parentElement,
                                    __sc15,
                                    (parentElement) => [
                                    this.text('Chưa có blogger nổi bật.')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-221r1k21`, "ul", parentElement,
                                    __sc10,
                                    (parentElement) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.reactive(`scontent-221r1k21l1`, "foreach", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                                        return this.__foreach(community['featured_bloggers'], (person, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                            this.text('                '),
                                            this.html(`scontent-221r1k21l11-${__loopIdentity}`, "li", parentElement,
                                                __sc24,
                                                (parentElement) => [
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.html(`scontent-221r1k21l111-${__loopIdentity}`, "a", parentElement,
                                                    { classes: [{ type: 'static', value: "font-medium" }, { type: 'static', value: "text-purple-700" }, { type: 'static', value: "hover:underline" }], attrs: { "href": { type: 'binding', value: person['url'] || '/', factory: () => person['url'] || '/', stateKeys: [] } } },
                                                    (parentElement) => [
                                                    this.output(`scontent-221r1k21l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => person['title'] ?? '')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.html(`scontent-221r1k21l112-${__loopIdentity}`, "p", parentElement,
                                                    __sc25,
                                                    (parentElement) => [
                                                    this.output(`scontent-221r1k21l112o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => person['subtitle'] ?? '')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                ')
                                        ], undefined, true, "block-content-div-2-aside-2-section-1-rc-if-1-case_2-ul-1-foreach-1", 1, [])
                                    }),
                                    this.text('            ')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-222`, "section", parentElement,
                        __sc23,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-2221`, "div", parentElement,
                            __sc8,
                            (parentElement) => [
                            this.html(`scontent-22211`, "h2", parentElement,
                                __sc9,
                                (parentElement) => [
                                this.text('Chủ đề nóng')
                                ])
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`scontent-222r1`, "if", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                            const reactiveContents = [];
                            if (App.Helper.count(community['hot_topics'] ?? []) === 0) {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-222r1k11`, "p", parentElement,
                                    __sc15,
                                    (parentElement) => [
                                    this.text('Chưa có chủ đề nổi bật.')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.text('            '),
                                this.html(`scontent-222r1k21`, "div", parentElement,
                                    __sc19,
                                    (parentElement) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.reactive(`scontent-222r1k21l1`, "foreach", parentReactive, parentElement, ["community"], (parentReactive, parentElement) => {
                                        return this.__foreach(community['hot_topics'], (topic, __loopKey, __loopIndex, __loop, __loopIdentity) => [
                                            this.text('                '),
                                            this.html(`scontent-222r1k21l11-${__loopIdentity}`, "div", parentElement,
                                                __sc24,
                                                (parentElement) => [
                                                this.html(`scontent-222r1k21l111-${__loopIdentity}`, "p", parentElement,
                                                    __sc26,
                                                    (parentElement) => [
                                                    this.text('#'),
                                                    this.output(`scontent-222r1k21l111o1-${__loopIdentity}`, parentElement, true, [], (parentElement) => topic['name'] ?? ''),
                                                    this.text(' ('),
                                                    this.output(`scontent-222r1k21l111o2-${__loopIdentity}`, parentElement, true, [], (parentElement) => topic['count'] || 0),
                                                    this.text(')')
                                                    ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                ')
                                        ], undefined, true, "block-content-div-2-aside-2-section-2-rc-if-1-case_2-div-1-foreach-1", 1, [])
                                    }),
                                    this.text('            ')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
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