import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.notifications.index';
const __VIEW_NAMESPACE__ = 'web.modules.notifications.';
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
    prerenderSections: ["html:lang","meta:title"]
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
    notices?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', notices = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; notices?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('notices', notices);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.notices = (__next: any) => { notices = __next; updateStateByKey('notices', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "notices"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Thông báo — ' + __site['general']['website_name']);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-box" }], attrs: { "style": { type: 'static', value: "max-width:640px;margin:0 auto;" } } };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc3 = { attrs: { "href": { type: 'static', value: "/cai-dat#thong-bao" }, "style": { type: 'static', value: "margin-left:auto;font-weight:400;" } } };
            const __sc4 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-badge" }] };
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
                        this.text('Thông báo')
                    ]),
                    this.html(`scontent-112`, "a", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('Cài đặt thư thông báo')
                        ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "div", parentElement,
                    __sc4,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-12r1`, "if", parentReactive, parentElement, ["notices"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(notices) === 0) {
                            reactiveContents.push(
                            this.html(`scontent-12r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                this.text('Chưa có thông báo nào.')
                            ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.reactive(`scontent-12l2`, "foreach", parentReactive, parentElement, ["notices"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(notices, (n: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-12l21-${n['key']}`, "a", parentElement,
                                { classes: [{ type: 'static', value: "y360-activity" }, { type: 'dynamic', factory: () => `${n['new'] ? 'is-new' : ''}`, stateKeys: [] }], attrs: { "href": { type: 'binding', value: n['url'], factory: () => n['url'], stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-12l211-${n['key']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: n['avatar'], factory: () => n['avatar'], stateKeys: [] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-12l212-${n['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-12l2121-${n['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-12l2121o1-${n['key']}`, parentElement, true, [], (parentElement: any) => n['who'])
                                    ]),
                                    this.text(' '),
                                    this.output(`scontent-12l212o1-${n['key']}`, parentElement, true, [], (parentElement: any) => n['action']),
                                    this.text('\n'),
                                    this.reactive(`scontent-12l212r1-${n['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (n['new']) {
                                            reactiveContents.push(
                                            this.html(`scontent-12l212r1k11-${n['key']}`, "span", parentElement,
                                                __sc5,
                                                (parentElement: any) => [
                                                this.text('Mới')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.reactive(`scontent-12l212r2-${n['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (n['text_html'] !== '') {
                                            reactiveContents.push(
                                            this.html(`scontent-12l212r2k11-${n['key']}`, "small", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-12l212r2k11o1-${n['key']}`, parentElement, false, [], (parentElement: any) => n['text_html'])
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.html(`scontent-12l2122-${n['key']}`, "small", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-12l2122o1-${n['key']}`, parentElement, true, [], (parentElement: any) => n['time_label'])
                                    ])
                                ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n')
                        ], (n: any) => n['key'], true, "block-content-section-1-div-2-foreach-2", 1, [])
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