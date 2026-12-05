import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import type {UiPagination} from '@sao/admin/app/contracts/ui';



const __VIEW_PATH__ = 'admin.components.ui.pagination';
const __VIEW_NAMESPACE__ = 'admin.components.ui.';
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
    data?: Partial<UiPagination>;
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
        let {data = {}}: { data?: Partial<UiPagination> } = __data__;
        __STATE__.__.register('data', data);
        const get$totalPages = __STATE__.__.computed('totalPages', (): number => (data['totalPages'] ?? 1) < 1 ? 1 : (data['totalPages'] ?? 1), ["data"]);
        __UPDATE_DATA_TRAIT__.data = (__next: any) => { data = __next; updateStateByKey('data', __next); };
        const __VARIABLE_LIST__: any = ["data"];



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
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "nav", parentElement,
                { attrs: { "aria-label": { type: 'binding', value: data['label'] ?? '', factory: () => data['label'] ?? '', stateKeys: ["data"] } } },
                (parentElement: any) => [
                this.html(`e11`, "ul", parentElement,
                    { classes: [{ type: 'static', value: "pagination" }, { type: 'static', value: "mb-0" }, { type: 'dynamic', factory: () => `${(data['size'] ?? '') === 'sm' ? 'pagination-sm' : ''}`, stateKeys: ["data"] }] },
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`e111`, "li", parentElement,
                        { classes: [{ type: 'static', value: "page-item" }, { type: 'binding', value: "disabled", factory: () => (data['page'] ?? 1) <= 1, stateKeys: ["data"] }] },
                        (parentElement: any) => [
                        this.html(`e1111`, "button", parentElement,
                            { classes: [{ type: 'static', value: "page-link" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => (data['page'] ?? 1) <= 1, stateKeys: ["data"] } }, events: { click: [() => $view.emit('change', (data['page'] ?? 1) - 1)] } },
                            (parentElement: any) => [
                            this.output(`e1111o1`, parentElement, true, ["data"], (parentElement: any) => data['previousLabel'] ?? '')
                            ])
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.reactive(`e11l1`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(data['pages'] ?? [], (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`e11l11-${item}`, "li", parentElement,
                                { classes: [{ type: 'static', value: "page-item" }, { type: 'binding', value: "active", factory: () => (data['page'] ?? 1) === item, stateKeys: ["data"] }] },
                                (parentElement: any) => [
                                this.html(`e11l111-${item}`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "page-link" }], attrs: { "type": { type: 'static', value: "button" }, "aria-current": { type: 'binding', value: (data['page'] ?? 1) === item ? 'page' : 'false', factory: () => (data['page'] ?? 1) === item ? 'page' : 'false', stateKeys: ["data"] } }, events: { click: [() => $view.emit('change', item)] } },
                                    (parentElement: any) => [
                                    this.output(`e11l111o1-${item}`, parentElement, true, [], (parentElement: any) => item)
                                    ])
                                ]),
                            this.text('\n')
                        ], (item: any) => item, true, "nav-1-ul-1-foreach-1", 0)
                    }),
                    this.text('        '),
                    this.html(`e112`, "li", parentElement,
                        { classes: [{ type: 'static', value: "page-item" }, { type: 'binding', value: "disabled", factory: () => (data['page'] ?? 1) >= get$totalPages(), stateKeys: ["data", "totalPages"] }] },
                        (parentElement: any) => [
                        this.html(`e1121`, "button", parentElement,
                            { classes: [{ type: 'static', value: "page-link" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => (data['page'] ?? 1) >= get$totalPages(), stateKeys: ["data", "totalPages"] } }, events: { click: [() => $view.emit('change', (data['page'] ?? 1) + 1)] } },
                            (parentElement: any) => [
                            this.output(`e1121o1`, parentElement, true, ["data"], (parentElement: any) => data['nextLabel'] ?? '')
                            ])
                        ]),
                    this.text('\n'),
                    this.text('    ')
                    ])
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