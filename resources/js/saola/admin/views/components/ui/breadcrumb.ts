import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import type {UiBreadcrumb} from '@sao/admin/app/contracts/ui';



const __VIEW_PATH__ = 'admin.components.ui.breadcrumb';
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
    data?: Partial<UiBreadcrumb>;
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
        let {data = {}}: { data?: Partial<UiBreadcrumb> } = __data__;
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
            const __sc1 = { classes: [{ type: 'static', value: "breadcrumb" }, { type: 'static', value: "m-0" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "nav", parentElement,
                { attrs: { "aria-label": { type: 'binding', value: data['label'] ?? '', factory: () => data['label'] ?? '', stateKeys: ["data"] } } },
                (parentElement: any) => [
                this.html(`e11`, "ol", parentElement,
                    __sc1,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('        '),
                    this.reactive(`e11l1`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(data['items'] ?? [], (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`e11l11-${item['id']}`, "li", parentElement,
                                { classes: [{ type: 'static', value: "breadcrumb-item" }, { type: 'dynamic', factory: () => `${(item['active'] ?? false) ? 'active' : ''}`, stateKeys: [] }], attrs: { "aria-current": { type: 'binding', value: (item['active'] ?? false) ? 'page' : 'false', factory: () => (item['active'] ?? false) ? 'page' : 'false', stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                '),
                                this.reactive(`e11l11r1-${item['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (!(item['active'] ?? false) && (((item['href'] ?? '').startsWith('/') && !(item['href'] ?? '').startsWith('//')) || (item['href'] ?? '').startsWith('#') || (item['href'] ?? '').startsWith('https://') || (item['href'] ?? '').startsWith('http://'))) {
                                        reactiveContents.push(
                                        this.text('                    '),
                                        this.html(`e11l11r1k11-${item['id']}`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: item['href'], factory: () => item['href'], stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.output(`e11l11r1k11o1-${item['id']}`, parentElement, true, [], (parentElement: any) => item['label'])
                                            ]),
                                        this.text('\n'),
                                        this.text('                ')
                                        );
                                    }
                                    else {
                                        reactiveContents.push(
                                        this.output(`e11l11r1k2o1-${item['id']}`, parentElement, true, [], (parentElement: any) => item['label']),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('            ')
                                ]),
                            this.text('\n')
                        ], (item: any) => item['id'], true, "nav-1-ol-1-foreach-1", 1, [])
                    }),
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