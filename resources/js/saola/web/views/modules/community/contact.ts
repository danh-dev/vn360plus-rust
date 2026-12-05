import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.contact';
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
    formErrors?: string[];
    oldName?: string;
    oldEmail?: string;
    oldSubject?: string;
    oldMessage?: string;
    oldCategory?: string;
    categories?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], oldName = '', oldEmail = '', oldSubject = '', oldMessage = '', oldCategory = '', categories = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; oldName?: string; oldEmail?: string; oldSubject?: string; oldMessage?: string; oldCategory?: string; categories?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('oldName', oldName);
        __STATE__.__.register('oldEmail', oldEmail);
        __STATE__.__.register('oldSubject', oldSubject);
        __STATE__.__.register('oldMessage', oldMessage);
        __STATE__.__.register('oldCategory', oldCategory);
        __STATE__.__.register('categories', categories);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.oldName = (__next: any) => { oldName = __next; updateStateByKey('oldName', __next); };
        __UPDATE_DATA_TRAIT__.oldEmail = (__next: any) => { oldEmail = __next; updateStateByKey('oldEmail', __next); };
        __UPDATE_DATA_TRAIT__.oldSubject = (__next: any) => { oldSubject = __next; updateStateByKey('oldSubject', __next); };
        __UPDATE_DATA_TRAIT__.oldMessage = (__next: any) => { oldMessage = __next; updateStateByKey('oldMessage', __next); };
        __UPDATE_DATA_TRAIT__.oldCategory = (__next: any) => { oldCategory = __next; updateStateByKey('oldCategory', __next); };
        __UPDATE_DATA_TRAIT__.categories = (__next: any) => { categories = __next; updateStateByKey('categories', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "oldName", "oldEmail", "oldSubject", "oldMessage", "oldCategory", "categories"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Góp ý & liên hệ — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Gửi góp ý, đề xuất hoặc báo lỗi để cùng làm VN 360plus tốt hơn.');
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-downloads" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-legal" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc6 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/lien-he" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc8 = { attrs: { "for": { type: 'static', value: "fb-name" } } };
            const __sc9 = { attrs: { "for": { type: 'static', value: "fb-email" } } };
            const __sc10 = { attrs: { "for": { type: 'static', value: "fb-category" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "fb-category" }, "name": { type: 'static', value: "category" } } };
            const __sc12 = { attrs: { "for": { type: 'static', value: "fb-subject" } } };
            const __sc13 = { attrs: { "for": { type: 'static', value: "fb-message" } } };
            const __sc14 = { attrs: { "style": { type: 'static', value: "position:absolute;left:-9999px" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc15 = { attrs: { "for": { type: 'static', value: "fb-website" } } };
            const __sc16 = { attrs: { "id": { type: 'static', value: "fb-website" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "website" }, "tabindex": { type: 'static', value: "-1" }, "autocomplete": { type: 'static', value: "off" } } };
            const __sc17 = { classes: [{ type: 'static', value: "y360-auth-actions" }] };
            const __sc18 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "section", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-111`, "div", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.html(`scontent-1111`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Góp ý & liên hệ')
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-112`, "div", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1121`, "p", parentElement, {}, (parentElement: any) => [
                            this.text('Bạn có ý kiến, đề xuất tính năng, gặp lỗi hoặc cần liên hệ? Cứ viết ở đây, chúng tôi đọc tất cả.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-112r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(formErrors) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-112r1k11`, "div", parentElement,
                                    __sc5,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-112r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-112r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-112r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                            ]),
                                            this.text('\n')
                                        ], undefined, true, "block-content-div-1-section-1-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.html(`scontent-1122`, "form", parentElement,
                            __sc6,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-11221`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1122r1`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(authUser) === 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1122r1k11`, "div", parentElement,
                                        __sc7,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1122r1k111`, "label", parentElement,
                                            __sc8,
                                            (parentElement: any) => [
                                            this.text('Tên của bạn')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1122r1k112`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "fb-name" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "name" }, "maxlength": { type: 'static', value: "100" }, "required": { type: 'static', value: true }, "autocomplete": { type: 'static', value: "name" }, "value": { type: 'binding', value: oldName, factory: () => oldName, stateKeys: ["oldName"] } } }),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1122r2`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(authUser) === 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1122r2k11`, "div", parentElement,
                                        __sc7,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1122r2k111`, "label", parentElement,
                                            __sc9,
                                            (parentElement: any) => [
                                            this.text('Email (để chúng tôi phản hồi)')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1122r2k112`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "fb-email" }, "type": { type: 'static', value: "email" }, "name": { type: 'static', value: "email" }, "maxlength": { type: 'static', value: "254" }, "required": { type: 'static', value: true }, "autocomplete": { type: 'static', value: "email" }, "value": { type: 'binding', value: oldEmail, factory: () => oldEmail, stateKeys: ["oldEmail"] } } }),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.html(`scontent-11222`, "div", parentElement,
                                __sc7,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-112221`, "label", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('Loại')
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-112222`, "select", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.reactive(`scontent-112222l1`, "foreach", parentReactive, parentElement, ["categories"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(categories, (c: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-112222l11-${__loopIdentity}`, "option", parentElement,
                                                { attrs: { "value": { type: 'binding', value: c['value'], factory: () => c['value'], stateKeys: [] }, "selected": { type: 'binding', value: oldCategory === c['value'], factory: () => oldCategory === c['value'], stateKeys: ["oldCategory"] } } },
                                                (parentElement: any) => [
                                                this.output(`scontent-112222l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => c['label'])
                                                ]),
                                            this.text('\n')
                                        ], undefined, true, "block-content-div-1-section-1-div-2-form-2-div-2-select-2-foreach-1", 1, ["oldCategory"])
                                    }),
                                    this.text('                            ')
                                    ]),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-11223`, "div", parentElement,
                                __sc7,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-112231`, "label", parentElement,
                                    __sc12,
                                    (parentElement: any) => [
                                    this.text('Tiêu đề')
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-112232`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "fb-subject" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "subject" }, "maxlength": { type: 'static', value: "160" }, "required": { type: 'static', value: true }, "value": { type: 'binding', value: oldSubject, factory: () => oldSubject, stateKeys: ["oldSubject"] } } }),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-11224`, "div", parentElement,
                                __sc7,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-112241`, "label", parentElement,
                                    __sc13,
                                    (parentElement: any) => [
                                    this.text('Nội dung')
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-112242`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "fb-message" }, "name": { type: 'static', value: "message" }, "rows": { type: 'static', value: "7" }, "maxlength": { type: 'static', value: "4000" }, "required": { type: 'static', value: true } }, content: { factory: () => String(oldMessage ?? ''), stateKeys: ["oldMessage"] } }),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-11225`, "div", parentElement,
                                __sc14,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-112251`, "label", parentElement,
                                    __sc15,
                                    (parentElement: any) => [
                                    this.text('Để trống')
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-112252`, "input", parentElement, __sc16),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-11226`, "div", parentElement,
                                __sc17,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-112261`, "button", parentElement,
                                    __sc18,
                                    (parentElement: any) => [
                                    this.text('Gửi góp ý')
                                    ]),
                                this.text('\n'),
                                this.text('                        ')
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