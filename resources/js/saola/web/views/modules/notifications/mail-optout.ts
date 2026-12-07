import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.notifications.mail-optout';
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
    topicLabel?: string;
    email?: string;
    action?: string;
    done?: boolean;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', topicLabel = '', email = '', action = '', done = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; topicLabel?: string; email?: string; action?: string; done?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('topicLabel', topicLabel);
        __STATE__.__.register('email', email);
        __STATE__.__.register('action', action);
        __STATE__.__.register('done', done);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.topicLabel = (__next: any) => { topicLabel = __next; updateStateByKey('topicLabel', __next); };
        __UPDATE_DATA_TRAIT__.email = (__next: any) => { email = __next; updateStateByKey('email', __next); };
        __UPDATE_DATA_TRAIT__.action = (__next: any) => { action = __next; updateStateByKey('action', __next); };
        __UPDATE_DATA_TRAIT__.done = (__next: any) => { done = __next; updateStateByKey('done', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "topicLabel", "email", "action", "done"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Tắt thư thông báo — ' + __site['general']['website_name']);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-box" }], attrs: { "style": { type: 'static', value: "max-width:520px;margin:0 auto;" } } };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc4 = { attrs: { "role": { type: 'static', value: "status" } } };
            const __sc5 = { attrs: { "href": { type: 'static', value: "/cai-dat#thong-bao" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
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
                        this.text('Thư thông báo')
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "div", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-12r1`, "if", parentReactive, parentElement, ["done"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (done) {
                            reactiveContents.push(
                            this.html(`scontent-12r1k11`, "div", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-12r1k111`, "p", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('Đã tắt thư «'),
                                    this.output(`scontent-12r1k111o1`, parentElement, true, ["topicLabel"], (parentElement: any) => topicLabel),
                                    this.text('» gửi tới '),
                                    this.output(`scontent-12r1k111o2`, parentElement, true, ["email"], (parentElement: any) => email),
                                    this.text('.')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-12r1k112`, "p", parentElement, {}, (parentElement: any) => [
                                    this.text('Bạn vẫn xem được thông báo khi vào trang. Muốn nhận thư lại thì bật trong '),
                                    this.html(`scontent-12r1k1121`, "a", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.text('Cài đặt tài khoản')
                                        ]),
                                    this.text('.')
                                ]),
                                this.text('\n'),
                                this.text('                ')
                            ]),
                            this.text('\n'),
                            this.text('                ')
                            );
                        }
                        else {
                            reactiveContents.push(
                            this.html(`scontent-12r1k21`, "form", parentElement,
                                { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: action, factory: () => action, stateKeys: ["action"] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-12r1k211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-12r1k212`, "p", parentElement, {}, (parentElement: any) => [
                                    this.text('Ngừng gửi thư «'),
                                    this.output(`scontent-12r1k212o1`, parentElement, true, ["topicLabel"], (parentElement: any) => topicLabel),
                                    this.text('» tới '),
                                    this.output(`scontent-12r1k212o2`, parentElement, true, ["email"], (parentElement: any) => email),
                                    this.text('?')
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-12r1k213`, "button", parentElement,
                                    __sc6,
                                    (parentElement: any) => [
                                    this.text('Tắt loại thư này')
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