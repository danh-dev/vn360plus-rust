import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.components.languages';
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
        const set$localeDoc = __STATE__.__.register('localeDoc');
        let localeDoc: any = editor['document'];
        const setLocaleDoc = (state: any) => {
            localeDoc = state;
            set$localeDoc(state);
        };
        __STATE__.__.setters.setLocaleDoc = setLocaleDoc;
        __STATE__.__.setters.localeDoc = setLocaleDoc;
        const update$localeDoc = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('localeDoc', value);
                localeDoc = value;
            }
        };
        const set$permissions = __STATE__.__.register('permissions');
        let permissions: any = editor['permissions'];
        const setPermissions = (state: any) => {
            permissions = state;
            set$permissions(state);
        };
        __STATE__.__.setters.setPermissions = setPermissions;
        __STATE__.__.setters.permissions = setPermissions;
        const update$permissions = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('permissions', value);
                permissions = value;
            }
        };
        const set$batches = __STATE__.__.register('batches');
        let batches: any[] = editor['batches'];
        const setBatches = (state: any[]) => {
            batches = state;
            set$batches(state);
        };
        __STATE__.__.setters.setBatches = setBatches;
        __STATE__.__.setters.batches = setBatches;
        const update$batches = (value: any[]) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('batches', value);
                batches = value;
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
        const set$canPublish = __STATE__.__.register('canPublish');
        let canPublish: boolean = false;
        const setCanPublish = (state: boolean) => {
            canPublish = state;
            set$canPublish(state);
        };
        __STATE__.__.setters.setCanPublish = setCanPublish;
        __STATE__.__.setters.canPublish = setCanPublish;
        const update$canPublish = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('canPublish', value);
                canPublish = value;
            }
        };
        const set$selectedLocale = __STATE__.__.register('selectedLocale');
        let selectedLocale: string = '';
        const setSelectedLocale = (state: string) => {
            selectedLocale = state;
            set$selectedLocale(state);
        };
        __STATE__.__.setters.setSelectedLocale = setSelectedLocale;
        __STATE__.__.setters.selectedLocale = setSelectedLocale;
        const update$selectedLocale = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('selectedLocale', value);
                selectedLocale = value;
            }
        };
        const set$baseline = __STATE__.__.register('baseline');
        let baseline: string = '';
        const setBaseline = (state: string) => {
            baseline = state;
            set$baseline(state);
        };
        __STATE__.__.setters.setBaseline = setBaseline;
        __STATE__.__.setters.baseline = setBaseline;
        const update$baseline = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('baseline', value);
                baseline = value;
            }
        };
        const set$fileName = __STATE__.__.register('fileName');
        let fileName: string = '';
        const setFileName = (state: string) => {
            fileName = state;
            set$fileName(state);
        };
        __STATE__.__.setters.setFileName = setFileName;
        __STATE__.__.setters.fileName = setFileName;
        const update$fileName = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('fileName', value);
                fileName = value;
            }
        };
        const set$preview = __STATE__.__.register('preview');
        let preview: any = null;
        const setPreview = (state: any) => {
            preview = state;
            set$preview(state);
        };
        __STATE__.__.setters.setPreview = setPreview;
        __STATE__.__.setters.preview = setPreview;
        const update$preview = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('preview', value);
                preview = value;
            }
        };
        const set$changes = __STATE__.__.register('changes');
        let changes: any[] = [];
        const setChanges = (state: any[]) => {
            changes = state;
            set$changes(state);
        };
        __STATE__.__.setters.setChanges = setChanges;
        __STATE__.__.setters.changes = setChanges;
        const update$changes = (value: any[]) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('changes', value);
                changes = value;
            }
        };
        __UPDATE_DATA_TRAIT__.editor = (__next: any) => { editor = __next; updateStateByKey('editor', __next); };
        const __VARIABLE_LIST__: any = ["editor"];


        App.Admin.controllers.languages($view, () => ({editor}));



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
                update$localeDoc(editor['document']);
                update$permissions(editor['permissions']);
                update$batches(editor['batches']);
                update$busy(false);
                update$dirty(false);
                update$canSave(false);
                update$canPublish(false);
                update$selectedLocale('');
                update$baseline('');
                update$fileName('');
                update$preview(null);
                update$changes(changes);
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
                if (data.hasOwnProperty('editor')) { update$localeDoc(editor['document']); }
                if (data.hasOwnProperty('editor')) { update$permissions(editor['permissions']); }
                if (data.hasOwnProperty('editor')) { update$batches(editor['batches']); }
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
            const __sc1 = { classes: [{ type: 'static', value: "card" }, { type: 'static', value: "sa-admin-card" }] };
            const __sc2 = { classes: [{ type: 'static', value: "card-header" }, { type: 'static', value: "fs-15" }] };
            const __sc3 = { classes: [{ type: 'static', value: "visually-hidden" }, { type: 'static', value: "sa-admin-visually-hidden" }] };
            const __sc4 = { classes: [{ type: 'static', value: "sa-admin-locale-defaults" }] };
            const __sc5 = { classes: [{ type: 'static', value: "sa-admin-form-field" }] };
            const __sc6 = { attrs: { "for": { type: 'static', value: "language-ui-default" } } };
            const __sc7 = { attrs: { "for": { type: 'static', value: "language-ui-fallback" } } };
            const __sc8 = { attrs: { "for": { type: 'static', value: "language-content-default" } } };
            const __sc9 = { classes: [{ type: 'static', value: "text-muted" }, { type: 'static', value: "small" }, { type: 'static', value: "sa-admin-muted" }, { type: 'static', value: "sa-admin-locale-hint" }] };
            const __sc10 = { classes: [{ type: 'static', value: "table-responsive" }, { type: 'static', value: "sa-admin-table-scroll" }] };
            const __sc11 = { classes: [{ type: 'static', value: "table" }, { type: 'static', value: "table-hover" }, { type: 'static', value: "align-middle" }, { type: 'static', value: "mb-0" }, { type: 'static', value: "sa-admin-table" }, { type: 'static', value: "sa-admin-locales-table" }] };
            const __sc12 = { attrs: { "scope": { type: 'static', value: "col" } } };
            const __sc13 = { classes: [{ type: 'static', value: "text-center" }], attrs: { "scope": { type: 'static', value: "col" } } };
            const __sc14 = { classes: [{ type: 'static', value: "sa-admin-locale-code" }] };
            const __sc15 = { classes: [{ type: 'static', value: "text-center" }] };
            const __sc16 = { classes: [{ type: 'static', value: "form-check" }, { type: 'static', value: "form-switch" }, { type: 'static', value: "form-switch-md" }, { type: 'static', value: "d-inline-block" }] };
            const __sc17 = { classes: [{ type: 'static', value: "badge" }, { type: 'static', value: "bg-primary-subtle" }, { type: 'static', value: "text-primary" }, { type: 'static', value: "sa-admin-badge" }] };
            const __sc18 = { attrs: { "id": { type: 'static', value: "sa-admin-countries" } } };
            const __sc19 = { attrs: { "id": { type: 'static', value: "sa-admin-currencies" } } };
            const __sc20 = { classes: [{ type: 'static', value: "sa-admin-form-actions" }] };
            const __sc21 = { classes: [{ type: 'static', value: "ri-save-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc22 = { classes: [{ type: 'static', value: "ri-arrow-go-back-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc23 = { classes: [{ type: 'static', value: "ri-refresh-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc24 = { classes: [{ type: 'static', value: "sa-admin-add-language" }] };
            const __sc25 = { attrs: { "for": { type: 'static', value: "language-new-code" } } };
            const __sc26 = { attrs: { "for": { type: 'static', value: "language-new-name" } } };
            const __sc27 = { attrs: { "for": { type: 'static', value: "language-new-country" } } };
            const __sc28 = { attrs: { "for": { type: 'static', value: "language-new-currency" } } };
            const __sc29 = { classes: [{ type: 'static', value: "ri-add-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc30 = { classes: [{ type: 'static', value: "sa-admin-form-fields" }, { type: 'static', value: "sa-admin-translation-fields" }] };
            const __sc31 = { classes: [{ type: 'static', value: "sa-admin-translation-tools" }] };
            const __sc32 = { attrs: { "for": { type: 'static', value: "language-target" } } };
            const __sc33 = { classes: [{ type: 'static', value: "ri-download-2-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc34 = { classes: [{ type: 'static', value: "sa-admin-form-field" }, { type: 'static', value: "sa-admin-file-field" }] };
            const __sc35 = { attrs: { "for": { type: 'static', value: "language-file" } } };
            const __sc36 = { classes: [{ type: 'static', value: "ri-eye-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc37 = { classes: [{ type: 'static', value: "sa-admin-help" }] };
            const __sc38 = { attrs: { "for": { type: 'static', value: "language-baseline" } } };
            const __sc39 = { classes: [{ type: 'static', value: "sa-admin-preview-status" }] };
            const __sc40 = { classes: [{ type: 'static', value: "text-muted" }, { type: 'static', value: "small" }, { type: 'static', value: "sa-admin-muted" }] };
            const __sc41 = { classes: [{ type: 'static', value: "sa-admin-language-preview" }] };
            const __sc42 = { classes: [{ type: 'static', value: "ri-draft-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc43 = { classes: [{ type: 'static', value: "ri-upload-2-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc44 = { classes: [{ type: 'static', value: "card" }, { type: 'static', value: "sa-admin-card" }, { type: 'static', value: "sa-admin-history" }] };
            const __sc45 = { classes: [{ type: 'static', value: "sa-admin-history-list" }] };
            const __sc46 = { classes: [{ type: 'static', value: "text-muted" }, { type: 'static', value: "text-center" }, { type: 'static', value: "p-4" }, { type: 'static', value: "sa-admin-empty" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "section", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e11`, "h2", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text(String(App.Helper.text('admin.languages.defaults') ?? ''))
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e12`, "form", parentElement,
                    { events: { submit: [{"handler":"save","params":[]}] }, eventModifiers: { submit: ["prevent"] } },
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e121`, "fieldset", parentElement,
                        { classes: [{ type: 'static', value: "sa-admin-form-fieldset" }, { type: 'static', value: "sa-admin-locale-fields" }], props: { "disabled": { type: 'binding', factory: () => busy || !permissions['manage'], stateKeys: ["busy", "permissions"] } } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e1211`, "legend", parentElement,
                            __sc3,
                            (parentElement: any) => [
                            this.text(String(App.Helper.text('admin.languages.defaults') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e1212`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e12121`, "div", parentElement,
                                __sc5,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e121211`, "label", parentElement,
                                    __sc6,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.text('admin.languages.ui_default') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e121212`, "select", parentElement,
                                    { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'static', value: "language-ui-default" } }, events: { change: [{"handler":"changeDefault","params":['uiDefault',"@EVENT"]}] } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.reactive(`e121212l1`, "foreach", parentReactive, parentElement, ["localeDoc"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(localeDoc['locales'], (row: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.text('                                '),
                                            this.reactive(`e121212l1r1-${__loopIdentity}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (row['uiEnabled'] && row['revision'] > 0) {
                                                    reactiveContents.push(
                                                    this.html(`e121212l1r1k11-${__loopIdentity}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'binding', value: row['code'], factory: () => row['code'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => row['code'] === localeDoc['uiDefault'], stateKeys: ["localeDoc"] } } },
                                                        (parentElement: any) => [
                                                        this.output(`e121212l1r1k11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => row['name'] === row['code'] ? row['code'] : App.Helper.sprintf('%s (%s)', row['name'], row['code']))
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                            ')
                                        ], undefined, true, "section-1-form-2-fieldset-1-div-2-div-1-select-2-foreach-1", 0)
                                    }),
                                    this.text('                        ')
                                    ]),
                                this.text('\n'),
                                this.text('                    ')
                                ]),
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e12122`, "div", parentElement,
                                __sc5,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e121221`, "label", parentElement,
                                    __sc7,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.text('admin.languages.ui_fallback') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e121222`, "select", parentElement,
                                    { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'static', value: "language-ui-fallback" } }, events: { change: [{"handler":"changeDefault","params":['uiFallback',"@EVENT"]}] } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.reactive(`e121222l1`, "foreach", parentReactive, parentElement, ["localeDoc"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(localeDoc['locales'], (row: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.text('                                '),
                                            this.reactive(`e121222l1r1-${__loopIdentity}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (row['uiEnabled'] && row['revision'] > 0) {
                                                    reactiveContents.push(
                                                    this.html(`e121222l1r1k11-${__loopIdentity}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'binding', value: row['code'], factory: () => row['code'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => row['code'] === localeDoc['uiFallback'], stateKeys: ["localeDoc"] } } },
                                                        (parentElement: any) => [
                                                        this.output(`e121222l1r1k11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => row['name'] === row['code'] ? row['code'] : App.Helper.sprintf('%s (%s)', row['name'], row['code']))
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                            ')
                                        ], undefined, true, "section-1-form-2-fieldset-1-div-2-div-2-select-2-foreach-1", 0)
                                    }),
                                    this.text('                        ')
                                    ]),
                                this.text('\n'),
                                this.text('                    ')
                                ]),
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e12123`, "div", parentElement,
                                __sc5,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e121231`, "label", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.text('admin.languages.content_default') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e121232`, "select", parentElement,
                                    { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'static', value: "language-content-default" } }, events: { change: [{"handler":"changeDefault","params":['contentDefault',"@EVENT"]}] } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.reactive(`e121232l1`, "foreach", parentReactive, parentElement, ["localeDoc"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(localeDoc['locales'], (row: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.text('                                '),
                                            this.reactive(`e121232l1r1-${__loopIdentity}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (row['contentEnabled']) {
                                                    reactiveContents.push(
                                                    this.html(`e121232l1r1k11-${__loopIdentity}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'binding', value: row['code'], factory: () => row['code'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => row['code'] === localeDoc['contentDefault'], stateKeys: ["localeDoc"] } } },
                                                        (parentElement: any) => [
                                                        this.output(`e121232l1r1k11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => row['name'] === row['code'] ? row['code'] : App.Helper.sprintf('%s (%s)', row['name'], row['code']))
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                            ')
                                        ], undefined, true, "section-1-form-2-fieldset-1-div-2-div-3-select-2-foreach-1", 0)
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
                        this.text('                '),
                        this.html(`e1213`, "p", parentElement,
                            __sc9,
                            (parentElement: any) => [
                            this.text(String(App.Helper.text('admin.languages.locale_hint') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e1214`, "div", parentElement,
                            __sc10,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e12141`, "table", parentElement,
                                __sc11,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e121411`, "thead", parentElement, {}, (parentElement: any) => [
                                    this.html(`e1214111`, "tr", parentElement, {}, (parentElement: any) => [
                                        this.html(`e12141111`, "th", parentElement,
                                            __sc12,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.languages.code') ?? ''))
                                            ]),
                                        this.html(`e12141112`, "th", parentElement,
                                            __sc12,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.languages.name') ?? ''))
                                            ]),
                                        this.html(`e12141113`, "th", parentElement,
                                            __sc12,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.languages.country') ?? ''))
                                            ]),
                                        this.html(`e12141114`, "th", parentElement,
                                            __sc12,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.languages.currency') ?? ''))
                                            ]),
                                        this.html(`e12141115`, "th", parentElement,
                                            __sc13,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.languages.ui_enabled') ?? ''))
                                            ]),
                                        this.html(`e12141116`, "th", parentElement,
                                            __sc13,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.languages.content_enabled') ?? ''))
                                            ]),
                                        this.html(`e12141117`, "th", parentElement,
                                            __sc12,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.languages.status_label') ?? ''))
                                            ])
                                    ])
                                ]),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e121412`, "tbody", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.reactive(`e121412l1`, "foreach", parentReactive, parentElement, ["localeDoc"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(localeDoc['locales'], (row: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`e121412l11-${row['code']}`, "tr", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`e121412l111-${row['code']}`, "td", parentElement, {}, (parentElement: any) => [
                                                    this.html(`e121412l1111-${row['code']}`, "code", parentElement,
                                                        __sc14,
                                                        (parentElement: any) => [
                                                        this.output(`e121412l1111o1-${row['code']}`, parentElement, true, [], (parentElement: any) => row['code'])
                                                        ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`e121412l112-${row['code']}`, "td", parentElement, {}, (parentElement: any) => [
                                                    this.html(`e121412l1121-${row['code']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "100" }, "aria-label": { type: 'binding', value: `${App.Helper.text('admin.languages.name')} ${row['code']}`, factory: () => `${App.Helper.text('admin.languages.name')} ${row['code']}`, stateKeys: [] }, "value": { type: 'binding', value: row['name'], factory: () => row['name'], stateKeys: [] } }, events: { input: [{"handler":"changeName","params":[row['code'],"@EVENT"]}] } })
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`e121412l113-${row['code']}`, "td", parentElement, {}, (parentElement: any) => [
                                                    this.html(`e121412l1131-${row['code']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }, { type: 'static', value: "sa-admin-locale-short" }], attrs: { "list": { type: 'static', value: "sa-admin-countries" }, "placeholder": { type: 'static', value: "VN" }, "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "2" }, "aria-label": { type: 'binding', value: `${App.Helper.text('admin.languages.country')} ${row['code']}`, factory: () => `${App.Helper.text('admin.languages.country')} ${row['code']}`, stateKeys: [] }, "value": { type: 'binding', value: row['country'], factory: () => row['country'], stateKeys: [] } }, events: { input: [{"handler":"changeText","params":[row['code'],'country',"@EVENT"]}] } })
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`e121412l114-${row['code']}`, "td", parentElement, {}, (parentElement: any) => [
                                                    this.html(`e121412l1141-${row['code']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }, { type: 'static', value: "sa-admin-locale-short" }], attrs: { "list": { type: 'static', value: "sa-admin-currencies" }, "placeholder": { type: 'static', value: "VND" }, "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "3" }, "aria-label": { type: 'binding', value: `${App.Helper.text('admin.languages.currency')} ${row['code']}`, factory: () => `${App.Helper.text('admin.languages.currency')} ${row['code']}`, stateKeys: [] }, "value": { type: 'binding', value: row['currency'], factory: () => row['currency'], stateKeys: [] } }, events: { input: [{"handler":"changeText","params":[row['code'],'currency',"@EVENT"]}] } })
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`e121412l115-${row['code']}`, "td", parentElement,
                                                    __sc15,
                                                    (parentElement: any) => [
                                                    this.html(`e121412l1151-${row['code']}`, "div", parentElement,
                                                        __sc16,
                                                        (parentElement: any) => [
                                                        this.html(`e121412l11511-${row['code']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-check-input" }], attrs: { "role": { type: 'static', value: "switch" }, "type": { type: 'static', value: "checkbox" }, "aria-label": { type: 'binding', value: `${App.Helper.text('admin.languages.ui_enabled')} ${row['code']}`, factory: () => `${App.Helper.text('admin.languages.ui_enabled')} ${row['code']}`, stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => row['uiEnabled'], stateKeys: [] } }, events: { change: [{"handler":"changeFlag","params":[row['code'],'uiEnabled',"@EVENT"]}] } })
                                                        ])
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`e121412l116-${row['code']}`, "td", parentElement,
                                                    __sc15,
                                                    (parentElement: any) => [
                                                    this.html(`e121412l1161-${row['code']}`, "div", parentElement,
                                                        __sc16,
                                                        (parentElement: any) => [
                                                        this.html(`e121412l11611-${row['code']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-check-input" }], attrs: { "role": { type: 'static', value: "switch" }, "type": { type: 'static', value: "checkbox" }, "aria-label": { type: 'binding', value: `${App.Helper.text('admin.languages.content_enabled')} ${row['code']}`, factory: () => `${App.Helper.text('admin.languages.content_enabled')} ${row['code']}`, stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => row['contentEnabled'], stateKeys: [] } }, events: { change: [{"handler":"changeFlag","params":[row['code'],'contentEnabled',"@EVENT"]}] } })
                                                        ])
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`e121412l117-${row['code']}`, "td", parentElement, {}, (parentElement: any) => [
                                                    this.html(`e121412l1171-${row['code']}`, "span", parentElement,
                                                        __sc17,
                                                        (parentElement: any) => [
                                                        this.output(`e121412l1171o1-${row['code']}`, parentElement, true, [], (parentElement: any) => row['revision'] > 0 ? App.Helper.text('admin.languages.status.published') : App.Helper.text('admin.languages.unpublished'))
                                                        ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                            ]),
                                            this.text('\n')
                                        ], (row: any) => row['code'], true, "section-1-form-2-fieldset-1-div-4-table-1-tbody-2-foreach-1", 1, [])
                                    }),
                                    this.text('                        ')
                                ]),
                                this.text('\n'),
                                this.text('                    ')
                                ]),
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e12142`, "datalist", parentElement,
                                __sc18,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.reactive(`e12142l1`, "foreach", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(editor['reference']['countries'] ?? [], (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`e12142l11-${__loopIdentity}`, "option", parentElement, { attrs: { "value": { type: 'binding', value: item['code'], factory: () => item['code'], stateKeys: [] }, "label": { type: 'binding', value: item['name'], factory: () => item['name'], stateKeys: [] } } }),
                                        this.text('\n')
                                    ], undefined, true, "section-1-form-2-fieldset-1-div-4-datalist-2-foreach-1", 1, [])
                                })
                                ]),
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e12143`, "datalist", parentElement,
                                __sc19,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.reactive(`e12143l1`, "foreach", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(editor['reference']['currencies'] ?? [], (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`e12143l11-${__loopIdentity}`, "option", parentElement, { attrs: { "value": { type: 'binding', value: item['code'], factory: () => item['code'], stateKeys: [] }, "label": { type: 'binding', value: item['name'], factory: () => item['name'], stateKeys: [] } } }),
                                        this.text('\n')
                                    ], undefined, true, "section-1-form-2-fieldset-1-div-4-datalist-3-foreach-1", 1, [])
                                })
                                ]),
                            this.text('\n'),
                            this.text('                ')
                            ]),
                        this.text('\n'),
                        this.text('            ')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e122`, "div", parentElement,
                        __sc20,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e1221`, "button", parentElement,
                            { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-primary" }], attrs: { "id": { type: 'static', value: "language-save" }, "type": { type: 'static', value: "submit" } }, props: { "disabled": { type: 'binding', factory: () => !canSave, stateKeys: ["canSave"] } } },
                            (parentElement: any) => [
                            this.html(`e12211`, "i", parentElement, __sc21),
                            this.text(String(App.Helper.text('admin.settings.save') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e1222`, "button", parentElement,
                            { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || !dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"discard","params":[]}] } },
                            (parentElement: any) => [
                            this.html(`e12221`, "i", parentElement, __sc22),
                            this.text(String(App.Helper.text('admin.settings.discard') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e1223`, "button", parentElement,
                            { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"reload","params":[]}] } },
                            (parentElement: any) => [
                            this.html(`e12231`, "i", parentElement, __sc23),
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
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["permissions"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (permissions['manage']) {
                        reactiveContents.push(
                        this.html(`e1r1k11`, "details", parentElement,
                            __sc24,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e1r1k111`, "summary", parentElement, {}, (parentElement: any) => [
                                this.text(String(App.Helper.text('admin.languages.add') ?? ''))
                            ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e1r1k112`, "form", parentElement,
                                { classes: [{ type: 'static', value: "sa-admin-locale-add-form" }], events: { submit: [{"handler":"add","params":["@EVENT"]}] }, eventModifiers: { submit: ["prevent"] } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e1r1k1121`, "div", parentElement,
                                    __sc5,
                                    (parentElement: any) => [
                                    this.html(`e1r1k11211`, "label", parentElement,
                                        __sc25,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.languages.code') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e1r1k11212`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "language-new-code" }, "name": { type: 'static', value: "code" }, "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "40" }, "required": { type: 'static', value: true }, "placeholder": { type: 'binding', value: App.Helper.text('admin.languages.code_placeholder'), factory: () => App.Helper.text('admin.languages.code_placeholder'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } })
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e1r1k1122`, "div", parentElement,
                                    __sc5,
                                    (parentElement: any) => [
                                    this.html(`e1r1k11221`, "label", parentElement,
                                        __sc26,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.languages.name') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e1r1k11222`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "language-new-name" }, "name": { type: 'static', value: "name" }, "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "100" }, "required": { type: 'static', value: true }, "placeholder": { type: 'binding', value: App.Helper.text('admin.languages.name_placeholder'), factory: () => App.Helper.text('admin.languages.name_placeholder'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } })
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e1r1k1123`, "div", parentElement,
                                    __sc5,
                                    (parentElement: any) => [
                                    this.html(`e1r1k11231`, "label", parentElement,
                                        __sc27,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.languages.country') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e1r1k11232`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "language-new-country" }, "list": { type: 'static', value: "sa-admin-countries" }, "placeholder": { type: 'static', value: "VN" }, "name": { type: 'static', value: "country" }, "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "2" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } })
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e1r1k1124`, "div", parentElement,
                                    __sc5,
                                    (parentElement: any) => [
                                    this.html(`e1r1k11241`, "label", parentElement,
                                        __sc28,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.languages.currency') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e1r1k11242`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "language-new-currency" }, "list": { type: 'static', value: "sa-admin-currencies" }, "placeholder": { type: 'static', value: "VND" }, "name": { type: 'static', value: "currency" }, "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "3" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } })
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e1r1k1125`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-primary" }], attrs: { "type": { type: 'static', value: "submit" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } },
                                    (parentElement: any) => [
                                    this.html(`e1r1k11251`, "i", parentElement, __sc29),
                                    this.text(String(App.Helper.text('admin.languages.add') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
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
            this.text('    '),
            this.html(`e2`, "section", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e21`, "h2", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text(String(App.Helper.text('admin.languages.translations') ?? ''))
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e22`, "div", parentElement,
                    __sc30,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e221`, "div", parentElement,
                        __sc31,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e2211`, "div", parentElement,
                            __sc5,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e22111`, "label", parentElement,
                                __sc32,
                                (parentElement: any) => [
                                this.text(String(App.Helper.text('admin.languages.target') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e22112`, "select", parentElement,
                                { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'static', value: "language-target" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty, stateKeys: ["busy", "dirty"] } }, events: { change: [{"handler":"selectLocale","params":["@EVENT"]}] } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.reactive(`e22112l1`, "foreach", parentReactive, parentElement, ["localeDoc"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(localeDoc['locales'], (row: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`e22112l11-${__loopIdentity}`, "option", parentElement,
                                            { attrs: { "value": { type: 'binding', value: row['code'], factory: () => row['code'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => row['code'] === selectedLocale, stateKeys: ["selectedLocale"] } } },
                                            (parentElement: any) => [
                                            this.output(`e22112l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => row['name'] === row['code'] ? row['code'] : App.Helper.sprintf('%s (%s)', row['name'], row['code']))
                                            ]),
                                        this.text('\n')
                                    ], undefined, true, "section-2-div-2-div-1-div-1-select-2-foreach-1", 1, [])
                                }),
                                this.text('                    ')
                                ]),
                            this.text('\n'),
                            this.text('                ')
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.reactive(`e221r1`, "if", parentReactive, parentElement, ["permissions"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (permissions['export']) {
                                reactiveContents.push(
                                this.html(`e221r1k11`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "id": { type: 'static', value: "language-export" }, "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"exportJson","params":[]}] } },
                                    (parentElement: any) => [
                                    this.html(`e221r1k111`, "i", parentElement, __sc33),
                                    this.text(String(App.Helper.text('admin.languages.export') ?? ''))
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                '),
                        this.reactive(`e221r2`, "if", parentReactive, parentElement, ["permissions"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (permissions['import']) {
                                reactiveContents.push(
                                this.text('                    '),
                                this.html(`e221r2k11`, "div", parentElement,
                                    __sc34,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e221r2k111`, "label", parentElement,
                                        __sc35,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.languages.file') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e221r2k112`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "language-file" }, "type": { type: 'static', value: "file" }, "accept": { type: 'static', value: "application/json,.json" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { change: [{"handler":"loadFile","params":["@EVENT"]}] } }),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e221r2k12`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-primary" }], attrs: { "id": { type: 'static', value: "language-preview" }, "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || fileName === '' || baseline === '', stateKeys: ["baseline", "busy", "fileName"] } }, events: { click: [{"handler":"previewJson","params":[]}] } },
                                    (parentElement: any) => [
                                    this.html(`e221r2k121`, "i", parentElement, __sc36),
                                    this.text(String(App.Helper.text('admin.languages.preview') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            ')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e222`, "details", parentElement,
                        __sc37,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e2221`, "summary", parentElement, {}, (parentElement: any) => [
                            this.text(String(App.Helper.text('admin.languages.import_options') ?? ''))
                        ]),
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e2222`, "p", parentElement, {}, (parentElement: any) => [
                            this.text(String(App.Helper.text('admin.languages.json_hint') ?? ''))
                        ]),
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e2223`, "p", parentElement, {}, (parentElement: any) => [
                            this.text(String(App.Helper.text('admin.languages.defaults_hint') ?? ''))
                        ]),
                        this.text('\n'),
                        this.text('                '),
                        this.reactive(`e222r1`, "if", parentReactive, parentElement, ["permissions"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (permissions['import']) {
                                reactiveContents.push(
                                this.html(`e222r1k11`, "div", parentElement,
                                    __sc5,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e222r1k111`, "label", parentElement,
                                        __sc38,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.languages.baseline') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e222r1k112`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "language-baseline" }, "type": { type: 'static', value: "text" }, "placeholder": { type: 'binding', value: App.Helper.text('admin.languages.baseline_placeholder'), factory: () => App.Helper.text('admin.languages.baseline_placeholder'), stateKeys: [] }, "value": { type: 'binding', value: baseline, factory: () => baseline, stateKeys: ["baseline"] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { input: [{"handler":"changeBaseline","params":["@EVENT"]}] } }),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            ')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.reactive(`e22r1`, "if", parentReactive, parentElement, ["preview"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (preview) {
                            reactiveContents.push(
                            this.text('                '),
                            this.html(`e22r1k11`, "p", parentElement,
                                __sc39,
                                (parentElement: any) => [
                                this.html(`e22r1k111`, "span", parentElement,
                                    __sc17,
                                    (parentElement: any) => [
                                    this.output(`e22r1k111o1`, parentElement, true, ["preview"], (parentElement: any) => App.Helper.text(App.Helper.sprintf('admin.languages.status.%s', preview['status'])))
                                    ]),
                                this.text(' '),
                                this.output(`e22r1k11o1`, parentElement, true, ["preview"], (parentElement: any) => preview['locale']),
                                this.text(' · '),
                                this.text(String(App.Helper.text('admin.languages.untranslated') ?? '')),
                                this.text(': '),
                                this.output(`e22r1k11o2`, parentElement, true, ["preview"], (parentElement: any) => preview['untranslated'].length)
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e22r1k12`, "p", parentElement,
                                __sc40,
                                (parentElement: any) => [
                                this.text(String(App.Helper.text('admin.languages.preview_limit') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e22r1k13`, "dl", parentElement,
                                __sc41,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`e22r1k13l1`, "foreach", parentReactive, parentElement, ["changes"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(changes, (change: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`e22r1k13l11-${change['key']}`, "div", parentElement, {}, (parentElement: any) => [
                                            this.html(`e22r1k13l111-${change['key']}`, "dt", parentElement, {}, (parentElement: any) => [
                                                this.output(`e22r1k13l111o1-${change['key']}`, parentElement, true, [], (parentElement: any) => change['key'])
                                            ]),
                                            this.html(`e22r1k13l112-${change['key']}`, "dd", parentElement, {}, (parentElement: any) => [
                                                this.output(`e22r1k13l112o1-${change['key']}`, parentElement, true, [], (parentElement: any) => change['value'])
                                            ])
                                        ]),
                                        this.text('\n')
                                    ], (change: any) => change['key'], true, "section-2-div-2-rc-if-1-case_1-dl-3-foreach-1", 1, [])
                                }),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e22r1k14`, "div", parentElement,
                                __sc20,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e22r1k141`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "id": { type: 'static', value: "language-draft" }, "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty || preview['status'] === 'published', stateKeys: ["busy", "dirty", "preview"] } }, events: { click: [{"handler":"apply","params":[() => false]}] } },
                                    (parentElement: any) => [
                                    this.html(`e22r1k1411`, "i", parentElement, __sc42),
                                    this.text(String(App.Helper.text('admin.languages.draft') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`e22r1k14r1`, "if", parentReactive, parentElement, ["permissions"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (permissions['publish']) {
                                        reactiveContents.push(
                                        this.html(`e22r1k14r1k11`, "button", parentElement,
                                            { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-primary" }], attrs: { "id": { type: 'static', value: "language-publish" }, "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => !canPublish, stateKeys: ["canPublish"] } }, events: { click: [{"handler":"apply","params":[() => true]}] } },
                                            (parentElement: any) => [
                                            this.html(`e22r1k14r1k111`, "i", parentElement, __sc43),
                                            this.text(String(App.Helper.text('admin.languages.publish') ?? ''))
                                            ]),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('            ')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('        ')
                    ]),
                this.text('\n'),
                this.text('    ')
                ]),
            this.text('\n'),
            this.text('    '),
            this.html(`e3`, "details", parentElement,
                __sc44,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e31`, "summary", parentElement, {}, (parentElement: any) => [
                    this.text(String(App.Helper.text('admin.languages.recent') ?? '')),
                    this.text(' '),
                    this.html(`e311`, "span", parentElement,
                        __sc17,
                        (parentElement: any) => [
                        this.output(`e311o1`, parentElement, true, ["batches"], (parentElement: any) => batches.length)
                        ])
                ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e32`, "div", parentElement,
                    __sc45,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.reactive(`e32l1`, "foreach", parentReactive, parentElement, ["batches"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(batches, (batch: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`e32l11-${batch['batch']}`, "div", parentElement,
                                { classes: [{ type: 'static', value: "sa-admin-history-item" }], attrs: { "title": { type: 'binding', value: batch['batch'], factory: () => batch['batch'], stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e32l111-${batch['batch']}`, "span", parentElement, {}, (parentElement: any) => [
                                    this.output(`e32l111o1-${batch['batch']}`, parentElement, true, [], (parentElement: any) => batch['locale']),
                                    this.text(' · '),
                                    this.output(`e32l111o2-${batch['batch']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(App.Helper.sprintf('admin.languages.status.%s', batch['status'])))
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`e32l11r1-${batch['batch']}`, "if", parentReactive, parentElement, ["permissions"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (batch['kind'] === 'export') {
                                        reactiveContents.push(
                                        this.html(`e32l11r1k11-${batch['batch']}`, "button", parentElement,
                                            { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"useBaseline","params":[batch['locale'],batch['batch']]}] } },
                                            (parentElement: any) => [
                                            this.output(`e32l11r1k11o1-${batch['batch']}`, parentElement, true, [], (parentElement: any) => App.Helper.text('admin.languages.use_baseline'))
                                            ]),
                                        this.text('\n'),
                                        this.text('                    ')
                                        );
                                    }
                                    else if (permissions['import']) {
                                        reactiveContents.push(
                                        this.html(`e32l11r1k21-${batch['batch']}`, "button", parentElement,
                                            { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"openBatch","params":[batch['batch']]}] } },
                                            (parentElement: any) => [
                                            this.output(`e32l11r1k21o1-${batch['batch']}`, parentElement, true, [], (parentElement: any) => App.Helper.text('admin.languages.open_preview'))
                                            ]),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('                ')
                                ]),
                            this.text('\n')
                        ], (batch: any) => batch['batch'], true, "details-3-div-2-foreach-1", 1, ["permissions"])
                    }),
                    this.text('            '),
                    this.reactive(`e32r2`, "if", parentReactive, parentElement, ["batches"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (batches.length === 0) {
                            reactiveContents.push(
                            this.html(`e32r2k11`, "p", parentElement,
                                __sc46,
                                (parentElement: any) => [
                                this.text(String(App.Helper.text('admin.resource.empty') ?? ''))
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