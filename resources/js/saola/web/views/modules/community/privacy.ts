import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.privacy';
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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'Chính sách bảo mật — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'VN 360plus thu thập dữ liệu gì, dùng ra sao và quyền của bạn.');
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-legal" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc4 = { attrs: { "href": { type: 'static', value: "/dieu-khoan" } } };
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
                        this.text('Chính sách bảo mật')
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
                        this.text('Chính sách này cho biết VN 360plus (vn360plus.com), do SaoLabs phát triển, xử lý dữ liệu cá nhân của bạn như thế nào.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-123`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('1. Dữ liệu chúng tôi lưu')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-124`, "ul", parentElement, {}, (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1241`, "li", parentElement, {}, (parentElement: any) => [
                            this.text('Thông tin tài khoản: tên, tên tài khoản, email và mật khẩu đã băm (chúng tôi không lưu mật khẩu dạng đọc được).')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1242`, "li", parentElement, {}, (parentElement: any) => [
                            this.text('Hồ sơ bạn tự điền: ảnh đại diện, giới thiệu, nơi ở, ngày sinh, giới tính và các mục tương tự.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1243`, "li", parentElement, {}, (parentElement: any) => [
                            this.text('Nội dung bạn tạo: bài viết, ảnh, Blast, bình luận, lưu bút, tin nhắn trò chuyện, danh sách bạn bè, nhóm và đánh giá. Tin nhắn trò chuyện được lưu trên máy chủ và không mã hóa đầu cuối.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1244`, "li", parentElement, {}, (parentElement: any) => [
                            this.text('Dữ liệu kỹ thuật: địa chỉ IP, loại trình duyệt, phiên đăng nhập, thời điểm hoạt động và nhật ký lỗi.')
                        ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1245`, "li", parentElement, {}, (parentElement: any) => [
                            this.text('Lượt ghé thăm: chủ blog có thể thấy thành viên nào đã ghé trang của họ; khách chưa đăng nhập chỉ được đếm.')
                        ]),
                        this.text('\n'),
                        this.text('                ')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-125`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('2. Đăng nhập bằng Google')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-126`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Nếu bạn chọn đăng nhập bằng Google, chúng tôi chỉ nhận mã định danh tài khoản Google, địa chỉ email, trạng thái xác minh email, tên và thông tin hồ sơ cơ bản mà Google gửi kèm. Chúng tôi dùng email, tên và mã định danh để tạo hoặc nhận ra tài khoản của bạn; không đọc thư, danh bạ hay tệp của bạn, và không nhận mật khẩu Google. Dữ liệu này không được bán, không dùng cho quảng cáo và không chuyển cho bên khác, trừ khi pháp luật yêu cầu. Bạn có thể thu hồi quyền truy cập trong phần quản lý tài khoản Google.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-127`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('3. Mục đích sử dụng')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-128`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Dữ liệu được dùng để vận hành blog và các tính năng cộng đồng, giữ bạn đăng nhập, gửi thư đặt lại mật khẩu, chống lạm dụng, sửa lỗi và đáp ứng yêu cầu hợp pháp của cơ quan có thẩm quyền.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-129`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('4. Ai xem được dữ liệu của bạn')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e10_`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Nội dung công khai ai cũng xem được, kể cả công cụ tìm kiếm. Nội dung giới hạn chỉ hiện theo chế độ chia sẻ bạn chọn. Quản trị viên có thể truy cập dữ liệu khi cần vận hành hoặc xử lý vi phạm. Chúng tôi không bán dữ liệu cá nhân. Video, nhạc hoặc ảnh nhúng từ dịch vụ khác (ví dụ YouTube) do dịch vụ đó cung cấp và có thể ghi nhận thông tin truy cập theo chính sách riêng của họ.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e11_`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('5. Cookie')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e12_`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Trang dùng cookie cần thiết cho phiên đăng nhập, chống giả mạo yêu cầu và tùy chọn ghi nhớ đăng nhập. Trình duyệt cũng có thể lưu vài tùy chọn hiển thị trên máy của bạn.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e13_`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('6. Lưu trữ và bảo vệ')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e14_`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Kết nối tới trang được mã hóa bằng HTTPS và chúng tôi có lưu bản sao dự phòng dữ liệu. Dữ liệu được giữ trong thời gian tài khoản còn hoạt động; sau khi xóa, bản sao lưu cũ có thể còn giữ thêm một thời gian trước khi bị ghi đè. Không hệ thống nào an toàn tuyệt đối.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e15_`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('7. Quyền của bạn')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e16_`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Bạn có thể xem và sửa hồ sơ trong Thông tin tài khoản, xóa nội dung mình đăng, xuất dữ liệu blog, và yêu cầu cung cấp, đính chính, hạn chế xử lý hoặc xóa dữ liệu cùng tài khoản theo pháp luật Việt Nam về bảo vệ dữ liệu cá nhân. Gửi yêu cầu qua địa chỉ liên hệ bên dưới.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e17_`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('8. Thay đổi chính sách')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e18_`, "p", parentElement, {}, (parentElement: any) => [
                        this.text('Khi chính sách thay đổi, chúng tôi cập nhật trang này và ngày ghi ở đầu trang. Xem thêm '),
                        this.html(`scontent-12e18_1`, "a", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('Điều khoản dịch vụ')
                            ]),
                        this.text('.')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-12e19_`, "h2", parentElement, {}, (parentElement: any) => [
                        this.text('9. Liên hệ')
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