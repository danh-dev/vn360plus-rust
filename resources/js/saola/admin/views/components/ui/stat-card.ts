import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import type {UiStatCard} from '@sao/admin/app/contracts/ui';



const __VIEW_PATH__ = 'admin.components.ui.stat-card';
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
    data?: Partial<UiStatCard>;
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
        let {data = {}}: { data?: Partial<UiStatCard> } = __data__;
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
            const __sc1 = { classes: [{ type: 'static', value: "card-body" }] };
            const __sc2 = { classes: [{ type: 'static', value: "d-flex" }, { type: 'static', value: "align-items-center" }] };
            const __sc3 = { classes: [{ type: 'static', value: "flex-grow-1" }, { type: 'static', value: "overflow-hidden" }] };
            const __sc4 = { classes: [{ type: 'static', value: "flex-shrink-0" }] };
            const __sc5 = { classes: [{ type: 'static', value: "d-flex" }, { type: 'static', value: "align-items-end" }, { type: 'static', value: "justify-content-between" }, { type: 'static', value: "mt-4" }] };
            const __sc6 = { classes: [{ type: 'static', value: "avatar-sm" }, { type: 'static', value: "flex-shrink-0" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                { classes: [{ type: 'static', value: "card" }, { type: 'static', value: "card-animate" }, { type: 'dynamic', factory: () => `${(data['filled'] ?? false) ? 'bg-' : ''}${(data['filled'] ?? false) ? (data['color'] ?? 'primary') : ''}`, stateKeys: ["data"] }] },
                (parentElement: any) => [
                this.html(`e11`, "div", parentElement,
                    __sc1,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`e111`, "div", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.html(`e1111`, "div", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.html(`e11111`, "p", parentElement,
                                { classes: [{ type: 'static', value: "text-uppercase" }, { type: 'static', value: "fw-medium" }, { type: 'static', value: "text-truncate" }, { type: 'static', value: "mb-0" }, { type: 'dynamic', factory: () => `${(data['filled'] ?? false) ? 'text-white-50' : 'text-muted'}`, stateKeys: ["data"] }] },
                                (parentElement: any) => [
                                this.output(`e11111o1`, parentElement, true, ["data"], (parentElement: any) => data['label'] ?? '')
                                ])
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`e111r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if ((data['change'] ?? '') !== '') {
                                reactiveContents.push(
                                this.html(`e111r1k11`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.html(`e111r1k111`, "h5", parentElement,
                                        { classes: [{ type: 'static', value: "fs-14" }, { type: 'static', value: "mb-0" }, { type: 'dynamic', factory: () => `${(data['filled'] ?? false) ? 'text-white' : ((data['trend'] ?? '') === 'down' ? 'text-danger' : ((data['trend'] ?? '') === 'up' ? 'text-success' : 'text-muted'))}`, stateKeys: ["data"] }] },
                                        (parentElement: any) => [
                                        this.html(`e111r1k1111`, "i", parentElement, { classes: [{ type: 'static', value: "fs-13" }, { type: 'static', value: "align-middle" }, { type: 'dynamic', factory: () => `${(data['trend'] ?? '') === 'down' ? 'ri-arrow-right-down-line' : ((data['trend'] ?? '') === 'up' ? 'ri-arrow-right-up-line' : 'ri-subtract-line')}`, stateKeys: ["data"] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } }),
                                        this.text(' '),
                                        this.output(`e111r1k111o1`, parentElement, true, ["data"], (parentElement: any) => data['change'])
                                        ])
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`e112`, "div", parentElement,
                        __sc5,
                        (parentElement: any) => [
                        this.html(`e1121`, "div", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.html(`e11211`, "h4", parentElement,
                                { classes: [{ type: 'static', value: "fs-22" }, { type: 'static', value: "fw-semibold" }, { type: 'static', value: "ff-secondary" }, { type: 'static', value: "mb-4" }, { type: 'dynamic', factory: () => `${(data['filled'] ?? false) ? 'text-white' : ''}`, stateKeys: ["data"] }] },
                                (parentElement: any) => [
                                this.output(`e11211o1`, parentElement, true, ["data"], (parentElement: any) => data['value'] ?? '')
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`e1121r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if ((data['caption'] ?? '') !== '') {
                                    reactiveContents.push(
                                    this.html(`e1121r1k11`, "p", parentElement,
                                        { classes: [{ type: 'static', value: "mb-0" }, { type: 'dynamic', factory: () => `${(data['filled'] ?? false) ? 'text-white-50' : 'text-muted'}`, stateKeys: ["data"] }] },
                                        (parentElement: any) => [
                                        this.output(`e1121r1k11o1`, parentElement, true, ["data"], (parentElement: any) => data['caption'])
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('            '),
                            this.reactive(`e1121r2`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (data['link'] ?? null) {
                                    reactiveContents.push(
                                    this.include(`e1121r2k1c1`, __base__+'components.ui.button', parentElement, ["data"], (parentElement: any) => ({"data": data['link']}), { "action": (id: any, event: any) => $view.emit('action', id, event) })
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('        ')
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`e112r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if ((data['icon'] ?? '') !== '') {
                                reactiveContents.push(
                                this.html(`e112r1k11`, "div", parentElement,
                                    __sc6,
                                    (parentElement: any) => [
                                    this.html(`e112r1k111`, "span", parentElement,
                                        { classes: [{ type: 'static', value: "avatar-title" }, { type: 'static', value: "rounded" }, { type: 'static', value: "fs-3" }, { type: 'dynamic', factory: () => `${(data['filled'] ?? false) ? 'bg-white-subtle text-white' : 'bg-'}${(data['filled'] ?? false) ? '' : (data['color'] ?? 'primary')}${(data['filled'] ?? false) ? '' : '-subtle text-'}${(data['filled'] ?? false) ? '' : (data['color'] ?? 'primary')}`, stateKeys: ["data"] }] },
                                        (parentElement: any) => [
                                        this.html(`e112r1k1111`, "i", parentElement, { classes: [{ type: 'dynamic', factory: () => `${data['icon']}`, stateKeys: ["data"] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } })
                                        ])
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