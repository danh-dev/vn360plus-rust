import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.download-app';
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
            "preloader":true,
            "useVars":true,
            "script":{}
        },
        "meta:description":{
            "type":"short",
            "preloader":true,
            "useVars":true,
            "script":{}
        }
    },
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: true,
    hasFetchData: false,
    usesVars: true,
    hasSections: true,
    hasSectionPreload: true,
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
    pageTitle?: string;
    item?: Record<string, any>;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', pageTitle = 'Tải về', item = {}}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; pageTitle?: string; item?: Record<string, any> } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('pageTitle', pageTitle);
        __STATE__.__.register('item', item);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.pageTitle = (__next: any) => { pageTitle = __next; updateStateByKey('pageTitle', __next); };
        __UPDATE_DATA_TRAIT__.item = (__next: any) => { item = __next; updateStateByKey('item', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "pageTitle", "item"];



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
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-downloads" }] };
            const __sc2 = { attrs: { "href": { type: 'static', value: "/tai-ve" } } };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-legal" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-dl-hero" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-dl-actions" }] };
            const __sc8 = { attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "width": { type: 'static', value: "22" }, "height": { type: 'static', value: "22" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc9 = { attrs: { "d": { type: 'static', value: "M12 3v12m-5-5 5 5 5-5M4 20h16" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "2.5" }, "stroke-linecap": { type: 'static', value: "round" }, "stroke-linejoin": { type: 'static', value: "round" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-dl-shots" }] };
            const __sc11 = { classes: [{ type: 'static', value: "y360-dl-platform" }] };
            const __sc12 = { classes: [{ type: 'static', value: "y360-dl-current" }] };
            const __sc13 = { attrs: { "href": { type: 'static', value: "/install.sh" }, "download": { type: 'static', value: true } } };
            const __sc14 = { attrs: { "href": { type: 'static', value: "/install.ps1" }, "download": { type: 'static', value: true } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["pageTitle"] }, () => pageTitle + ' — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'reactive', contentType: 'text', stateKeys: ["item"] }, () => item['description']);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "p", parentElement, {}, (parentElement: any) => [
                    this.html(`scontent-111`, "a", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('« Tất cả phần mềm')
                        ])
                ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "section", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "div", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.html(`scontent-1211`, "span", parentElement, {}, (parentElement: any) => [
                            this.output(`scontent-1211o1`, parentElement, true, ["item"], (parentElement: any) => item['name']),
                            this.text(' '),
                            this.output(`scontent-1211o2`, parentElement, true, ["item"], (parentElement: any) => item['version'])
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-122`, "div", parentElement,
                        __sc5,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1221`, "div", parentElement,
                            __sc6,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12211`, "img", parentElement, { classes: [{ type: 'static', value: "y360-dl-icon" }], attrs: { "alt": { type: 'static', value: "" }, "width": { type: 'static', value: "96" }, "height": { type: 'static', value: "96" }, "src": { type: 'binding', value: item['icon'], factory: () => item['icon'], stateKeys: ["item"] } } }),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12212`, "div", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-122121`, "p", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-122121o1`, parentElement, true, ["item"], (parentElement: any) => item['description'])
                                ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-122122`, "div", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.reactive(`scontent-122122l1`, "foreach", parentReactive, parentElement, ["item"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(item['quick'], (file: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-122122l11-${file['name']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-dl-button" }], attrs: { "download": { type: 'static', value: true }, "href": { type: 'binding', value: file['url'], factory: () => file['url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-122122l111-${file['name']}`, "svg", parentElement,
                                                    __sc8,
                                                    (parentElement: any) => [
                                                    this.html(`scontent-122122l1111-${file['name']}`, "path", parentElement, __sc9)
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-122122l112-${file['name']}`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-122122l1121-${file['name']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.text('Tải cho '),
                                                        this.output(`scontent-122122l1121o1-${file['name']}`, parentElement, true, [], (parentElement: any) => file['platform'])
                                                    ]),
                                                    this.html(`scontent-122122l1122-${file['name']}`, "small", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-122122l1122o1-${file['name']}`, parentElement, true, [], (parentElement: any) => file['label']),
                                                        this.text(' · '),
                                                        this.output(`scontent-122122l1122o2-${file['name']}`, parentElement, true, [], (parentElement: any) => file['size'])
                                                    ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n')
                                        ], (file: any) => file['name'], true, "block-content-div-1-section-2-div-2-div-1-div-2-div-2-foreach-1", 1, [])
                                    }),
                                    this.text('                            ')
                                    ]),
                                this.text('\n'),
                                this.text('                        ')
                            ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1222`, "h2", parentElement, {}, (parentElement: any) => [
                            this.text('Giới thiệu')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1223`, "ul", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1223l1`, "foreach", parentReactive, parentElement, ["item"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(item['features'], (feature: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-1223l11-${__loopIdentity}`, "li", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-1223l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => feature)
                                    ]),
                                    this.text('\n')
                                ], undefined, true, "block-content-div-1-section-2-div-2-ul-3-foreach-1", 1, [])
                            }),
                            this.text('                    ')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r1`, "if", parentReactive, parentElement, ["item"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(item['screenshots']) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r1k11`, "div", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-122r1k11l1`, "foreach", parentReactive, parentElement, ["item"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(item['screenshots'], (shot: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-122r1k11l11-${shot['src']}`, "img", parentElement, { attrs: { "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: shot['src'], factory: () => shot['src'], stateKeys: [] }, "alt": { type: 'binding', value: shot['alt'], factory: () => shot['alt'], stateKeys: [] } } }),
                                            this.text('\n')
                                        ], (shot: any) => shot['src'], true, "block-content-div-1-section-2-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.html(`scontent-1224`, "h2", parentElement, {}, (parentElement: any) => [
                            this.text('Bắt đầu sử dụng')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1225`, "ol", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1225l1`, "foreach", parentReactive, parentElement, ["item"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(item['usage'], (step: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-1225l11-${__loopIdentity}`, "li", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-1225l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => step)
                                    ]),
                                    this.text('\n')
                                ], undefined, true, "block-content-div-1-section-2-div-2-ol-5-foreach-1", 1, [])
                            }),
                            this.text('                    ')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1226`, "p", parentElement, {}, (parentElement: any) => [
                            this.html(`scontent-12261`, "em", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-12261o1`, parentElement, true, ["item"], (parentElement: any) => item['notes'])
                            ])
                        ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-13`, "section", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-131`, "div", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.html(`scontent-1311`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Tải về và cài đặt')
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-132`, "div", parentElement,
                        __sc5,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-132r1`, "if", parentReactive, parentElement, ["item"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(item['files']) === 0) {
                                reactiveContents.push(
                                this.html(`scontent-132r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                    this.text('Bộ cài chưa có trên máy chủ này. Bạn tải ở '),
                                    this.html(`scontent-132r1k111`, "a", parentElement,
                                        { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: item['releases'], factory: () => item['releases'], stateKeys: ["item"] } } },
                                        (parentElement: any) => [
                                        this.text('trang phiên bản trên GitHub')
                                        ]),
                                    this.text('.')
                                ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-132l2`, "foreach", parentReactive, parentElement, ["item"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(item['platforms'], (platform: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-132l21-${platform['os']}`, "div", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-132l211-${platform['os']}`, "h2", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-132l211o1-${platform['os']}`, parentElement, true, [], (parentElement: any) => platform['name']),
                                        this.text(' '),
                                        this.text('\n'),
                                        this.reactive(`scontent-132l211r1-${platform['os']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (platform['current']) {
                                                reactiveContents.push(
                                                this.html(`scontent-132l211r1k11-${platform['os']}`, "span", parentElement,
                                                    __sc12,
                                                    (parentElement: any) => [
                                                    this.text('Máy của bạn')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        })
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-132l21r1-${platform['os']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(platform['files']) > 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-132l21r1k11-${platform['os']}`, "table", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-132l21r1k111-${platform['os']}`, "tbody", parentElement, {}, (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    ...this.__foreach(platform['files'], (file: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-132l21r1k111l11-${platform['os']}-${file['name']}`, "tr", parentElement, {}, (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-132l21r1k111l111-${platform['os']}-${file['name']}`, "td", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`scontent-132l21r1k111l111o1-${platform['os']}-${file['name']}`, parentElement, true, [], (parentElement: any) => file['label']),
                                                                    this.html(`scontent-132l21r1k111l1111-${platform['os']}-${file['name']}`, "small", parentElement, {}, (parentElement: any) => [
                                                                        this.output(`scontent-132l21r1k111l1111o1-${platform['os']}-${file['name']}`, parentElement, true, [], (parentElement: any) => file['name'])
                                                                    ]),
                                                                    this.html(`scontent-132l21r1k111l1112-${platform['os']}-${file['name']}`, "small", parentElement, {}, (parentElement: any) => [
                                                                        this.text('SHA-256: '),
                                                                        this.output(`scontent-132l21r1k111l1112o1-${platform['os']}-${file['name']}`, parentElement, true, [], (parentElement: any) => file['sha256'])
                                                                    ])
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-132l21r1k111l112-${platform['os']}-${file['name']}`, "td", parentElement, {}, (parentElement: any) => [
                                                                    this.html(`scontent-132l21r1k111l1121-${platform['os']}-${file['name']}`, "a", parentElement,
                                                                        { attrs: { "download": { type: 'static', value: true }, "href": { type: 'binding', value: file['url'], factory: () => file['url'], stateKeys: [] } } },
                                                                        (parentElement: any) => [
                                                                        this.text('Tải về ('),
                                                                        this.output(`scontent-132l21r1k111l1121o1-${platform['os']}-${file['name']}`, parentElement, true, [], (parentElement: any) => file['size']),
                                                                        this.text(')')
                                                                        ])
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                ')
                                                            ]),
                                                            this.text('\n')
                                                    ], (file: any) => file['name'], true, "block-content-div-1-section-3-div-2-foreach-2-div-1-rc-if-1-case_1-table-1-tbody-1-foreach-1", 0),
                                                    this.text('                            ')
                                                ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.html(`scontent-132l212-${platform['os']}`, "ol", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        ...this.__foreach(platform['steps'], (step: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-132l212l11-${platform['os']}-${__loopIdentity}`, "li", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-132l212l11o1-${platform['os']}-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => step)
                                                ]),
                                                this.text('\n')
                                        ], undefined, true, "block-content-div-1-section-3-div-2-foreach-2-div-1-ol-2-foreach-1", 0),
                                        this.text('                        ')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-132l21r2-${platform['os']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(platform['files']) > 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-132l21r2k11-${platform['os']}`, "div", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-132l21r2k111-${platform['os']}`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.text('Hoặc cài bằng một lệnh, dán vào '),
                                                    this.output(`scontent-132l21r2k111o1-${platform['os']}`, parentElement, true, [], (parentElement: any) => platform['terminal']),
                                                    this.text(':')
                                                ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-132l21r2k112-${platform['os']}`, "pre", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-132l21r2k1121-${platform['os']}`, "code", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-132l21r2k1121o1-${platform['os']}`, parentElement, true, [], (parentElement: any) => platform['command'])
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
                                this.text('\n')
                            ], (platform: any) => platform['os'], true, "block-content-div-1-section-3-div-2-foreach-2", 1, [])
                        }),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-14`, "section", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-141`, "div", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.html(`scontent-1411`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Cách tải khác')
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-142`, "div", parentElement,
                        __sc5,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1421`, "ul", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-14211`, "li", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-142111`, "a", parentElement,
                                    { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: item['releases'], factory: () => item['releases'], stateKeys: ["item"] } } },
                                    (parentElement: any) => [
                                    this.text('Mọi phiên bản trên GitHub')
                                    ]),
                                this.text(', gồm cả các bản cũ.')
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-14212`, "li", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-142121`, "a", parentElement,
                                    { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: item['github'], factory: () => item['github'], stateKeys: ["item"] } } },
                                    (parentElement: any) => [
                                    this.text('Mã nguồn trên GitHub')
                                    ]),
                                this.text(' nếu muốn tự dựng.')
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-14213`, "li", parentElement, {}, (parentElement: any) => [
                                this.text('Lệnh cài kiểm mã SHA-256 trước khi cài, nên macOS không chặn bằng Gatekeeper. Chỉ chạy lệnh lấy từ trang này; bạn có thể đọc trước '),
                                this.html(`scontent-142131`, "a", parentElement,
                                    __sc13,
                                    (parentElement: any) => [
                                    this.text('install.sh')
                                    ]),
                                this.text(' hoặc '),
                                this.html(`scontent-142132`, "a", parentElement,
                                    __sc14,
                                    (parentElement: any) => [
                                    this.text('install.ps1')
                                    ]),
                                this.text('.')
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