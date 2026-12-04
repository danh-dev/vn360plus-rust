import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.blast.show';
const __VIEW_NAMESPACE__ = 'web.modules.blast.';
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
    formErrors?: string[];
    blast?: Record<string, any>;
    owner?: Record<string, any>;
    replies?: Record<string, any>[];
    canReply?: boolean;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], blast = {}, owner = {}, replies = [], canReply = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; blast?: Record<string, any>; owner?: Record<string, any>; replies?: Record<string, any>[]; canReply?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('blast', blast);
        __STATE__.__.register('owner', owner);
        __STATE__.__.register('replies', replies);
        __STATE__.__.register('canReply', canReply);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.blast = (__next: any) => { blast = __next; updateStateByKey('blast', __next); };
        __UPDATE_DATA_TRAIT__.owner = (__next: any) => { owner = __next; updateStateByKey('owner', __next); };
        __UPDATE_DATA_TRAIT__.replies = (__next: any) => { replies = __next; updateStateByKey('replies', __next); };
        __UPDATE_DATA_TRAIT__.canReply = (__next: any) => { canReply = __next; updateStateByKey('canReply', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "blast", "owner", "replies", "canReply"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Blast — ' + __site['general']['website_name']);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-box" }], attrs: { "style": { type: 'static', value: "max-width:640px;margin:0 auto 10px;" } } };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-activity" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-badge" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-box" }], attrs: { "style": { type: 'static', value: "max-width:640px;margin:0 auto;" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc8 = { attrs: { "style": { type: 'static', value: "flex:1;" } } };
            const __sc9 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc12 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc13 = { attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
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
                        this.text('Blast của '),
                        this.output(`scontent-111o1`, parentElement, true, ["owner"], (parentElement: any) => owner['name'])
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "div", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "div", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1211`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: owner['url'], factory: () => owner['url'], stateKeys: ["owner"] } } },
                            (parentElement: any) => [
                            this.html(`scontent-12111`, "img", parentElement, { attrs: { "src": { type: 'binding', value: owner['avatar'], factory: () => owner['avatar'], stateKeys: ["owner"] }, "alt": { type: 'binding', value: owner['name'], factory: () => owner['name'], stateKeys: ["owner"] } } })
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1212`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12121`, "span", parentElement,
                                __sc5,
                                (parentElement: any) => [
                                this.output(`scontent-12121o1`, parentElement, true, ["blast"], (parentElement: any) => blast['mood_symbol']),
                                this.text(' '),
                                this.output(`scontent-12121o2`, parentElement, true, ["blast"], (parentElement: any) => blast['mood_label'])
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.output(`scontent-1212o1`, parentElement, true, ["blast"], (parentElement: any) => blast['symbol']),
                            this.text(' '),
                            this.html(`scontent-12122`, "span", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-12122o1`, parentElement, false, ["blast"], (parentElement: any) => blast['content_html'])
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12123`, "small", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-12123o1`, parentElement, true, ["blast"], (parentElement: any) => blast['created_label'])
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1212r1`, "if", parentReactive, parentElement, ["blast"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (blast['link'] !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1212r1k11`, "small", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-1212r1k111`, "a", parentElement,
                                            { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener noreferrer" }, "href": { type: 'binding', value: blast['link'], factory: () => blast['link'], stateKeys: ["blast"] } } },
                                            (parentElement: any) => [
                                            this.output(`scontent-1212r1k111o1`, parentElement, true, ["blast"], (parentElement: any) => blast['link'])
                                            ])
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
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
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "section", parentElement,
                __sc6,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-21`, "div", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.html(`scontent-211`, "span", parentElement, {}, (parentElement: any) => [
                        this.text('Trả lời ('),
                        this.output(`scontent-211o1`, parentElement, true, ["replies"], (parentElement: any) => App.Helper.count(replies)),
                        this.text(')')
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-22`, "div", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-22r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(formErrors) > 0) {
                            reactiveContents.push(
                            this.html(`scontent-22r1k11`, "div", parentElement,
                                __sc7,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-22r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`scontent-22r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                            this.output(`scontent-22r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                        ]),
                                        this.text('\n')
                                    ], undefined, true, "block-content-section-2-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                }),
                                this.text('                ')
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.reactive(`scontent-22r2`, "if", parentReactive, parentElement, ["replies"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(replies) === 0) {
                            reactiveContents.push(
                            this.html(`scontent-22r2k11`, "p", parentElement, {}, (parentElement: any) => [
                                this.text('Chưa có ai trả lời.')
                            ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.reactive(`scontent-22l3`, "foreach", parentReactive, parentElement, ["replies"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(replies, (r: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-22l31-${r['id']}`, "div", parentElement,
                                __sc4,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-22l311-${r['id']}`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: r['url'], factory: () => r['url'], stateKeys: [] } } },
                                    (parentElement: any) => [
                                    this.html(`scontent-22l3111-${r['id']}`, "img", parentElement, { attrs: { "src": { type: 'binding', value: r['avatar'], factory: () => r['avatar'], stateKeys: [] }, "alt": { type: 'binding', value: r['name'], factory: () => r['name'], stateKeys: [] } } })
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-22l312-${r['id']}`, "span", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-22l3121-${r['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-22l31211-${r['id']}`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: r['url'], factory: () => r['url'], stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.output(`scontent-22l31211o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['name'])
                                            ])
                                    ]),
                                    this.text(' '),
                                    this.html(`scontent-22l3122-${r['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-22l3122o1-${r['id']}`, parentElement, false, [], (parentElement: any) => r['content_html'])
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-22l3123-${r['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-22l3123o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['time_label'])
                                    ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-22l31r1-${r['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (r['can_delete']) {
                                        reactiveContents.push(
                                        this.html(`scontent-22l31r1k11-${r['id']}`, "form", parentElement,
                                            { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/blast-tra-loi/${r['id']}`, factory: () => `/blast-tra-loi/${r['id']}`, stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-22l31r1k111-${r['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-22l31r1k112-${r['id']}`, "input", parentElement, __sc9),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-22l31r1k113-${r['id']}`, "button", parentElement,
                                                __sc10,
                                                (parentElement: any) => [
                                                this.text('Xóa')
                                                ]),
                                            this.text('\n'),
                                            this.text('                    ')
                                            ]),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('                ')
                                ]),
                            this.text('\n')
                        ], (r: any) => r['id'], true, "block-content-section-2-div-2-foreach-3", 1, ["csrfToken"])
                    }),
                    this.text('                '),
                    this.reactive(`scontent-22r4`, "if", parentReactive, parentElement, ["canReply"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (canReply) {
                            reactiveContents.push(
                            this.html(`scontent-22r4k11`, "form", parentElement,
                                { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "margin-top:10px;" }, "action": { type: 'binding', value: `/blast/${blast['id']}/tra-loi`, factory: () => `/blast/${blast['id']}/tra-loi`, stateKeys: ["blast"] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-22r4k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-22r4k112`, "div", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-22r4k1121`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "name": { type: 'static', value: "content" }, "rows": { type: 'static', value: "2" }, "maxlength": { type: 'static', value: "300" }, "required": { type: 'static', value: true }, "aria-label": { type: 'static', value: "Câu trả lời" }, "placeholder": { type: 'static', value: "Viết câu trả lời…" } }, content: { factory: () => '', stateKeys: [] } }),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-22r4k113`, "button", parentElement,
                                    __sc12,
                                    (parentElement: any) => [
                                    this.text('Trả lời')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.reactive(`scontent-22r5`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(authUser) === 0) {
                            reactiveContents.push(
                            this.html(`scontent-22r5k11`, "p", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-22r5k111`, "a", parentElement,
                                    __sc13,
                                    (parentElement: any) => [
                                    this.text('Đăng nhập để trả lời →')
                                    ])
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