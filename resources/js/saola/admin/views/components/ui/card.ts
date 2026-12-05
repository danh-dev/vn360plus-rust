import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import type {UiCard} from '@sao/admin/app/contracts/ui';



const __VIEW_PATH__ = 'admin.components.ui.card';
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
    data?: Partial<UiCard>;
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
        let {data = {}}: { data?: Partial<UiCard> } = __data__;
        __STATE__.__.register('data', data);
        const get$image = __STATE__.__.computed('image', (): string => ((data['image'] ?? '').startsWith('/') && !(data['image'] ?? '').startsWith('//')) || (data['image'] ?? '').startsWith('https://') || (data['image'] ?? '').startsWith('http://') ? (data['image'] ?? '') : '', ["data"]);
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
            const __sc1 = { classes: [{ type: 'static', value: "card-header" }] };
            const __sc2 = { classes: [{ type: 'static', value: "card-title" }, { type: 'static', value: "mb-0" }] };
            const __sc3 = { classes: [{ type: 'static', value: "card-body" }] };
            const __sc4 = { classes: [{ type: 'static', value: "card-title" }, { type: 'static', value: "mb-2" }] };
            const __sc5 = { classes: [{ type: 'static', value: "card-subtitle" }, { type: 'static', value: "text-muted" }] };
            const __sc6 = { classes: [{ type: 'static', value: "card-subtitle" }, { type: 'static', value: "text-muted" }, { type: 'static', value: "mb-2" }] };
            const __sc7 = { classes: [{ type: 'static', value: "d-flex" }, { type: 'static', value: "justify-content-end" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-2" }] };
            const __sc8 = { classes: [{ type: 'static', value: "card-footer" }, { type: 'static', value: "d-flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-2" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                { classes: [{ type: 'static', value: "card" }, { type: 'dynamic', factory: () => `${(data['color'] ?? '') !== '' ? 'border-' : ''}${data['color'] ?? ''}`, stateKeys: ["data"] }] },
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if ((data['header'] ?? '') !== '') {
                        reactiveContents.push(
                        this.html(`e1r1k11`, "div", parentElement,
                            __sc1,
                            (parentElement: any) => [
                            this.html(`e1r1k111`, "h4", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.output(`e1r1k111o1`, parentElement, true, ["data"], (parentElement: any) => data['header'])
                                ])
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.reactive(`e1r2`, "if", parentReactive, parentElement, ["data", "image"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (get$image() !== '' && (data['imagePosition'] ?? 'top') === 'top') {
                        reactiveContents.push(
                        this.html(`e1r2k11`, "img", parentElement, { classes: [{ type: 'static', value: "card-img-top" }, { type: 'static', value: "img-fluid" }], attrs: { "src": { type: 'binding', value: get$image(), factory: () => get$image(), stateKeys: ["image"] }, "alt": { type: 'binding', value: data['imageAlt'] ?? '', factory: () => data['imageAlt'] ?? '', stateKeys: ["data"] } } }),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.reactive(`e1r3`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if ((data['imagePosition'] ?? '') === 'middle' && ((data['title'] ?? '') !== '' || (data['subtitle'] ?? '') !== '')) {
                        reactiveContents.push(
                        this.html(`e1r3k11`, "div", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`e1r3k11r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if ((data['title'] ?? '') !== '') {
                                    reactiveContents.push(
                                    this.html(`e1r3k11r1k11`, "h4", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.output(`e1r3k11r1k11o1`, parentElement, true, ["data"], (parentElement: any) => data['title'])
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                '),
                            this.reactive(`e1r3k11r2`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if ((data['subtitle'] ?? '') !== '') {
                                    reactiveContents.push(
                                    this.html(`e1r3k11r2k11`, "h6", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.output(`e1r3k11r2k11o1`, parentElement, true, ["data"], (parentElement: any) => data['subtitle'])
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('            ')
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.reactive(`e1r4`, "if", parentReactive, parentElement, ["data", "image"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (get$image() !== '' && (data['imagePosition'] ?? '') === 'middle') {
                        reactiveContents.push(
                        this.html(`e1r4k11`, "img", parentElement, { classes: [{ type: 'static', value: "img-fluid" }], attrs: { "src": { type: 'binding', value: get$image(), factory: () => get$image(), stateKeys: ["image"] }, "alt": { type: 'binding', value: data['imageAlt'] ?? '', factory: () => data['imageAlt'] ?? '', stateKeys: ["data"] } } }),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.reactive(`e1r5`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if ((data['text'] ?? '') !== '' || (data['actionsInBody'] ?? false) || ((data['imagePosition'] ?? '') !== 'middle' && ((data['title'] ?? '') !== '' || (data['subtitle'] ?? '') !== ''))) {
                        reactiveContents.push(
                        this.html(`e1r5k11`, "div", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`e1r5k11r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if ((data['imagePosition'] ?? '') !== 'middle') {
                                    reactiveContents.push(
                                    this.text('                    '),
                                    this.reactive(`e1r5k11r1k1r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if ((data['title'] ?? '') !== '') {
                                            reactiveContents.push(
                                            this.html(`e1r5k11r1k1r1k11`, "h4", parentElement,
                                                __sc4,
                                                (parentElement: any) => [
                                                this.output(`e1r5k11r1k1r1k11o1`, parentElement, true, ["data"], (parentElement: any) => data['title'])
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                    '),
                                    this.reactive(`e1r5k11r1k1r2`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if ((data['subtitle'] ?? '') !== '') {
                                            reactiveContents.push(
                                            this.html(`e1r5k11r1k1r2k11`, "h6", parentElement,
                                                __sc6,
                                                (parentElement: any) => [
                                                this.output(`e1r5k11r1k1r2k11o1`, parentElement, true, ["data"], (parentElement: any) => data['subtitle'])
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                ')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                '),
                            this.html(`e1r5k111`, "p", parentElement,
                                { classes: [{ type: 'static', value: "card-text" }, { type: 'dynamic', factory: () => `${(data['actionsInBody'] ?? false) ? '' : 'mb-0'}`, stateKeys: ["data"] }] },
                                (parentElement: any) => [
                                this.output(`e1r5k111o1`, parentElement, true, ["data"], (parentElement: any) => data['text'] ?? '')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`e1r5k11r2`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (data['actionsInBody'] ?? false) {
                                    reactiveContents.push(
                                    this.html(`e1r5k11r2k11`, "div", parentElement,
                                        __sc7,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`e1r5k11r2k11l1`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(data['actions'] ?? [], (action: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.include(`e1r5k11r2k11l1c1-${action['label']}`, __base__+'components.ui.button', parentElement, [], (parentElement: any) => ({"data": action}), { "action": (id: any, event: any) => $view.emit('action', id, event) })
                                            ], (action: any) => action['label'], true, "div-1-rc-if-5-case_1-div-1-rc-if-2-case_1-div-1-foreach-1", 0)
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('            ')
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.reactive(`e1r6`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if ((data['items'] ?? []).length > 0) {
                        reactiveContents.push(
                        this.include(`e1r6k1c1`, __base__+'components.ui.list-group', parentElement, ["data"], (parentElement: any) => ({"data": {flush: true, items: data['items']}}))
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.reactive(`e1r7`, "if", parentReactive, parentElement, ["data", "image"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (get$image() !== '' && (data['imagePosition'] ?? '') === 'bottom') {
                        reactiveContents.push(
                        this.html(`e1r7k11`, "img", parentElement, { classes: [{ type: 'static', value: "card-img-bottom" }, { type: 'static', value: "img-fluid" }], attrs: { "src": { type: 'binding', value: get$image(), factory: () => get$image(), stateKeys: ["image"] }, "alt": { type: 'binding', value: data['imageAlt'] ?? '', factory: () => data['imageAlt'] ?? '', stateKeys: ["data"] } } }),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.reactive(`e1r8`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (!(data['actionsInBody'] ?? false) && (data['actions'] ?? []).length > 0) {
                        reactiveContents.push(
                        this.html(`e1r8k11`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`e1r8k11l1`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(data['actions'], (action: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.text('                '),
                                    this.reactive(`e1r8k11l1r1-${action['label']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (((action['href'] ?? '').startsWith('/') && !(action['href'] ?? '').startsWith('//')) || (action['href'] ?? '').startsWith('#') || (action['href'] ?? '').startsWith('https://') || (action['href'] ?? '').startsWith('http://')) {
                                            reactiveContents.push(
                                            this.html(`e1r8k11l1r1k11-${action['label']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "card-link" }, { type: 'dynamic', factory: () => `link-${(action['color'] ?? '') === 'link' ? 'secondary' : (action['color'] ?? 'secondary')}`, stateKeys: [] }], attrs: { "href": { type: 'binding', value: action['href'], factory: () => action['href'], stateKeys: [] } }, events: { click: [(event: any) => $view.emit('action', action['action'] ?? '', event)] } },
                                                (parentElement: any) => [
                                                this.output(`e1r8k11l1r1k11o1-${action['label']}`, parentElement, true, [], (parentElement: any) => action['label']),
                                                this.text(' '),
                                                this.text('\n'),
                                                this.reactive(`e1r8k11l1r1k11r1-${action['label']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if ((action['icon'] ?? '') !== '') {
                                                        reactiveContents.push(
                                                        this.html(`e1r8k11l1r1k11r1k11-${action['label']}`, "i", parentElement, { classes: [{ type: 'static', value: "ms-1" }, { type: 'static', value: "align-middle" }, { type: 'static', value: "lh-1" }, { type: 'dynamic', factory: () => `${action['icon']}`, stateKeys: [] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } }),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                })
                                                ]),
                                            this.text('\n'),
                                            this.text('                ')
                                            );
                                        }
                                        else {
                                            reactiveContents.push(
                                            this.html(`e1r8k11l1r1k21-${action['label']}`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-link" }, { type: 'static', value: "p-0" }, { type: 'static', value: "shadow-none" }, { type: 'static', value: "card-link" }, { type: 'dynamic', factory: () => `link-${(action['color'] ?? '') === 'link' ? 'secondary' : (action['color'] ?? 'secondary')}`, stateKeys: [] }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => action['disabled'] ?? false, stateKeys: [] } }, events: { click: [(event: any) => $view.emit('action', action['action'] ?? '', event)] } },
                                                (parentElement: any) => [
                                                this.output(`e1r8k11l1r1k21o1-${action['label']}`, parentElement, true, [], (parentElement: any) => action['label']),
                                                this.text(' '),
                                                this.text('\n'),
                                                this.reactive(`e1r8k11l1r1k21r1-${action['label']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if ((action['icon'] ?? '') !== '') {
                                                        reactiveContents.push(
                                                        this.html(`e1r8k11l1r1k21r1k11-${action['label']}`, "i", parentElement, { classes: [{ type: 'static', value: "ms-1" }, { type: 'static', value: "align-middle" }, { type: 'static', value: "lh-1" }, { type: 'dynamic', factory: () => `${action['icon']}`, stateKeys: [] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } }),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                })
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('            ')
                                ], (action: any) => action['label'], true, "div-1-rc-if-8-case_1-div-1-foreach-1", 0)
                            }),
                            this.text('        ')
                            ]),
                        this.text('\n')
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