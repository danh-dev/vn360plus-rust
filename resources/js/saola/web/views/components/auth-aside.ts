import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.components.auth-aside';
const __VIEW_NAMESPACE__ = 'web.components.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    hasSuperView: false,
    viewType: 'view',
    sections: {},
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: false,
    hasFetchData: false,
    usesVars: true,
    hasSections: false,
    hasSectionPreload: false,
    hasPrerender: false,
    renderLongSections: [],
    renderSections: [],
    prerenderSections: []
};

/**
 * Props của view — sinh tự động từ @props/@vars, không sửa tay.
 * Optional hết vì khai báo nào cũng có default.
 */
export interface ViewProps {
    showLogin?: boolean;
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
        let {showLogin = false}: { showLogin?: boolean } = __data__;
        __STATE__.__.register('showLogin', showLogin);
        __UPDATE_DATA_TRAIT__.showLogin = (__next: any) => { showLogin = __next; updateStateByKey('showLogin', __next); };
        const __VARIABLE_LIST__: any = ["showLogin"];



        this.__ctrl__.setUserDefinedConfig({

        });

        this.__ctrl__.setup({
            superView: null,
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
            return null;
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-box" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "y360-hero-join" }] };
            const __sc4 = { attrs: { "src": { type: 'static', value: "/static/saola/decor/classic/joinus.jpg" }, "alt": { type: 'static', value: "" }, "width": { type: 'static', value: "96" }, "height": { type: 'static', value: "96" } } };
            const __sc5 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'static', value: "/dang-ky" } } };
            return this.wrapper((parentElement: any) => [
            this.text('\n'),
            this.text('    '),
            this.html(`e1`, "section", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e11`, "div", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.html(`e111`, "span", parentElement, {}, (parentElement: any) => [
                        this.text('Hãy cùng blog thật vui!')
                    ])
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e12`, "div", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e121`, "img", parentElement, __sc4),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e122`, "span", parentElement, {}, (parentElement: any) => [
                        this.text('Nhiều tính năng tùy chỉnh hấp dẫn'),
                        this.html(`e1221`, "br", parentElement, {}),
                        this.text('Kết nối với nhiều bạn bè hơn'),
                        this.html(`e1222`, "br", parentElement, {}),
                        this.text('Thêm nhiều module thú vị vào trang')
                    ]),
                    this.text('\n'),
                    this.text('            '),
                    this.reactive(`e12r1`, "if", parentReactive, parentElement, ["showLogin"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (showLogin) {
                            reactiveContents.push(
                            this.html(`e12r1k11`, "a", parentElement,
                                __sc5,
                                (parentElement: any) => [
                                this.text('Đăng nhập')
                                ]),
                            this.text('\n'),
                            this.text('            ')
                            );
                        }
                        else {
                            reactiveContents.push(
                            this.html(`e12r1k21`, "a", parentElement,
                                __sc6,
                                (parentElement: any) => [
                                this.text('Đăng ký!')
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('        ')
                    ]),
                this.text('\n'),
                this.text('    ')
                ]),
            this.text('\n')
            ]);
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;