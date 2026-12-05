import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.components.inputs.media';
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
            const __sc1 = { classes: [{ type: 'static', value: "sa-admin-media-field" }] };
            const __sc2 = { classes: [{ type: 'static', value: "sa-admin-media-field-actions" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["field"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (field['type'] === 'image' && (field['previewUrl'] ?? '') !== '') {
                        reactiveContents.push(
                        this.html(`e1r1k11`, "img", parentElement, { classes: [{ type: 'static', value: "sa-admin-media-field-preview" }], attrs: { "src": { type: 'binding', value: field['previewUrl'], factory: () => field['previewUrl'], stateKeys: ["field"] }, "alt": { type: 'binding', value: App.Helper.text(field['labelKey']), factory: () => App.Helper.text(field['labelKey']), stateKeys: ["field"] } } }),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('            '),
                this.html(`e11`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "type": { type: 'static', value: "text" }, "id": { type: 'binding', value: `resource-field-${field['key']}`, factory: () => `resource-field-${field['key']}`, stateKeys: ["field"] }, "name": { type: 'binding', value: field['key'], factory: () => field['key'], stateKeys: ["field"] }, "value": { type: 'binding', value: field['value'], factory: () => field['value'], stateKeys: ["field"] }, "placeholder": { type: 'binding', value: App.Helper.text('admin.media.url'), factory: () => App.Helper.text('admin.media.url'), stateKeys: [] }, "aria-invalid": { type: 'binding', value: error ? 'true' : 'false', factory: () => error ? 'true' : 'false', stateKeys: ["error"] }, "aria-describedby": { type: 'binding', value: `resource-help-${field['key']} resource-error-${field['key']}`, factory: () => `resource-help-${field['key']} resource-error-${field['key']}`, stateKeys: ["field"] } }, props: { "disabled": { type: 'binding', factory: () => locked || field['readOnly'], stateKeys: ["field", "locked"] }, "required": { type: 'binding', factory: () => field['required'], stateKeys: ["field"] } }, events: { input: [{"handler":"input","params":["@EVENT"]}] } }),
                this.text('\n'),
                this.text('            '),
                this.html(`e12`, "div", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.html(`e121`, "button", parentElement,
                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }, { type: 'static', value: "btn-sm" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => locked || field['readOnly'] || !mediaAvailable, stateKeys: ["field", "locked", "mediaAvailable"] } }, events: { click: [{"handler":"media","params":[]}] } },
                        (parentElement: any) => [
                        this.text(String(App.Helper.text('admin.media.choose') ?? ''))
                        ]),
                    this.html(`e122`, "button", parentElement,
                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }, { type: 'static', value: "btn-sm" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => locked || field['readOnly'] || !field['value'], stateKeys: ["field", "locked"] } }, events: { click: [{"handler":"clear","params":[]}] } },
                        (parentElement: any) => [
                        this.text(String(App.Helper.text('admin.media.remove') ?? ''))
                        ])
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