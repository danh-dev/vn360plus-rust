import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.components.input';
const __VIEW_NAMESPACE__ = 'admin.components.';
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
    inputKinds?: any;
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
        let {field = {}, error = '', locked = false, onChange = null, onMedia = null, mediaAvailable = false, inputKinds = {"boolean": "boolean", "switch": "boolean", "matrix": "matrix", "radio": "radio", "checkboxes": "radio", "select": "select", "relation": "select", "multiselect": "multiselect", "image": "media", "media": "media", "tags": "tags", "textarea": "textarea", "markdown": "textarea", "richtext": "textarea", "json": "textarea"}}: { field?: any; error?: string; locked?: boolean; onChange?: any; onMedia?: any; mediaAvailable?: boolean; inputKinds?: any } = __data__;
        __STATE__.__.register('field', field);
        __STATE__.__.register('error', error);
        __STATE__.__.register('locked', locked);
        __STATE__.__.register('onChange', onChange);
        __STATE__.__.register('onMedia', onMedia);
        __STATE__.__.register('mediaAvailable', mediaAvailable);
        __STATE__.__.register('inputKinds', inputKinds);
        __UPDATE_DATA_TRAIT__.field = (__next: any) => { field = __next; updateStateByKey('field', __next); };
        __UPDATE_DATA_TRAIT__.error = (__next: any) => { error = __next; updateStateByKey('error', __next); };
        __UPDATE_DATA_TRAIT__.locked = (__next: any) => { locked = __next; updateStateByKey('locked', __next); };
        __UPDATE_DATA_TRAIT__.onChange = (__next: any) => { onChange = __next; updateStateByKey('onChange', __next); };
        __UPDATE_DATA_TRAIT__.onMedia = (__next: any) => { onMedia = __next; updateStateByKey('onMedia', __next); };
        __UPDATE_DATA_TRAIT__.mediaAvailable = (__next: any) => { mediaAvailable = __next; updateStateByKey('mediaAvailable', __next); };
        __UPDATE_DATA_TRAIT__.inputKinds = (__next: any) => { inputKinds = __next; updateStateByKey('inputKinds', __next); };
        const __VARIABLE_LIST__: any = ["field", "error", "locked", "onChange", "onMedia", "mediaAvailable", "inputKinds"];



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
            const __sc1 = { classes: [{ type: 'static', value: "sa-admin-required" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                { classes: [{ type: 'static', value: "sa-admin-input" }], attrs: { "data-input-template": { type: 'binding', value: field['template'] ?? field['type'], factory: () => field['template'] ?? field['type'], stateKeys: ["field"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e11`, "label", parentElement,
                    { attrs: { "id": { type: 'binding', value: `resource-label-${field['key']}`, factory: () => `resource-label-${field['key']}`, stateKeys: ["field"] }, "for": { type: 'binding', value: `resource-field-${field['key']}`, factory: () => `resource-field-${field['key']}`, stateKeys: ["field"] } } },
                    (parentElement: any) => [
                    this.output(`e11o1`, parentElement, true, ["field"], (parentElement: any) => App.Helper.text(field['labelKey'])),
                    this.text(' '),
                    this.text('\n'),
                    this.reactive(`e11r1`, "if", parentReactive, parentElement, ["field"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (field['required'] && !field['readOnly']) {
                            reactiveContents.push(
                            this.html(`e11r1k11`, "span", parentElement,
                                __sc1,
                                (parentElement: any) => [
                                this.text('*')
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    })
                    ]),
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["field"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if ((field['view'] ?? '') !== '') {
                        reactiveContents.push(
                        this.text('            '),
                        this.include(`e1r1k1c1`, field['view'], parentElement, ["error", "field", "locked", "mediaAvailable", "onChange", "onMedia"], (parentElement: any) => ({"field": field, "error": error, "locked": locked, "onChange": onChange, "onMedia": onMedia, "mediaAvailable": mediaAvailable})),
                        this.text('        ')
                        );
                    }
                    else {
                        reactiveContents.push(
                        this.text('            '),
                        this.include(`e1r1k2c1`, __base__+'components.inputs.'+(inputKinds[field['template']] ?? 'text'), parentElement, ["error", "field", "locked", "mediaAvailable", "onChange", "onMedia"], (parentElement: any) => ({"field": field, "error": error, "locked": locked, "onChange": onChange, "onMedia": onMedia, "mediaAvailable": mediaAvailable})),
                        this.text('        ')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.html(`e12`, "small", parentElement,
                    { attrs: { "id": { type: 'binding', value: `resource-help-${field['key']}`, factory: () => `resource-help-${field['key']}`, stateKeys: ["field"] } } },
                    (parentElement: any) => [
                    this.output(`e12o1`, parentElement, true, ["field"], (parentElement: any) => (field['helpKey'] ?? '') ? App.Helper.text(field['helpKey']) : '')
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e13`, "p", parentElement,
                    { classes: [{ type: 'static', value: "sa-admin-field-error" }], attrs: { "id": { type: 'binding', value: `resource-error-${field['key']}`, factory: () => `resource-error-${field['key']}`, stateKeys: ["field"] } } },
                    (parentElement: any) => [
                    this.output(`e13o1`, parentElement, true, ["error"], (parentElement: any) => error)
                    ]),
                this.text('\n'),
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