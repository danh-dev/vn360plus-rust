import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.modules.community.index';
const __VIEW_NAMESPACE__ = 'admin.modules.community.';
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
    picks?: Record<string, any>[];
    canCreate?: boolean;
    canDelete?: boolean;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], adminNav = [], picks = [], canCreate = false, canDelete = false, canUpdate = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; adminNav?: Record<string, any>[]; picks?: Record<string, any>[]; canCreate?: boolean; canDelete?: boolean; canUpdate?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('adminNav', adminNav);
        __STATE__.__.register('picks', picks);
        __STATE__.__.register('canCreate', canCreate);
        __STATE__.__.register('canDelete', canDelete);
        __STATE__.__.register('canUpdate', canUpdate);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.adminNav = (__next: any) => { adminNav = __next; updateStateByKey('adminNav', __next); };
        __UPDATE_DATA_TRAIT__.picks = (__next: any) => { picks = __next; updateStateByKey('picks', __next); };
        __UPDATE_DATA_TRAIT__.canCreate = (__next: any) => { canCreate = __next; updateStateByKey('canCreate', __next); };
        __UPDATE_DATA_TRAIT__.canDelete = (__next: any) => { canDelete = __next; updateStateByKey('canDelete', __next); };
        __UPDATE_DATA_TRAIT__.canUpdate = (__next: any) => { canUpdate = __next; updateStateByKey('canUpdate', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "adminNav", "picks", "canCreate", "canDelete", "canUpdate"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Cộng đồng — Quản trị');
            this.superViewPath = `${__layout__+"shell"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "formErrors": formErrors, "adminNav": adminNav});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "adm-table" }] };
            const __sc2 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc3 = { classes: [{ type: 'static', value: "adm-btn" }, { type: 'static', value: "adm-danger" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc4 = { attrs: { "colspan": { type: 'static', value: "6" } } };
            const __sc5 = { classes: [{ type: 'static', value: "adm-card" }, { type: 'static', value: "adm-form" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/admin/community" } } };
            const __sc6 = { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "kind" } } };
            const __sc7 = { attrs: { "value": { type: 'static', value: "notice" } } };
            const __sc8 = { attrs: { "value": { type: 'static', value: "featured" } } };
            const __sc9 = { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "username" }, "maxlength": { type: 'static', value: "30" } } };
            const __sc10 = { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "title" }, "maxlength": { type: 'static', value: "160" } } };
            const __sc11 = { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "url" }, "maxlength": { type: 'static', value: "500" } } };
            const __sc12 = { classes: [{ type: 'static', value: "adm-btn" }, { type: 'static', value: "adm-primary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "h1", parentElement, {}, (parentElement: any) => [
                this.text('Cộng đồng')
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "p", parentElement, {}, (parentElement: any) => [
                this.text('Blogger nổi bật và thông báo biên tập hiện ở trang chủ và trang Cộng đồng.')
            ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-3`, "table", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-31`, "thead", parentElement, {}, (parentElement: any) => [
                    this.html(`scontent-311`, "tr", parentElement, {}, (parentElement: any) => [
                        this.html(`scontent-3111`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Loại')
                        ]),
                        this.html(`scontent-3112`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Thành viên')
                        ]),
                        this.html(`scontent-3113`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Tiêu đề')
                        ]),
                        this.html(`scontent-3114`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Nội dung')
                        ]),
                        this.html(`scontent-3115`, "th", parentElement, {}, (parentElement: any) => [
                            this.text('Liên kết')
                        ]),
                        this.html(`scontent-3116`, "th", parentElement, {})
                    ])
                ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-32`, "tbody", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-32l1`, "foreach", parentReactive, parentElement, ["picks"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(picks, (p: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-32l11-${p['id']}`, "tr", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32l111-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l111o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['kind'])
                                ]),
                                this.html(`scontent-32l112-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l112o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['user'])
                                ]),
                                this.html(`scontent-32l113-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l113o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['title'])
                                ]),
                                this.html(`scontent-32l114-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l114o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['body'])
                                ]),
                                this.html(`scontent-32l115-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.output(`scontent-32l115o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['url'])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-32l116-${p['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-32l116r1-${p['id']}`, "if", parentReactive, parentElement, ["canUpdate"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (canUpdate) {
                                            reactiveContents.push(
                                            this.html(`scontent-32l116r1k11-${p['id']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "adm-btn" }], attrs: { "href": { type: 'binding', value: `/admin/community/${p['id']}/sua`, factory: () => `/admin/community/${p['id']}/sua`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('Sửa')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-32l116r2-${p['id']}`, "if", parentReactive, parentElement, ["canDelete"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (canDelete) {
                                            reactiveContents.push(
                                            this.html(`scontent-32l116r2k11-${p['id']}`, "form", parentElement,
                                                { classes: [{ type: 'static', value: "adm-inline" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/admin/community/${p['id']}`, factory: () => `/admin/community/${p['id']}`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r2k111-${p['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.html(`scontent-32l116r2k112-${p['id']}`, "input", parentElement, __sc2),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-32l116r2k113-${p['id']}`, "button", parentElement,
                                                    __sc3,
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
                                    this.text('                    ')
                                ]),
                                this.text('\n'),
                                this.text('                ')
                            ]),
                            this.text('\n')
                        ], (p: any) => p['id'], true, "block-content-table-3-tbody-2-foreach-1", 1, ["canDelete", "canUpdate", "csrfToken"])
                    }),
                    this.text('                '),
                    this.reactive(`scontent-32r2`, "if", parentReactive, parentElement, ["picks"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(picks) === 0) {
                            reactiveContents.push(
                            this.html(`scontent-32r2k11`, "tr", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-32r2k111`, "td", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('Chưa có mục nào.')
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
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["canCreate"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (canCreate) {
                    reactiveContents.push(
                    this.html(`scontent-r1k11`, "form", parentElement,
                        __sc5,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k112`, "h2", parentElement, {}, (parentElement: any) => [
                            this.text('Thêm mục')
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k113`, "label", parentElement, {}, (parentElement: any) => [
                            this.text('Loại'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r1k1131`, "select", parentElement,
                                __sc6,
                                (parentElement: any) => [
                                this.html(`scontent-r1k11311`, "option", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text('Thông báo biên tập')
                                    ]),
                                this.html(`scontent-r1k11312`, "option", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.text('Blogger nổi bật')
                                    ])
                                ]),
                            this.text('\n'),
                            this.text('            ')
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k114`, "label", parentElement, {}, (parentElement: any) => [
                            this.text('Tài khoản (bắt buộc với blogger nổi bật)'),
                            this.html(`scontent-r1k1141`, "input", parentElement, __sc9)
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k115`, "label", parentElement, {}, (parentElement: any) => [
                            this.text('Tiêu đề (bắt buộc với thông báo)'),
                            this.html(`scontent-r1k1151`, "input", parentElement, __sc10)
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k116`, "label", parentElement, {}, (parentElement: any) => [
                            this.text('Nội dung'),
                            this.html(`scontent-r1k1161`, "textarea", parentElement, { classes: [{ type: 'static', value: "adm-input" }], attrs: { "name": { type: 'static', value: "body" }, "rows": { type: 'static', value: "3" }, "maxlength": { type: 'static', value: "600" } }, content: { factory: () => '', stateKeys: [] } })
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k117`, "label", parentElement, {}, (parentElement: any) => [
                            this.text('Liên kết (đường dẫn nội bộ hoặc https)'),
                            this.html(`scontent-r1k1171`, "input", parentElement, __sc11)
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k118`, "div", parentElement, {}, (parentElement: any) => [
                            this.html(`scontent-r1k1181`, "button", parentElement,
                                __sc12,
                                (parentElement: any) => [
                                this.text('Thêm')
                                ])
                        ]),
                        this.text('\n'),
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