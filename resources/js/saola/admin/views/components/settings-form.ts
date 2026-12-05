import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.components.settings-form';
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
    editor?: any;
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
        let {editor = {}}: { editor?: any } = __data__;
        __STATE__.__.register('editor', editor);
        const set$fields = __STATE__.__.register('fields');
        let fields: any[] = editor['fields'];
        const setFields = (state: any[]) => {
            fields = state;
            set$fields(state);
        };
        __STATE__.__.setters.setFields = setFields;
        __STATE__.__.setters.fields = setFields;
        const update$fields = (value: any[]) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('fields', value);
                fields = value;
            }
        };
        const set$busy = __STATE__.__.register('busy');
        let busy: boolean = false;
        const setBusy = (state: boolean) => {
            busy = state;
            set$busy(state);
        };
        __STATE__.__.setters.setBusy = setBusy;
        __STATE__.__.setters.busy = setBusy;
        const update$busy = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('busy', value);
                busy = value;
            }
        };
        const set$dirty = __STATE__.__.register('dirty');
        let dirty: boolean = false;
        const setDirty = (state: boolean) => {
            dirty = state;
            set$dirty(state);
        };
        __STATE__.__.setters.setDirty = setDirty;
        __STATE__.__.setters.dirty = setDirty;
        const update$dirty = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('dirty', value);
                dirty = value;
            }
        };
        const set$canSave = __STATE__.__.register('canSave');
        let canSave: boolean = false;
        const setCanSave = (state: boolean) => {
            canSave = state;
            set$canSave(state);
        };
        __STATE__.__.setters.setCanSave = setCanSave;
        __STATE__.__.setters.canSave = setCanSave;
        const update$canSave = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('canSave', value);
                canSave = value;
            }
        };
        const set$canUpdate = __STATE__.__.register('canUpdate');
        let canUpdate: boolean = editor['canUpdate'];
        const setCanUpdate = (state: boolean) => {
            canUpdate = state;
            set$canUpdate(state);
        };
        __STATE__.__.setters.setCanUpdate = setCanUpdate;
        __STATE__.__.setters.canUpdate = setCanUpdate;
        const update$canUpdate = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('canUpdate', value);
                canUpdate = value;
            }
        };
        const set$errors = __STATE__.__.register('errors');
        let errors: any = {};
        const setErrors = (state: any) => {
            errors = state;
            set$errors(state);
        };
        __STATE__.__.setters.setErrors = setErrors;
        __STATE__.__.setters.errors = setErrors;
        const update$errors = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('errors', value);
                errors = value;
            }
        };
        const set$mediaOpen = __STATE__.__.register('mediaOpen');
        let mediaOpen: boolean = false;
        const setMediaOpen = (state: boolean) => {
            mediaOpen = state;
            set$mediaOpen(state);
        };
        __STATE__.__.setters.setMediaOpen = setMediaOpen;
        __STATE__.__.setters.mediaOpen = setMediaOpen;
        const update$mediaOpen = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('mediaOpen', value);
                mediaOpen = value;
            }
        };
        const set$fieldEpoch = __STATE__.__.register('fieldEpoch');
        let fieldEpoch: number = 0;
        const setFieldEpoch = (state: number) => {
            fieldEpoch = state;
            set$fieldEpoch(state);
        };
        __STATE__.__.setters.setFieldEpoch = setFieldEpoch;
        __STATE__.__.setters.fieldEpoch = setFieldEpoch;
        const update$fieldEpoch = (value: number) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('fieldEpoch', value);
                fieldEpoch = value;
            }
        };
        const set$mailTestBusy = __STATE__.__.register('mailTestBusy');
        let mailTestBusy: boolean = false;
        const setMailTestBusy = (state: boolean) => {
            mailTestBusy = state;
            set$mailTestBusy(state);
        };
        __STATE__.__.setters.setMailTestBusy = setMailTestBusy;
        __STATE__.__.setters.mailTestBusy = setMailTestBusy;
        const update$mailTestBusy = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('mailTestBusy', value);
                mailTestBusy = value;
            }
        };
        __UPDATE_DATA_TRAIT__.editor = (__next: any) => { editor = __next; updateStateByKey('editor', __next); };
        const __VARIABLE_LIST__: any = ["editor"];


        const {selectMedia, closeMedia} = App.Admin.controllers.settings($view, () => ({editor}));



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
                update$fields(editor['fields']);
                update$busy(false);
                update$dirty(false);
                update$canSave(false);
                update$canUpdate(editor['canUpdate']);
                update$errors(errors);
                update$mediaOpen(false);
                update$fieldEpoch(0);
                update$mailTestBusy(false);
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
                if (data.hasOwnProperty('editor')) { update$fields(editor['fields']); }
                if (data.hasOwnProperty('editor')) { update$canUpdate(editor['canUpdate']); }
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
            const __sc1 = { classes: [{ type: 'static', value: "nav" }, { type: 'static', value: "nav-pills" }, { type: 'static', value: "flex-column" }] };
            const __sc2 = { classes: [{ type: 'static', value: "card" }, { type: 'static', value: "sa-admin-card" }] };
            const __sc3 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc4 = { classes: [{ type: 'static', value: "sa-admin-form-toolbar" }] };
            const __sc5 = { attrs: { "for": { type: 'static', value: "settings-content-locale" } } };
            const __sc6 = { classes: [{ type: 'static', value: "text-muted" }, { type: 'static', value: "small" }, { type: 'static', value: "sa-admin-muted" }] };
            const __sc7 = { classes: [{ type: 'static', value: "text-muted" }, { type: 'static', value: "text-center" }, { type: 'static', value: "p-4" }, { type: 'static', value: "sa-admin-empty" }] };
            const __sc8 = { classes: [{ type: 'static', value: "visually-hidden" }, { type: 'static', value: "sa-admin-visually-hidden" }] };
            const __sc9 = { classes: [{ type: 'static', value: "sa-admin-form-fields" }, { type: 'static', value: "sa-admin-settings-fields" }] };
            const __sc10 = { classes: [{ type: 'static', value: "sa-admin-field-scope" }] };
            const __sc11 = { classes: [{ type: 'static', value: "sa-admin-media-field" }] };
            const __sc12 = { classes: [{ type: 'static', value: "sa-admin-media-thumb-empty" }] };
            const __sc13 = { classes: [{ type: 'static', value: "ri-image-add-line" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc14 = { classes: [{ type: 'static', value: "sa-admin-media-field-body" }] };
            const __sc15 = { classes: [{ type: 'static', value: "sa-admin-media-field-actions" }] };
            const __sc16 = { classes: [{ type: 'static', value: "ri-gallery-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc17 = { classes: [{ type: 'static', value: "ri-delete-bin-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc18 = { classes: [{ type: 'static', value: "form-check" }, { type: 'static', value: "form-switch" }, { type: 'static', value: "form-switch-md" }] };
            const __sc19 = { classes: [{ type: 'static', value: "sa-admin-rich" }] };
            const __sc20 = { classes: [{ type: 'static', value: "ri-bold" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc21 = { classes: [{ type: 'static', value: "ri-italic" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc22 = { classes: [{ type: 'static', value: "ri-underline" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc23 = { classes: [{ type: 'static', value: "sa-admin-rich-sep" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc24 = { classes: [{ type: 'static', value: "ri-list-unordered" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc25 = { classes: [{ type: 'static', value: "ri-list-ordered" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc26 = { classes: [{ type: 'static', value: "ri-link" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc27 = { classes: [{ type: 'static', value: "ri-link-unlink" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc28 = { classes: [{ type: 'static', value: "ri-format-clear" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc29 = { classes: [{ type: 'static', value: "sa-admin-form-actions" }] };
            const __sc30 = { classes: [{ type: 'static', value: "ri-save-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc31 = { classes: [{ type: 'static', value: "ri-arrow-go-back-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc32 = { classes: [{ type: 'static', value: "ri-refresh-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc33 = { attrs: { "for": { type: 'static', value: "mail-test-recipient" } } };
            const __sc34 = { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "mail-test-recipient" }, "name": { type: 'static', value: "recipient" }, "type": { type: 'static', value: "email" }, "autocomplete": { type: 'static', value: "email" }, "maxlength": { type: 'static', value: "254" }, "required": { type: 'static', value: true } } };
            const __sc35 = { classes: [{ type: 'static', value: "sa-admin-media-overlay" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                { classes: [{ type: 'binding', value: "sa-admin-settings-layout", factory: () => true, stateKeys: [] }, { type: 'binding', value: "has-nav", factory: () => editor['tabs'].length > 1, stateKeys: ["editor"] }] },
                (parentElement: any) => [
                this.text('\n'),
                this.text('    '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (editor['tabs'].length > 1) {
                        reactiveContents.push(
                        this.html(`e1r1k11`, "nav", parentElement,
                            { classes: [{ type: 'static', value: "card" }, { type: 'static', value: "sa-admin-settings-nav" }], attrs: { "id": { type: 'static', value: "settings-group-navigation" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.groups'), factory: () => App.Helper.text('admin.settings.groups'), stateKeys: [] } } },
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.html(`e1r1k111`, "div", parentElement,
                                __sc1,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('            '),
                                this.reactive(`e1r1k111l1`, "foreach", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(editor['tabs'], (group: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`e1r1k111l11-${group['key']}`, "a", parentElement,
                                            { classes: [{ type: 'binding', value: "nav-link", factory: () => true, stateKeys: [] }, { type: 'binding', value: "active", factory: () => group['key'] === editor['group'], stateKeys: ["editor"] }], attrs: { "href": { type: 'binding', value: group['url'], factory: () => group['url'], stateKeys: [] }, "aria-current": { type: 'binding', value: group['key'] === editor['group'] ? 'page' : 'false', factory: () => group['key'] === editor['group'] ? 'page' : 'false', stateKeys: ["editor"] } } },
                                            (parentElement: any) => [
                                            this.output(`e1r1k111l11o1-${group['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(group['titleKey']))
                                            ]),
                                        this.text('\n')
                                    ], (group: any) => group['key'], true, "div-1-rc-if-1-case_1-nav-1-div-1-foreach-1", 0)
                                }),
                                this.text('            ')
                                ]),
                            this.text('\n'),
                            this.text('        ')
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('    '),
                this.html(`e11`, "section", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`e111`, "form", parentElement,
                        { attrs: { "method": { type: 'static', value: "post" }, "data-settings-group": { type: 'binding', value: editor['group'], factory: () => editor['group'], stateKeys: ["editor"] }, "action": { type: 'binding', value: editor['endpoint'], factory: () => editor['endpoint'], stateKeys: ["editor"] } }, events: { submit: [{"handler":"save","params":[]}] }, eventModifiers: { submit: ["prevent"] } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`e1111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: editor['csrfToken'], factory: () => editor['csrfToken'], stateKeys: ["editor"] } } }),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`e1112`, "input", parentElement, __sc3),
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`e111r1`, "if", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (editor['localizedGroup']) {
                                reactiveContents.push(
                                this.html(`e111r1k11`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`e111r1k111`, "label", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.settings.content_locale') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`e111r1k112`, "select", parentElement,
                                        { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'static', value: "settings-content-locale" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { change: [{"handler":"changeContentLocale","params":["@EVENT"]}] } },
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`e111r1k112l1`, "foreach", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(editor['document']['contentLocales'], (code: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`e111r1k112l11-${__loopIdentity}`, "option", parentElement,
                                                    { attrs: { "value": { type: 'binding', value: code, factory: () => code, stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => code === editor['contentLocale'], stateKeys: ["editor"] } } },
                                                    (parentElement: any) => [
                                                    this.output(`e111r1k112l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => code)
                                                    ]),
                                                this.text('\n')
                                            ], undefined, true, "div-1-section-1-form-1-rc-if-1-case_1-div-1-select-2-foreach-1", 0)
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('            ')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.html(`e111r1k21`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.html(`e111r1k211`, "span", parentElement,
                                        __sc6,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.settings.shared') ?? ''))
                                        ])
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            '),
                        this.reactive(`e111r2`, "if", parentReactive, parentElement, ["canUpdate"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (!canUpdate) {
                                reactiveContents.push(
                                this.html(`e111r2k11`, "p", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.text('admin.settings.read_only') ?? ''))
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            '),
                        this.reactive(`e111l3`, "foreach", parentReactive, parentElement, ["fieldEpoch"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach([fieldEpoch], (epoch: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`e111l31-${epoch}`, "fieldset", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-form-fieldset" }], props: { "disabled": { type: 'binding', factory: () => busy || !canUpdate, stateKeys: ["busy", "canUpdate"] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`e111l311-${epoch}`, "legend", parentElement,
                                        __sc8,
                                        (parentElement: any) => [
                                        this.output(`e111l311o1-${epoch}`, parentElement, true, ["editor"], (parentElement: any) => App.Helper.text(editor['titleKey']))
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`e111l312-${epoch}`, "div", parentElement,
                                        __sc9,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`e111l312l1-${epoch}`, "foreach", parentReactive, parentElement, ["fields"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(fields, (field: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`e111l312l11-${epoch}-${field['key']}`, "div", parentElement,
                                                    { classes: [{ type: 'static', value: "sa-admin-form-field" }, { type: 'binding', value: "sa-admin-field-wide", factory: () => field['type'] === 'textarea' || field['type'] === 'richtext', stateKeys: [] }] },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.html(`e111l312l111-${epoch}-${field['key']}`, "label", parentElement,
                                                        { attrs: { "for": { type: 'binding', value: `setting-${field['key']}`, factory: () => `setting-${field['key']}`, stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`e111l312l111o1-${epoch}-${field['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(field['labelKey'])),
                                                        this.text('\n'),
                                                        this.text('                            '),
                                                        this.reactive(`e111l312l111r1-${epoch}-${field['key']}`, "if", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (editor['localizedGroup'] && !field['localized']) {
                                                                reactiveContents.push(
                                                                this.html(`e111l312l111r1k11-${epoch}-${field['key']}`, "span", parentElement,
                                                                    __sc10,
                                                                    (parentElement: any) => [
                                                                    this.output(`e111l312l111r1k11o1-${epoch}-${field['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text('admin.settings.shared_short'))
                                                                    ]),
                                                                this.text('\n')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                        ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.reactive(`e111l312l11r1-${epoch}-${field['key']}`, "if", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (field['media'] && editor['mediaEditor']) {
                                                            reactiveContents.push(
                                                            this.html(`e111l312l11r1k11-${epoch}-${field['key']}`, "div", parentElement,
                                                                __sc11,
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                '),
                                                                this.html(`e111l312l11r1k111-${epoch}-${field['key']}`, "button", parentElement,
                                                                    { classes: [{ type: 'static', value: "sa-admin-media-thumb" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.media.choose'), factory: () => App.Helper.text('admin.media.choose'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.media.choose'), factory: () => App.Helper.text('admin.media.choose'), stateKeys: [] } }, events: { click: [{"handler":"openMedia","params":[field['key']]}] } },
                                                                    (parentElement: any) => [
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.reactive(`e111l312l11r1k111r1-${epoch}-${field['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                        const reactiveContents = [];
                                                                        if (field['value'] !== '') {
                                                                            reactiveContents.push(
                                                                            this.html(`e111l312l11r1k111r1k11-${epoch}-${field['key']}`, "img", parentElement, { attrs: { "src": { type: 'binding', value: field['value'], factory: () => field['value'], stateKeys: [] }, "alt": { type: 'binding', value: App.Helper.text(field['labelKey']), factory: () => App.Helper.text(field['labelKey']), stateKeys: [] } } }),
                                                                            this.text('\n'),
                                                                            this.text('                                    ')
                                                                            );
                                                                        }
                                                                        else {
                                                                            reactiveContents.push(
                                                                            this.html(`e111l312l11r1k111r1k21-${epoch}-${field['key']}`, "span", parentElement,
                                                                                __sc12,
                                                                                (parentElement: any) => [
                                                                                this.html(`e111l312l11r1k111r1k211-${epoch}-${field['key']}`, "i", parentElement, __sc13)
                                                                                ]),
                                                                            this.text('\n')
                                                                            );
                                                                        }
                                                                        return reactiveContents;
                                                                    }),
                                                                    this.text('                                ')
                                                                    ]),
                                                                this.text('\n'),
                                                                this.text('                                '),
                                                                this.html(`e111l312l11r1k112-${epoch}-${field['key']}`, "div", parentElement,
                                                                    __sc14,
                                                                    (parentElement: any) => [
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k1121-${epoch}-${field['key']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "type": { type: 'static', value: "text" }, "readonly": { type: 'static', value: true }, "id": { type: 'binding', value: `setting-${field['key']}`, factory: () => `setting-${field['key']}`, stateKeys: [] }, "value": { type: 'binding', value: field['value'], factory: () => field['value'], stateKeys: [] }, "placeholder": { type: 'binding', value: (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : ''), factory: () => (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : ''), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text(field['labelKey']), factory: () => App.Helper.text(field['labelKey']), stateKeys: [] } } }),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k1122-${epoch}-${field['key']}`, "div", parentElement,
                                                                        __sc15,
                                                                        (parentElement: any) => [
                                                                        this.text('\n'),
                                                                        this.text('                                        '),
                                                                        this.html(`e111l312l11r1k11221-${epoch}-${field['key']}`, "button", parentElement,
                                                                            { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-soft-primary" }, { type: 'static', value: "btn-sm" }], attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"openMedia","params":[field['key']]}] } },
                                                                            (parentElement: any) => [
                                                                            this.html(`e111l312l11r1k112211-${epoch}-${field['key']}`, "i", parentElement, __sc16),
                                                                            this.output(`e111l312l11r1k11221o1-${epoch}-${field['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text('admin.media.choose'))
                                                                            ]),
                                                                        this.text('\n'),
                                                                        this.text('                                        '),
                                                                        this.html(`e111l312l11r1k11222-${epoch}-${field['key']}`, "button", parentElement,
                                                                            { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }, { type: 'static', value: "btn-sm" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => field['value'] === '', stateKeys: [] } }, events: { click: [{"handler":"clearMedia","params":[field['key']]}] } },
                                                                            (parentElement: any) => [
                                                                            this.html(`e111l312l11r1k112221-${epoch}-${field['key']}`, "i", parentElement, __sc17),
                                                                            this.output(`e111l312l11r1k11222o1-${epoch}-${field['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text('admin.media.remove'))
                                                                            ]),
                                                                        this.text('\n'),
                                                                        this.text('                                    ')
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                ')
                                                                    ]),
                                                                this.text('\n'),
                                                                this.text('                            ')
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                            );
                                                        }
                                                        else if (field['type'] === 'boolean') {
                                                            reactiveContents.push(
                                                            this.html(`e111l312l11r1k21-${epoch}-${field['key']}`, "div", parentElement,
                                                                __sc18,
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                '),
                                                                this.html(`e111l312l11r1k211-${epoch}-${field['key']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-check-input" }], attrs: { "type": { type: 'static', value: "checkbox" }, "role": { type: 'static', value: "switch" }, "id": { type: 'binding', value: `setting-${field['key']}`, factory: () => `setting-${field['key']}`, stateKeys: [] }, "name": { type: 'binding', value: field['key'], factory: () => field['key'], stateKeys: [] }, "aria-invalid": { type: 'binding', value: (errors[field['key']] ?? '') ? 'true' : 'false', factory: () => (errors[field['key']] ?? '') ? 'true' : 'false', stateKeys: ["errors"] }, "aria-describedby": { type: 'binding', value: `error-${field['key']}`, factory: () => `error-${field['key']}`, stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => field['value'] === true, stateKeys: [] } }, events: { change: [{"handler":"changeCheckbox","params":[field['key'],"@EVENT"]}] } }),
                                                                this.text('\n'),
                                                                this.text('                            ')
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                            );
                                                        }
                                                        else if (field['type'] === 'richtext') {
                                                            reactiveContents.push(
                                                            this.html(`e111l312l11r1k31-${epoch}-${field['key']}`, "div", parentElement,
                                                                __sc19,
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                '),
                                                                this.html(`e111l312l11r1k311-${epoch}-${field['key']}`, "div", parentElement,
                                                                    { classes: [{ type: 'static', value: "sa-admin-rich-toolbar" }], attrs: { "role": { type: 'static', value: "toolbar" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.rich.label'), factory: () => App.Helper.text('admin.settings.rich.label'), stateKeys: [] } }, events: { mousedown: [] }, eventModifiers: { mousedown: ["prevent"] } },
                                                                    (parentElement: any) => [
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k3111-${epoch}-${field['key']}`, "button", parentElement,
                                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.settings.rich.bold'), factory: () => App.Helper.text('admin.settings.rich.bold'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.rich.bold'), factory: () => App.Helper.text('admin.settings.rich.bold'), stateKeys: [] } }, events: { click: [{"handler":"richCommand","params":[field['key'],'bold']}] } },
                                                                        (parentElement: any) => [
                                                                        this.html(`e111l312l11r1k31111-${epoch}-${field['key']}`, "i", parentElement, __sc20)
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k3112-${epoch}-${field['key']}`, "button", parentElement,
                                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.settings.rich.italic'), factory: () => App.Helper.text('admin.settings.rich.italic'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.rich.italic'), factory: () => App.Helper.text('admin.settings.rich.italic'), stateKeys: [] } }, events: { click: [{"handler":"richCommand","params":[field['key'],'italic']}] } },
                                                                        (parentElement: any) => [
                                                                        this.html(`e111l312l11r1k31121-${epoch}-${field['key']}`, "i", parentElement, __sc21)
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k3113-${epoch}-${field['key']}`, "button", parentElement,
                                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.settings.rich.underline'), factory: () => App.Helper.text('admin.settings.rich.underline'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.rich.underline'), factory: () => App.Helper.text('admin.settings.rich.underline'), stateKeys: [] } }, events: { click: [{"handler":"richCommand","params":[field['key'],'underline']}] } },
                                                                        (parentElement: any) => [
                                                                        this.html(`e111l312l11r1k31131-${epoch}-${field['key']}`, "i", parentElement, __sc22)
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k3114-${epoch}-${field['key']}`, "span", parentElement, __sc23),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k3115-${epoch}-${field['key']}`, "button", parentElement,
                                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.settings.rich.bullets'), factory: () => App.Helper.text('admin.settings.rich.bullets'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.rich.bullets'), factory: () => App.Helper.text('admin.settings.rich.bullets'), stateKeys: [] } }, events: { click: [{"handler":"richCommand","params":[field['key'],'insertUnorderedList']}] } },
                                                                        (parentElement: any) => [
                                                                        this.html(`e111l312l11r1k31151-${epoch}-${field['key']}`, "i", parentElement, __sc24)
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k3116-${epoch}-${field['key']}`, "button", parentElement,
                                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.settings.rich.numbers'), factory: () => App.Helper.text('admin.settings.rich.numbers'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.rich.numbers'), factory: () => App.Helper.text('admin.settings.rich.numbers'), stateKeys: [] } }, events: { click: [{"handler":"richCommand","params":[field['key'],'insertOrderedList']}] } },
                                                                        (parentElement: any) => [
                                                                        this.html(`e111l312l11r1k31161-${epoch}-${field['key']}`, "i", parentElement, __sc25)
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k3117-${epoch}-${field['key']}`, "span", parentElement, __sc23),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k3118-${epoch}-${field['key']}`, "button", parentElement,
                                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.settings.rich.link'), factory: () => App.Helper.text('admin.settings.rich.link'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.rich.link'), factory: () => App.Helper.text('admin.settings.rich.link'), stateKeys: [] } }, events: { click: [{"handler":"richLink","params":[field['key']]}] } },
                                                                        (parentElement: any) => [
                                                                        this.html(`e111l312l11r1k31181-${epoch}-${field['key']}`, "i", parentElement, __sc26)
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k3119-${epoch}-${field['key']}`, "button", parentElement,
                                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.settings.rich.unlink'), factory: () => App.Helper.text('admin.settings.rich.unlink'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.rich.unlink'), factory: () => App.Helper.text('admin.settings.rich.unlink'), stateKeys: [] } }, events: { click: [{"handler":"richCommand","params":[field['key'],'unlink']}] } },
                                                                        (parentElement: any) => [
                                                                        this.html(`e111l312l11r1k31191-${epoch}-${field['key']}`, "i", parentElement, __sc27)
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                    '),
                                                                    this.html(`e111l312l11r1k311e10_-${epoch}-${field['key']}`, "button", parentElement,
                                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.settings.rich.clear'), factory: () => App.Helper.text('admin.settings.rich.clear'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.settings.rich.clear'), factory: () => App.Helper.text('admin.settings.rich.clear'), stateKeys: [] } }, events: { click: [{"handler":"richCommand","params":[field['key'],'removeFormat']}] } },
                                                                        (parentElement: any) => [
                                                                        this.html(`e111l312l11r1k311e10_1-${epoch}-${field['key']}`, "i", parentElement, __sc28)
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                ')
                                                                    ]),
                                                                this.text('\n'),
                                                                this.text('                                '),
                                                                this.html(`e111l312l11r1k312-${epoch}-${field['key']}`, "div", parentElement, { classes: [{ type: 'static', value: "sa-admin-rich-body" }, { type: 'static', value: "form-control" }], attrs: { "contenteditable": { type: 'static', value: "true" }, "role": { type: 'static', value: "textbox" }, "aria-multiline": { type: 'static', value: "true" }, "id": { type: 'binding', value: `setting-${field['key']}`, factory: () => `setting-${field['key']}`, stateKeys: [] }, "data-rich-body": { type: 'binding', value: field['key'], factory: () => field['key'], stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text(field['labelKey']), factory: () => App.Helper.text(field['labelKey']), stateKeys: [] }, "aria-invalid": { type: 'binding', value: (errors[field['key']] ?? '') ? 'true' : 'false', factory: () => (errors[field['key']] ?? '') ? 'true' : 'false', stateKeys: ["errors"] }, "aria-describedby": { type: 'binding', value: `hint-${field['key']} error-${field['key']}`, factory: () => `hint-${field['key']} error-${field['key']}`, stateKeys: [] }, "data-placeholder": { type: 'binding', value: (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : ''), factory: () => (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : ''), stateKeys: [] } }, events: { input: [{"handler":"changeRich","params":[field['key'],"@EVENT"]}], paste: [{"handler":"pastePlain","params":["@EVENT"]}] } }),
                                                                this.text('\n'),
                                                                this.text('                            ')
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                            );
                                                        }
                                                        else if (field['type'] === 'textarea') {
                                                            reactiveContents.push(
                                                            this.html(`e111l312l11r1k41-${epoch}-${field['key']}`, "textarea", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "rows": { type: 'static', value: "3" }, "id": { type: 'binding', value: `setting-${field['key']}`, factory: () => `setting-${field['key']}`, stateKeys: [] }, "placeholder": { type: 'binding', value: field['inherited'] ? field['inherited'] : (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : ''), factory: () => field['inherited'] ? field['inherited'] : (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : ''), stateKeys: [] }, "name": { type: 'binding', value: field['key'], factory: () => field['key'], stateKeys: [] }, "aria-invalid": { type: 'binding', value: (errors[field['key']] ?? '') ? 'true' : 'false', factory: () => (errors[field['key']] ?? '') ? 'true' : 'false', stateKeys: ["errors"] }, "maxlength": { type: 'binding', value: field['maxLength'], factory: () => field['maxLength'], stateKeys: [] }, "aria-describedby": { type: 'binding', value: `hint-${field['key']} error-${field['key']}`, factory: () => `hint-${field['key']} error-${field['key']}`, stateKeys: [] } }, events: { input: [{"handler":"changeText","params":[field['key'],"@EVENT"]}] }, content: { factory: () => String(field['value'] ?? ''), stateKeys: [] } }),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                            );
                                                        }
                                                        else if (field['type'] === 'select') {
                                                            reactiveContents.push(
                                                            this.html(`e111l312l11r1k51-${epoch}-${field['key']}`, "select", parentElement,
                                                                { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'binding', value: `setting-${field['key']}`, factory: () => `setting-${field['key']}`, stateKeys: [] }, "name": { type: 'binding', value: field['key'], factory: () => field['key'], stateKeys: [] }, "aria-invalid": { type: 'binding', value: (errors[field['key']] ?? '') ? 'true' : 'false', factory: () => (errors[field['key']] ?? '') ? 'true' : 'false', stateKeys: ["errors"] }, "aria-describedby": { type: 'binding', value: `error-${field['key']}`, factory: () => `error-${field['key']}`, stateKeys: [] } }, events: { change: [{"handler":"changeText","params":[field['key'],"@EVENT"]}] } },
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                '),
                                                                ...this.__foreach(field['options'], (option: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                        this.html(`e111l312l11r1k51l11-${epoch}-${field['key']}-${__loopIdentity}`, "option", parentElement,
                                                                            { attrs: { "value": { type: 'binding', value: option['value'], factory: () => option['value'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => option['value'] === field['value'], stateKeys: [] } } },
                                                                            (parentElement: any) => [
                                                                            this.output(`e111l312l11r1k51l11o1-${epoch}-${field['key']}-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => option['label'])
                                                                            ]),
                                                                        this.text('\n')
                                                                ], undefined, true, "div-1-section-1-form-1-foreach-3-fieldset-1-div-2-foreach-1-div-1-rc-if-1-case_5-select-1-foreach-1", 0),
                                                                this.text('                            ')
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                            );
                                                        }
                                                        else if (field['type'] === 'integer') {
                                                            reactiveContents.push(
                                                            this.html(`e111l312l11r1k61-${epoch}-${field['key']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "type": { type: 'static', value: "number" }, "step": { type: 'static', value: "1" }, "id": { type: 'binding', value: `setting-${field['key']}`, factory: () => `setting-${field['key']}`, stateKeys: [] }, "name": { type: 'binding', value: field['key'], factory: () => field['key'], stateKeys: [] }, "aria-invalid": { type: 'binding', value: (errors[field['key']] ?? '') ? 'true' : 'false', factory: () => (errors[field['key']] ?? '') ? 'true' : 'false', stateKeys: ["errors"] }, "placeholder": { type: 'binding', value: (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : ''), factory: () => (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : ''), stateKeys: [] }, "min": { type: 'binding', value: field['min'], factory: () => field['min'], stateKeys: [] }, "max": { type: 'binding', value: field['max'], factory: () => field['max'], stateKeys: [] }, "value": { type: 'binding', value: field['value'], factory: () => field['value'], stateKeys: [] }, "aria-describedby": { type: 'binding', value: `hint-${field['key']} error-${field['key']}`, factory: () => `hint-${field['key']} error-${field['key']}`, stateKeys: [] } }, events: { input: [{"handler":"changeNumber","params":[field['key'],"@EVENT"]}] } }),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                            );
                                                        }
                                                        else {
                                                            reactiveContents.push(
                                                            this.html(`e111l312l11r1k71-${epoch}-${field['key']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'binding', value: `setting-${field['key']}`, factory: () => `setting-${field['key']}`, stateKeys: [] }, "name": { type: 'binding', value: field['key'], factory: () => field['key'], stateKeys: [] }, "aria-invalid": { type: 'binding', value: (errors[field['key']] ?? '') ? 'true' : 'false', factory: () => (errors[field['key']] ?? '') ? 'true' : 'false', stateKeys: ["errors"] }, "type": { type: 'binding', value: field['type'] === 'secret' ? 'password' : 'text', factory: () => field['type'] === 'secret' ? 'password' : 'text', stateKeys: [] }, "autocomplete": { type: 'binding', value: field['type'] === 'secret' ? 'new-password' : 'off', factory: () => field['type'] === 'secret' ? 'new-password' : 'off', stateKeys: [] }, "placeholder": { type: 'binding', value: field['type'] === 'secret' && field['present'] ? '••••••••' : (field['inherited'] ? field['inherited'] : (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : '')), factory: () => field['type'] === 'secret' && field['present'] ? '••••••••' : (field['inherited'] ? field['inherited'] : (field['placeholderKey'] ? App.Helper.text(field['placeholderKey']) : '')), stateKeys: [] }, "inputmode": { type: 'binding', value: field['type'] === 'url' ? 'url' : 'text', factory: () => field['type'] === 'url' ? 'url' : 'text', stateKeys: [] }, "maxlength": { type: 'binding', value: field['maxLength'], factory: () => field['maxLength'], stateKeys: [] }, "value": { type: 'binding', value: field['value'], factory: () => field['value'], stateKeys: [] }, "aria-describedby": { type: 'binding', value: `hint-${field['key']} error-${field['key']}`, factory: () => `hint-${field['key']} error-${field['key']}`, stateKeys: [] } }, events: { input: [{"handler":"changeText","params":[field['key'],"@EVENT"]}] } }),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                        '),
                                                    this.html(`e111l312l112-${epoch}-${field['key']}`, "small", parentElement,
                                                        { attrs: { "id": { type: 'binding', value: `hint-${field['key']}`, factory: () => `hint-${field['key']}`, stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                            '),
                                                        this.reactive(`e111l312l112r1-${epoch}-${field['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (field['localized'] && !field['present'] && (field['inherited'] || field['value'] !== '')) {
                                                                reactiveContents.push(
                                                                this.text('                                '),
                                                                this.output(`e111l312l112r1k1o1-${epoch}-${field['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text('admin.settings.fallback')),
                                                                this.text('\n'),
                                                                this.text('                            ')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                        ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.reactive(`e111l312l11r2-${epoch}-${field['key']}`, "if", parentReactive, parentElement, ["errors"], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (errors[field['key']] ?? '') {
                                                            reactiveContents.push(
                                                            this.html(`e111l312l11r2k11-${epoch}-${field['key']}`, "p", parentElement,
                                                                { classes: [{ type: 'static', value: "invalid-feedback" }, { type: 'static', value: "d-block" }, { type: 'static', value: "sa-admin-field-error" }], attrs: { "role": { type: 'static', value: "alert" }, "id": { type: 'binding', value: `error-${field['key']}`, factory: () => `error-${field['key']}`, stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.output(`e111l312l11r2k11o1-${epoch}-${field['key']}`, parentElement, true, ["errors"], (parentElement: any) => App.Helper.text(errors[field['key']]))
                                                                ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                    ')
                                                    ]),
                                                this.text('\n')
                                            ], (field: any) => field['key'], true, "div-1-section-1-form-1-foreach-3-fieldset-1-div-2-foreach-1", 0)
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('            ')
                                    ]),
                                this.text('\n')
                            ], (epoch: any) => epoch, true, "div-1-section-1-form-1-foreach-3", 1, ["editor", "errors", "fields"])
                        }),
                        this.text('            '),
                        this.html(`e1113`, "div", parentElement,
                            __sc29,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e11131`, "button", parentElement,
                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-primary" }], attrs: { "id": { type: 'static', value: "settings-save" }, "type": { type: 'static', value: "submit" } }, props: { "disabled": { type: 'binding', factory: () => !canSave, stateKeys: ["canSave"] } } },
                                (parentElement: any) => [
                                this.html(`e111311`, "i", parentElement, __sc30),
                                this.output(`e11131o1`, parentElement, true, ["busy"], (parentElement: any) => busy ? App.Helper.text('admin.settings.saving') : App.Helper.text('admin.settings.save'))
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e11132`, "button", parentElement,
                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "id": { type: 'static', value: "settings-discard" }, "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || !dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"discard","params":[]}] } },
                                (parentElement: any) => [
                                this.html(`e111321`, "i", parentElement, __sc31),
                                this.text(String(App.Helper.text('admin.settings.discard') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e11133`, "button", parentElement,
                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "id": { type: 'static', value: "settings-reload" }, "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"reload","params":[]}] } },
                                (parentElement: any) => [
                                this.html(`e111331`, "i", parentElement, __sc32),
                                this.text(String(App.Helper.text('admin.settings.reload') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n'),
                        this.text('        ')
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.reactive(`e11r1`, "if", parentReactive, parentElement, ["canUpdate", "editor"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (editor['mailTestEndpoint'] && canUpdate) {
                            reactiveContents.push(
                            this.html(`e11r1k11`, "form", parentElement,
                                { classes: [{ type: 'static', value: "sa-admin-mail-test" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: editor['mailTestEndpoint'], factory: () => editor['mailTestEndpoint'], stateKeys: ["editor"] } }, events: { submit: [{"handler":"sendMailTest","params":["@EVENT"]}] }, eventModifiers: { submit: ["prevent"] } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                '),
                                this.html(`e11r1k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: editor['csrfToken'], factory: () => editor['csrfToken'], stateKeys: ["editor"] } } }),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`e11r1k112`, "label", parentElement,
                                    __sc33,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.text('admin.mail.recipient') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`e11r1k113`, "input", parentElement, __sc34),
                                this.text('\n'),
                                this.text('                '),
                                this.html(`e11r1k114`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "submit" } }, props: { "disabled": { type: 'binding', factory: () => dirty || busy || mailTestBusy, stateKeys: ["busy", "dirty", "mailTestBusy"] } } },
                                    (parentElement: any) => [
                                    this.output(`e11r1k114o1`, parentElement, true, ["mailTestBusy"], (parentElement: any) => mailTestBusy ? App.Helper.text('admin.mail.test_sending') : App.Helper.text('admin.mail.test_send'))
                                    ]),
                                this.text('\n'),
                                this.text('                '),
                                this.reactive(`e11r1k11r1`, "if", parentReactive, parentElement, ["dirty"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (dirty) {
                                        reactiveContents.push(
                                        this.html(`e11r1k11r1k11`, "small", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.mail.test_save_first') ?? ''))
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
                    this.text('    ')
                    ]),
                this.text('\n'),
                this.text('    ')
                ]),
            this.text('\n'),
            this.text('    '),
            this.reactive(`r1`, "if", parentReactive, parentElement, ["mediaOpen"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (mediaOpen) {
                    reactiveContents.push(
                    this.html(`r1k11`, "div", parentElement,
                        __sc35,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.include(`r1k11c1`, __base__+'components.media-library', parentElement, ["editor"], (parentElement: any) => ({"editor": editor['mediaEditor'], "picker": true, "imageOnly": true, "onSelect": selectMedia, "onClose": closeMedia})),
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