import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.blog-portal.album-manage';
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
    albums?: Record<string, any>[];
    categories?: string[];
    albumUrl?: string;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], albums = [], categories = [], albumUrl = ''}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; albums?: Record<string, any>[]; categories?: string[]; albumUrl?: string } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('albums', albums);
        __STATE__.__.register('categories', categories);
        __STATE__.__.register('albumUrl', albumUrl);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.albums = (__next: any) => { albums = __next; updateStateByKey('albums', __next); };
        __UPDATE_DATA_TRAIT__.categories = (__next: any) => { categories = __next; updateStateByKey('categories', __next); };
        __UPDATE_DATA_TRAIT__.albumUrl = (__next: any) => { albumUrl = __next; updateStateByKey('albumUrl', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "albums", "categories", "albumUrl"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Quản lý album');
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-settings" }, { type: 'static', value: "y360-classic" }, { type: 'static', value: "y360-classic-green" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-settings-main" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-album-row" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/quan-ly-album" } } };
            const __sc8 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "name": { type: 'static', value: "name" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "80" }, "placeholder": { type: 'static', value: "Tên album" }, "aria-label": { type: 'static', value: "Tên album mới" } } };
            const __sc9 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "name": { type: 'static', value: "category" }, "aria-label": { type: 'static', value: "Thể loại album mới" } } };
            const __sc10 = { attrs: { "value": { type: 'static', value: "" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc12 = { classes: [{ type: 'static', value: "y360-hint" }] };
            const __sc13 = { classes: [{ type: 'static', value: "y360-album-item" }] };
            const __sc14 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc15 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc16 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/quan-ly-album" } } };
            const __sc17 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc18 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.include(`scontent-1c1`, __base__+'components.settings-nav', parentElement, ["authUser"], (parentElement: any) => ({"username": authUser['username'] ?? '', "home": authUser['username'] ?? '', "current": 'albums'})),
                this.text('        '),
                this.html(`scontent-11`, "div", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`scontent-111`, "section", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.html(`scontent-1111`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.html(`scontent-11111`, "span", parentElement, {}, (parentElement: any) => [
                                this.text('Thêm album')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.html(`scontent-1112`, "div", parentElement,
                            __sc5,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                    '),
                            this.reactive(`scontent-1112r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(formErrors) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r1k11`, "div", parentElement,
                                        __sc6,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.reactive(`scontent-1112r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-1112r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-1112r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                                ]),
                                                this.text('\n')
                                            ], undefined, true, "block-content-div-1-div-1-section-1-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                    ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                    '),
                            this.html(`scontent-11121`, "form", parentElement,
                                __sc7,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`scontent-111211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`scontent-111212`, "input", parentElement, __sc8),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`scontent-111213`, "select", parentElement,
                                    __sc9,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`scontent-1112131`, "option", parentElement,
                                        __sc10,
                                        (parentElement: any) => [
                                        this.text('-- Thể loại --')
                                        ]),
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.reactive(`scontent-111213l1`, "foreach", parentReactive, parentElement, ["categories"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(categories, (c: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-111213l11-${__loopIdentity}`, "option", parentElement,
                                                { attrs: { "value": { type: 'binding', value: c, factory: () => c, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.output(`scontent-111213l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => c)
                                                ]),
                                            this.text('\n')
                                        ], undefined, true, "block-content-div-1-div-1-section-1-div-2-form-1-select-3-foreach-1", 1, [])
                                    }),
                                    this.text('                        ')
                                    ]),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`scontent-111214`, "button", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('Thêm album')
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
                    this.text('\n'),
                    this.text('            '),
                    this.html(`scontent-112`, "section", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.html(`scontent-1121`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.html(`scontent-11211`, "span", parentElement, {}, (parentElement: any) => [
                                this.text('Sắp xếp album (tổng cộng '),
                                this.output(`scontent-11211o1`, parentElement, true, ["albums"], (parentElement: any) => App.Helper.count(albums)),
                                this.text(')')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.html(`scontent-1122`, "div", parentElement,
                            __sc5,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                    '),
                            this.reactive(`scontent-1122r1`, "if", parentReactive, parentElement, ["albums"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(albums) === 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1122r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                        this.text('Chưa có album nào.')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                    '),
                            this.reactive(`scontent-1122r2`, "if", parentReactive, parentElement, ["albums"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(albums) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1122r2k11`, "p", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.text('Số thứ tự nhỏ đứng trước. '),
                                        this.html(`scontent-1122r2k111`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: albumUrl, factory: () => albumUrl, stateKeys: ["albumUrl"] } } },
                                            (parentElement: any) => [
                                            this.text('Xem trang album và tải ảnh lên')
                                            ])
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                    '),
                            this.reactive(`scontent-1122l3`, "foreach", parentReactive, parentElement, ["albums"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(albums, (al: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-1122l31-${al['key']}`, "div", parentElement,
                                        __sc13,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.html(`scontent-1122l311-${al['key']}`, "form", parentElement,
                                            __sc7,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`scontent-1122l3111-${al['key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`scontent-1122l3112-${al['key']}`, "input", parentElement, __sc14),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`scontent-1122l3113-${al['key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "album" }, "value": { type: 'binding', value: al['name'], factory: () => al['name'], stateKeys: [] } } }),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`scontent-1122l3114-${al['key']}`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }, { type: 'static', value: "y360-album-position" }], attrs: { "type": { type: 'static', value: "number" }, "name": { type: 'static', value: "position" }, "min": { type: 'static', value: "0" }, "max": { type: 'static', value: "999" }, "value": { type: 'binding', value: al['position'], factory: () => al['position'], stateKeys: [] }, "aria-label": { type: 'binding', value: `Thứ tự album ${al['name']}`, factory: () => `Thứ tự album ${al['name']}`, stateKeys: [] } } }),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`scontent-1122l3115-${al['key']}`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "name": { type: 'static', value: "name" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "80" }, "value": { type: 'binding', value: al['name'], factory: () => al['name'], stateKeys: [] }, "aria-label": { type: 'binding', value: `Tên album ${al['name']}`, factory: () => `Tên album ${al['name']}`, stateKeys: [] } } }),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`scontent-1122l3116-${al['key']}`, "select", parentElement,
                                                { classes: [{ type: 'static', value: "y360-select" }], attrs: { "name": { type: 'static', value: "category" }, "aria-label": { type: 'binding', value: `Thể loại album ${al['name']}`, factory: () => `Thể loại album ${al['name']}`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`scontent-1122l31161-${al['key']}`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "" } }, props: { "selected": { type: 'binding', factory: () => al['category'] === '', stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('-- Thể loại --')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.reactive(`scontent-1122l3116l1-${al['key']}`, "foreach", parentReactive, parentElement, ["categories"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(categories, (c: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-1122l3116l11-${al['key']}-${__loopIdentity}`, "option", parentElement,
                                                            { attrs: { "value": { type: 'binding', value: c, factory: () => c, stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => al['category'] === c, stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`scontent-1122l3116l11o1-${al['key']}-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => c)
                                                            ]),
                                                        this.text('\n')
                                                    ], undefined, true, "block-content-div-1-div-1-section-2-div-2-foreach-3-div-1-form-1-select-6-foreach-1", 0)
                                                }),
                                                this.text('                            ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`scontent-1122l3117-${al['key']}`, "select", parentElement,
                                                { classes: [{ type: 'static', value: "y360-select" }], attrs: { "name": { type: 'static', value: "visibility" }, "aria-label": { type: 'binding', value: `Quyền xem album ${al['name']}`, factory: () => `Quyền xem album ${al['name']}`, stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`scontent-1122l31171-${al['key']}`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "public" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'public', stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.output(`scontent-1122l31171o1-${al['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_public'))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`scontent-1122l31172-${al['key']}`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "friends" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'friends', stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.output(`scontent-1122l31172o1-${al['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_friends'))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`scontent-1122l31173-${al['key']}`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "family" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'family', stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.output(`scontent-1122l31173o1-${al['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_family'))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`scontent-1122l31174-${al['key']}`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "close" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'close', stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.output(`scontent-1122l31174o1-${al['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_close'))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`scontent-1122l31175-${al['key']}`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "private" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'private', stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.output(`scontent-1122l31175o1-${al['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_private'))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`scontent-1122l3118-${al['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-1122l3118o1-${al['key']}`, parentElement, true, [], (parentElement: any) => al['photo_count']),
                                                this.text(' ảnh')
                                            ]),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`scontent-1122l3119-${al['key']}`, "button", parentElement,
                                                __sc15,
                                                (parentElement: any) => [
                                                this.text('Lưu')
                                                ]),
                                            this.text('\n'),
                                            this.text('                        ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.reactive(`scontent-1122l31r1-${al['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (al['photo_count'] === 0) {
                                                reactiveContents.push(
                                                this.html(`scontent-1122l31r1k11-${al['key']}`, "form", parentElement,
                                                    __sc16,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                            '),
                                                    this.html(`scontent-1122l31r1k111-${al['key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                    this.text('\n'),
                                                    this.text('                            '),
                                                    this.html(`scontent-1122l31r1k112-${al['key']}`, "input", parentElement, __sc17),
                                                    this.text('\n'),
                                                    this.text('                            '),
                                                    this.html(`scontent-1122l31r1k113-${al['key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "album" }, "value": { type: 'binding', value: al['name'], factory: () => al['name'], stateKeys: [] } } }),
                                                    this.text('\n'),
                                                    this.text('                            '),
                                                    this.html(`scontent-1122l31r1k114-${al['key']}`, "button", parentElement,
                                                        __sc18,
                                                        (parentElement: any) => [
                                                        this.text('Xóa album trống')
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
                                    this.text('\n')
                                ], (al: any) => al['key'], true, "block-content-div-1-div-1-section-2-div-2-foreach-3", 1, ["categories", "csrfToken"])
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