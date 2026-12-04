import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.components.settings-nav';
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
    username?: string;
    home?: string;
    current?: string;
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
        let {username = '', home = '', current = ''}: { username?: string; home?: string; current?: string } = __data__;
        __STATE__.__.register('username', username);
        __STATE__.__.register('home', home);
        __STATE__.__.register('current', current);
        __UPDATE_DATA_TRAIT__.username = (__next: any) => { username = __next; updateStateByKey('username', __next); };
        __UPDATE_DATA_TRAIT__.home = (__next: any) => { home = __next; updateStateByKey('home', __next); };
        __UPDATE_DATA_TRAIT__.current = (__next: any) => { current = __next; updateStateByKey('current', __next); };
        const __VARIABLE_LIST__: any = ["username", "home", "current"];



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
            const __sc1 = { classes: [{ type: 'static', value: "y360-setnav" }], attrs: { "aria-label": { type: 'static', value: "Thiết lập" } } };
            const __sc2 = { attrs: { "href": { type: 'static', value: "/cai-dat#doi-mat-khau" } } };
            const __sc3 = { attrs: { "href": { type: 'static', value: "/kho-giao-dien" } } };
            const __sc4 = { attrs: { "href": { type: 'static', value: "/ban-be" } } };
            return this.wrapper((parentElement: any) => [
            this.text('\n'),
            this.text('    '),
            this.html(`e1`, "nav", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e11`, "div", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e111`, "strong", parentElement, {}, (parentElement: any) => [
                        this.text('Thiết lập cơ bản')
                    ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e112`, "a", parentElement,
                        { attrs: { "href": { type: 'static', value: "/cai-dat" }, "aria-current": { type: 'binding', value: current === 'profile' ? 'page' : 'false', factory: () => current === 'profile' ? 'page' : 'false', stateKeys: ["current"] } } },
                        (parentElement: any) => [
                        this.text('Thông tin riêng')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e113`, "a", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('Đổi mật khẩu')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e114`, "a", parentElement,
                        { attrs: { "href": { type: 'static', value: "/cai-dat-blog" }, "aria-current": { type: 'binding', value: current === 'blog' ? 'page' : 'false', factory: () => current === 'blog' ? 'page' : 'false', stateKeys: ["current"] } } },
                        (parentElement: any) => [
                        this.text('Thiết lập blog')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e115`, "a", parentElement,
                        { attrs: { "href": { type: 'binding', value: `/${username}`, factory: () => `/${username}`, stateKeys: ["username"] } } },
                        (parentElement: any) => [
                        this.text('Tạo blast')
                        ]),
                    this.text('\n'),
                    this.text('        ')
                ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e12`, "div", parentElement, {}, (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e121`, "strong", parentElement, {}, (parentElement: any) => [
                        this.text('Nâng cao')
                    ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e122`, "a", parentElement,
                        { attrs: { "href": { type: 'binding', value: `/${home}?edit_layout=1`, factory: () => `/${home}?edit_layout=1`, stateKeys: ["home"] } } },
                        (parentElement: any) => [
                        this.text('Bố trí trang')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e123`, "a", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('Kho giao diện')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e124`, "a", parentElement,
                        { attrs: { "href": { type: 'binding', value: `/${username}/blog`, factory: () => `/${username}/blog`, stateKeys: ["username"] } } },
                        (parentElement: any) => [
                        this.text('Bài viết của tôi')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e125`, "a", parentElement,
                        { attrs: { "href": { type: 'static', value: "/cai-dat-blog/quan-ly-album" }, "aria-current": { type: 'binding', value: current === 'albums' ? 'page' : 'false', factory: () => current === 'albums' ? 'page' : 'false', stateKeys: ["current"] } } },
                        (parentElement: any) => [
                        this.text('Quản lý album')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e126`, "a", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.text('Sổ bạn bè, sổ đen')
                        ]),
                    this.text('\n'),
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