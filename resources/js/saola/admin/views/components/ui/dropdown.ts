import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import type {UiDropdown} from '@sao/admin/app/contracts/ui';

                                         
                                                                                                                                                              


const __VIEW_PATH__ = 'admin.components.ui.dropdown';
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
    data?: Partial<UiDropdown>;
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
        let {data = {}}: { data?: Partial<UiDropdown> } = __data__;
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


        App.Admin.controllers.ui($view, () => data, 'dropdown');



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
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                { classes: [{ type: 'static', value: "dropdown" }], attrs: { "id": { type: 'binding', value: data['id'], factory: () => data['id'], stateKeys: ["data"] } }, events: { keydown: [{"handler":"keydown","params":["@EVENT"]}] } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e11`, "button", parentElement,
                    { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "dropdown-toggle" }, { type: 'dynamic', factory: () => `btn-${data['color'] ?? 'primary'}`, stateKeys: ["data"] }], attrs: { "type": { type: 'static', value: "button" }, "data-ui-trigger": { type: 'static', value: true }, "aria-haspopup": { type: 'static', value: "menu" }, "id": { type: 'binding', value: `${data['id']}-trigger`, factory: () => `${data['id']}-trigger`, stateKeys: ["data"] }, "aria-expanded": { type: 'binding', value: open ? 'true' : 'false', factory: () => open ? 'true' : 'false', stateKeys: ["open"] }, "aria-controls": { type: 'binding', value: `${data['id']}-menu`, factory: () => `${data['id']}-menu`, stateKeys: ["data"] } }, events: { click: [{"handler":"toggle","params":["@EVENT"]}] } },
                    (parentElement: any) => [
                    this.output(`e11o1`, parentElement, true, ["data"], (parentElement: any) => data['label'] ?? '')
                    ]),
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["open"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (open) {
                        reactiveContents.push(
                        this.html(`e1r1k11`, "div", parentElement,
                            { classes: [{ type: 'static', value: "dropdown-menu" }, { type: 'static', value: "show" }, { type: 'dynamic', factory: () => `${(data['align'] ?? '') === 'end' ? 'dropdown-menu-end' : ''}`, stateKeys: ["data"] }], attrs: { "role": { type: 'static', value: "menu" }, "id": { type: 'binding', value: `${data['id']}-menu`, factory: () => `${data['id']}-menu`, stateKeys: ["data"] }, "aria-labelledby": { type: 'binding', value: `${data['id']}-trigger`, factory: () => `${data['id']}-trigger`, stateKeys: ["data"] } } },
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`e1r1k11l1`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(data['items'] ?? [], (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`e1r1k11l11-${item['id']}`, "button", parentElement,
                                        { classes: [{ type: 'static', value: "dropdown-item" }], attrs: { "type": { type: 'static', value: "button" }, "role": { type: 'static', value: "menuitem" } }, props: { "disabled": { type: 'binding', factory: () => item['disabled'] ?? false, stateKeys: [] } }, events: { click: [{"handler":"choose","params":[item['id']]}] } },
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`e1r1k11l11r1-${item['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if ((item['icon'] ?? '') !== '') {
                                                reactiveContents.push(
                                                this.html(`e1r1k11l11r1k11-${item['id']}`, "i", parentElement, { classes: [{ type: 'static', value: "align-middle" }, { type: 'static', value: "me-2" }, { type: 'dynamic', factory: () => `${item['icon']}`, stateKeys: [] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } }),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.output(`e1r1k11l11o1-${item['id']}`, parentElement, true, [], (parentElement: any) => item['label']),
                                        this.text('\n'),
                                        this.text('                ')
                                        ]),
                                    this.text('\n')
                                ], (item: any) => item['id'], true, "div-1-rc-if-1-case_1-div-1-foreach-1", 1, [])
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