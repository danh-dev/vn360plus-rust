import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.downloads';
const __VIEW_NAMESPACE__ = 'web.modules.community.';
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
        },
        "meta:description":{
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
    prerenderSections: ["html:lang","meta:title","meta:description"]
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
    apps?: Array<Record<string, any>>;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', apps = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; apps?: Array<Record<string, any>> } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('apps', apps);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.apps = (__next: any) => { apps = __next; updateStateByKey('apps', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "apps"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Tải về — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Tải Buzz! Messenger và Retro Browser cho macOS, Windows và Linux.');
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-downloads" }, { type: 'static', value: "y360-dl-grid" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-legal" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "y360-dl-card" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-dl-meta" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-dl-desc" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-dl-actions" }] };
            const __sc8 = { attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "width": { type: 'static', value: "22" }, "height": { type: 'static', value: "22" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc9 = { attrs: { "d": { type: 'static', value: "M12 3v12m-5-5 5 5 5-5M4 20h16" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "2.5" }, "stroke-linecap": { type: 'static', value: "round" }, "stroke-linejoin": { type: 'static', value: "round" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-1l1`, "foreach", parentReactive, parentElement, ["apps"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(apps, (app: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-1l11-${app['slug']}`, "section", parentElement,
                            __sc2,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1l111-${app['slug']}`, "div", parentElement,
                                __sc3,
                                (parentElement: any) => [
                                this.html(`scontent-1l1111-${app['slug']}`, "span", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-1l1111o1-${app['slug']}`, parentElement, true, [], (parentElement: any) => app['name'])
                                ])
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1l112-${app['slug']}`, "div", parentElement,
                                __sc4,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1l1121-${app['slug']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-dl-icon" }], attrs: { "alt": { type: 'static', value: "" }, "width": { type: 'static', value: "96" }, "height": { type: 'static', value: "96" }, "src": { type: 'binding', value: app['icon'], factory: () => app['icon'], stateKeys: [] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-1l112r1-${app['slug']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (app['version'] !== '') {
                                        reactiveContents.push(
                                        this.html(`scontent-1l112r1k11-${app['slug']}`, "p", parentElement,
                                            __sc5,
                                            (parentElement: any) => [
                                            this.text('Phiên bản '),
                                            this.output(`scontent-1l112r1k11o1-${app['slug']}`, parentElement, true, [], (parentElement: any) => app['version'])
                                            ]),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('                    '),
                                this.html(`scontent-1l1122-${app['slug']}`, "p", parentElement,
                                    __sc6,
                                    (parentElement: any) => [
                                    this.output(`scontent-1l1122o1-${app['slug']}`, parentElement, true, [], (parentElement: any) => app['description'])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1l1123-${app['slug']}`, "div", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    ...this.__foreach(app['quick'], (file: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-1l1123l11-${app['slug']}-${file['name']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-dl-button" }], attrs: { "download": { type: 'static', value: true }, "href": { type: 'binding', value: file['url'], factory: () => file['url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-1l1123l111-${app['slug']}-${file['name']}`, "svg", parentElement,
                                                    __sc8,
                                                    (parentElement: any) => [
                                                    this.html(`scontent-1l1123l1111-${app['slug']}-${file['name']}`, "path", parentElement, __sc9)
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-1l1123l112-${app['slug']}-${file['name']}`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-1l1123l1121-${app['slug']}-${file['name']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.text('Tải cho '),
                                                        this.output(`scontent-1l1123l1121o1-${app['slug']}-${file['name']}`, parentElement, true, [], (parentElement: any) => file['platform'])
                                                    ]),
                                                    this.html(`scontent-1l1123l1122-${app['slug']}-${file['name']}`, "small", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-1l1123l1122o1-${app['slug']}-${file['name']}`, parentElement, true, [], (parentElement: any) => file['label']),
                                                        this.text(' · '),
                                                        this.output(`scontent-1l1123l1122o2-${app['slug']}-${file['name']}`, parentElement, true, [], (parentElement: any) => file['size'])
                                                    ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                    ], (file: any) => file['name'], true, "block-content-div-1-foreach-1-section-1-div-2-div-3-foreach-1", 0),
                                    this.text('                        '),
                                    this.reactive(`scontent-1l1123r2-${app['slug']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(app['quick']) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-1l1123r2k11-${app['slug']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-dl-button" }], attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: app['releases'], factory: () => app['releases'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-1l1123r2k111-${app['slug']}`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-1l1123r2k1111-${app['slug']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.text('Tải trên GitHub')
                                                    ]),
                                                    this.html(`scontent-1l1123r2k1112-${app['slug']}`, "small", parentElement, {}, (parentElement: any) => [
                                                        this.text('Bộ cài chưa có trên máy chủ này')
                                                    ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1l1124-${app['slug']}`, "p", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-1l11241-${app['slug']}`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "y360-dl-more" }], attrs: { "href": { type: 'binding', value: app['url'], factory: () => app['url'], stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.text('Giới thiệu, hướng dẫn và các bản khác »')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n')
                    ], (app: any) => app['slug'], true, "block-content-div-1-foreach-1", 1, [])
                }),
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