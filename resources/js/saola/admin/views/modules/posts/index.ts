import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.modules.posts.index';
const __VIEW_NAMESPACE__ = 'admin.modules.posts.';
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
    adminNav?: Record<string, any>[];
    q?: string;
    visibility?: string;
    trash?: boolean;
    posts?: Record<string, any>[];
    pager?: Record<string, any>;
    sortLinks?: Record<string, any>;
    canDelete?: boolean;
    canRestore?: boolean;
    canUpdate?: boolean;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], adminNav = [], q = '', visibility = '', trash = false, posts = [], pager = {}, sortLinks = {}, canDelete = false, canRestore = false, canUpdate = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; adminNav?: Record<string, any>[]; q?: string; visibility?: string; trash?: boolean; posts?: Record<string, any>[]; pager?: Record<string, any>; sortLinks?: Record<string, any>; canDelete?: boolean; canRestore?: boolean; canUpdate?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('adminNav', adminNav);
        __STATE__.__.register('q', q);
        __STATE__.__.register('visibility', visibility);
        __STATE__.__.register('trash', trash);
        __STATE__.__.register('posts', posts);
        __STATE__.__.register('pager', pager);
        __STATE__.__.register('sortLinks', sortLinks);
        __STATE__.__.register('canDelete', canDelete);
        __STATE__.__.register('canRestore', canRestore);
        __STATE__.__.register('canUpdate', canUpdate);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.adminNav = (__next: any) => { adminNav = __next; updateStateByKey('adminNav', __next); };
        __UPDATE_DATA_TRAIT__.q = (__next: any) => { q = __next; updateStateByKey('q', __next); };
        __UPDATE_DATA_TRAIT__.visibility = (__next: any) => { visibility = __next; updateStateByKey('visibility', __next); };
        __UPDATE_DATA_TRAIT__.trash = (__next: any) => { trash = __next; updateStateByKey('trash', __next); };
        __UPDATE_DATA_TRAIT__.posts = (__next: any) => { posts = __next; updateStateByKey('posts', __next); };
        __UPDATE_DATA_TRAIT__.pager = (__next: any) => { pager = __next; updateStateByKey('pager', __next); };
        __UPDATE_DATA_TRAIT__.sortLinks = (__next: any) => { sortLinks = __next; updateStateByKey('sortLinks', __next); };
        __UPDATE_DATA_TRAIT__.canDelete = (__next: any) => { canDelete = __next; updateStateByKey('canDelete', __next); };
        __UPDATE_DATA_TRAIT__.canRestore = (__next: any) => { canRestore = __next; updateStateByKey('canRestore', __next); };
        __UPDATE_DATA_TRAIT__.canUpdate = (__next: any) => { canUpdate = __next; updateStateByKey('canUpdate', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "adminNav", "q", "visibility", "trash", "posts", "pager", "sortLinks", "canDelete", "canRestore", "canUpdate"];



        this.__ctrl__.setUserDefinedConfig({

        });

        this.__ctrl__.setup({
            superView: `${__layout__+"shell"}`,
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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Bài viết — Quản trị');
            this.superViewPath = `${__layout__+"shell"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "formErrors": formErrors, "adminNav": adminNav});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "adm-filter" }], attrs: { "method": { type: 'static', value: "get" }, "action": { type: 'static', value: "/admin/posts" } } };
            const __sc2 = { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "visibility" }, "aria-label": { type: 'static', value: "Quyền xem" } } };
            const __sc3 = { attrs: { "value": { type: 'static', value: "" } } };
            const __sc4 = { classes: [{ type: 'static', value: "adm-check" }] };
            const __sc5 = { classes: [{ type: 'static', value: "adm-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc6 = { classes: [{ type: 'static', value: "adm-table" }] };
            const __sc7 = { classes: [{ type: 'static', value: "adm-badge" }] };
            const __sc8 = { classes: [{ type: 'static', value: "adm-actions" }] };
            const __sc9 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc10 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc11 = { classes: [{ type: 'static', value: "adm-btn" }, { type: 'static', value: "adm-danger" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc12 = { attrs: { "colspan": { type: 'static', value: "6" } } };
            const __sc13 = { classes: [{ type: 'static', value: "adm-pager" }], attrs: { "aria-label": { type: 'static', value: "Phân trang" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "h1", parentElement, {}, (parentElement: any) => [
                this.text('Bài viết '),
                this.output(`scontent-1o1`, parentElement, true, ["trash"], (parentElement: any) => trash ? '(thùng rác)' : '')
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "form", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-21`, "input", parentElement, { classes: [{ type: 'static', value: "adm-input" }], attrs: { "type": { type: 'static', value: "search" }, "name": { type: 'static', value: "q" }, "placeholder": { type: 'static', value: "Tìm tiêu đề" }, "aria-label": { type: 'static', value: "Tìm bài viết" }, "value": { type: 'binding', value: q, factory: () => q, stateKeys: ["q"] } } }),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-22`, "select", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-221`, "option", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('Mọi quyền xem')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-222`, "option", parentElement,
                        { attrs: { "value": { type: 'static', value: "public" } }, props: { "selected": { type: 'binding', factory: () => visibility === 'public', stateKeys: ["visibility"] } } },
                        (parentElement: any) => [
                        this.text('Công khai')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-223`, "option", parentElement,
                        { attrs: { "value": { type: 'static', value: "friends" } }, props: { "selected": { type: 'binding', factory: () => visibility === 'friends', stateKeys: ["visibility"] } } },
                        (parentElement: any) => [
                        this.text('Bạn bè')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-224`, "option", parentElement,
                        { attrs: { "value": { type: 'static', value: "family" } }, props: { "selected": { type: 'binding', factory: () => visibility === 'family', stateKeys: ["visibility"] } } },
                        (parentElement: any) => [
                        this.text('Gia đình')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-225`, "option", parentElement,
                        { attrs: { "value": { type: 'static', value: "close" } }, props: { "selected": { type: 'binding', factory: () => visibility === 'close', stateKeys: ["visibility"] } } },
                        (parentElement: any) => [
                        this.text('Bạn thân')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-226`, "option", parentElement,
                        { attrs: { "value": { type: 'static', value: "private" } }, props: { "selected": { type: 'binding', factory: () => visibility === 'private', stateKeys: ["visibility"] } } },
                        (parentElement: any) => [
                        this.text('Riêng tư')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-23`, "label", parentElement,
                    __sc4,
                    (parentElement: any) => [
                    this.html(`scontent-231`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "trash" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => trash, stateKeys: ["trash"] } } }),
                    this.text(' Thùng rác')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-24`, "button", parentElement,
                    __sc5,
                    (parentElement: any) => [
                    this.text('Lọc')
                    ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-3`, "table", parentElement,
                __sc6,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-31`, "thead", parentElement, {}, (parentElement: any) => [
                    this.html(`scontent-311`, "tr", parentElement, {}, (parentElement: any) => [
                        this.html(`scontent-3111`, "th", parentElement, {}, (parentElement: any) => [
                            this.html(`scontent-31111`, "a", parentElement,
                                { attrs: { "href": { type: 'binding', value: sortLinks['title']['url'], factory: () => sortLinks['title']['url'], stateKeys: ["sortLinks"] } } },
                                (parentElement: any) => [
                                this.text('Tiêu đề'),
                                this.output(`scontent-31111o1`, parentElement, true, ["sortLinks"], (parentElement: any) => sortLinks['title']['active'] ? (sortLinks['title']['asc'] ? ' ▲' : ' ▼') : '')
                                ])
                        ]),
                        this.html(`scontent-3112`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Tác giả')
                        ]),
                        this.html(`scontent-3113`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Quyền xem')
                        ]),
                        this.html(`scontent-3114`, "th", parentElement, {}, (parentElement: any) => [
                            this.html(`scontent-31141`, "a", parentElement,
                                { attrs: { "href": { type: 'binding', value: sortLinks['views']['url'], factory: () => sortLinks['views']['url'], stateKeys: ["sortLinks"] } } },
                                (parentElement: any) => [
                                this.text('Xem'),
                                this.output(`scontent-31141o1`, parentElement, true, ["sortLinks"], (parentElement: any) => sortLinks['views']['active'] ? (sortLinks['views']['asc'] ? ' ▲' : ' ▼') : '')
                                ])
                        ]),
                        this.html(`scontent-3115`, "th", parentElement, {}, (parentElement: any) => [
                            this.html(`scontent-31151`, "a", parentElement,
                                { attrs: { "href": { type: 'binding', value: sortLinks['published']['url'], factory: () => sortLinks['published']['url'], stateKeys: ["sortLinks"] } } },
                                (parentElement: any) => [
                                this.text('Đăng'),
                                this.output(`scontent-31151o1`, parentElement, true, ["sortLinks"], (parentElement: any) => sortLinks['published']['active'] ? (sortLinks['published']['asc'] ? ' ▲' : ' ▼') : '')
                                ])
                        ]),
                        this.html(`scontent-3116`, "th", parentElement, {})
                    ])
                ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "tbody", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-32l1`, "foreach", parentReactive, parentElement, ["posts"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(posts, (p: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-32l11-${p['id']}`, "tr", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32l111-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-32l1111-${p['id']}`, "a", parentElement,
                                        { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: p['url'], factory: () => p['url'], stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.output(`scontent-32l1111o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['title'])
                                        ]),
                                    this.text(' '),
                                    this.text('\n'),
                                    this.reactive(`scontent-32l111r1-${p['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (p['highlighted']) {
                                            reactiveContents.push(
                                            this.html(`scontent-32l111r1k11-${p['id']}`, "span", parentElement,
                                                __sc7,
                                                (parentElement: any) => [
                                                this.text('Nổi bật')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    })
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32l112-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l112o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['author'])
                                ]),
                                this.html(`scontent-32l113-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l113o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['visibility'])
                                ]),
                                this.html(`scontent-32l114-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l114o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['views'])
                                ]),
                                this.html(`scontent-32l115-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l115o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['published'])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32l116-${p['id']}`, "td", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-32l116r1-${p['id']}`, "if", parentReactive, parentElement, ["canUpdate"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (canUpdate && !p['trashed']) {
                                            reactiveContents.push(
                                            this.html(`scontent-32l116r1k11-${p['id']}`, "form", parentElement,
                                                { classes: [{ type: 'static', value: "adm-inline" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/admin/posts/${p['id']}/noi-bat`, factory: () => `/admin/posts/${p['id']}/noi-bat`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r1k111-${p['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.html(`scontent-32l116r1k112-${p['id']}`, "input", parentElement, __sc9),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r1k113-${p['id']}`, "button", parentElement,
                                                    __sc5,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-32l116r1k113o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['highlighted'] ? 'Bỏ nổi bật' : 'Nổi bật')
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
                                    this.reactive(`scontent-32l116r2-${p['id']}`, "if", parentReactive, parentElement, ["canDelete"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (canDelete && !p['trashed']) {
                                            reactiveContents.push(
                                            this.html(`scontent-32l116r2k11-${p['id']}`, "form", parentElement,
                                                { classes: [{ type: 'static', value: "adm-inline" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/admin/posts/${p['id']}`, factory: () => `/admin/posts/${p['id']}`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r2k111-${p['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.html(`scontent-32l116r2k112-${p['id']}`, "input", parentElement, __sc10),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r2k113-${p['id']}`, "button", parentElement,
                                                    __sc11,
                                                    (parentElement: any) => [
                                                    this.text('Xóa')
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
                                    this.reactive(`scontent-32l116r3-${p['id']}`, "if", parentReactive, parentElement, ["canRestore"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (canRestore && p['trashed']) {
                                            reactiveContents.push(
                                            this.html(`scontent-32l116r3k11-${p['id']}`, "form", parentElement,
                                                { classes: [{ type: 'static', value: "adm-inline" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/admin/posts/${p['id']}/khoi-phuc`, factory: () => `/admin/posts/${p['id']}/khoi-phuc`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r3k111-${p['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.html(`scontent-32l116r3k112-${p['id']}`, "input", parentElement, __sc9),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r3k113-${p['id']}`, "button", parentElement,
                                                    __sc5,
                                                    (parentElement: any) => [
                                                    this.text('Khôi phục')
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
                                this.text('                ')
                            ]),
                            this.text('\n')
                        ], (p: any) => p['id'], true, "block-content-table-3-tbody-2-foreach-1", 1, ["canDelete", "canRestore", "canUpdate", "csrfToken"])
                    }),
                    this.text('                '),
                    this.reactive(`scontent-32r2`, "if", parentReactive, parentElement, ["posts"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(posts) === 0) {
                            reactiveContents.push(
                            this.html(`scontent-32r2k11`, "tr", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-32r2k111`, "td", parentElement,
                                    __sc12,
                                    (parentElement: any) => [
                                    this.text('Không có bài viết nào.')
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
            this.text('        '),
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["pager"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (pager['last'] > 1) {
                    reactiveContents.push(
                    this.html(`scontent-r1k11`, "nav", parentElement,
                        __sc13,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`scontent-r1k11r1`, "if", parentReactive, parentElement, ["pager"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (pager['prev_url'] !== '') {
                                reactiveContents.push(
                                this.html(`scontent-r1k11r1k11`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: pager['prev_url'], factory: () => pager['prev_url'], stateKeys: ["pager"] } } },
                                    (parentElement: any) => [
                                    this.text('‹ Trước')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            '),
                        this.html(`scontent-r1k111`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Trang '),
                            this.output(`scontent-r1k111o1`, parentElement, true, ["pager"], (parentElement: any) => pager['page']),
                            this.text(' / '),
                            this.output(`scontent-r1k111o2`, parentElement, true, ["pager"], (parentElement: any) => pager['last']),
                            this.text(' ('),
                            this.output(`scontent-r1k111o3`, parentElement, true, ["pager"], (parentElement: any) => pager['total']),
                            this.text(')')
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`scontent-r1k11r2`, "if", parentReactive, parentElement, ["pager"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (pager['next_url'] !== '') {
                                reactiveContents.push(
                                this.html(`scontent-r1k11r2k11`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: pager['next_url'], factory: () => pager['next_url'], stateKeys: ["pager"] } } },
                                    (parentElement: any) => [
                                    this.text('Sau ›')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
                        ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            }),
            this.text('    ')
            ]);
            this.superViewPath = `${__layout__+"shell"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "formErrors": formErrors, "adminNav": adminNav});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;