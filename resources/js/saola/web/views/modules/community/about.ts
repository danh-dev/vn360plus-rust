import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.about';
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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Giới thiệu — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'VN 360plus là nơi viết blog cá nhân và kết bạn, gợi lại thời Yahoo! 360plus.');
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
            const __sc5 = { attrs: { "href": { type: 'static', value: "https://saolabs.org" }, "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'static', value: "/dang-ky" } } };
            const __sc7 = { attrs: { "href": { type: 'static', value: "/kho-giao-dien" } } };
            const __sc8 = { attrs: { "href": { type: 'static', value: "/huong-dan-css" } } };
            const __sc9 = { attrs: { "href": { type: 'static', value: "/cong-dong" } } };
            const __sc10 = { attrs: { "href": { type: 'static', value: "/nhom" } } };
            const __sc11 = { attrs: { "href": { type: 'static', value: "/danh-gia" } } };
            const __sc12 = { attrs: { "href": { type: 'static', value: "/tai-ve" } } };
            const __sc13 = { attrs: { "href": { type: 'static', value: "/dieu-khoan" } } };
            const __sc14 = { attrs: { "href": { type: 'static', value: "/chinh-sach-bao-mat" } } };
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
                            this.text('Giới thiệu VN 360plus')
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
                            this.text('VN 360plus (vn360plus.com) là nơi viết blog cá nhân và kết bạn, do '),
                            this.html(`scontent-11211`, "a", parentElement,
                                __sc5,
                                (parentElement: any) => [
                                this.text('SaoLabs')
                                ]),
                            this.text(' phát triển. Trang được làm để gợi lại thời Yahoo! 360° và 360plus: mỗi người một góc riêng, trang trí theo ý mình, ghé thăm nhau và để lại vài dòng lưu bút.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-112r1`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(authUser) === 0) {
                                reactiveContents.push(
                                this.html(`scontent-112r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-112r1k111`, "a", parentElement,
                                        __sc6,
                                        (parentElement: any) => [
                                        this.text('Tạo blog của bạn')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                    ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.html(`scontent-112r1k21`, "p", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-112r1k211`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'binding', value: `/${authUser['username']}`, factory: () => `/${authUser['username']}`, stateKeys: ["authUser"] } } },
                                        (parentElement: any) => [
                                        this.text('Vào blog của bạn')
                                        ])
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
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "section", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "div", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.html(`scontent-1211`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Có gì ở VN 360plus')
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-122`, "div", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1221`, "h2", parentElement, {}, (parentElement: any) => [
                            this.text('Blog của riêng bạn')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1222`, "ul", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12221`, "li", parentElement, {}, (parentElement: any) => [
                                this.text('Viết bài kèm ảnh, phân thư mục và thẻ, chọn ai được xem.')
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12222`, "li", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-122221`, "a", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text('Kho giao diện')
                                    ]),
                                this.text(' có sẵn nhiều theme; muốn tự làm thì xem '),
                                this.html(`scontent-122222`, "a", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.text('hướng dẫn CSS')
                                    ]),
                                this.text('.')
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12223`, "li", parentElement, {}, (parentElement: any) => [
                                this.text('Sắp xếp trang theo bố cục 2 hoặc 3 cột, thêm module tự thiết kế.')
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12224`, "li", parentElement, {}, (parentElement: any) => [
                                this.text('Album ảnh, nhạc nền và xuất toàn bộ blog để tự giữ bản sao.')
                            ]),
                            this.text('\n'),
                            this.text('                    ')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1223`, "h2", parentElement, {}, (parentElement: any) => [
                            this.text('Bạn bè và cộng đồng')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1224`, "ul", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12241`, "li", parentElement, {}, (parentElement: any) => [
                                this.text('Câu blast bày tỏ tâm trạng, sổ lưu bút, lời giới thiệu và blog ưa thích.')
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12242`, "li", parentElement, {}, (parentElement: any) => [
                                this.text('Kết bạn, nhắn tin, xem khách mới ghé blog.')
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12243`, "li", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-122431`, "a", parentElement,
                                    __sc9,
                                    (parentElement: any) => [
                                    this.text('Mạng lưới blog')
                                    ]),
                                this.text(', '),
                                this.html(`scontent-122432`, "a", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('nhóm sở thích')
                                    ]),
                                this.text(' và '),
                                this.html(`scontent-122433`, "a", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('đánh giá')
                                    ]),
                                this.text('.')
                            ]),
                            this.text('\n'),
                            this.text('                    ')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1225`, "h2", parentElement, {}, (parentElement: any) => [
                            this.text('Phần mềm đi cùng')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1226`, "p", parentElement, {}, (parentElement: any) => [
                            this.text('Buzz! Messenger và Retro Browser đem cửa sổ chat và trình duyệt thời ấy trở lại máy tính: xem '),
                            this.html(`scontent-12261`, "a", parentElement,
                                __sc12,
                                (parentElement: any) => [
                                this.text('trang Tải về')
                                ]),
                            this.text('.')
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
                this.html(`scontent-13`, "section", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-131`, "div", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.html(`scontent-1311`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Thông tin thêm')
                        ])
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-132`, "div", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1321`, "p", parentElement, {}, (parentElement: any) => [
                            this.text('VN 360plus không thuộc, không liên kết và không được Yahoo bảo trợ. Tên và nhãn hiệu Yahoo! thuộc về chủ sở hữu của chúng.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1322`, "p", parentElement, {}, (parentElement: any) => [
                            this.text('Xem '),
                            this.html(`scontent-13221`, "a", parentElement,
                                __sc13,
                                (parentElement: any) => [
                                this.text('Điều khoản dịch vụ')
                                ]),
                            this.text(' và '),
                            this.html(`scontent-13222`, "a", parentElement,
                                __sc14,
                                (parentElement: any) => [
                                this.text('Chính sách bảo mật')
                                ]),
                            this.text('.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-132r1`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (__site.contact.support_email !== '') {
                                reactiveContents.push(
                                this.html(`scontent-132r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                    this.text('Email hỗ trợ: '),
                                    this.html(`scontent-132r1k111`, "a", parentElement,
                                        { attrs: { "href": { type: 'binding', value: `mailto:${__site.contact.support_email}`, factory: () => `mailto:${__site.contact.support_email}`, stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.text(String(__site.contact.support_email ?? ''))
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                    ')
                                );
                            }
                            else if (__site.contact.contact_email !== '') {
                                reactiveContents.push(
                                this.html(`scontent-132r1k21`, "p", parentElement, {}, (parentElement: any) => [
                                    this.text('Email: '),
                                    this.html(`scontent-132r1k211`, "a", parentElement,
                                        { attrs: { "href": { type: 'binding', value: `mailto:${__site.contact.contact_email}`, factory: () => `mailto:${__site.contact.contact_email}`, stateKeys: [] } } },
                                        (parentElement: any) => [
                                        this.text(String(__site.contact.contact_email ?? ''))
                                        ])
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