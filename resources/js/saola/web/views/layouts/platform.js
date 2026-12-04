import { View, ViewController, app, Application } from '@saolabs/client';


const __VIEW_PATH__ = 'parity.view';
const __VIEW_NAMESPACE__ = 'parity.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    hasSuperView: true,
    viewType: 'view',
    sections: {
        "shell":{
            "type":"long",
            "preloader":false,
            "useVars":true,
            "script":{}
        }
    },
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: false,
    hasFetchData: false,
    usesVars: true,
    hasSections: true,
    hasSectionPreload: false,
    hasPrerender: false,
    renderLongSections: ["shell"],
    renderSections: [],
    prerenderSections: []
};


class ViewViewController extends ViewController {
    constructor(view) {
        super(view, __VIEW_PATH__, __VIEW_TYPE__);
        if (typeof (this).setStaticConfig === 'function') {
            (this).setStaticConfig(__VIEW_CONFIG__);
        } else {
            (this).config = __VIEW_CONFIG__;
        }
    }
}

class ViewView extends View {
    constructor(__data__ = {}, systemData = {}) {
        super(__VIEW_PATH__, __VIEW_TYPE__, ViewViewController);
        const App = app("App");
        const $view = this;
        const $app = App;
        const $controller = this.__ctrl__;
        const __STATE__ = this.__ctrl__.states;
        const {__base__, __layout__, __page__, __component__, __template__, __module__, __context__, __partial__, __system__, __env = {}, __helper = {}, __site = {}} = systemData;
        const __VIEW_ID__ = __data__.__SSR_VIEW_ID__ || App.View.generateViewId();

        const useState = (value) => {
            return __STATE__.__useState(value);
        };
        const updateRealState = (state) => {
            __STATE__.__.updateRealState(state);
        };

        const lockUpdateRealState = () => {
            __STATE__.__.lockUpdateRealState();
        };
        const updateStateByKey = (key, state) => {
            __STATE__.__.updateStateByKey(key, state);
        };


        const __UPDATE_DATA_TRAIT__ = {};
        let {csrfToken = ''} = __data__;
        __STATE__.__.register('csrfToken', csrfToken);
        const set$__auth__ = __STATE__.__.register('__auth__');
        let __auth__ = App.Helper.auth().user();
        const set__auth__ = (state) => {
            __auth__ = state;
            set$__auth__(state);
        };
        __STATE__.__.setters.set__auth__ = set__auth__;
        __STATE__.__.setters.__auth__ = set__auth__;
        const update$__auth__ = (value) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('__auth__', value);
                __auth__ = value;
            }
        };
        __UPDATE_DATA_TRAIT__.csrfToken = __next => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        const __VARIABLE_LIST__ = ["csrfToken"];


        $controller.scope.defer(App.Auth.subscribe(() => set__auth__(App.Auth.user())));



        this.__ctrl__.setUserDefinedConfig({

        });

        this.__ctrl__.setup({
            superView: `${__layout__+'base'}`,
            subscribe: true,
            fetch: null,
            data: __data__,
            viewId: __VIEW_ID__,
            path: __VIEW_PATH__,
            scripts: [],
            styles: [],
            resources: [],
            commitConstructorData: function() {
                // Then update states from data
                update$__auth__(App.Helper.auth().user());
                // Finally lock state updates
                lockUpdateRealState();
            },
            updateVariableData: function(data) {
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
                lockUpdateRealState();
            },
            updateVariableItemData: function(key, value) {
                (this.data ??= {})[key] = value;
                if (typeof __UPDATE_DATA_TRAIT__[key] === "function") {
                    __UPDATE_DATA_TRAIT__[key](value);
                }
            },
            prerender: function() {
            return null;
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-shell" }, { type: 'static', value: "flex" }, { type: 'static', value: "min-h-screen" }, { type: 'static', value: "flex-col" }] };
            const __sc2 = { classes: [{ type: 'static', value: "platform-shell" }, { type: 'static', value: "platform-protected-island" }, { type: 'static', value: "border-b" }, { type: 'static', value: "border-purple-200" }, { type: 'static', value: "bg-white/95" }, { type: 'static', value: "backdrop-blur" }] };
            const __sc3 = { classes: [{ type: 'static', value: "mx-auto" }, { type: 'static', value: "flex" }, { type: 'static', value: "max-w-5xl" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "items-center" }, { type: 'static', value: "justify-between" }, { type: 'static', value: "gap-4" }, { type: 'static', value: "px-4" }, { type: 'static', value: "py-3" }] };
            const __sc4 = { classes: [{ type: 'static', value: "flex" }, { type: 'static', value: "items-center" }, { type: 'static', value: "gap-5" }] };
            const __sc5 = { classes: [{ type: 'static', value: "text-lg" }, { type: 'static', value: "font-bold" }, { type: 'static', value: "tracking-tight" }, { type: 'static', value: "text-purple-700" }], attrs: { "href": { type: 'static', value: "/" } } };
            const __sc6 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }, { type: 'static', value: "hover:text-purple-700" }], attrs: { "href": { type: 'static', value: "/cong-dong" }, "data-nav-link": { type: 'static', value: "true" } } };
            const __sc7 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }, { type: 'static', value: "hover:text-purple-700" }], attrs: { "href": { type: 'static', value: "/nhom" }, "data-nav-link": { type: 'static', value: "true" } } };
            const __sc8 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }, { type: 'static', value: "hover:text-purple-700" }], attrs: { "href": { type: 'static', value: "/danh-gia" }, "data-nav-link": { type: 'static', value: "true" } } };
            const __sc9 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }, { type: 'static', value: "hover:text-purple-700" }], attrs: { "href": { type: 'static', value: "/tim-kiem" }, "data-nav-link": { type: 'static', value: "true" } } };
            const __sc10 = { classes: [{ type: 'static', value: "flex" }, { type: 'static', value: "items-center" }, { type: 'static', value: "gap-3" }] };
            const __sc11 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }, { type: 'static', value: "hover:text-purple-700" }], attrs: { "href": { type: 'static', value: "/viet-bai" }, "data-nav-link": { type: 'static', value: "true" } } };
            const __sc12 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }, { type: 'static', value: "hover:text-purple-700" }], attrs: { "href": { type: 'static', value: "/ban-be" }, "data-nav-link": { type: 'static', value: "true" } } };
            const __sc13 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }, { type: 'static', value: "hover:text-purple-700" }], attrs: { "href": { type: 'static', value: "/cai-dat" }, "data-nav-link": { type: 'static', value: "true" } } };
            const __sc14 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }, { type: 'static', value: "hover:text-purple-700" }], attrs: { "href": { type: 'static', value: "/cai-dat-blog" }, "data-nav-link": { type: 'static', value: "true" } } };
            const __sc15 = { classes: [{ type: 'static', value: "inline" }], attrs: { "action": { type: 'static', value: "/dang-xuat" }, "method": { type: 'static', value: "POST" } } };
            const __sc16 = { classes: [{ type: 'static', value: "text-xs" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-500" }, { type: 'static', value: "hover:text-rose-600" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc17 = { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-slate-700" }, { type: 'static', value: "hover:text-purple-700" }], attrs: { "href": { type: 'static', value: "/dang-nhap" }, "data-nav-link": { type: 'static', value: "true" } } };
            const __sc18 = { classes: [{ type: 'static', value: "rounded-md" }, { type: 'static', value: "bg-purple-700" }, { type: 'static', value: "px-3" }, { type: 'static', value: "py-1.5" }, { type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "text-white" }, { type: 'static', value: "hover:bg-purple-800" }], attrs: { "href": { type: 'static', value: "/dang-ky" } } };
            const __sc19 = { classes: [{ type: 'static', value: "y360-main" }, { type: 'static', value: "flex-1" }, { type: 'static', value: "mx-auto" }, { type: 'static', value: "max-w-5xl" }, { type: 'static', value: "px-4" }, { type: 'static', value: "py-8" }] };
            const __sc20 = { classes: [{ type: 'static', value: "platform-protected-island" }, { type: 'static', value: "border-t" }, { type: 'static', value: "border-slate-200" }, { type: 'static', value: "bg-white" }, { type: 'static', value: "py-4" }, { type: 'static', value: "text-center" }, { type: 'static', value: "text-xs" }, { type: 'static', value: "text-slate-500" }] };
            this.block('block-shell', 'shell', (parentElement) => [
            this.html(`sshell-1`, "div", parentElement,
                __sc1,
                (parentElement) => [
                this.text('\n'),
                this.text('    '),
                this.html(`sshell-11`, "header", parentElement,
                    __sc2,
                    (parentElement) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`sshell-111`, "div", parentElement,
                        __sc3,
                        (parentElement) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`sshell-1111`, "div", parentElement,
                            __sc4,
                            (parentElement) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`sshell-11111`, "a", parentElement,
                                __sc5,
                                (parentElement) => [
                                this.text('VN360° Plus')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`sshell-11112`, "a", parentElement,
                                __sc6,
                                (parentElement) => [
                                this.text('Cộng đồng')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`sshell-11113`, "a", parentElement,
                                __sc7,
                                (parentElement) => [
                                this.text('Nhóm sở thích')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`sshell-11114`, "a", parentElement,
                                __sc8,
                                (parentElement) => [
                                this.text('Đánh giá')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`sshell-11115`, "a", parentElement,
                                __sc9,
                                (parentElement) => [
                                this.text('Tìm kiếm')
                                ]),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`sshell-1112`, "div", parentElement,
                            __sc10,
                            (parentElement) => [
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`sshell-1112r1`, "if", parentReactive, parentElement, [], (parentReactive, parentElement) => {
                                const reactiveContents = [];
                                if (App.Helper.auth().check()) {
                                    reactiveContents.push(
                                    this.text('                '),
                                    this.html(`sshell-1112r1k11`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "text-sm" }, { type: 'static', value: "font-medium" }, { type: 'static', value: "hover:text-purple-700" }, { type: 'static', value: "text-purple-700" }], attrs: { "data-nav-link": { type: 'static', value: "true" }, "href": { type: 'binding', value: `/${App.Helper.auth().user()['username']}`, factory: () => `/${App.Helper.auth().user()['username']}`, stateKeys: [] } } },
                                        (parentElement) => [
                                        this.text(String('@' + App.Helper.auth().user()['username'] ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`sshell-1112r1k12`, "a", parentElement,
                                        __sc11,
                                        (parentElement) => [
                                        this.text('Viết bài')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`sshell-1112r1k13`, "a", parentElement,
                                        __sc12,
                                        (parentElement) => [
                                        this.text('Bạn bè')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`sshell-1112r1k14`, "a", parentElement,
                                        __sc13,
                                        (parentElement) => [
                                        this.text('Cài đặt')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`sshell-1112r1k15`, "a", parentElement,
                                        __sc14,
                                        (parentElement) => [
                                        this.text('Blog')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`sshell-1112r1k16`, "form", parentElement,
                                        __sc15,
                                        (parentElement) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`sshell-1112r1k16r1`, "if", parentReactive, parentElement, ["csrfToken"], (parentReactive, parentElement) => {
                                            const reactiveContents = [];
                                            if (csrfToken) {
                                                reactiveContents.push(
                                                this.text('                    '),
                                                this.html(`sshell-1112r1k16r1k11`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.text('\n'),
                                                this.text('                    ')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                    '),
                                        this.html(`sshell-1112r1k161`, "button", parentElement,
                                            __sc16,
                                            (parentElement) => [
                                            this.text('Thoát')
                                            ]),
                                        this.text('\n'),
                                        this.text('                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                ')
                                    );
                                }
                                else {
                                    reactiveContents.push(
                                    this.text('                '),
                                    this.html(`sshell-1112r1k21`, "a", parentElement,
                                        __sc17,
                                        (parentElement) => [
                                        this.text('Đăng nhập')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`sshell-1112r1k22`, "a", parentElement,
                                        __sc18,
                                        (parentElement) => [
                                        this.text('Đăng ký')
                                        ]),
                                    this.text('\n'),
                                    this.text('                ')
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
                    ]),
                this.text('\n'),
                this.text('    '),
                this.html(`sshell-12`, "main", parentElement,
                    __sc19,
                    (parentElement) => [
                    this.text('\n'),
                    this.text('        '),
                    this.blockOutlet(`sshell-12b1`, "content", parentElement),
                    this.text('    ')
                    ]),
                this.text('\n'),
                this.text('    '),
                this.html(`sshell-13`, "footer", parentElement,
                    __sc20,
                    (parentElement) => [
                    this.text('VN360° Plus — Saola SPA Runtime trên Laravel Rust')
                    ]),
                this.text('\n')
                ]),
            this.text('\n')
            ]);
            this.superViewPath = `${__layout__+'base'}`;
            return this.extendView(this.superViewPath, {});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}) {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;