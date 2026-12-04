import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.components.feedback-detail';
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
    value?: string;
    row?: any;
    column?: any;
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
        let {value = '', row = {}, column = {}}: { value?: string; row?: any; column?: any } = __data__;
        __STATE__.__.register('value', value);
        __STATE__.__.register('row', row);
        __STATE__.__.register('column', column);
        const set$open = __STATE__.__.register('open');
        let open: any = false;
        const setOpen = (state: any) => {
            open = state;
            set$open(state);
        };
        __STATE__.__.setters.setOpen = setOpen;
        __STATE__.__.setters.open = setOpen;
        const update$open = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('open', value);
                open = value;
            }
        };
        const set$busy = __STATE__.__.register('busy');
        let busy: any = false;
        const setBusy = (state: any) => {
            busy = state;
            set$busy(state);
        };
        __STATE__.__.setters.setBusy = setBusy;
        __STATE__.__.setters.busy = setBusy;
        const update$busy = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('busy', value);
                busy = value;
            }
        };
        const set$error = __STATE__.__.register('error');
        let error: any = '';
        const setError = (state: any) => {
            error = state;
            set$error(state);
        };
        __STATE__.__.setters.setError = setError;
        __STATE__.__.setters.error = setError;
        const update$error = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('error', value);
                error = value;
            }
        };
        __UPDATE_DATA_TRAIT__.value = (__next: any) => { value = __next; updateStateByKey('value', __next); };
        __UPDATE_DATA_TRAIT__.row = (__next: any) => { row = __next; updateStateByKey('row', __next); };
        __UPDATE_DATA_TRAIT__.column = (__next: any) => { column = __next; updateStateByKey('column', __next); };
        const __VARIABLE_LIST__: any = ["value", "row", "column"];


        function show() { setError(''); setOpen(true); }
            function hide() { setOpen(false); }
            function keydown(event: KeyboardEvent) { if (event.key === 'Escape') { hide(); } }
            async function mark(status: string) {
                if (busy) { return; }
                setBusy(true); setError('');
                try {
                    const response = await fetch(row['detail']['endpoint'], {method: 'PUT', credentials: 'same-origin', headers: {'Accept': 'application/json', 'Content-Type': 'application/json', 'X-CSRF-TOKEN': row['detail']['csrf']}, body: JSON.stringify({values: {status: status}, revision: row['revision']})});
                    if (!response.ok) { throw new Error(String(response.status)); }
                    window.location.reload();
                } catch (e) {
                    setError(row['detail']['failed']);
                    setBusy(false);
                }
            }



        this.__ctrl__.setUserDefinedConfig({
            show,
            hide,
            keydown,
            mark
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
                update$open(false);
                update$busy(false);
                update$error('');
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
            const __sc1 = { classes: [{ type: 'static', value: "sa-admin-modal-card" }] };
            const __sc2 = { classes: [{ type: 'static', value: "sa-admin-modal-head" }] };
            const __sc3 = { attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "1.8" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc4 = { attrs: { "d": { type: 'static', value: "m6 6 12 12M6 18 18 6" } } };
            const __sc5 = { classes: [{ type: 'static', value: "sa-admin-modal-meta" }] };
            const __sc6 = { classes: [{ type: 'static', value: "sa-admin-modal-body" }] };
            const __sc7 = { classes: [{ type: 'static', value: "sa-admin-modal-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc8 = { classes: [{ type: 'static', value: "sa-admin-modal-actions" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "button", parentElement,
                { classes: [{ type: 'static', value: "sa-admin-link-button" }], attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"show","params":[]}] } },
                (parentElement: any) => [
                this.output(`e1o1`, parentElement, true, ["value"], (parentElement: any) => value)
                ]),
            this.text('\n'),
            this.text('    '),
            this.reactive(`r1`, "if", parentReactive, parentElement, ["open"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (open) {
                    reactiveContents.push(
                    this.html(`r1k11`, "div", parentElement,
                        { classes: [{ type: 'static', value: "sa-admin-modal" }], attrs: { "role": { type: 'static', value: "dialog" }, "aria-modal": { type: 'static', value: "true" }, "aria-label": { type: 'binding', value: value, factory: () => value, stateKeys: ["value"] } }, events: { keydown: [{"handler":"keydown","params":["@EVENT"]}] } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('        '),
                        this.html(`r1k111`, "div", parentElement, { classes: [{ type: 'static', value: "sa-admin-modal-backdrop" }], events: { click: [{"handler":"hide","params":[]}] } }),
                        this.text('\n'),
                        this.text('        '),
                        this.html(`r1k112`, "div", parentElement,
                            __sc1,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.html(`r1k1121`, "div", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                '),
                                this.html(`r1k11211`, "h2", parentElement, {}, (parentElement: any) => [
                                    this.output(`r1k11211o1`, parentElement, true, ["value"], (parentElement: any) => value)
                                ]),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`r1k11212`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-icon-action" }], attrs: { "type": { type: 'static', value: "button" }, "aria-label": { type: 'binding', value: row['detail']['close'], factory: () => row['detail']['close'], stateKeys: ["row"] } }, events: { click: [{"handler":"hide","params":[]}] } },
                                    (parentElement: any) => [
                                    this.html(`r1k112121`, "svg", parentElement,
                                        __sc3,
                                        (parentElement: any) => [
                                        this.html(`r1k1121211`, "path", parentElement, __sc4)
                                        ])
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.html(`r1k1122`, "dl", parentElement,
                                __sc5,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                '),
                                this.html(`r1k11221`, "div", parentElement, {}, (parentElement: any) => [
                                    this.html(`r1k112211`, "dt", parentElement, {}, (parentElement: any) => [
                                        this.output(`r1k112211o1`, parentElement, true, ["row"], (parentElement: any) => row['detail']['labels']['name'])
                                    ]),
                                    this.html(`r1k112212`, "dd", parentElement, {}, (parentElement: any) => [
                                        this.output(`r1k112212o1`, parentElement, true, ["row"], (parentElement: any) => row['values']['name'])
                                    ])
                                ]),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`r1k11222`, "div", parentElement, {}, (parentElement: any) => [
                                    this.html(`r1k112221`, "dt", parentElement, {}, (parentElement: any) => [
                                        this.output(`r1k112221o1`, parentElement, true, ["row"], (parentElement: any) => row['detail']['labels']['email'])
                                    ]),
                                    this.html(`r1k112222`, "dd", parentElement, {}, (parentElement: any) => [
                                        this.html(`r1k1122221`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: `mailto:${row['values']['email']}`, factory: () => `mailto:${row['values']['email']}`, stateKeys: ["row"] } } },
                                            (parentElement: any) => [
                                            this.output(`r1k1122221o1`, parentElement, true, ["row"], (parentElement: any) => row['values']['email'])
                                            ])
                                    ])
                                ]),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`r1k11223`, "div", parentElement, {}, (parentElement: any) => [
                                    this.html(`r1k112231`, "dt", parentElement, {}, (parentElement: any) => [
                                        this.output(`r1k112231o1`, parentElement, true, ["row"], (parentElement: any) => row['detail']['labels']['category'])
                                    ]),
                                    this.html(`r1k112232`, "dd", parentElement, {}, (parentElement: any) => [
                                        this.output(`r1k112232o1`, parentElement, true, ["row"], (parentElement: any) => row['values']['category'])
                                    ])
                                ]),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`r1k11224`, "div", parentElement, {}, (parentElement: any) => [
                                    this.html(`r1k112241`, "dt", parentElement, {}, (parentElement: any) => [
                                        this.output(`r1k112241o1`, parentElement, true, ["row"], (parentElement: any) => row['detail']['labels']['created'])
                                    ]),
                                    this.html(`r1k112242`, "dd", parentElement, {}, (parentElement: any) => [
                                        this.output(`r1k112242o1`, parentElement, true, ["row"], (parentElement: any) => row['detail']['at'])
                                    ])
                                ]),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`r1k11225`, "div", parentElement, {}, (parentElement: any) => [
                                    this.html(`r1k112251`, "dt", parentElement, {}, (parentElement: any) => [
                                        this.output(`r1k112251o1`, parentElement, true, ["row"], (parentElement: any) => row['detail']['labels']['status'])
                                    ]),
                                    this.html(`r1k112252`, "dd", parentElement, {}, (parentElement: any) => [
                                        this.output(`r1k112252o1`, parentElement, true, ["row"], (parentElement: any) => row['values']['status'])
                                    ])
                                ]),
                                this.text('\n'),
                                this.text('            ')
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.html(`r1k1123`, "div", parentElement,
                                __sc6,
                                (parentElement: any) => [
                                this.output(`r1k1123o1`, parentElement, true, ["row"], (parentElement: any) => row['detail']['message'])
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r1`, "if", parentReactive, parentElement, ["error"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (error !== '') {
                                    reactiveContents.push(
                                    this.html(`r1k112r1k11`, "p", parentElement,
                                        __sc7,
                                        (parentElement: any) => [
                                        this.output(`r1k112r1k11o1`, parentElement, true, ["error"], (parentElement: any) => error)
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('            '),
                            this.reactive(`r1k112r2`, "if", parentReactive, parentElement, ["row"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (row['detail']['canUpdate']) {
                                    reactiveContents.push(
                                    this.html(`r1k112r2k11`, "div", parentElement,
                                        __sc8,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r2k11l1`, "foreach", parentReactive, parentElement, ["row"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(row['detail']['statuses'], (s: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`r1k112r2k11l11-${__loopIdentity}`, "button", parentElement,
                                                    { classes: [{ type: 'static', value: "sa-admin-modal-status" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { click: [{"handler":"mark","params":[s['value']]}] } },
                                                    (parentElement: any) => [
                                                    this.output(`r1k112r2k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => s['label'])
                                                    ]),
                                                this.text('\n')
                                            ], undefined, true, "rc-if-1-case_1-div-1-div-2-rc-if-2-case_1-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('            ')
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