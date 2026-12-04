import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.friends.index';
const __VIEW_NAMESPACE__ = 'web.modules.friends.';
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
    friends?: Record<string, any>[];
    incoming?: Record<string, any>[];
    outgoing?: Record<string, any>[];
    blocked?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', friends = [], incoming = [], outgoing = [], blocked = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; friends?: Record<string, any>[]; incoming?: Record<string, any>[]; outgoing?: Record<string, any>[]; blocked?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('friends', friends);
        __STATE__.__.register('incoming', incoming);
        __STATE__.__.register('outgoing', outgoing);
        __STATE__.__.register('blocked', blocked);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.friends = (__next: any) => { friends = __next; updateStateByKey('friends', __next); };
        __UPDATE_DATA_TRAIT__.incoming = (__next: any) => { incoming = __next; updateStateByKey('incoming', __next); };
        __UPDATE_DATA_TRAIT__.outgoing = (__next: any) => { outgoing = __next; updateStateByKey('outgoing', __next); };
        __UPDATE_DATA_TRAIT__.blocked = (__next: any) => { blocked = __next; updateStateByKey('blocked', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "friends", "incoming", "outgoing", "blocked"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => App.Helper.trans('y360.friends.title') + ' — ' + __site['general']['website_name']);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-grid" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc5 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;" } } };
            const __sc6 = { attrs: { "style": { type: 'static', value: "display:flex;align-items:center;gap:8px;" } } };
            const __sc7 = { attrs: { "style": { type: 'static', value: "display:flex;gap:6px;" } } };
            const __sc8 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc9 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc11 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;" } } };
            const __sc12 = { classes: [{ type: 'static', value: "y360-post-card" }], attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;" } } };
            const __sc13 = { attrs: { "style": { type: 'static', value: "display:flex;align-items:center;gap:10px;" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-online" }] };
            const __sc15 = { attrs: { "style": { type: 'static', value: "font-size:12px;" } } };
            const __sc16 = { classes: [{ type: 'static', value: "y360-friend-actions" }] };
            const __sc17 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "aside", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-111`, "section", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1111`, "div", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.html(`scontent-11111`, "span", parentElement, {}, (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.friends.incoming') ?? '')),
                                this.text(' ('),
                                this.output(`scontent-11111o1`, parentElement, true, ["incoming"], (parentElement: any) => App.Helper.count(incoming)),
                                this.text(')')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1112`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1112r1`, "if", parentReactive, parentElement, ["incoming"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(incoming) === 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.home.no_pending') ?? ''))
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1112l2`, "foreach", parentReactive, parentElement, ["incoming"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(incoming, (req: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-1112l21-${req['id']}`, "div", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112l211-${req['id']}`, "div", parentElement,
                                            __sc6,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1112l2111-${req['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: req['avatar_url'], factory: () => req['avatar_url'], stateKeys: [] } } }),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1112l2112-${req['id']}`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: req['profile_url'], factory: () => req['profile_url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.output(`scontent-1112l2112o1-${req['id']}`, parentElement, true, [], (parentElement: any) => req['display_name'])
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112l212-${req['id']}`, "div", parentElement,
                                            __sc7,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1112l2121-${req['id']}`, "form", parentElement,
                                                { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${req['id']}/chap-nhan`, factory: () => `/ban-be/${req['id']}/chap-nhan`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112l21211-${req['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112l21212-${req['id']}`, "button", parentElement,
                                                    __sc8,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-1112l21212o1-${req['id']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.friends.accept'))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1112l2122-${req['id']}`, "form", parentElement,
                                                { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${req['id']}`, factory: () => `/ban-be/${req['id']}`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112l21221-${req['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112l21222-${req['id']}`, "input", parentElement, __sc9),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112l21223-${req['id']}`, "button", parentElement,
                                                    __sc10,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-1112l21223o1-${req['id']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.friends.decline'))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                ], (req: any) => req['id'], true, "block-content-div-1-aside-1-section-1-div-2-foreach-2", 1, ["csrfToken"])
                            }),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-112`, "section", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1121`, "div", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.html(`scontent-11211`, "span", parentElement, {}, (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.friends.outgoing') ?? '')),
                                this.text(' ('),
                                this.output(`scontent-11211o1`, parentElement, true, ["outgoing"], (parentElement: any) => App.Helper.count(outgoing)),
                                this.text(')')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1122`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1122r1`, "if", parentReactive, parentElement, ["outgoing"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(outgoing) === 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1122r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.home.no_pending') ?? ''))
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1122l2`, "foreach", parentReactive, parentElement, ["outgoing"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(outgoing, (req: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-1122l21-${req['id']}`, "div", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1122l211-${req['id']}`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: req['profile_url'], factory: () => req['profile_url'], stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.output(`scontent-1122l211o1-${req['id']}`, parentElement, true, [], (parentElement: any) => req['display_name'])
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1122l212-${req['id']}`, "form", parentElement,
                                            { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${req['id']}`, factory: () => `/ban-be/${req['id']}`, stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1122l2121-${req['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1122l2122-${req['id']}`, "input", parentElement, __sc9),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1122l2123-${req['id']}`, "button", parentElement,
                                                __sc10,
                                                (parentElement: any) => [
                                                this.output(`scontent-1122l2123o1-${req['id']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.friends.cancel'))
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                ], (req: any) => req['id'], true, "block-content-div-1-aside-1-section-2-div-2-foreach-2", 1, ["csrfToken"])
                            }),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-113`, "section", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1131`, "div", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.html(`scontent-11311`, "span", parentElement, {}, (parentElement: any) => [
                                this.text('Sổ đen ('),
                                this.output(`scontent-11311o1`, parentElement, true, ["blocked"], (parentElement: any) => App.Helper.count(blocked)),
                                this.text(')')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1132`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1132r1`, "if", parentReactive, parentElement, ["blocked"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(blocked) === 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1132r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                        this.text('Chưa chặn ai.')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1132l2`, "foreach", parentReactive, parentElement, ["blocked"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(blocked, (b: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-1132l21-${b['id']}`, "div", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1132l211-${b['id']}`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: b['profile_url'], factory: () => b['profile_url'], stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.output(`scontent-1132l211o1-${b['id']}`, parentElement, true, [], (parentElement: any) => b['display_name'])
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1132l212-${b['id']}`, "form", parentElement,
                                            { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${b['username']}/chan`, factory: () => `/ban-be/${b['username']}/chan`, stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1132l2121-${b['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1132l2122-${b['id']}`, "input", parentElement, __sc9),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1132l2123-${b['id']}`, "button", parentElement,
                                                __sc10,
                                                (parentElement: any) => [
                                                this.text('Bỏ chặn')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                ], (b: any) => b['id'], true, "block-content-div-1-aside-1-section-3-div-2-foreach-2", 1, ["csrfToken"])
                            }),
                            this.text('                    ')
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
                this.html(`scontent-12`, "div", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "section", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1211`, "div", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.html(`scontent-12111`, "span", parentElement, {}, (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.friends.my_friends') ?? '')),
                                this.text(' ('),
                                this.output(`scontent-12111o1`, parentElement, true, ["friends"], (parentElement: any) => App.Helper.count(friends)),
                                this.text(')')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1212`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1212r1`, "if", parentReactive, parentElement, ["friends"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(friends) === 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1212r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.profile.no_friends') ?? ''))
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1212l2`, "foreach", parentReactive, parentElement, ["friends"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(friends, (friend: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-1212l21-${friend['id']}`, "div", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1212l211-${friend['id']}`, "div", parentElement,
                                            __sc13,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1212l2111-${friend['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: friend['avatar_url'], factory: () => friend['avatar_url'], stateKeys: [] } } }),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1212l2112-${friend['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21121-${friend['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-1212l211211-${friend['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: friend['profile_url'], factory: () => friend['profile_url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.html(`scontent-1212l2112111-${friend['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                            this.output(`scontent-1212l2112111o1-${friend['id']}`, parentElement, true, [], (parentElement: any) => friend['display_name'])
                                                        ])
                                                        ]),
                                                    this.text(' ('),
                                                    this.output(`scontent-1212l21121o1-${friend['id']}`, parentElement, true, [], (parentElement: any) => '@' + friend['username']),
                                                    this.text(') '),
                                                    this.text('\n'),
                                                    this.reactive(`scontent-1212l21121r1-${friend['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (friend['online']) {
                                                            reactiveContents.push(
                                                            this.html(`scontent-1212l21121r1k11-${friend['id']}`, "span", parentElement,
                                                                __sc14,
                                                                (parentElement: any) => [
                                                                this.text('Đang trực tuyến')
                                                                ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    })
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21122-${friend['id']}`, "div", parentElement,
                                                    __sc15,
                                                    (parentElement: any) => [
                                                    this.html(`scontent-1212l211221-${friend['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/${friend['username']}/blog`, factory: () => `/${friend['username']}/blog`, stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('Xem Blog')
                                                        ]),
                                                    this.text(' · '),
                                                    this.html(`scontent-1212l211222-${friend['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: `/tin-nhan?voi=${friend['username']}`, factory: () => `/tin-nhan?voi=${friend['username']}`, stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('Nhắn tin')
                                                        ])
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                            ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1212l212-${friend['id']}`, "div", parentElement,
                                            __sc16,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1212l2121-${friend['id']}`, "form", parentElement,
                                                { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${friend['username']}/nhom`, factory: () => `/ban-be/${friend['username']}/nhom`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21211-${friend['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21212-${friend['id']}`, "input", parentElement, __sc17),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21213-${friend['id']}`, "select", parentElement,
                                                    { classes: [{ type: 'static', value: "y360-select" }], attrs: { "name": { type: 'static', value: "circle" }, "aria-label": { type: 'binding', value: `Nhóm của ${friend['display_name']}`, factory: () => `Nhóm của ${friend['display_name']}`, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-1212l212131-${friend['id']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "" } }, props: { "selected": { type: 'binding', factory: () => friend['circle'] === '', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('Bạn bè')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-1212l212132-${friend['id']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "family" } }, props: { "selected": { type: 'binding', factory: () => friend['circle'] === 'family', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('Gia đình')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-1212l212133-${friend['id']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "close" } }, props: { "selected": { type: 'binding', factory: () => friend['circle'] === 'close', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('Bạn thân')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21214-${friend['id']}`, "button", parentElement,
                                                    __sc10,
                                                    (parentElement: any) => [
                                                    this.text('Lưu nhóm')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1212l2122-${friend['id']}`, "form", parentElement,
                                                { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${friend['friendship_id']}`, factory: () => `/ban-be/${friend['friendship_id']}`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21221-${friend['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21222-${friend['id']}`, "input", parentElement, __sc9),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21223-${friend['id']}`, "button", parentElement,
                                                    __sc10,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-1212l21223o1-${friend['id']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.friends.unfriend'))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1212l2123-${friend['id']}`, "form", parentElement,
                                                { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${friend['username']}/chan`, factory: () => `/ban-be/${friend['username']}/chan`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21231-${friend['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1212l21232-${friend['id']}`, "button", parentElement,
                                                    __sc10,
                                                    (parentElement: any) => [
                                                    this.text('Chặn')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                ], (friend: any) => friend['id'], true, "block-content-div-1-div-2-section-1-div-2-foreach-2", 1, ["csrfToken"])
                            }),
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