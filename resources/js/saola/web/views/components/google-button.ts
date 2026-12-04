import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.components.google-button';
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
    label?: string;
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
        let {label = 'Đăng nhập bằng Google'}: { label?: string } = __data__;
        __STATE__.__.register('label', label);
        __UPDATE_DATA_TRAIT__.label = (__next: any) => { label = __next; updateStateByKey('label', __next); };
        const __VARIABLE_LIST__: any = ["label"];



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
            const __sc1 = { classes: [{ type: 'static', value: "y360-google" }], attrs: { "href": { type: 'static', value: "/auth/google" }, "data-nav": { type: 'static', value: "false" } } };
            const __sc2 = { attrs: { "width": { type: 'static', value: "18" }, "height": { type: 'static', value: "18" }, "viewBox": { type: 'static', value: "0 0 48 48" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc3 = { attrs: { "fill": { type: 'static', value: "#EA4335" }, "d": { type: 'static', value: "M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.7 17.7 9.5 24 9.5z" } } };
            const __sc4 = { attrs: { "fill": { type: 'static', value: "#4285F4" }, "d": { type: 'static', value: "M47 24.6c0-1.6-.1-3.1-.4-4.6H24v9.1h12.9c-.6 2.9-2.3 5.5-4.800 7.2l7.7 6c4.5-4.2 7.2-10.4 7.2-17.700z" } } };
            const __sc5 = { attrs: { "fill": { type: 'static', value: "#FBBC05" }, "d": { type: 'static', value: "M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.2C1 16.5 0 20.1 0 24s1 7.500 2.6 10.800l7.9-6.200z" } } };
            const __sc6 = { attrs: { "fill": { type: 'static', value: "#34A853" }, "d": { type: 'static', value: "M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.100 1.400-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-10l-7.9 6.200C6.500 42.600 14.600 48 24 48z" } } };
            return this.wrapper((parentElement: any) => [
            this.text('\n'),
            this.text('    '),
            this.html(`e1`, "a", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e11`, "svg", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e111`, "path", parentElement, __sc3),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e112`, "path", parentElement, __sc4),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e113`, "path", parentElement, __sc5),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e114`, "path", parentElement, __sc6),
                    this.text('\n'),
                    this.text('        ')
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e12`, "span", parentElement, {}, (parentElement: any) => [
                    this.output(`e12o1`, parentElement, true, ["label"], (parentElement: any) => label)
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