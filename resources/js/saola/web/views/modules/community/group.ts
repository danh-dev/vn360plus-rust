import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.group';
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
    formErrors?: string[];
    group?: Record<string, any>;
    topics?: Record<string, any>[];
    isMember?: boolean;
    isOwner?: boolean;
    canDeleteGroup?: boolean;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], group = {}, topics = [], isMember = false, isOwner = false, canDeleteGroup = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; group?: Record<string, any>; topics?: Record<string, any>[]; isMember?: boolean; isOwner?: boolean; canDeleteGroup?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('group', group);
        __STATE__.__.register('topics', topics);
        __STATE__.__.register('isMember', isMember);
        __STATE__.__.register('isOwner', isOwner);
        __STATE__.__.register('canDeleteGroup', canDeleteGroup);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.group = (__next: any) => { group = __next; updateStateByKey('group', __next); };
        __UPDATE_DATA_TRAIT__.topics = (__next: any) => { topics = __next; updateStateByKey('topics', __next); };
        __UPDATE_DATA_TRAIT__.isMember = (__next: any) => { isMember = __next; updateStateByKey('isMember', __next); };
        __UPDATE_DATA_TRAIT__.isOwner = (__next: any) => { isOwner = __next; updateStateByKey('isOwner', __next); };
        __UPDATE_DATA_TRAIT__.canDeleteGroup = (__next: any) => { canDeleteGroup = __next; updateStateByKey('canDeleteGroup', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "group", "topics", "isMember", "isOwner", "canDeleteGroup"];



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
            const __sc8 = { classes: [{ type: 'static', value: "y360-inline-form" }] };
            const __sc9 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc10 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc12 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-danger" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc15 = { attrs: { "for": { type: 'static', value: "topic-title" } } };
            const __sc16 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "topic-title" }, "name": { type: 'static', value: "title" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "160" } } };
            const __sc17 = { attrs: { "for": { type: 'static', value: "topic-body" } } };
            const __sc18 = { attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["group"] }, () => group['name'] + ' — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'reactive', contentType: 'text', stateKeys: ["group"] }, () => group['description'] !== '' ? group['description'] : __site['seo']['meta_description']);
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
            this.html(`scontent-2`, "section", parentElement,
                __sc5,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-21`, "div", parentElement,
                    __sc6,
                    (parentElement: any) => [
                    this.html(`scontent-211`, "span", parentElement, {}, (parentElement: any) => [
                        this.output(`scontent-211o1`, parentElement, true, ["group"], (parentElement: any) => group['name'])
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-22`, "div", parentElement,
                    __sc7,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-22r1`, "if", parentReactive, parentElement, ["group"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (group['description'] !== '') {
                            reactiveContents.push(
                            this.html(`scontent-22r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                this.output(`scontent-22r1k11o1`, parentElement, true, ["group"], (parentElement: any) => group['description'])
                            ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.html(`scontent-221`, "p", parentElement, {}, (parentElement: any) => [
                        this.html(`scontent-2211`, "small", parentElement, {}, (parentElement: any) => [
                            this.output(`scontent-2211o1`, parentElement, true, ["group"], (parentElement: any) => group['members']),
                            this.text(' thành viên · Chủ nhóm: '),
                            this.html(`scontent-22111`, "a", parentElement,
                                { attrs: { "href": { type: 'binding', value: group['owner_url'], factory: () => group['owner_url'], stateKeys: ["group"] } } },
                                (parentElement: any) => [
                                this.output(`scontent-22111o1`, parentElement, true, ["group"], (parentElement: any) => group['owner_name'])
                                ])
                        ])
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-222`, "div", parentElement,
                        __sc8,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-222r1`, "if", parentReactive, parentElement, ["authUser", "isMember"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(authUser) > 0 && !isMember) {
                                reactiveContents.push(
                                this.html(`scontent-222r1k11`, "form", parentElement,
                                    { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/nhom/${group['slug']}/tham-gia`, factory: () => `/nhom/${group['slug']}/tham-gia`, stateKeys: ["group"] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-222r1k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-222r1k112`, "button", parentElement,
                                        __sc9,
                                        (parentElement: any) => [
                                        this.text('Vào nhóm')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-222r2`, "if", parentReactive, parentElement, ["isMember", "isOwner"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (isMember && !isOwner) {
                                reactiveContents.push(
                                this.html(`scontent-222r2k11`, "form", parentElement,
                                    { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/nhom/${group['slug']}/tham-gia`, factory: () => `/nhom/${group['slug']}/tham-gia`, stateKeys: ["group"] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-222r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-222r2k112`, "input", parentElement, __sc10),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-222r2k113`, "button", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.text('Rời nhóm')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-222r3`, "if", parentReactive, parentElement, ["canDeleteGroup"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (canDeleteGroup) {
                                reactiveContents.push(
                                this.html(`scontent-222r3k11`, "details", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-222r3k111`, "summary", parentElement, {}, (parentElement: any) => [
                                        this.text('Giải tán nhóm')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-222r3k112`, "form", parentElement,
                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/nhom/${group['slug']}`, factory: () => `/nhom/${group['slug']}`, stateKeys: ["group"] } } },
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-222r3k1121`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-222r3k1122`, "input", parentElement, __sc10),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-222r3k1123`, "p", parentElement, {}, (parentElement: any) => [
                                            this.text('Mọi chủ đề và trả lời sẽ bị xóa hẳn.')
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-222r3k1124`, "button", parentElement,
                                            __sc12,
                                            (parentElement: any) => [
                                            this.text('Xác nhận giải tán')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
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
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('        ')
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
                        this.text('Chủ đề ('),
                        this.output(`scontent-311o1`, parentElement, true, ["topics"], (parentElement: any) => App.Helper.count(topics)),
                        this.text(')')
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "div", parentElement,
                    __sc7,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-32r1`, "if", parentReactive, parentElement, ["topics"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(topics) === 0) {
                            reactiveContents.push(
                            this.html(`scontent-32r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                this.text('Chưa có chủ đề nào.')
                            ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.reactive(`scontent-32l2`, "foreach", parentReactive, parentElement, ["topics"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(topics, (t: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-32l21-${t['id']}`, "a", parentElement,
                                { classes: [{ type: 'static', value: "y360-activity" }], attrs: { "href": { type: 'binding', value: t['url'], factory: () => t['url'], stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32l211-${t['id']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: t['avatar'], factory: () => t['avatar'], stateKeys: [] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32l212-${t['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-32l2121-${t['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-32l2121o1-${t['id']}`, parentElement, true, [], (parentElement: any) => t['title'])
                                    ]),
                                    this.html(`scontent-32l2122-${t['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-32l2122o1-${t['id']}`, parentElement, true, [], (parentElement: any) => t['author']),
                                        this.text(' · '),
                                        this.output(`scontent-32l2122o2-${t['id']}`, parentElement, true, [], (parentElement: any) => t['replies']),
                                        this.text(' trả lời · '),
                                        this.output(`scontent-32l2122o3-${t['id']}`, parentElement, true, [], (parentElement: any) => t['time_label'])
                                    ])
                                ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n')
                        ], (t: any) => t['id'], true, "block-content-section-3-div-2-foreach-2", 1, [])
                    }),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["isMember"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (isMember) {
                    reactiveContents.push(
                    this.html(`scontent-r1k11`, "section", parentElement,
                        __sc5,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k111`, "div", parentElement,
                            __sc6,
                            (parentElement: any) => [
                            this.html(`scontent-r1k1111`, "span", parentElement, {}, (parentElement: any) => [
                                this.text('Đăng chủ đề mới')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k112`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-r1k112r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(formErrors) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-r1k112r1k11`, "div", parentElement,
                                        __sc13,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`scontent-r1k112r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-r1k112r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-r1k112r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                                ]),
                                                this.text('\n')
                                            ], undefined, true, "block-content-rc-if-1-case_1-section-1-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                '),
                            this.html(`scontent-r1k1121`, "form", parentElement,
                                { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/nhom/${group['slug']}/chu-de`, factory: () => `/nhom/${group['slug']}/chu-de`, stateKeys: ["group"] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11212`, "div", parentElement,
                                    __sc14,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k112121`, "label", parentElement,
                                        __sc15,
                                        (parentElement: any) => [
                                        this.text('Tiêu đề')
                                        ]),
                                    this.html(`scontent-r1k112122`, "input", parentElement, __sc16)
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11213`, "div", parentElement,
                                    __sc14,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k112131`, "label", parentElement,
                                        __sc17,
                                        (parentElement: any) => [
                                        this.text('Nội dung')
                                        ]),
                                    this.html(`scontent-r1k112132`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "id": { type: 'static', value: "topic-body" }, "name": { type: 'static', value: "content" }, "rows": { type: 'static', value: "5" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "5000" } }, content: { factory: () => '', stateKeys: [] } })
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11214`, "button", parentElement,
                                    __sc9,
                                    (parentElement: any) => [
                                    this.text('Đăng chủ đề')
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
                    this.text('\n')
                    );
                }
                return reactiveContents;
            }),
            this.text('        '),
            this.reactive(`scontent-r2`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (App.Helper.count(authUser) === 0) {
                    reactiveContents.push(
                    this.html(`scontent-r2k11`, "p", parentElement, {}, (parentElement: any) => [
                        this.html(`scontent-r2k111`, "a", parentElement,
                            __sc18,
                            (parentElement: any) => [
                            this.text('Đăng nhập để vào nhóm →')
                            ])
                    ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            }),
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