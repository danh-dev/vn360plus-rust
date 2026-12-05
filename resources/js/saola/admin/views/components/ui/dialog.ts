import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import type {UiDialog} from '@sao/admin/app/contracts/ui';

                                       
                                                                                                                                                              


const __VIEW_PATH__ = 'admin.components.ui.dialog';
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
    data?: Partial<UiDialog>;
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
        let {data = {}}: { data?: Partial<UiDialog> } = __data__;
        __STATE__.__.register('data', data);
        const set$open = __STATE__.__.register('open');
        let open: boolean = data['open'] ?? false;
        const setOpen = (state: boolean) => {
            open = state;
            set$open(state);
        };
        __STATE__.__.setters.setOpen = setOpen;
        __STATE__.__.setters.open = setOpen;
        const update$open = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('open', value);
                open = value;
            }
        };
        const set$active = __STATE__.__.register('active');
        let active: string = data['active'] ?? '';
        const setActive = (state: string) => {
            active = state;
            set$active(state);
        };
        __STATE__.__.setters.setActive = setActive;
        __STATE__.__.setters.active = setActive;
        const update$active = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('active', value);
                active = value;
            }
        };
        const set$expanded = __STATE__.__.register('expanded');
        let expanded: string[] = data['expanded'] ?? [];
        const setExpanded = (state: string[]) => {
            expanded = state;
            set$expanded(state);
        };
        __STATE__.__.setters.setExpanded = setExpanded;
        __STATE__.__.setters.expanded = setExpanded;
        const update$expanded = (value: string[]) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('expanded', value);
                expanded = value;
            }
        };
        const set$visible = __STATE__.__.register('visible');
        let visible: boolean = true;
        const setVisible = (state: boolean) => {
            visible = state;
            set$visible(state);
        };
        __STATE__.__.setters.setVisible = setVisible;
        __STATE__.__.setters.visible = setVisible;
        const update$visible = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('visible', value);
                visible = value;
            }
        };
        __UPDATE_DATA_TRAIT__.data = (__next: any) => { data = __next; updateStateByKey('data', __next); };
        const __VARIABLE_LIST__: any = ["data"];


        App.Admin.controllers.ui($view, () => data, 'dialog');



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
                update$open(data['open'] ?? false);
                update$active(data['active'] ?? '');
                update$expanded(data['expanded'] ?? []);
                update$visible(true);
                // Finally lock state updates
                lockUpdateRealState();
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
                if (data.hasOwnProperty('data')) { update$open(data['open'] ?? false); }
                if (data.hasOwnProperty('data')) { update$active(data['active'] ?? ''); }
                if (data.hasOwnProperty('data')) { update$expanded(data['expanded'] ?? []); }
                // Finally lock state updates
                lockUpdateRealState();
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
            const __sc1 = { classes: [{ type: 'static', value: "offcanvas-header" }] };
            const __sc2 = { classes: [{ type: 'static', value: "offcanvas-body" }] };
            const __sc3 = { classes: [{ type: 'static', value: "modal-backdrop" }, { type: 'static', value: "fade" }, { type: 'static', value: "show" }] };
            const __sc4 = { classes: [{ type: 'static', value: "modal-header" }] };
            const __sc5 = { classes: [{ type: 'static', value: "modal-body" }] };
            const __sc6 = { classes: [{ type: 'static', value: "modal-footer" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                { attrs: { "id": { type: 'binding', value: data['id'], factory: () => data['id'], stateKeys: ["data"] } }, events: { keydown: [{"handler":"keydown","params":["@EVENT"]}] } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e11`, "button", parentElement,
                    { classes: [{ type: 'static', value: "btn" }, { type: 'dynamic', factory: () => `btn-${data['color'] ?? 'primary'}`, stateKeys: ["data"] }], attrs: { "type": { type: 'static', value: "button" }, "data-ui-trigger": { type: 'static', value: true }, "aria-haspopup": { type: 'static', value: "dialog" }, "aria-expanded": { type: 'binding', value: open ? 'true' : 'false', factory: () => open ? 'true' : 'false', stateKeys: ["open"] }, "aria-controls": { type: 'binding', value: `${data['id']}-panel`, factory: () => `${data['id']}-panel`, stateKeys: ["data"] } }, events: { click: [{"handler":"toggle","params":["@EVENT"]}] } },
                    (parentElement: any) => [
                    this.output(`e11o1`, parentElement, true, ["data"], (parentElement: any) => data['label'] ?? '')
                    ]),
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["open"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (open) {
                        reactiveContents.push(
                        this.text('            '),
                        this.reactive(`e1r1k1r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if ((data['variant'] ?? '') === 'drawer') {
                                reactiveContents.push(
                                this.text('                '),
                                this.html(`e1r1k1r1k11`, "div", parentElement, { classes: [{ type: 'static', value: "offcanvas-backdrop" }, { type: 'static', value: "fade" }, { type: 'static', value: "show" }], events: { click: [{"handler":"backdrop","params":["@EVENT"]}] } }),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`e1r1k1r1k12`, "div", parentElement,
                                    { classes: [{ type: 'static', value: "offcanvas" }, { type: 'static', value: "show" }, { type: 'dynamic', factory: () => `offcanvas-${(data['placement'] ?? '') === 'start' ? 'start' : ((data['placement'] ?? '') === 'top' ? 'top' : ((data['placement'] ?? '') === 'bottom' ? 'bottom' : 'end'))}`, stateKeys: ["data"] }], attrs: { "role": { type: 'static', value: "dialog" }, "aria-modal": { type: 'static', value: "true" }, "tabindex": { type: 'static', value: "-1" }, "id": { type: 'binding', value: `${data['id']}-panel`, factory: () => `${data['id']}-panel`, stateKeys: ["data"] }, "aria-labelledby": { type: 'binding', value: `${data['id']}-title`, factory: () => `${data['id']}-title`, stateKeys: ["data"] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`e1r1k1r1k121`, "div", parentElement,
                                        __sc1,
                                        (parentElement: any) => [
                                        this.html(`e1r1k1r1k1211`, "h5", parentElement,
                                            { classes: [{ type: 'static', value: "offcanvas-title" }], attrs: { "id": { type: 'binding', value: `${data['id']}-title`, factory: () => `${data['id']}-title`, stateKeys: ["data"] } } },
                                            (parentElement: any) => [
                                            this.output(`e1r1k1r1k1211o1`, parentElement, true, ["data"], (parentElement: any) => data['title'] ?? '')
                                            ]),
                                        this.html(`e1r1k1r1k1212`, "button", parentElement, { classes: [{ type: 'static', value: "btn-close" }], attrs: { "type": { type: 'static', value: "button" }, "aria-label": { type: 'binding', value: data['closeLabel'] ?? '', factory: () => data['closeLabel'] ?? '', stateKeys: ["data"] } }, events: { click: [{"handler":"close","params":[]}] } })
                                        ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`e1r1k1r1k122`, "div", parentElement,
                                        __sc2,
                                        (parentElement: any) => [
                                        this.html(`e1r1k1r1k1221`, "p", parentElement, {}, (parentElement: any) => [
                                            this.output(`e1r1k1r1k1221o1`, parentElement, true, ["data"], (parentElement: any) => data['text'] ?? '')
                                        ]),
                                        this.text('\n'),
                                        this.blockOutlet(`e1r1k1r1k122b1`, "body", parentElement)
                                        ]),
                                    this.text('\n'),
                                    this.text('                ')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.text('                '),
                                this.html(`e1r1k1r1k21`, "div", parentElement, __sc3),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`e1r1k1r1k22`, "div", parentElement,
                                    { classes: [{ type: 'static', value: "modal" }, { type: 'static', value: "fade" }, { type: 'static', value: "show" }, { type: 'static', value: "d-block" }], attrs: { "role": { type: 'static', value: "presentation" } }, events: { click: [{"handler":"backdrop","params":["@EVENT"]}] } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`e1r1k1r1k221`, "div", parentElement,
                                        { classes: [{ type: 'static', value: "modal-dialog" }, { type: 'dynamic', factory: () => `${(data['size'] ?? '') === 'lg' ? 'modal-lg' : ((data['size'] ?? '') === 'sm' ? 'modal-sm' : ((data['size'] ?? '') === 'xl' ? 'modal-xl' : ''))}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['centered'] ?? false) ? 'modal-dialog-centered' : ''}`, stateKeys: ["data"] }, { type: 'dynamic', factory: () => `${(data['scrollable'] ?? false) ? 'modal-dialog-scrollable' : ''}`, stateKeys: ["data"] }] },
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.html(`e1r1k1r1k2211`, "div", parentElement,
                                            { classes: [{ type: 'static', value: "modal-content" }], attrs: { "role": { type: 'static', value: "dialog" }, "aria-modal": { type: 'static', value: "true" }, "tabindex": { type: 'static', value: "-1" }, "id": { type: 'binding', value: `${data['id']}-panel`, factory: () => `${data['id']}-panel`, stateKeys: ["data"] }, "aria-labelledby": { type: 'binding', value: `${data['id']}-title`, factory: () => `${data['id']}-title`, stateKeys: ["data"] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`e1r1k1r1k22111`, "div", parentElement,
                                                __sc4,
                                                (parentElement: any) => [
                                                this.html(`e1r1k1r1k221111`, "h5", parentElement,
                                                    { classes: [{ type: 'static', value: "modal-title" }], attrs: { "id": { type: 'binding', value: `${data['id']}-title`, factory: () => `${data['id']}-title`, stateKeys: ["data"] } } },
                                                    (parentElement: any) => [
                                                    this.output(`e1r1k1r1k221111o1`, parentElement, true, ["data"], (parentElement: any) => data['title'] ?? '')
                                                    ]),
                                                this.html(`e1r1k1r1k221112`, "button", parentElement, { classes: [{ type: 'static', value: "btn-close" }], attrs: { "type": { type: 'static', value: "button" }, "aria-label": { type: 'binding', value: data['closeLabel'] ?? '', factory: () => data['closeLabel'] ?? '', stateKeys: ["data"] } }, events: { click: [{"handler":"close","params":[]}] } })
                                                ]),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`e1r1k1r1k22112`, "div", parentElement,
                                                __sc5,
                                                (parentElement: any) => [
                                                this.html(`e1r1k1r1k221121`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.output(`e1r1k1r1k221121o1`, parentElement, true, ["data"], (parentElement: any) => data['text'] ?? '')
                                                ]),
                                                this.text('\n'),
                                                this.blockOutlet(`e1r1k1r1k22112b1`, "body", parentElement)
                                                ]),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.reactive(`e1r1k1r1k2211r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if ((data['actions'] ?? []).length > 0) {
                                                    reactiveContents.push(
                                                    this.html(`e1r1k1r1k2211r1k11`, "div", parentElement,
                                                        __sc6,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.reactive(`e1r1k1r1k2211r1k11l1`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                            return this.__foreach(data['actions'], (action: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                this.include(`e1r1k1r1k2211r1k11l1c1-${action['label']}`, __base__+'components.ui.button', parentElement, [], (parentElement: any) => ({"data": action}), { "action": (id: any, event: any) => $view.emit('action', id, event) })
                                                            ], (action: any) => action['label'], true, "div-1-rc-if-1-case_1-rc-if-1-case_2-div-2-div-1-div-1-rc-if-1-case_1-div-1-foreach-1", 0)
                                                        })
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                        ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                    ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                ')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('        ')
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