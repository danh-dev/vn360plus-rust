import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.terms';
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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Điều khoản dịch vụ — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Quy định khi dùng blog và các tính năng cộng đồng trên VN 360plus.');
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-legal" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc4 = { attrs: { "href": { type: 'static', value: "/chinh-sach-bao-mat" } } };
            const __sc5 = { attrs: { "href": { type: 'static', value: "https://saolabs.org" }, "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" } } };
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
                        this.text('Điều khoản dịch vụ')
                    ])
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "div", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "p", parentElement, {}, (parentElement: any) => [
                        this.html(`scontent-1211`, "em", parentElement, {}, (parentElement: any) => [
                            this.text('Cập nhật ngày 29/11/2026.')
                        ])
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-122`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('VN 360plus (vn360plus.com) là nơi viết blog cá nhân và kết bạn, do SaoLabs phát triển. Khi tạo tài khoản hoặc tiếp tục sử dụng, bạn đồng ý với các điều khoản dưới đây.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-123`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('1. Tài khoản')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-124`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Bạn cung cấp thông tin đúng, giữ kín mật khẩu và chịu trách nhiệm về hoạt động trên tài khoản của mình. Người dưới 16 tuổi chỉ dùng dịch vụ khi cha mẹ hoặc người giám hộ đồng ý. Tên tài khoản không được mạo danh người khác hay tổ chức khác.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-125`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('2. Nội dung của bạn')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-126`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Bài viết, ảnh, bình luận và các nội dung bạn đăng vẫn thuộc về bạn. Bạn cho phép chúng tôi lưu trữ, sao lưu và hiển thị chúng theo chế độ chia sẻ bạn chọn, chỉ để vận hành dịch vụ. Bạn phải có quyền đăng nội dung đó, kể cả nhạc, ảnh và video lấy từ nơi khác.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-127`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('3. Những điều không được làm')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-128`, "ul", parentElement, {}, (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1281`, "li", parentElement, {}, (parentElement: any) => [
                            this.text('Đăng nội dung vi phạm pháp luật Việt Nam, kích động thù ghét, khiêu dâm, lừa đảo hoặc xâm hại trẻ em.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1282`, "li", parentElement, {}, (parentElement: any) => [
                            this.text('Xúc phạm, quấy rối, đe dọa người khác hoặc công khai thông tin cá nhân của họ khi chưa được phép.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1283`, "li", parentElement, {}, (parentElement: any) => [
                            this.text('Xâm phạm bản quyền, nhãn hiệu hay quyền khác của bên thứ ba.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1284`, "li", parentElement, {}, (parentElement: any) => [
                            this.text('Gửi thư rác, phát tán mã độc, dò quét, phá hoại hoặc tự động hóa gây quá tải hệ thống.')
                        ]),
                        this.text('\n'),
                        this.text('                ')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-129`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('4. Kiểm duyệt và chấm dứt')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e10_`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Chúng tôi có thể ẩn, gỡ nội dung hoặc khóa tài khoản vi phạm. Bạn có thể báo cáo blog vi phạm bằng nút báo cáo trên blog. Bạn có thể ngừng dùng dịch vụ bất cứ lúc nào và yêu cầu xóa tài khoản qua địa chỉ liên hệ bên dưới.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e11_`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('5. Giới hạn trách nhiệm')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e12_`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Dịch vụ được cung cấp miễn phí và theo hiện trạng. Chúng tôi cố gắng giữ hệ thống ổn định nhưng không bảo đảm không gián đoạn hoặc không mất dữ liệu. Hãy tự giữ bản sao nội dung quan trọng; chủ blog có thể xuất dữ liệu blog trong phần thiết kế. Nội dung do thành viên đăng là quan điểm và trách nhiệm của người đăng.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e13_`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('6. Nhãn hiệu của bên khác')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e14_`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('VN 360plus được làm để gợi lại thời Yahoo! 360°. Trang không thuộc, không liên kết và không được Yahoo bảo trợ. Tên và nhãn hiệu Yahoo! thuộc về chủ sở hữu của chúng.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e15_`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('7. Thay đổi điều khoản')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e16_`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Điều khoản có thể được cập nhật; ngày cập nhật ghi ở đầu trang. Việc tiếp tục sử dụng sau khi cập nhật nghĩa là bạn chấp nhận bản mới. Điều khoản này áp dụng theo pháp luật Việt Nam. Cách chúng tôi xử lý dữ liệu nêu tại '),
                        this.html(`scontent-12e16_1`, "a", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('Chính sách bảo mật')
                            ]),
                        this.text('.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e17_`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('8. Liên hệ')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-12r1`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (__site.contact.support_email !== '') {
                            reactiveContents.push(
                            this.html(`scontent-12r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                this.text('Email hỗ trợ: '),
                                this.html(`scontent-12r1k111`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: `mailto:${__site.contact.support_email}`, factory: () => `mailto:${__site.contact.support_email}`, stateKeys: [] } } },
                                    (parentElement: any) => [
                                    this.text(String(__site.contact.support_email ?? ''))
                                    ])
                            ]),
                            this.text('\n'),
                            this.text('                ')
                            );
                        }
                        else if (__site.contact.contact_email !== '') {
                            reactiveContents.push(
                            this.html(`scontent-12r1k21`, "p", parentElement, {}, (parentElement: any) => [
                                this.text('Email: '),
                                this.html(`scontent-12r1k211`, "a", parentElement,
                                    { attrs: { "href": { type: 'binding', value: `mailto:${__site.contact.contact_email}`, factory: () => `mailto:${__site.contact.contact_email}`, stateKeys: [] } } },
                                    (parentElement: any) => [
                                    this.text(String(__site.contact.contact_email ?? ''))
                                    ])
                            ]),
                            this.text('\n'),
                            this.text('                ')
                            );
                        }
                        else {
                            reactiveContents.push(
                            this.html(`scontent-12r1k31`, "p", parentElement, {}, (parentElement: any) => [
                                this.text('Liên hệ đơn vị phát triển SaoLabs tại '),
                                this.html(`scontent-12r1k311`, "a", parentElement,
                                    __sc5,
                                    (parentElement: any) => [
                                    this.text('saolabs.org')
                                    ]),
                                this.text('.')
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