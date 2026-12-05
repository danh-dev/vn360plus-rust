import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.topic';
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
    group?: Record<string, any>;
    topic?: Record<string, any>;
    replies?: Record<string, any>[];
    isMember?: boolean;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], group = {}, topic = {}, replies = [], isMember = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; group?: Record<string, any>; topic?: Record<string, any>; replies?: Record<string, any>[]; isMember?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('group', group);
        __STATE__.__.register('topic', topic);
        __STATE__.__.register('replies', replies);
        __STATE__.__.register('isMember', isMember);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.group = (__next: any) => { group = __next; updateStateByKey('group', __next); };
        __UPDATE_DATA_TRAIT__.topic = (__next: any) => { topic = __next; updateStateByKey('topic', __next); };
        __UPDATE_DATA_TRAIT__.replies = (__next: any) => { replies = __next; updateStateByKey('replies', __next); };
        __UPDATE_DATA_TRAIT__.isMember = (__next: any) => { isMember = __next; updateStateByKey('isMember', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "group", "topic", "replies", "isMember"];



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
            const __sc1 = { classes: [{ type: 'static', value: "y360-subtabs" }], attrs: { "aria-label": { type: 'static', value: "Mục trong Cộng đồng" } } };
            const __sc2 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "href": { type: 'static', value: "/cong-dong" } } };
            const __sc3 = { classes: [{ type: 'static', value: "y360-tab-link" }, { type: 'static', value: "is-active" }], attrs: { "href": { type: 'static', value: "/nhom" } } };
            const __sc4 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "href": { type: 'static', value: "/danh-gia" } } };
            const __sc5 = { classes: [{ type: 'static', value: "y360-box" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-activity" }] };
            const __sc9 = { attrs: { "style": { type: 'static', value: "flex:1;" } } };
            const __sc10 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc12 = { attrs: { "style": { type: 'static', value: "white-space:pre-line;" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc14 = { attrs: { "style": { type: 'static', value: "flex:1;white-space:pre-line;" } } };
            const __sc15 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc16 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["topic"] }, () => topic['title'] + ' — ' + __site['general']['website_name']);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "nav", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "a", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('Blog')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "a", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('Nhóm')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-13`, "a", parentElement,
                    __sc4,
                    (parentElement: any) => [
                    this.text('Đánh giá')
                    ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "p", parentElement, {}, (parentElement: any) => [
                this.html(`scontent-21`, "a", parentElement,
                    { attrs: { "href": { type: 'binding', value: group['url'], factory: () => group['url'], stateKeys: ["group"] } } },
                    (parentElement: any) => [
                    this.text('‹ '),
                    this.output(`scontent-21o1`, parentElement, true, ["group"], (parentElement: any) => group['name'])
                    ])
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-3`, "section", parentElement,
                __sc5,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-31`, "div", parentElement,
                    __sc6,
                    (parentElement: any) => [
                    this.html(`scontent-311`, "span", parentElement, {}, (parentElement: any) => [
                        this.output(`scontent-311o1`, parentElement, true, ["topic"], (parentElement: any) => topic['title'])
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "div", parentElement,
                    __sc7,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-321`, "div", parentElement,
                        __sc8,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-3211`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: topic['author_url'], factory: () => topic['author_url'], stateKeys: ["topic"] } } },
                            (parentElement: any) => [
                            this.html(`scontent-32111`, "img", parentElement, { attrs: { "src": { type: 'binding', value: topic['avatar'], factory: () => topic['avatar'], stateKeys: ["topic"] }, "alt": { type: 'binding', value: topic['author'], factory: () => topic['author'], stateKeys: ["topic"] } } })
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-3212`, "span", parentElement,
                            __sc9,
                            (parentElement: any) => [
                            this.html(`scontent-32121`, "strong", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-321211`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: topic['author_url'], factory: () => topic['author_url'], stateKeys: ["topic"] } } },
                                    (parentElement: any) => [
                                    this.output(`scontent-321211o1`, parentElement, true, ["topic"], (parentElement: any) => topic['author'])
                                    ])
                            ]),
                            this.html(`scontent-32122`, "small", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-32122o1`, parentElement, true, ["topic"], (parentElement: any) => topic['time_label'])
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-321r1`, "if", parentReactive, parentElement, ["topic"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (topic['can_delete']) {
                                reactiveContents.push(
                                this.html(`scontent-321r1k11`, "form", parentElement,
                                    { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/nhom-chu-de/${topic['id']}`, factory: () => `/nhom-chu-de/${topic['id']}`, stateKeys: ["topic"] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-321r1k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-321r1k112`, "input", parentElement, __sc10),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-321r1k113`, "button", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.text('Xóa chủ đề')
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
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-322`, "p", parentElement,
                        __sc12,
                        (parentElement: any) => [
                        this.output(`scontent-322o1`, parentElement, false, ["topic"], (parentElement: any) => topic['body_html'])
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-4`, "section", parentElement,
                __sc5,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-41`, "div", parentElement,
                    __sc6,
                    (parentElement: any) => [
                    this.html(`scontent-411`, "span", parentElement, {}, (parentElement: any) => [
                        this.text('Trả lời ('),
                        this.output(`scontent-411o1`, parentElement, true, ["replies"], (parentElement: any) => App.Helper.count(replies)),
                        this.text(')')
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-42`, "div", parentElement,
                    __sc7,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-42r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(formErrors) > 0) {
                            reactiveContents.push(
                            this.html(`scontent-42r1k11`, "div", parentElement,
                                __sc13,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-42r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`scontent-42r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                            this.output(`scontent-42r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                        ]),
                                        this.text('\n')
                                    ], undefined, true, "block-content-section-4-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                }),
                                this.text('                ')
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.reactive(`scontent-42l2`, "foreach", parentReactive, parentElement, ["replies"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(replies, (r: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-42l21-${r['id']}`, "div", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-42l211-${r['id']}`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: r['author_url'], factory: () => r['author_url'], stateKeys: [] } } },
                                    (parentElement: any) => [
                                    this.html(`scontent-42l2111-${r['id']}`, "img", parentElement, { attrs: { "src": { type: 'binding', value: r['avatar'], factory: () => r['avatar'], stateKeys: [] }, "alt": { type: 'binding', value: r['author'], factory: () => r['author'], stateKeys: [] } } })
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-42l212-${r['id']}`, "span", parentElement,
                                    __sc14,
                                    (parentElement: any) => [
                                    this.html(`scontent-42l2121-${r['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-42l21211-${r['id']}`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: r['author_url'], factory: () => r['author_url'], stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.output(`scontent-42l21211o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['author'])
                                            ])
                                    ]),
                                    this.text(' '),
                                    this.html(`scontent-42l2122-${r['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-42l2122o1-${r['id']}`, parentElement, false, [], (parentElement: any) => r['content_html'])
                                    ]),
                                    this.html(`scontent-42l2123-${r['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-42l2123o1-${r['id']}`, parentElement, true, [], (parentElement: any) => r['time_label'])
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-42l21r1-${r['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (r['can_delete']) {
                                        reactiveContents.push(
                                        this.html(`scontent-42l21r1k11-${r['id']}`, "form", parentElement,
                                            { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/nhom-tra-loi/${r['id']}`, factory: () => `/nhom-tra-loi/${r['id']}`, stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-42l21r1k111-${r['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-42l21r1k112-${r['id']}`, "input", parentElement, __sc10),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-42l21r1k113-${r['id']}`, "button", parentElement,
                                                __sc11,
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
                        ], (r: any) => r['id'], true, "block-content-section-4-div-2-foreach-2", 1, ["csrfToken"])
                    }),
                    this.text('                '),
                    this.reactive(`scontent-42r3`, "if", parentReactive, parentElement, ["isMember"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (isMember) {
                            reactiveContents.push(
                            this.html(`scontent-42r3k11`, "form", parentElement,
                                { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "margin-top:10px;" }, "action": { type: 'binding', value: `/nhom/${group['slug']}/chu-de/${topic['id']}/tra-loi`, factory: () => `/nhom/${group['slug']}/chu-de/${topic['id']}/tra-loi`, stateKeys: ["group", "topic"] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-42r3k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-42r3k112`, "div", parentElement,
                                    __sc15,
                                    (parentElement: any) => [
                                    this.html(`scontent-42r3k1121`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "name": { type: 'static', value: "content" }, "rows": { type: 'static', value: "3" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "2000" }, "aria-label": { type: 'static', value: "Câu trả lời" }, "placeholder": { type: 'static', value: "Viết câu trả lời…" } }, content: { factory: () => '', stateKeys: [] } })
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-42r3k113`, "button", parentElement,
                                    __sc16,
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
                    this.reactive(`scontent-42r4`, "if", parentReactive, parentElement, ["isMember"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (!isMember) {
                            reactiveContents.push(
                            this.html(`scontent-42r4k11`, "p", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-42r4k111`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: group['url'], factory: () => group['url'], stateKeys: ["group"] } } },
                                    (parentElement: any) => [
                                    this.text('Vào nhóm để trả lời →')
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