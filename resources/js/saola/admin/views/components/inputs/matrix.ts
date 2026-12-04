import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.components.inputs.matrix';
const __VIEW_NAMESPACE__ = 'admin.components.inputs.';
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
    field?: any;
    error?: string;
    locked?: boolean;
    onChange?: any;
    onMedia?: any;
    mediaAvailable?: boolean;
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
        let {field = {}, error = '', locked = false, onChange = null, onMedia = null, mediaAvailable = false}: { field?: any; error?: string; locked?: boolean; onChange?: any; onMedia?: any; mediaAvailable?: boolean } = __data__;
        __STATE__.__.register('field', field);
        __STATE__.__.register('error', error);
        __STATE__.__.register('locked', locked);
        __STATE__.__.register('onChange', onChange);
        __STATE__.__.register('onMedia', onMedia);
        __STATE__.__.register('mediaAvailable', mediaAvailable);
        __UPDATE_DATA_TRAIT__.field = (__next: any) => { field = __next; updateStateByKey('field', __next); };
        __UPDATE_DATA_TRAIT__.error = (__next: any) => { error = __next; updateStateByKey('error', __next); };
        __UPDATE_DATA_TRAIT__.locked = (__next: any) => { locked = __next; updateStateByKey('locked', __next); };
        __UPDATE_DATA_TRAIT__.onChange = (__next: any) => { onChange = __next; updateStateByKey('onChange', __next); };
        __UPDATE_DATA_TRAIT__.onMedia = (__next: any) => { onMedia = __next; updateStateByKey('onMedia', __next); };
        __UPDATE_DATA_TRAIT__.mediaAvailable = (__next: any) => { mediaAvailable = __next; updateStateByKey('mediaAvailable', __next); };
        const __VARIABLE_LIST__: any = ["field", "error", "locked", "onChange", "onMedia", "mediaAvailable"];


        App.Admin.controllers.input($view, () => ({field, error, locked, onChange, onMedia, mediaAvailable}));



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
            const __sc1 = { classes: [{ type: 'static', value: "table" }, { type: 'static', value: "table-sm" }, { type: 'static', value: "align-middle" }, { type: 'static', value: "sa-admin-matrix-table" }] };
            const __sc2 = { classes: [{ type: 'static', value: "sa-admin-matrix-name" }], attrs: { "scope": { type: 'static', value: "col" } } };
            const __sc3 = { classes: [{ type: 'static', value: "sa-admin-matrix-cell" }], attrs: { "scope": { type: 'static', value: "col" } } };
            const __sc4 = { classes: [{ type: 'static', value: "sa-admin-choice" }] };
            const __sc5 = { classes: [{ type: 'static', value: "sa-admin-matrix-name" }], attrs: { "scope": { type: 'static', value: "row" } } };
            const __sc6 = { classes: [{ type: 'static', value: "sa-admin-matrix-cell" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                { classes: [{ type: 'static', value: "sa-admin-matrix" }, { type: 'static', value: "table-responsive" }], attrs: { "tabindex": { type: 'static', value: "-1" }, "role": { type: 'static', value: "group" }, "id": { type: 'binding', value: `resource-field-${field['key']}`, factory: () => `resource-field-${field['key']}`, stateKeys: ["field"] }, "aria-labelledby": { type: 'binding', value: `resource-label-${field['key']}`, factory: () => `resource-label-${field['key']}`, stateKeys: ["field"] }, "aria-describedby": { type: 'binding', value: `resource-help-${field['key']} resource-error-${field['key']}`, factory: () => `resource-help-${field['key']} resource-error-${field['key']}`, stateKeys: ["field"] }, "aria-invalid": { type: 'binding', value: error ? 'true' : 'false', factory: () => error ? 'true' : 'false', stateKeys: ["error"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`e11`, "table", parentElement,
                    __sc1,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`e111`, "thead", parentElement, {}, (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`e1111`, "tr", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`e11111`, "th", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text(String(App.Helper.text('admin.matrix.item') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`e11112`, "th", parentElement,
                                __sc3,
                                (parentElement: any) => [
                                this.html(`e111121`, "label", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.html(`e1111211`, "input", parentElement, { classes: [{ type: 'static', value: "form-check-input" }], attrs: { "type": { type: 'static', value: "checkbox" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.matrix.all'), factory: () => App.Helper.text('admin.matrix.all'), stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => field['matrix']['all'], stateKeys: ["field"] }, "disabled": { type: 'binding', factory: () => locked || field['readOnly'], stateKeys: ["field", "locked"] } }, events: { change: [{"handler":"toggleMany","params":[field['matrix']['values'],"@EVENT"]}] } }),
                                    this.html(`e1111212`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.matrix.all') ?? ''))
                                    ])
                                    ])
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`e1111l1`, "foreach", parentReactive, parentElement, ["field"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(field['matrix']['headers'], (header: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.text('                            '),
                                    this.html(`e1111l11-${header['key']}`, "th", parentElement,
                                        __sc3,
                                        (parentElement: any) => [
                                        this.html(`e1111l111-${header['key']}`, "label", parentElement,
                                            __sc4,
                                            (parentElement: any) => [
                                            this.html(`e1111l1111-${header['key']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-check-input" }], attrs: { "type": { type: 'static', value: "checkbox" }, "aria-label": { type: 'binding', value: (header['label'] ?? '') ? header['label'] : App.Helper.text(header['labelKey']), factory: () => (header['label'] ?? '') ? header['label'] : App.Helper.text(header['labelKey']), stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => header['all'], stateKeys: [] }, "disabled": { type: 'binding', factory: () => locked || field['readOnly'] || !header['any'], stateKeys: ["field", "locked"] } }, events: { change: [{"handler":"toggleMany","params":[header['values'],"@EVENT"]}] } }),
                                            this.html(`e1111l1112-${header['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                this.output(`e1111l1112o1-${header['key']}`, parentElement, true, [], (parentElement: any) => (header['label'] ?? '') ? header['label'] : App.Helper.text(header['labelKey']))
                                            ])
                                            ])
                                        ]),
                                    this.text('\n'),
                                    this.text('                        ')
                                ], (header: any) => header['key'], true, "div-1-table-1-thead-1-tr-1-foreach-1", 0)
                            }),
                            this.text('                    ')
                        ]),
                        this.text('\n'),
                        this.text('                ')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`e112`, "tbody", parentElement, {}, (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`e112l1`, "foreach", parentReactive, parentElement, ["field"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(field['matrix']['rows'], (row: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.text('                        '),
                                this.html(`e112l11-${row['key']}`, "tr", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-matrix-row" }, { type: 'dynamic', factory: () => `sa-admin-matrix-${row['kind']}`, stateKeys: [] }, { type: 'dynamic', factory: () => `sa-admin-matrix-depth-${row['depth']}`, stateKeys: [] }] },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`e112l111-${row['key']}`, "th", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.output(`e112l111o1-${row['key']}`, parentElement, true, [], (parentElement: any) => (row['label'] ?? '') ? row['label'] : App.Helper.text(row['labelKey']))
                                        ]),
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`e112l112-${row['key']}`, "td", parentElement,
                                        __sc6,
                                        (parentElement: any) => [
                                        this.html(`e112l1121-${row['key']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-check-input" }], attrs: { "type": { type: 'static', value: "checkbox" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.matrix.all'), factory: () => App.Helper.text('admin.matrix.all'), stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => row['all'], stateKeys: [] }, "disabled": { type: 'binding', factory: () => locked || field['readOnly'] || !row['any'], stateKeys: ["field", "locked"] } }, events: { change: [{"handler":"toggleMany","params":[row['values'],"@EVENT"]}] } })
                                        ]),
                                    this.text('\n'),
                                    this.text('                            '),
                                    ...this.__foreach(row['cells'], (cell: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.text('                                '),
                                            this.html(`e112l11l11-${row['key']}-${__loopIdentity}`, "td", parentElement,
                                                __sc6,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.reactive(`e112l11l11r1-${row['key']}-${__loopIdentity}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (cell['enabled']) {
                                                        reactiveContents.push(
                                                        this.html(`e112l11l11r1k11-${row['key']}-${__loopIdentity}`, "input", parentElement, { classes: [{ type: 'static', value: "form-check-input" }], attrs: { "type": { type: 'static', value: "checkbox" } }, props: { "checked": { type: 'binding', factory: () => cell['all'], stateKeys: [] }, "disabled": { type: 'binding', factory: () => locked || field['readOnly'], stateKeys: ["field", "locked"] } }, events: { change: [{"handler":"toggleMany","params":[cell['values'],"@EVENT"]}] } }),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                })
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                    ], undefined, true, "div-1-table-1-tbody-2-foreach-1-tr-1-foreach-1", 0),
                                    this.text('                        ')
                                    ]),
                                this.text('\n'),
                                this.text('                    ')
                            ], (row: any) => row['key'], true, "div-1-table-1-tbody-2-foreach-1", 0)
                        }),
                        this.text('                ')
                    ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('        ')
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