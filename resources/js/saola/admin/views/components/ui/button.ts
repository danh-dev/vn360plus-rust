import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import type {UiButton} from '@sao/admin/app/contracts/ui';



const __VIEW_PATH__ = 'admin.components.ui.button';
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
    data?: Partial<UiButton>;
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
        let {data = {}}: { data?: Partial<UiButton> } = __data__;
        __STATE__.__.register('data', data);
        const get$href = __STATE__.__.computed('href', (): string => ((data['href'] ?? '').startsWith('/') && !(data['href'] ?? '').startsWith('//')) || (data['href'] ?? '').startsWith('https://') || (data['href'] ?? '').startsWith('http://') || (data['href'] ?? '').startsWith('#') ? (data['href'] ?? '') : '', ["data"]);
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
            this.reactive(`r1`, "if", parentReactive, parentElement, ["data", "href"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (get$href() !== '' && !(data['disabled'] ?? false) && !(data['loading'] ?? false)) {
                    reactiveContents.push(
                    this.html(`r1k11`, "a", parentElement,
                        { classes: [{ type: 'static', value: "btn" }, { type: 'dynamic', factory: () => `${(data['variant'] ?? '') === 'outline' ? 'btn-outline-' : ((data['variant'] ?? '') === 'soft' ? 'btn-soft-' : ((data['variant'] ?? '') === 'ghost' ? 'btn-ghost-' : 'btn-'))}${data['color'] ?? 'primary'}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['size'] ?? '') === 'sm' ? 'btn-sm' : ((data['size'] ?? '') === 'lg' ? 'btn-lg' : '')}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['rounded'] ?? false) ? 'rounded-pill' : ''}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['iconOnly'] ?? false) ? 'btn-icon' : ''}`, stateKeys: ["data"] }], attrs: { "href": { type: 'binding', value: get$href(), factory: () => get$href(), stateKeys: ["href"] }, "aria-label": { type: 'binding', value: data['label'] ?? '', factory: () => data['label'] ?? '', stateKeys: ["data"] } }, events: { click: [(event: any) => $view.emit('action', data['action'] ?? '', event)] } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`r1k11r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if ((data['icon'] ?? '') !== '') {
                                reactiveContents.push(
                                this.html(`r1k11r1k11`, "i", parentElement, { classes: [{ type: 'dynamic', factory: () => `${data['icon']}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['iconOnly'] ?? false) ? '' : 'align-bottom me-1'}`, stateKeys: ["data"] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } }),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            '),
                        this.reactive(`r1k11r2`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (!(data['iconOnly'] ?? false)) {
                                reactiveContents.push(
                                this.output(`r1k11r2k1o1`, parentElement, true, ["data"], (parentElement: any) => data['label'] ?? ''),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
                        ]),
                    this.text('\n'),
                    this.text('    ')
                    );
                }
                else {
                    reactiveContents.push(
                    this.html(`r1k21`, "button", parentElement,
                        { classes: [{ type: 'static', value: "btn" }, { type: 'dynamic', factory: () => `${(data['variant'] ?? '') === 'outline' ? 'btn-outline-' : ((data['variant'] ?? '') === 'soft' ? 'btn-soft-' : ((data['variant'] ?? '') === 'ghost' ? 'btn-ghost-' : 'btn-'))}${data['color'] ?? 'primary'}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['size'] ?? '') === 'sm' ? 'btn-sm' : ((data['size'] ?? '') === 'lg' ? 'btn-lg' : '')}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['rounded'] ?? false) ? 'rounded-pill' : ''}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['iconOnly'] ?? false) ? 'btn-icon' : ''}`, stateKeys: ["data"] }], attrs: { "type": { type: 'binding', value: (data['type'] ?? '') === 'submit' ? 'submit' : ((data['type'] ?? '') === 'reset' ? 'reset' : 'button'), factory: () => (data['type'] ?? '') === 'submit' ? 'submit' : ((data['type'] ?? '') === 'reset' ? 'reset' : 'button'), stateKeys: ["data"] }, "aria-label": { type: 'binding', value: data['label'] ?? '', factory: () => data['label'] ?? '', stateKeys: ["data"] }, "aria-busy": { type: 'binding', value: (data['loading'] ?? false) ? 'true' : 'false', factory: () => (data['loading'] ?? false) ? 'true' : 'false', stateKeys: ["data"] } }, props: { "disabled": { type: 'binding', factory: () => (data['disabled'] ?? false) || (data['loading'] ?? false), stateKeys: ["data"] } }, events: { click: [(event: any) => $view.emit('action', data['action'] ?? '', event)] } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`r1k21r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (data['loading'] ?? false) {
                                reactiveContents.push(
                                this.html(`r1k21r1k11`, "span", parentElement, { classes: [{ type: 'static', value: "spinner-border" }, { type: 'static', value: "spinner-border-sm" }, { type: 'dynamic', factory: () => `${(data['iconOnly'] ?? false) ? '' : 'me-1'}`, stateKeys: ["data"] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } }),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            else if ((data['icon'] ?? '') !== '') {
                                reactiveContents.push(
                                this.html(`r1k21r1k21`, "i", parentElement, { classes: [{ type: 'dynamic', factory: () => `${data['icon']}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['iconOnly'] ?? false) ? '' : 'align-bottom me-1'}`, stateKeys: ["data"] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } }),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            '),
                        this.reactive(`r1k21r2`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (!(data['iconOnly'] ?? false)) {
                                reactiveContents.push(
                                this.output(`r1k21r2k1o1`, parentElement, true, ["data"], (parentElement: any) => data['label'] ?? ''),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
                        ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            })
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