import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.chat.index';
const __VIEW_NAMESPACE__ = 'web.modules.chat.';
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
        "content":{
            "type":"long",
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
    renderLongSections: ["content"],
    renderSections: [],
    prerenderSections: ["html:lang","meta:title","content"]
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = ''}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Tin nhắn — ' + __site['general']['website_name']);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "ym" }] };
            const __sc2 = { classes: [{ type: 'static', value: "ym-title" }] };
            const __sc3 = { classes: [{ type: 'static', value: "ym-body" }] };
            const __sc4 = { classes: [{ type: 'static', value: "ym-search" }], attrs: { "type": { type: 'static', value: "search" }, "data-chat-search": { type: 'static', value: true }, "placeholder": { type: 'static', value: "Tìm bạn" }, "aria-label": { type: 'static', value: "Tìm bạn" } } };
            const __sc5 = { classes: [{ type: 'static', value: "ym-friends" }], attrs: { "data-chat-friends": { type: 'static', value: true } } };
            const __sc6 = { classes: [{ type: 'static', value: "ym" }, { type: 'static', value: "ym-window" }], attrs: { "data-chat-window": { type: 'static', value: true } } };
            const __sc7 = { classes: [{ type: 'static', value: "ym-back" }], attrs: { "type": { type: 'static', value: "button" }, "data-chat-back": { type: 'static', value: true }, "aria-label": { type: 'static', value: "Về danh sách bạn bè" } } };
            const __sc8 = { classes: [{ type: 'static', value: "ym-status" }], attrs: { "data-chat-status": { type: 'static', value: true } } };
            const __sc9 = { attrs: { "data-chat-title": { type: 'static', value: true } } };
            const __sc10 = { classes: [{ type: 'static', value: "ym-bar" }] };
            const __sc11 = { attrs: { "type": { type: 'static', value: "button" }, "aria-disabled": { type: 'static', value: "true" }, "title": { type: 'static', value: "Gọi video (chưa hỗ trợ)" } } };
            const __sc12 = { classes: [{ type: 'static', value: "ym-i-video" }] };
            const __sc13 = { attrs: { "type": { type: 'static', value: "button" }, "aria-disabled": { type: 'static', value: "true" }, "title": { type: 'static', value: "Gọi thoại (chưa hỗ trợ)" } } };
            const __sc14 = { classes: [{ type: 'static', value: "ym-i-voice" }] };
            const __sc15 = { classes: [{ type: 'static', value: "ym-grow" }] };
            const __sc16 = { attrs: { "type": { type: 'static', value: "button" }, "aria-disabled": { type: 'static', value: "true" }, "title": { type: 'static', value: "IMVironment (chưa hỗ trợ)" } } };
            const __sc17 = { classes: [{ type: 'static', value: "ym-i-imvironment" }] };
            const __sc18 = { attrs: { "data-chat-blog": { type: 'static', value: true }, "href": { type: 'static', value: "/ban-be" } } };
            const __sc19 = { classes: [{ type: 'static', value: "ym-i-activities" }] };
            const __sc20 = { attrs: { "data-chat-album": { type: 'static', value: true }, "href": { type: 'static', value: "/ban-be" } } };
            const __sc21 = { classes: [{ type: 'static', value: "ym-i-photos" }] };
            const __sc22 = { classes: [{ type: 'static', value: "ym-friendbar" }], attrs: { "data-chat-friendbar": { type: 'static', value: true }, "hidden": { type: 'static', value: true } } };
            const __sc23 = { attrs: { "data-chat-name": { type: 'static', value: true } } };
            const __sc24 = { attrs: { "data-chat-tagline": { type: 'static', value: true } } };
            const __sc25 = { classes: [{ type: 'static', value: "ym-main" }] };
            const __sc26 = { classes: [{ type: 'static', value: "ym-left" }] };
            const __sc27 = { classes: [{ type: 'static', value: "ym-history" }], attrs: { "data-chat-log": { type: 'static', value: true }, "aria-live": { type: 'static', value: "polite" } } };
            const __sc28 = { classes: [{ type: 'static', value: "ym-error" }], attrs: { "data-chat-error": { type: 'static', value: true }, "role": { type: 'static', value: "alert" }, "hidden": { type: 'static', value: true } } };
            const __sc29 = { classes: [{ type: 'static', value: "ym-panel" }], attrs: { "data-chat-form": { type: 'static', value: true }, "inert": { type: 'static', value: true } } };
            const __sc30 = { classes: [{ type: 'static', value: "ym-tools" }] };
            const __sc31 = { attrs: { "type": { type: 'static', value: "button" }, "data-chat-panel": { type: 'static', value: "emoji" }, "aria-pressed": { type: 'static', value: "false" }, "title": { type: 'static', value: "Biểu tượng cảm xúc" }, "aria-label": { type: 'static', value: "Biểu tượng cảm xúc" } } };
            const __sc32 = { classes: [{ type: 'static', value: "ym-i-emoticon" }] };
            const __sc33 = { attrs: { "type": { type: 'static', value: "button" }, "data-chat-panel": { type: 'static', value: "audibles" }, "aria-pressed": { type: 'static', value: "false" }, "title": { type: 'static', value: "Âm thanh vui" }, "aria-label": { type: 'static', value: "Âm thanh vui" } } };
            const __sc34 = { classes: [{ type: 'static', value: "ym-i-audibles" }] };
            const __sc35 = { attrs: { "type": { type: 'static', value: "button" }, "data-chat-panel": { type: 'static', value: "format" }, "aria-pressed": { type: 'static', value: "false" }, "title": { type: 'static', value: "Định dạng chữ" }, "aria-label": { type: 'static', value: "Định dạng chữ" } } };
            const __sc36 = { classes: [{ type: 'static', value: "ym-i-format" }] };
            const __sc37 = { attrs: { "type": { type: 'static', value: "button" }, "data-chat-buzz": { type: 'static', value: true }, "title": { type: 'static', value: "BUZZ!" }, "aria-label": { type: 'static', value: "BUZZ!" } } };
            const __sc38 = { classes: [{ type: 'static', value: "ym-i-buzz" }] };
            const __sc39 = { attrs: { "type": { type: 'static', value: "button" }, "data-chat-attach": { type: 'static', value: true }, "title": { type: 'static', value: "Gửi ảnh (tối đa 5 MB, GIF 2 MB; có thể dán hoặc kéo thả)" }, "aria-label": { type: 'static', value: "Gửi ảnh" } } };
            const __sc40 = { classes: [{ type: 'static', value: "ym-i-sendfile" }] };
            const __sc41 = { attrs: { "type": { type: 'static', value: "file" }, "data-chat-file": { type: 'static', value: true }, "accept": { type: 'static', value: "image/png,image/jpeg,image/gif,image/webp" }, "multiple": { type: 'static', value: true }, "tabindex": { type: 'static', value: "-1" }, "aria-label": { type: 'static', value: "Chọn ảnh" }, "hidden": { type: 'static', value: true } } };
            const __sc42 = { classes: [{ type: 'static', value: "ym-pop" }], attrs: { "data-chat-pop": { type: 'static', value: "audibles" }, "role": { type: 'static', value: "dialog" }, "aria-label": { type: 'static', value: "Âm thanh vui" }, "hidden": { type: 'static', value: true } } };
            const __sc43 = { classes: [{ type: 'static', value: "ym-pop" }, { type: 'static', value: "ym-font" }], attrs: { "data-chat-pop": { type: 'static', value: "format" }, "role": { type: 'static', value: "dialog" }, "aria-label": { type: 'static', value: "Định dạng chữ" }, "hidden": { type: 'static', value: true } } };
            const __sc44 = { classes: [{ type: 'static', value: "ym-queue" }], attrs: { "data-chat-queue": { type: 'static', value: true }, "aria-label": { type: 'static', value: "Ảnh chờ gửi" }, "hidden": { type: 'static', value: true } } };
            const __sc45 = { classes: [{ type: 'static', value: "ym-input" }] };
            const __sc46 = { classes: [{ type: 'static', value: "ym-push" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc47 = { classes: [{ type: 'static', value: "ym-display" }], attrs: { "data-chat-display": { type: 'static', value: true }, "hidden": { type: 'static', value: true } } };
            const __sc48 = { classes: [{ type: 'static', value: "ym-them" }], attrs: { "data-chat-avatar": { type: 'static', value: true }, "alt": { type: 'static', value: "" } } };
            const __sc49 = { attrs: { "type": { type: 'static', value: "button" }, "data-chat-images": { type: 'static', value: true }, "title": { type: 'static', value: "Ẩn/hiện ảnh đại diện" }, "aria-label": { type: 'static', value: "Ẩn/hiện ảnh đại diện" } } };
            const __sc50 = { classes: [{ type: 'static', value: "ym-i-display" }] };
            const __sc51 = { classes: [{ type: 'static', value: "ym-foot" }] };
            const __sc52 = { attrs: { "data-chat-foot": { type: 'static', value: true } } };
            const __sc53 = { attrs: { "type": { type: 'static', value: "button" }, "data-chat-mute": { type: 'static', value: true } } };
            const __sc54 = { classes: [{ type: 'static', value: "ym-viewer" }], attrs: { "data-chat-viewer": { type: 'static', value: true }, "aria-label": { type: 'static', value: "Xem ảnh" } } };
            const __sc55 = { attrs: { "alt": { type: 'static', value: "" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                { classes: [{ type: 'static', value: "y360-welcome" }, { type: 'static', value: "y360-chat" }], attrs: { "data-chat": { type: 'static', value: true }, "data-csrf": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] }, "data-me": { type: 'binding', value: authUser['username'], factory: () => authUser['username'], stateKeys: ["authUser"] }, "data-me-name": { type: 'binding', value: authUser['display_name'], factory: () => authUser['display_name'], stateKeys: ["authUser"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "aside", parentElement,
                    __sc1,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-111`, "div", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.html(`scontent-1111`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Bạn bè')
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-112`, "div", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1121`, "input", parentElement, __sc4),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1122`, "div", parentElement, __sc5),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "section", parentElement,
                    __sc6,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "div", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1211`, "button", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.text('‹')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1212`, "i", parentElement, __sc8),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1213`, "span", parentElement,
                            __sc9,
                            (parentElement: any) => [
                            this.text('Tin nhắn')
                            ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-122`, "div", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1221`, "div", parentElement,
                            __sc10,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12211`, "button", parentElement,
                                __sc11,
                                (parentElement: any) => [
                                this.html(`scontent-122111`, "i", parentElement, __sc12),
                                this.text('Gọi video')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12212`, "button", parentElement,
                                __sc13,
                                (parentElement: any) => [
                                this.html(`scontent-122121`, "i", parentElement, __sc14),
                                this.text('Gọi thoại')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12213`, "span", parentElement, __sc15),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12214`, "button", parentElement,
                                __sc16,
                                (parentElement: any) => [
                                this.html(`scontent-122141`, "i", parentElement, __sc17),
                                this.text('IMVironment')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12215`, "a", parentElement,
                                __sc18,
                                (parentElement: any) => [
                                this.html(`scontent-122151`, "i", parentElement, __sc19),
                                this.text('Blog')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12216`, "a", parentElement,
                                __sc20,
                                (parentElement: any) => [
                                this.html(`scontent-122161`, "i", parentElement, __sc21),
                                this.text('Ảnh')
                                ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1222`, "div", parentElement,
                            __sc22,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12221`, "i", parentElement, __sc8),
                            this.html(`scontent-12222`, "b", parentElement, __sc23),
                            this.html(`scontent-12223`, "span", parentElement, __sc24),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1223`, "div", parentElement,
                            __sc25,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12231`, "div", parentElement,
                                __sc26,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-122311`, "div", parentElement, __sc27),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-122312`, "p", parentElement, __sc28),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-122313`, "form", parentElement,
                                    __sc29,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1223131`, "div", parentElement,
                                        __sc30,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`scontent-12231311`, "button", parentElement,
                                            __sc31,
                                            (parentElement: any) => [
                                            this.html(`scontent-122313111`, "i", parentElement, __sc32)
                                            ]),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`scontent-12231312`, "button", parentElement,
                                            __sc33,
                                            (parentElement: any) => [
                                            this.html(`scontent-122313121`, "i", parentElement, __sc34)
                                            ]),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`scontent-12231313`, "button", parentElement,
                                            __sc35,
                                            (parentElement: any) => [
                                            this.html(`scontent-122313131`, "i", parentElement, __sc36)
                                            ]),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`scontent-12231314`, "button", parentElement,
                                            __sc37,
                                            (parentElement: any) => [
                                            this.html(`scontent-122313141`, "i", parentElement, __sc38)
                                            ]),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`scontent-12231315`, "button", parentElement,
                                            __sc39,
                                            (parentElement: any) => [
                                            this.html(`scontent-122313151`, "i", parentElement, __sc40)
                                            ]),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`scontent-12231316`, "input", parentElement, __sc41),
                                        this.text('\n'),
                                        this.text('                                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1223132`, "div", parentElement, __sc42),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1223133`, "div", parentElement, __sc43),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1223134`, "div", parentElement, __sc44),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1223135`, "div", parentElement,
                                        __sc45,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`scontent-12231351`, "textarea", parentElement, { attrs: { "data-chat-input": { type: 'static', value: true }, "rows": { type: 'static', value: "2" }, "maxlength": { type: 'static', value: "2000" }, "aria-label": { type: 'static', value: "Tin nhắn" } }, content: { factory: () => '', stateKeys: [] } }),
                                        this.text('\n'),
                                        this.text('                                    '),
                                        this.html(`scontent-12231352`, "button", parentElement,
                                            __sc46,
                                            (parentElement: any) => [
                                            this.text('Gửi')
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
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12232`, "div", parentElement,
                                __sc47,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-122321`, "img", parentElement, __sc48),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-122322`, "div", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1223221`, "button", parentElement,
                                        __sc49,
                                        (parentElement: any) => [
                                        this.html(`scontent-12232211`, "i", parentElement, __sc50)
                                        ]),
                                    this.text('\n'),
                                    this.text('                                '),
                                    this.html(`scontent-1223222`, "img", parentElement, { classes: [{ type: 'static', value: "ym-me" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: authUser['avatar_url'], factory: () => authUser['avatar_url'], stateKeys: ["authUser"] } } }),
                                    this.text('\n'),
                                    this.text('                            ')
                                ]),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1224`, "div", parentElement,
                            __sc51,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12241`, "span", parentElement, __sc52),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12242`, "button", parentElement, __sc53),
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
                this.text('            '),
                this.html(`scontent-13`, "dialog", parentElement,
                    __sc54,
                    (parentElement: any) => [
                    this.html(`scontent-131`, "img", parentElement, __sc55)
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