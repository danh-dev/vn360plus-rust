import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import type {UiEmptyState} from '@sao/admin/app/contracts/ui';



const __VIEW_PATH__ = 'admin.components.ui.empty-state';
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
    data?: Partial<UiEmptyState>;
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
        let {data = {}}: { data?: Partial<UiEmptyState> } = __data__;
        __STATE__.__.register('data', data);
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
            const __sc1 = { classes: [{ type: 'static', value: "text-center" }, { type: 'static', value: "p-4" }] };
            const __sc2 = { classes: [{ type: 'static', value: "avatar-lg" }, { type: 'static', value: "mx-auto" }, { type: 'static', value: "mb-4" }] };
            const __sc3 = { classes: [{ type: 'static', value: "avatar-title" }, { type: 'static', value: "bg-light" }, { type: 'static', value: "text-primary" }, { type: 'static', value: "rounded-circle" }, { type: 'static', value: "fs-36" }] };
            const __sc4 = { classes: [{ type: 'static', value: "text-muted" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if ((data['icon'] ?? '') !== '') {
                        reactiveContents.push(
                        this.html(`e1r1k11`, "div", parentElement,
                            __sc2,
                            (parentElement: any) => [
                            this.html(`e1r1k111`, "div", parentElement,
                                __sc3,
                                (parentElement: any) => [
                                this.html(`e1r1k1111`, "i", parentElement, { classes: [{ type: 'dynamic', factory: () => `${data['icon']}`, stateKeys: ["data"] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } })
                                ])
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.html(`e11`, "h5", parentElement, {}, (parentElement: any) => [
                    this.output(`e11o1`, parentElement, true, ["data"], (parentElement: any) => data['title'] ?? '')
                ]),
                this.html(`e12`, "p", parentElement,
                    __sc4,
                    (parentElement: any) => [
                    this.output(`e12o1`, parentElement, true, ["data"], (parentElement: any) => data['text'] ?? '')
                    ]),
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r2`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (data['action'] ?? null) {
                        reactiveContents.push(
                        this.include(`e1r2k1c1`, __base__+'components.ui.button', parentElement, ["data"], (parentElement: any) => ({"data": data['action']}), { "action": (id: any, event: any) => $view.emit('action', id, event) })
                        );
                    }
                    return reactiveContents;
                }),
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