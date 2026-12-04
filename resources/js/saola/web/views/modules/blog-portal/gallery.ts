import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.blog-portal.gallery';
const __VIEW_NAMESPACE__ = 'web.modules.blog-portal.';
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
    hasBlog?: boolean;
    themes?: Record<string, any>[];
    draftCss?: string;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', hasBlog = false, themes = [], draftCss = ''}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; hasBlog?: boolean; themes?: Record<string, any>[]; draftCss?: string } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('hasBlog', hasBlog);
        __STATE__.__.register('themes', themes);
        __STATE__.__.register('draftCss', draftCss);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.hasBlog = (__next: any) => { hasBlog = __next; updateStateByKey('hasBlog', __next); };
        __UPDATE_DATA_TRAIT__.themes = (__next: any) => { themes = __next; updateStateByKey('themes', __next); };
        __UPDATE_DATA_TRAIT__.draftCss = (__next: any) => { draftCss = __next; updateStateByKey('draftCss', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "hasBlog", "themes", "draftCss"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Kho giao diện blog — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Mẫu giao diện cho blog: xem trước, sao chép CSS và thử ngay trên blog của bạn.');
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-box" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc4 = { attrs: { "href": { type: 'static', value: "/cai-dat-blog#tab-css" } } };
            const __sc5 = { attrs: { "href": { type: 'static', value: "/huong-dan-css" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-gallery" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-theme-card" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-theme-mock-side" }] };
            const __sc9 = { classes: [{ type: 'static', value: "y360-theme-mock-main" }] };
            const __sc10 = { classes: [{ type: 'static', value: "y360-theme-actions" }] };
            const __sc11 = { classes: [{ type: 'static', value: "y360-box" }], attrs: { "id": { type: 'static', value: "thu-css" } } };
            const __sc12 = { attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
            const __sc13 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/kho-giao-dien/xem-thu" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "section", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "div", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.html(`scontent-111`, "span", parentElement, {}, (parentElement: any) => [
                        this.text('Kho giao diện blog')
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "div", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Xem trước mẫu trên blog thật, sao chép CSS rồi dán vào '),
                        this.html(`scontent-1211`, "a", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('Thiết kế → Custom CSS')
                            ]),
                        this.text('. Muốn tự viết CSS hoặc nhờ AI: đọc '),
                        this.html(`scontent-1212`, "a", parentElement,
                            __sc5,
                            (parentElement: any) => [
                            this.text('Hướng dẫn thiết kế blog')
                            ]),
                        this.text('.')
                    ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "div", parentElement,
                __sc6,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-2l1`, "foreach", parentReactive, parentElement, ["themes"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(themes, (t: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-2l11-${t['slug']}`, "article", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-2l111-${t['slug']}`, "div", parentElement,
                                { classes: [{ type: 'static', value: "y360-theme-mock" }], attrs: { "aria-hidden": { type: 'static', value: "true" }, "style": { type: 'binding', value: `background-color:${t['bg']};`, factory: () => `background-color:${t['bg']};`, stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-2l1111-${t['slug']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-theme-mock-head" }], attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: `/static/saola/decor/bia-${t['slug']}.svg`, factory: () => `/static/saola/decor/bia-${t['slug']}.svg`, stateKeys: [] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-2l1112-${t['slug']}`, "span", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.html(`scontent-2l11121-${t['slug']}`, "i", parentElement, { attrs: { "style": { type: 'binding', value: `background-color:${t['bar']};`, factory: () => `background-color:${t['bar']};`, stateKeys: [] } } })
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-2l1113-${t['slug']}`, "span", parentElement,
                                    __sc9,
                                    (parentElement: any) => [
                                    this.html(`scontent-2l11131-${t['slug']}`, "i", parentElement, { attrs: { "style": { type: 'binding', value: `background-color:${t['bar']};`, factory: () => `background-color:${t['bar']};`, stateKeys: [] } } }),
                                    this.html(`scontent-2l11132-${t['slug']}`, "b", parentElement, { attrs: { "style": { type: 'binding', value: `background-color:${t['link']};`, factory: () => `background-color:${t['link']};`, stateKeys: [] } } }),
                                    this.html(`scontent-2l11133-${t['slug']}`, "b", parentElement, {}),
                                    this.html(`scontent-2l11134-${t['slug']}`, "b", parentElement, {})
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-2l1114-${t['slug']}`, "span", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.html(`scontent-2l11141-${t['slug']}`, "i", parentElement, { attrs: { "style": { type: 'binding', value: `background-color:${t['bar']};`, factory: () => `background-color:${t['bar']};`, stateKeys: [] } } })
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-2l112-${t['slug']}`, "div", parentElement,
                                __sc3,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-2l1121-${t['slug']}`, "h2", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-2l1121o1-${t['slug']}`, parentElement, true, [], (parentElement: any) => t['name'])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-2l1122-${t['slug']}`, "p", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-2l1122o1-${t['slug']}`, parentElement, true, [], (parentElement: any) => t['desc'])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-2l1123-${t['slug']}`, "div", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-2l1123r1-${t['slug']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (t['mine_url'] !== '') {
                                            reactiveContents.push(
                                            this.html(`scontent-2l1123r1k11-${t['slug']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'binding', value: t['mine_url'], factory: () => t['mine_url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('Thử trên blog của tôi')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-2l1123r2-${t['slug']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (t['sample_url'] !== '') {
                                            reactiveContents.push(
                                            this.html(`scontent-2l1123r2k11-${t['slug']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: t['sample_url'], factory: () => t['sample_url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('Xem trước')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.html(`scontent-2l11231-${t['slug']}`, "button", parentElement,
                                        { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "button" }, "data-copy": { type: 'binding', value: `#css-${t['slug']}`, factory: () => `#css-${t['slug']}`, stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.text('Sao chép CSS')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-2l1124-${t['slug']}`, "details", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-2l11241-${t['slug']}`, "summary", parentElement, {}, (parentElement: any) => [
                                        this.text('Xem mã CSS')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-2l11242-${t['slug']}`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }, { type: 'static', value: "y360-code" }], attrs: { "rows": { type: 'static', value: "10" }, "readonly": { type: 'static', value: true }, "id": { type: 'binding', value: `css-${t['slug']}`, factory: () => `css-${t['slug']}`, stateKeys: [] }, "aria-label": { type: 'binding', value: `CSS của mẫu ${t['name']}`, factory: () => `CSS của mẫu ${t['name']}`, stateKeys: [] } }, content: { factory: () => String(t['css'] ?? ''), stateKeys: [] } }),
                                    this.text('\n'),
                                    this.text('                    ')
                                ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n')
                    ], (t: any) => t['slug'], true, "block-content-div-2-foreach-1", 1, [])
                }),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-3`, "section", parentElement,
                __sc11,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-31`, "div", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.html(`scontent-311`, "span", parentElement, {}, (parentElement: any) => [
                        this.text('Xem thử CSS của bạn')
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "div", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-32r1`, "if", parentReactive, parentElement, ["hasBlog"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (!hasBlog) {
                            reactiveContents.push(
                            this.html(`scontent-32r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-32r1k111`, "a", parentElement,
                                    __sc12,
                                    (parentElement: any) => [
                                    this.text('Đăng nhập')
                                    ]),
                                this.text(' để thử CSS trên blog của bạn.')
                            ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.reactive(`scontent-32r2`, "if", parentReactive, parentElement, ["hasBlog"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (hasBlog) {
                            reactiveContents.push(
                            this.html(`scontent-32r2k11`, "form", parentElement,
                                __sc13,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32r2k112`, "p", parentElement, {}, (parentElement: any) => [
                                    this.text('Dán CSS tự viết hoặc do AI viết. Bạn thấy kết quả trên blog của mình, chưa lưu gì.')
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32r2k113`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }, { type: 'static', value: "y360-code" }], attrs: { "name": { type: 'static', value: "css" }, "rows": { type: 'static', value: "10" }, "maxlength": { type: 'static', value: "32768" }, "required": { type: 'static', value: true }, "aria-label": { type: 'static', value: "CSS muốn xem thử" } }, content: { factory: () => String(draftCss ?? ''), stateKeys: ["draftCss"] } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32r2k114`, "p", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-32r2k1141`, "button", parentElement,
                                        __sc14,
                                        (parentElement: any) => [
                                        this.text('Xem thử trên blog của tôi')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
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