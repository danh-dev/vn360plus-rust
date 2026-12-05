import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';

import type {UiAccordion} from '@sao/admin/app/contracts/ui';

                                          
                                                                                                                                                              


const __VIEW_PATH__ = 'admin.components.ui.accordion';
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
    data?: Partial<UiAccordion>;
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
        let {data = {}}: { data?: Partial<UiAccordion> } = __data__;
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


        App.Admin.controllers.ui($view, () => data, 'accordion');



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
            const __sc1 = { classes: [{ type: 'static', value: "accordion-item" }] };
            const __sc2 = { classes: [{ type: 'static', value: "accordion-header" }] };
            const __sc3 = { classes: [{ type: 'static', value: "accordion-body" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                { classes: [{ type: 'static', value: "accordion" }, { type: 'dynamic', factory: () => `${(data['flush'] ?? false) ? 'accordion-flush' : ''}`, stateKeys: ["data"] }], attrs: { "id": { type: 'binding', value: data['id'], factory: () => data['id'], stateKeys: ["data"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1l1`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(data['items'] ?? [], (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`e1l11-${item['id']}`, "div", parentElement,
                            __sc1,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.html(`e1l111-${item['id']}`, "h2", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.html(`e1l1111-${item['id']}`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "accordion-button" }, { type: 'binding', value: "collapsed", factory: () => !expanded.includes(item['id']), stateKeys: ["expanded"] }], attrs: { "type": { type: 'static', value: "button" }, "id": { type: 'binding', value: `${data['id']}-heading-${item['id']}`, factory: () => `${data['id']}-heading-${item['id']}`, stateKeys: ["data"] }, "aria-expanded": { type: 'binding', value: expanded.includes(item['id']) ? 'true' : 'false', factory: () => expanded.includes(item['id']) ? 'true' : 'false', stateKeys: ["expanded"] }, "aria-controls": { type: 'binding', value: `${data['id']}-panel-${item['id']}`, factory: () => `${data['id']}-panel-${item['id']}`, stateKeys: ["data"] } }, props: { "disabled": { type: 'binding', factory: () => item['disabled'] ?? false, stateKeys: [] } }, events: { click: [{"handler":"expand","params":[item['id']]}] } },
                                    (parentElement: any) => [
                                    this.output(`e1l1111o1-${item['id']}`, parentElement, true, [], (parentElement: any) => item['label'])
                                    ])
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.html(`e1l112-${item['id']}`, "div", parentElement,
                                { classes: [{ type: 'static', value: "accordion-collapse collapse" }, { type: 'binding', value: "show", factory: () => expanded.includes(item['id']), stateKeys: ["expanded"] }], attrs: { "role": { type: 'static', value: "region" }, "id": { type: 'binding', value: `${data['id']}-panel-${item['id']}`, factory: () => `${data['id']}-panel-${item['id']}`, stateKeys: ["data"] }, "aria-labelledby": { type: 'binding', value: `${data['id']}-heading-${item['id']}`, factory: () => `${data['id']}-heading-${item['id']}`, stateKeys: ["data"] } } },
                                (parentElement: any) => [
                                this.html(`e1l1121-${item['id']}`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.output(`e1l1121o1-${item['id']}`, parentElement, true, [], (parentElement: any) => item['text'] ?? '')
                                    ])
                                ]),
                            this.text('\n'),
                            this.text('        ')
                            ]),
                        this.text('\n')
                    ], (item: any) => item['id'], true, "div-1-foreach-1", 0)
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