import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.components.manager';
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
    resource?: any;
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
        let {resource = {}}: { resource?: any } = __data__;
        __STATE__.__.register('resource', resource);
        const set$data = __STATE__.__.register('data');
        let data: any = resource;
        const setData = (state: any) => {
            data = state;
            set$data(state);
        };
        __STATE__.__.setters.setData = setData;
        __STATE__.__.setters.data = setData;
        const update$data = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('data', value);
                data = value;
            }
        };
        const set$fields = __STATE__.__.register('fields');
        let fields: any[] = resource['fields'] ?? [];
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
        const set$rows = __STATE__.__.register('rows');
        let rows: any[] = resource['rows'] ?? [];
        const setRows = (state: any[]) => {
            rows = state;
            set$rows(state);
        };
        __STATE__.__.setters.setRows = setRows;
        __STATE__.__.setters.rows = setRows;
        const update$rows = (value: any[]) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('rows', value);
                rows = value;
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
        const set$selectedCount = __STATE__.__.register('selectedCount');
        let selectedCount: number = 0;
        const setSelectedCount = (state: number) => {
            selectedCount = state;
            set$selectedCount(state);
        };
        __STATE__.__.setters.setSelectedCount = setSelectedCount;
        __STATE__.__.setters.selectedCount = setSelectedCount;
        const update$selectedCount = (value: number) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('selectedCount', value);
                selectedCount = value;
            }
        };
        const set$allSelected = __STATE__.__.register('allSelected');
        let allSelected: boolean = false;
        const setAllSelected = (state: boolean) => {
            allSelected = state;
            set$allSelected(state);
        };
        __STATE__.__.setters.setAllSelected = setAllSelected;
        __STATE__.__.setters.allSelected = setAllSelected;
        const update$allSelected = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('allSelected', value);
                allSelected = value;
            }
        };
        const set$canTrash = __STATE__.__.register('canTrash');
        let canTrash: boolean = false;
        const setCanTrash = (state: boolean) => {
            canTrash = state;
            set$canTrash(state);
        };
        __STATE__.__.setters.setCanTrash = setCanTrash;
        __STATE__.__.setters.canTrash = setCanTrash;
        const update$canTrash = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('canTrash', value);
                canTrash = value;
            }
        };
        const set$canRestore = __STATE__.__.register('canRestore');
        let canRestore: boolean = false;
        const setCanRestore = (state: boolean) => {
            canRestore = state;
            set$canRestore(state);
        };
        __STATE__.__.setters.setCanRestore = setCanRestore;
        __STATE__.__.setters.canRestore = setCanRestore;
        const update$canRestore = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('canRestore', value);
                canRestore = value;
            }
        };
        const set$locked = __STATE__.__.register('locked');
        let locked: boolean = false;
        const setLocked = (state: boolean) => {
            locked = state;
            set$locked(state);
        };
        __STATE__.__.setters.setLocked = setLocked;
        __STATE__.__.setters.locked = setLocked;
        const update$locked = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('locked', value);
                locked = value;
            }
        };
        const set$canSelect = __STATE__.__.register('canSelect');
        let canSelect: boolean = resource['selectable'] ?? false;
        const setCanSelect = (state: boolean) => {
            canSelect = state;
            set$canSelect(state);
        };
        __STATE__.__.setters.setCanSelect = setCanSelect;
        __STATE__.__.setters.canSelect = setCanSelect;
        const update$canSelect = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('canSelect', value);
                canSelect = value;
            }
        };
        const set$partiallySelected = __STATE__.__.register('partiallySelected');
        let partiallySelected: boolean = false;
        const setPartiallySelected = (state: boolean) => {
            partiallySelected = state;
            set$partiallySelected(state);
        };
        __STATE__.__.setters.setPartiallySelected = setPartiallySelected;
        __STATE__.__.setters.partiallySelected = setPartiallySelected;
        const update$partiallySelected = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('partiallySelected', value);
                partiallySelected = value;
            }
        };
        const set$filtersOpen = __STATE__.__.register('filtersOpen');
        let filtersOpen: boolean = false;
        const setFiltersOpen = (state: boolean) => {
            filtersOpen = state;
            set$filtersOpen(state);
        };
        __STATE__.__.setters.setFiltersOpen = setFiltersOpen;
        __STATE__.__.setters.filtersOpen = setFiltersOpen;
        const update$filtersOpen = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('filtersOpen', value);
                filtersOpen = value;
            }
        };
        const set$sections = __STATE__.__.register('sections');
        let sections: any[] = resource['groups'] ?? [];
        const setSections = (state: any[]) => {
            sections = state;
            set$sections(state);
        };
        __STATE__.__.setters.setSections = setSections;
        __STATE__.__.setters.sections = setSections;
        const update$sections = (value: any[]) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('sections', value);
                sections = value;
            }
        };
        const set$activeSection = __STATE__.__.register('activeSection');
        let activeSection: string = resource['firstSection'] ?? 'main';
        const setActiveSection = (state: string) => {
            activeSection = state;
            set$activeSection(state);
        };
        __STATE__.__.setters.setActiveSection = setActiveSection;
        __STATE__.__.setters.activeSection = setActiveSection;
        const update$activeSection = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('activeSection', value);
                activeSection = value;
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
        const set$imageOnly = __STATE__.__.register('imageOnly');
        let imageOnly: boolean = false;
        const setImageOnly = (state: boolean) => {
            imageOnly = state;
            set$imageOnly(state);
        };
        __STATE__.__.setters.setImageOnly = setImageOnly;
        __STATE__.__.setters.imageOnly = setImageOnly;
        const update$imageOnly = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('imageOnly', value);
                imageOnly = value;
            }
        };
        __UPDATE_DATA_TRAIT__.resource = (__next: any) => { resource = __next; updateStateByKey('resource', __next); };
        const __VARIABLE_LIST__: any = ["resource"];


        const {changeValue, openMedia, closeMedia, selectMedia} = App.Admin.controllers.manager($view, () => ({resource}));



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
                update$data(resource);
                update$fields(resource['fields'] ?? []);
                update$rows(resource['rows'] ?? []);
                update$fieldEpoch(0);
                update$busy(false);
                update$dirty(false);
                update$canSave(false);
                update$errors(errors);
                update$selectedCount(0);
                update$allSelected(false);
                update$canTrash(false);
                update$canRestore(false);
                update$locked(false);
                update$canSelect(resource['selectable'] ?? false);
                update$partiallySelected(false);
                update$filtersOpen(false);
                update$sections(resource['groups'] ?? []);
                update$activeSection(resource['firstSection'] ?? 'main');
                update$mediaOpen(false);
                update$imageOnly(false);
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
                if (data.hasOwnProperty('resource')) { update$data(resource); }
                if (data.hasOwnProperty('resource')) { update$fields(resource['fields'] ?? []); }
                if (data.hasOwnProperty('resource')) { update$rows(resource['rows'] ?? []); }
                if (data.hasOwnProperty('resource')) { update$canSelect(resource['selectable'] ?? false); }
                if (data.hasOwnProperty('resource')) { update$sections(resource['groups'] ?? []); }
                if (data.hasOwnProperty('resource')) { update$activeSection(resource['firstSection'] ?? 'main'); }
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
            const __sc1 = { classes: [{ type: 'static', value: "sa-admin-resource-toolbar" }] };
            const __sc2 = { attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "1.8" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc3 = { attrs: { "d": { type: 'static', value: "M12 5v14M5 12h14" } } };
            const __sc4 = { classes: [{ type: 'static', value: "sa-admin-resource-empty" }, { type: 'static', value: "sa-admin-resource-blank" }] };
            const __sc5 = { attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "1.5" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc6 = { attrs: { "d": { type: 'static', value: "M4 5h16v14H4zM4 14h4l2 3h4l2-3h4" } } };
            const __sc7 = { classes: [{ type: 'static', value: "sa-admin-filter-field" }, { type: 'static', value: "sa-admin-filter-search" }] };
            const __sc8 = { classes: [{ type: 'static', value: "visually-hidden" }, { type: 'static', value: "sa-admin-visually-hidden" }], attrs: { "for": { type: 'static', value: "managed-search" } } };
            const __sc9 = { classes: [{ type: 'static', value: "sa-admin-filter-field" }] };
            const __sc10 = { classes: [{ type: 'static', value: "visually-hidden" }, { type: 'static', value: "sa-admin-visually-hidden" }], attrs: { "for": { type: 'static', value: "managed-search-by" } } };
            const __sc11 = { classes: [{ type: 'static', value: "visually-hidden" }, { type: 'static', value: "sa-admin-visually-hidden" }], attrs: { "for": { type: 'static', value: "managed-sort" } } };
            const __sc12 = { classes: [{ type: 'static', value: "visually-hidden" }, { type: 'static', value: "sa-admin-visually-hidden" }], attrs: { "for": { type: 'static', value: "managed-direction" } } };
            const __sc13 = { classes: [{ type: 'static', value: "sa-admin-filter-field" }, { type: 'static', value: "sa-admin-filter-size" }] };
            const __sc14 = { classes: [{ type: 'static', value: "visually-hidden" }, { type: 'static', value: "sa-admin-visually-hidden" }], attrs: { "for": { type: 'static', value: "managed-size" } } };
            const __sc15 = { classes: [{ type: 'static', value: "sa-admin-filter-actions" }] };
            const __sc16 = { attrs: { "cx": { type: 'static', value: "10.5" }, "cy": { type: 'static', value: "10.5" }, "r": { type: 'static', value: "6.5" } } };
            const __sc17 = { attrs: { "d": { type: 'static', value: "m16 16 5 5" } } };
            const __sc18 = { attrs: { "d": { type: 'static', value: "M20 7v5h-5M4 17v-5h5M5 8a8 8 0 0 1 13-3l2 3M19 16a8 8 0 0 1-13 3l-2-3" } } };
            const __sc19 = { attrs: { "d": { type: 'static', value: "m6 6 12 12M6 18 18 6" } } };
            const __sc20 = { attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc21 = { classes: [{ type: 'static', value: "table-responsive" }, { type: 'static', value: "sa-admin-table-scroll" }] };
            const __sc22 = { classes: [{ type: 'static', value: "table" }, { type: 'static', value: "table-hover" }, { type: 'static', value: "align-middle" }, { type: 'static', value: "mb-0" }, { type: 'static', value: "sa-admin-table" }] };
            const __sc23 = { classes: [{ type: 'static', value: "sa-admin-select-cell" }], attrs: { "scope": { type: 'static', value: "col" } } };
            const __sc24 = { attrs: { "scope": { type: 'static', value: "col" } } };
            const __sc25 = { classes: [{ type: 'static', value: "sa-admin-select-cell" }] };
            const __sc26 = { classes: [{ type: 'static', value: "sa-admin-badge" }] };
            const __sc27 = { classes: [{ type: 'static', value: "sa-admin-resource-actions" }] };
            const __sc28 = { classes: [{ type: 'static', value: "sa-admin-resource-empty" }] };
            const __sc29 = { classes: [{ type: 'static', value: "sa-admin-resource-range" }] };
            const __sc30 = { classes: [{ type: 'static', value: "sa-admin-resource-footer" }] };
            const __sc31 = { classes: [{ type: 'static', value: "sa-admin-resource-bulk" }] };
            const __sc32 = { classes: [{ type: 'static', value: "ri-delete-bin-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc33 = { classes: [{ type: 'static', value: "ri-restart-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc34 = { classes: [{ type: 'static', value: "sa-admin-page-disabled" }], attrs: { "aria-disabled": { type: 'static', value: "true" } } };
            const __sc35 = { classes: [{ type: 'static', value: "sa-admin-page-current" }], attrs: { "aria-current": { type: 'static', value: "page" } } };
            const __sc36 = { classes: [{ type: 'static', value: "sa-admin-page-gap" }] };
            const __sc37 = { classes: [{ type: 'static', value: "sa-admin-resource-form-heading" }] };
            const __sc38 = { classes: [{ type: 'static', value: "card-header" }, { type: 'static', value: "fs-15" }] };
            const __sc39 = { classes: [{ type: 'static', value: "sa-admin-field-wide" }] };
            const __sc40 = { classes: [{ type: 'static', value: "sa-admin-form-actions" }] };
            const __sc41 = { classes: [{ type: 'static', value: "ri-save-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc42 = { classes: [{ type: 'static', value: "ri-arrow-go-back-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc43 = { classes: [{ type: 'static', value: "ri-refresh-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc44 = { classes: [{ type: 'static', value: "ri-close-line" }, { type: 'static', value: "align-bottom" }, { type: 'static', value: "me-1" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc45 = { classes: [{ type: 'static', value: "sa-admin-media-overlay" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "div", parentElement,
                { classes: [{ type: 'static', value: "sa-admin-resource-manager" }], attrs: { "aria-busy": { type: 'binding', value: busy ? 'true' : 'false', factory: () => busy ? 'true' : 'false', stateKeys: ["busy"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (data['mode'] === 'list') {
                        reactiveContents.push(
                        this.text('            '),
                        this.html(`e1r1k11`, "section", parentElement,
                            { classes: [{ type: 'static', value: "card" }, { type: 'static', value: "sa-admin-card" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.records'), factory: () => App.Helper.text('admin.resource.records'), stateKeys: [] } } },
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.html(`e1r1k111`, "div", parentElement,
                                __sc1,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                '),
                                this.html(`e1r1k1111`, "nav", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-settings-tabs" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.status'), factory: () => App.Helper.text('admin.resource.status'), stateKeys: [] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`e1r1k11111`, "a", parentElement,
                                        { attrs: { "href": { type: 'binding', value: data['activeUrl'], factory: () => data['activeUrl'], stateKeys: ["data"] }, "aria-current": { type: 'binding', value: data['status'] === 'active' ? 'page' : 'false', factory: () => data['status'] === 'active' ? 'page' : 'false', stateKeys: ["data"] } } },
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.active') ?? '')),
                                        this.text(' ('),
                                        this.output(`e1r1k11111o1`, parentElement, true, ["data"], (parentElement: any) => data['counts']['active']),
                                        this.text(')')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.reactive(`e1r1k1111r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (data['trashUrl']) {
                                            reactiveContents.push(
                                            this.html(`e1r1k1111r1k11`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: data['trashUrl'], factory: () => data['trashUrl'], stateKeys: ["data"] }, "aria-current": { type: 'binding', value: data['status'] === 'trash' ? 'page' : 'false', factory: () => data['status'] === 'trash' ? 'page' : 'false', stateKeys: ["data"] } } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.resource.trashed') ?? '')),
                                                this.text(' ('),
                                                this.output(`e1r1k1111r1k11o1`, parentElement, true, ["data"], (parentElement: any) => data['counts']['trash']),
                                                this.text(')')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                ')
                                    ]),
                                this.text('\n'),
                                this.text('                '),
                                this.reactive(`e1r1k111r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (data['createUrl']) {
                                        reactiveContents.push(
                                        this.html(`e1r1k111r1k11`, "a", parentElement,
                                            { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-success" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-icon" }, { type: 'static', value: "sa-admin-resource-primary" }, { type: 'static', value: "sa-admin-icon-action" }], attrs: { "href": { type: 'binding', value: data['createUrl'], factory: () => data['createUrl'], stateKeys: ["data"] }, "title": { type: 'binding', value: App.Helper.text('admin.resource.create'), factory: () => App.Helper.text('admin.resource.create'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.create'), factory: () => App.Helper.text('admin.resource.create'), stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.html(`e1r1k111r1k111`, "svg", parentElement,
                                                __sc2,
                                                (parentElement: any) => [
                                                this.html(`e1r1k111r1k1111`, "path", parentElement, __sc3)
                                                ])
                                            ]),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('            ')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`e1r1k11r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (data['listing']['total'] === 0 && !(data['listing']['filtered']) && data['listing']['q'] === '') {
                                    reactiveContents.push(
                                    this.text('                    '),
                                    this.html(`e1r1k11r1k11`, "div", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.html(`e1r1k11r1k111`, "svg", parentElement,
                                            __sc5,
                                            (parentElement: any) => [
                                            this.html(`e1r1k11r1k1111`, "path", parentElement, __sc6)
                                            ]),
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.html(`e1r1k11r1k112`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.output(`e1r1k11r1k112o1`, parentElement, true, ["data"], (parentElement: any) => data['status'] === 'trash' ? App.Helper.text('admin.resource.trash_empty') : App.Helper.text('admin.resource.empty'))
                                        ]),
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.reactive(`e1r1k11r1k11r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (data['createUrl'] && data['status'] !== 'trash') {
                                                reactiveContents.push(
                                                this.html(`e1r1k11r1k11r1k11`, "a", parentElement,
                                                    { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-success" }, { type: 'static', value: "btn-sm" }], attrs: { "href": { type: 'binding', value: data['createUrl'], factory: () => data['createUrl'], stateKeys: ["data"] } } },
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.text('admin.resource.create') ?? ''))
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                    ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                ')
                                    );
                                }
                                else {
                                    reactiveContents.push(
                                    this.text('                '),
                                    this.html(`e1r1k11r1k21`, "form", parentElement,
                                        { classes: [{ type: 'static', value: "sa-admin-list-filters" }, { type: 'static', value: "sa-admin-resource-filters" }], attrs: { "method": { type: 'static', value: "get" }, "action": { type: 'binding', value: data['listing']['action'], factory: () => data['listing']['action'], stateKeys: ["data"] } }, events: { submit: [{"handler":"filter","params":["@EVENT"]}] }, eventModifiers: { submit: ["prevent"] } },
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`e1r1k11r1k211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "status" }, "value": { type: 'binding', value: data['status'], factory: () => data['status'], stateKeys: ["data"] } } }),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`e1r1k11r1k212`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "locale" }, "value": { type: 'binding', value: data['listing']['locale'], factory: () => data['listing']['locale'], stateKeys: ["data"] } } }),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`e1r1k11r1k213`, "div", parentElement,
                                            __sc7,
                                            (parentElement: any) => [
                                            this.html(`e1r1k11r1k2131`, "label", parentElement,
                                                __sc8,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.resource.search') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`e1r1k11r1k2132`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "managed-search" }, "name": { type: 'static', value: "q" }, "type": { type: 'static', value: "search" }, "maxlength": { type: 'static', value: "100" }, "value": { type: 'binding', value: data['listing']['q'], factory: () => data['listing']['q'], stateKeys: ["data"] }, "placeholder": { type: 'binding', value: App.Helper.text('admin.resource.search_placeholder'), factory: () => App.Helper.text('admin.resource.search_placeholder'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } })
                                            ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`e1r1k11r1k214`, "div", parentElement,
                                            { classes: [{ type: 'static', value: "sa-admin-resource-filter-options" }, { type: 'dynamic', factory: () => `${filtersOpen ? 'is-open' : ''}`, stateKeys: ["filtersOpen"] }], attrs: { "id": { type: 'static', value: "managed-filter-options" } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`e1r1k11r1k214r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if ((data['listing']['searchOptions'] ?? []).length > 1) {
                                                    reactiveContents.push(
                                                    this.html(`e1r1k11r1k214r1k11`, "div", parentElement,
                                                        __sc9,
                                                        (parentElement: any) => [
                                                        this.html(`e1r1k11r1k214r1k111`, "label", parentElement,
                                                            __sc10,
                                                            (parentElement: any) => [
                                                            this.text(String(App.Helper.text('admin.resource.search_by') ?? ''))
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                            '),
                                                        this.html(`e1r1k11r1k214r1k112`, "select", parentElement,
                                                            { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'static', value: "managed-search-by" }, "name": { type: 'static', value: "search_by" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } },
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`e1r1k11r1k214r1k1121`, "option", parentElement,
                                                                { attrs: { "value": { type: 'static', value: "" } }, props: { "selected": { type: 'binding', factory: () => (data['listing']['searchBy'] ?? '') === '', stateKeys: ["data"] } } },
                                                                (parentElement: any) => [
                                                                this.text(String(App.Helper.text('admin.resource.search_all') ?? ''))
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.reactive(`e1r1k11r1k214r1k112l1`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                                return this.__foreach(data['listing']['searchOptions'], (option: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                    this.html(`e1r1k11r1k214r1k112l11-${__loopIdentity}`, "option", parentElement,
                                                                        { attrs: { "value": { type: 'binding', value: option['key'], factory: () => option['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => option['key'] === data['listing']['searchBy'], stateKeys: ["data"] } } },
                                                                        (parentElement: any) => [
                                                                        this.output(`e1r1k11r1k214r1k112l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => App.Helper.text(option['labelKey']))
                                                                        ]),
                                                                    this.text('\n')
                                                                ], undefined, true, "div-1-rc-if-1-case_1-section-1-rc-if-1-case_2-form-1-div-4-rc-if-1-case_1-div-1-select-2-foreach-1", 0)
                                                            }),
                                                            this.text('                            ')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                        ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.html(`e1r1k11r1k2141`, "div", parentElement,
                                                __sc9,
                                                (parentElement: any) => [
                                                this.html(`e1r1k11r1k21411`, "label", parentElement,
                                                    __sc11,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.text('admin.resource.sort') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.html(`e1r1k11r1k21412`, "select", parentElement,
                                                    { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'static', value: "managed-sort" }, "name": { type: 'static', value: "sort" }, "title": { type: 'binding', value: App.Helper.text('admin.resource.sort'), factory: () => App.Helper.text('admin.resource.sort'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.reactive(`e1r1k11r1k21412l1`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(data['listing']['sortOptions'], (option: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`e1r1k11r1k21412l11-${__loopIdentity}`, "option", parentElement,
                                                                { attrs: { "value": { type: 'binding', value: option['key'], factory: () => option['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => option['key'] === data['listing']['sort'], stateKeys: ["data"] } } },
                                                                (parentElement: any) => [
                                                                this.output(`e1r1k11r1k21412l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => App.Helper.text(option['labelKey']))
                                                                ]),
                                                            this.text('\n')
                                                        ], undefined, true, "div-1-rc-if-1-case_1-section-1-rc-if-1-case_2-form-1-div-4-div-1-select-2-foreach-1", 0)
                                                    }),
                                                    this.text('                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                    ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`e1r1k11r1k2142`, "div", parentElement,
                                                __sc9,
                                                (parentElement: any) => [
                                                this.html(`e1r1k11r1k21421`, "label", parentElement,
                                                    __sc12,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.text('admin.resource.direction') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.html(`e1r1k11r1k21422`, "select", parentElement,
                                                    { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'static', value: "managed-direction" }, "name": { type: 'static', value: "direction" }, "title": { type: 'binding', value: App.Helper.text('admin.resource.direction'), factory: () => App.Helper.text('admin.resource.direction'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.html(`e1r1k11r1k214221`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "asc" } }, props: { "selected": { type: 'binding', factory: () => data['listing']['direction'] === 'asc', stateKeys: ["data"] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.text('admin.resource.ascending') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.html(`e1r1k11r1k214222`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "desc" } }, props: { "selected": { type: 'binding', factory: () => data['listing']['direction'] === 'desc', stateKeys: ["data"] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.text('admin.resource.descending') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                    ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`e1r1k11r1k2143`, "div", parentElement,
                                                __sc13,
                                                (parentElement: any) => [
                                                this.html(`e1r1k11r1k21431`, "label", parentElement,
                                                    __sc14,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.text('admin.resource.per_page') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.html(`e1r1k11r1k21432`, "select", parentElement,
                                                    { classes: [{ type: 'static', value: "form-select" }], attrs: { "id": { type: 'static', value: "managed-size" }, "name": { type: 'static', value: "per_page" }, "title": { type: 'binding', value: App.Helper.text('admin.resource.per_page'), factory: () => App.Helper.text('admin.resource.per_page'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    ...this.__foreach([10, 25, 50], (size: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`e1r1k11r1k21432l11-${__loopIdentity}`, "option", parentElement,
                                                                { attrs: { "value": { type: 'binding', value: size, factory: () => size, stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => size === data['listing']['perPage'], stateKeys: ["data"] } } },
                                                                (parentElement: any) => [
                                                                this.output(`e1r1k11r1k21432l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => size),
                                                                this.text(' / '),
                                                                this.output(`e1r1k11r1k21432l11o2-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => App.Helper.text('admin.resource.page_short'))
                                                                ]),
                                                            this.text('\n')
                                                    ], undefined, true, "div-1-rc-if-1-case_1-section-1-rc-if-1-case_2-form-1-div-4-div-3-select-2-foreach-1", 0),
                                                    this.text('                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                    ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                    ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`e1r1k11r1k215`, "div", parentElement,
                                            __sc15,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`e1r1k11r1k2151`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }, { type: 'static', value: "btn-icon" }, { type: 'static', value: "sa-admin-icon-action" }], attrs: { "type": { type: 'static', value: "submit" }, "title": { type: 'binding', value: App.Helper.text('admin.resource.apply'), factory: () => App.Helper.text('admin.resource.apply'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.apply'), factory: () => App.Helper.text('admin.resource.apply'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } },
                                                (parentElement: any) => [
                                                this.html(`e1r1k11r1k21511`, "svg", parentElement,
                                                    __sc2,
                                                    (parentElement: any) => [
                                                    this.html(`e1r1k11r1k215111`, "circle", parentElement, __sc16),
                                                    this.html(`e1r1k11r1k215112`, "path", parentElement, __sc17)
                                                    ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`e1r1k11r1k2152`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }, { type: 'static', value: "btn-icon" }, { type: 'static', value: "sa-admin-icon-action" }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text('admin.resource.reload'), factory: () => App.Helper.text('admin.resource.reload'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.reload'), factory: () => App.Helper.text('admin.resource.reload'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { click: [{"handler":"reload","params":[]}] } },
                                                (parentElement: any) => [
                                                this.html(`e1r1k11r1k21521`, "svg", parentElement,
                                                    __sc2,
                                                    (parentElement: any) => [
                                                    this.html(`e1r1k11r1k215211`, "path", parentElement, __sc18)
                                                    ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.reactive(`e1r1k11r1k215r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (data['listing']['filtered']) {
                                                    reactiveContents.push(
                                                    this.html(`e1r1k11r1k215r1k11`, "a", parentElement,
                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-sm" }, { type: 'static', value: "btn-light" }, { type: 'static', value: "btn-icon" }, { type: 'static', value: "sa-admin-icon-action" }], attrs: { "href": { type: 'binding', value: data['resetUrl'], factory: () => data['resetUrl'], stateKeys: ["data"] }, "title": { type: 'binding', value: App.Helper.text('admin.resource.reset_filters'), factory: () => App.Helper.text('admin.resource.reset_filters'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.reset_filters'), factory: () => App.Helper.text('admin.resource.reset_filters'), stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.html(`e1r1k11r1k215r1k111`, "svg", parentElement,
                                                            __sc2,
                                                            (parentElement: any) => [
                                                            this.html(`e1r1k11r1k215r1k1111`, "path", parentElement, __sc19)
                                                            ])
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`e1r1k11r1k216`, "button", parentElement,
                                            { classes: [{ type: 'static', value: "sa-admin-filter-toggle" }], attrs: { "type": { type: 'static', value: "button" }, "aria-controls": { type: 'static', value: "managed-filter-options" }, "aria-expanded": { type: 'binding', value: filtersOpen ? 'true' : 'false', factory: () => filtersOpen ? 'true' : 'false', stateKeys: ["filtersOpen"] } }, events: { click: [{"handler":"toggleFilters","params":[]}] } },
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.resource.filters') ?? '')),
                                            this.text(' '),
                                            this.html(`e1r1k11r1k2161`, "span", parentElement,
                                                __sc20,
                                                (parentElement: any) => [
                                                this.output(`e1r1k11r1k2161o1`, parentElement, true, ["filtersOpen"], (parentElement: any) => filtersOpen ? '−' : '+')
                                                ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`e1r1k11r1k22`, "div", parentElement,
                                        __sc21,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`e1r1k11r1k221`, "table", parentElement,
                                            __sc22,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`e1r1k11r1k2211`, "thead", parentElement, {}, (parentElement: any) => [
                                                this.html(`e1r1k11r1k22111`, "tr", parentElement, {}, (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                            '),
                                                    this.reactive(`e1r1k11r1k22111r1`, "if", parentReactive, parentElement, ["canSelect"], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (canSelect) {
                                                            reactiveContents.push(
                                                            this.html(`e1r1k11r1k22111r1k11`, "th", parentElement,
                                                                __sc23,
                                                                (parentElement: any) => [
                                                                this.html(`e1r1k11r1k22111r1k111`, "input", parentElement, { classes: [{ type: 'static', value: "form-check-input" }], attrs: { "type": { type: 'static', value: "checkbox" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.select_page'), factory: () => App.Helper.text('admin.resource.select_page'), stateKeys: [] }, "aria-checked": { type: 'binding', value: partiallySelected ? 'mixed' : (allSelected ? 'true' : 'false'), factory: () => partiallySelected ? 'mixed' : (allSelected ? 'true' : 'false'), stateKeys: ["allSelected", "partiallySelected"] } }, props: { "checked": { type: 'binding', factory: () => allSelected, stateKeys: ["allSelected"] }, "disabled": { type: 'binding', factory: () => locked, stateKeys: ["locked"] } }, events: { change: [{"handler":"selectAll","params":["@EVENT"]}] } })
                                                                ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                            '),
                                                    this.reactive(`e1r1k11r1k22111l2`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(data['columns'], (column: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`e1r1k11r1k22111l21-${column['key']}`, "th", parentElement,
                                                                { attrs: { "scope": { type: 'static', value: "col" }, "aria-sort": { type: 'binding', value: column['key'] === data['listing']['sort'] ? (data['listing']['direction'] === 'asc' ? 'ascending' : 'descending') : 'none', factory: () => column['key'] === data['listing']['sort'] ? (data['listing']['direction'] === 'asc' ? 'ascending' : 'descending') : 'none', stateKeys: ["data"] } } },
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.reactive(`e1r1k11r1k22111l21r1-${column['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                    const reactiveContents = [];
                                                                    if (column['sortUrl']) {
                                                                        reactiveContents.push(
                                                                        this.text('                                        '),
                                                                        this.html(`e1r1k11r1k22111l21r1k11-${column['key']}`, "a", parentElement,
                                                                            { classes: [{ type: 'static', value: "sa-admin-sort-link" }], attrs: { "href": { type: 'binding', value: column['sortUrl'], factory: () => column['sortUrl'], stateKeys: [] } } },
                                                                            (parentElement: any) => [
                                                                            this.output(`e1r1k11r1k22111l21r1k11o1-${column['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(column['labelKey'])),
                                                                            this.html(`e1r1k11r1k22111l21r1k111-${column['key']}`, "span", parentElement,
                                                                                __sc20,
                                                                                (parentElement: any) => [
                                                                                this.output(`e1r1k11r1k22111l21r1k111o1-${column['key']}`, parentElement, true, ["data"], (parentElement: any) => column['key'] === data['listing']['sort'] ? (data['listing']['direction'] === 'asc' ? '↑' : '↓') : '↕')
                                                                                ])
                                                                            ]),
                                                                        this.text('\n'),
                                                                        this.text('                                    ')
                                                                        );
                                                                    }
                                                                    else {
                                                                        reactiveContents.push(
                                                                        this.output(`e1r1k11r1k22111l21r1k2o1-${column['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(column['labelKey'])),
                                                                        this.text('\n')
                                                                        );
                                                                    }
                                                                    return reactiveContents;
                                                                }),
                                                                this.text('                                ')
                                                                ]),
                                                            this.text('\n')
                                                        ], (column: any) => column['key'], true, "div-1-rc-if-1-case_1-section-1-rc-if-1-case_2-div-2-table-1-thead-1-tr-1-foreach-2", 0)
                                                    }),
                                                    this.text('                            '),
                                                    this.html(`e1r1k11r1k221111`, "th", parentElement,
                                                        __sc24,
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.text('admin.resource.actions') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                        ')
                                                ])
                                            ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`e1r1k11r1k2212`, "tbody", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.reactive(`e1r1k11r1k2212l1`, "foreach", parentReactive, parentElement, ["rows"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(rows, (row: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`e1r1k11r1k2212l11-${row['id']}`, "tr", parentElement,
                                                            { classes: [{ type: 'dynamic', factory: () => `${(row['selected'] ?? false) ? 'is-selected' : ''}`, stateKeys: [] }] },
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                    '),
                                                            this.reactive(`e1r1k11r1k2212l11r1-${row['id']}`, "if", parentReactive, parentElement, ["canSelect"], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (canSelect) {
                                                                    reactiveContents.push(
                                                                    this.html(`e1r1k11r1k2212l11r1k11-${row['id']}`, "td", parentElement,
                                                                        __sc25,
                                                                        (parentElement: any) => [
                                                                        this.html(`e1r1k11r1k2212l11r1k111-${row['id']}`, "input", parentElement, { classes: [{ type: 'static', value: "form-check-input" }], attrs: { "type": { type: 'static', value: "checkbox" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.select_record'), factory: () => App.Helper.text('admin.resource.select_record'), stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => row['selected'] ?? false, stateKeys: [] }, "disabled": { type: 'binding', factory: () => locked || !row['selectable'], stateKeys: ["locked"] } }, events: { change: [{"handler":"selectRow","params":[row['id'],"@EVENT"]}] } })
                                                                        ]),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                    '),
                                                            this.reactive(`e1r1k11r1k2212l11l2-${row['id']}`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                                return this.__foreach(data['columns'], (column: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                    this.html(`e1r1k11r1k2212l11l21-${row['id']}-${column['key']}`, "td", parentElement,
                                                                        { attrs: { "data-column": { type: 'binding', value: column['key'], factory: () => column['key'], stateKeys: [] } } },
                                                                        (parentElement: any) => [
                                                                        this.text('\n'),
                                                                        this.text('                                            '),
                                                                        this.reactive(`e1r1k11r1k2212l11l21r1-${row['id']}-${column['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                            const reactiveContents = [];
                                                                            if (column['renderer'] === 'image') {
                                                                                reactiveContents.push(
                                                                                this.text('                                                '),
                                                                                this.reactive(`e1r1k11r1k2212l11l21r1k1r1-${row['id']}-${column['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                                    const reactiveContents = [];
                                                                                    if (row['values'][column['key']] !== '') {
                                                                                        reactiveContents.push(
                                                                                        this.html(`e1r1k11r1k2212l11l21r1k1r1k11-${row['id']}-${column['key']}`, "img", parentElement, { classes: [{ type: 'static', value: "sa-admin-cell-image" }], attrs: { "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: row['values'][column['key']], factory: () => row['values'][column['key']], stateKeys: [] }, "alt": { type: 'binding', value: App.Helper.text(column['labelKey']), factory: () => App.Helper.text(column['labelKey']), stateKeys: [] } } }),
                                                                                        this.text('\n')
                                                                                        );
                                                                                    }
                                                                                    return reactiveContents;
                                                                                }),
                                                                                this.text('                                            ')
                                                                                );
                                                                            }
                                                                            else if (column['renderer'] === 'link') {
                                                                                reactiveContents.push(
                                                                                this.text('                                                '),
                                                                                this.reactive(`e1r1k11r1k2212l11l21r1k2r1-${row['id']}-${column['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                                    const reactiveContents = [];
                                                                                    if (row['values'][column['key']] !== '') {
                                                                                        reactiveContents.push(
                                                                                        this.html(`e1r1k11r1k2212l11l21r1k2r1k11-${row['id']}-${column['key']}`, "a", parentElement,
                                                                                            { attrs: { "rel": { type: 'static', value: "noopener noreferrer" }, "href": { type: 'binding', value: row['values'][column['key']], factory: () => row['values'][column['key']], stateKeys: [] } } },
                                                                                            (parentElement: any) => [
                                                                                            this.output(`e1r1k11r1k2212l11l21r1k2r1k11o1-${row['id']}-${column['key']}`, parentElement, true, [], (parentElement: any) => row['values'][column['key']])
                                                                                            ]),
                                                                                        this.text('\n')
                                                                                        );
                                                                                    }
                                                                                    return reactiveContents;
                                                                                }),
                                                                                this.text('                                            ')
                                                                                );
                                                                            }
                                                                            else if (column['renderer'] === 'boolean') {
                                                                                reactiveContents.push(
                                                                                this.text('                                                '),
                                                                                this.html(`e1r1k11r1k2212l11l21r1k31-${row['id']}-${column['key']}`, "span", parentElement,
                                                                                    __sc26,
                                                                                    (parentElement: any) => [
                                                                                    this.output(`e1r1k11r1k2212l11l21r1k31o1-${row['id']}-${column['key']}`, parentElement, true, [], (parentElement: any) => row['values'][column['key']] === '1' ? App.Helper.text('admin.input.yes') : App.Helper.text('admin.input.no'))
                                                                                    ]),
                                                                                this.text('\n'),
                                                                                this.text('                                            ')
                                                                                );
                                                                            }
                                                                            else if (column['view'] !== '') {
                                                                                reactiveContents.push(
                                                                                this.text('                                                '),
                                                                                this.include(`e1r1k11r1k2212l11l21r1k4c1-${row['id']}-${column['key']}`, column['view'], parentElement, [], (parentElement: any) => ({"value": row['values'][column['key']], "row": row, "column": column})),
                                                                                this.text('                                            ')
                                                                                );
                                                                            }
                                                                            else if (column['renderer'] === 'badge') {
                                                                                reactiveContents.push(
                                                                                this.html(`e1r1k11r1k2212l11l21r1k51-${row['id']}-${column['key']}`, "span", parentElement,
                                                                                    __sc26,
                                                                                    (parentElement: any) => [
                                                                                    this.output(`e1r1k11r1k2212l11l21r1k51o1-${row['id']}-${column['key']}`, parentElement, true, [], (parentElement: any) => row['values'][column['key']])
                                                                                    ]),
                                                                                this.text('\n'),
                                                                                this.text('                                            ')
                                                                                );
                                                                            }
                                                                            else {
                                                                                reactiveContents.push(
                                                                                this.html(`e1r1k11r1k2212l11l21r1k61-${row['id']}-${column['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                                    this.output(`e1r1k11r1k2212l11l21r1k61o1-${row['id']}-${column['key']}`, parentElement, true, [], (parentElement: any) => row['values'][column['key']])
                                                                                ]),
                                                                                this.text('\n')
                                                                                );
                                                                            }
                                                                            return reactiveContents;
                                                                        }),
                                                                        this.text('                                        ')
                                                                        ]),
                                                                    this.text('\n')
                                                                ], (column: any) => column['key'], true, "div-1-rc-if-1-case_1-section-1-rc-if-1-case_2-div-2-table-1-tbody-2-foreach-1-tr-1-foreach-2", 0)
                                                            }),
                                                            this.text('                                    '),
                                                            this.html(`e1r1k11r1k2212l111-${row['id']}`, "td", parentElement, {}, (parentElement: any) => [
                                                                this.html(`e1r1k11r1k2212l1111-${row['id']}`, "div", parentElement,
                                                                    __sc27,
                                                                    (parentElement: any) => [
                                                                    this.text('\n'),
                                                                    this.text('                                        '),
                                                                    ...this.__foreach(row['actions'], (action: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                            this.text('                                            '),
                                                                            this.reactive(`e1r1k11r1k2212l1111l1r1-${row['id']}-${action['operation']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                                const reactiveContents = [];
                                                                                if (action['operation'] === 'edit') {
                                                                                    reactiveContents.push(
                                                                                    this.html(`e1r1k11r1k2212l1111l1r1k11-${row['id']}-${action['operation']}`, "a", parentElement,
                                                                                        { classes: [{ type: 'static', value: "btn btn-sm btn-icon sa-admin-icon-action" }, { type: 'binding', value: "btn-ghost-info", factory: () => action['labelKey'] === 'admin.resource.view', stateKeys: [] }, { type: 'binding', value: "btn-ghost-success", factory: () => action['labelKey'] !== 'admin.resource.view', stateKeys: [] }], attrs: { "href": { type: 'binding', value: action['url'], factory: () => action['url'], stateKeys: [] }, "title": { type: 'binding', value: App.Helper.text(action['labelKey']), factory: () => App.Helper.text(action['labelKey']), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text(action['labelKey']), factory: () => App.Helper.text(action['labelKey']), stateKeys: [] } } },
                                                                                        (parentElement: any) => [
                                                                                        this.html(`e1r1k11r1k2212l1111l1r1k111-${row['id']}-${action['operation']}`, "svg", parentElement,
                                                                                            __sc2,
                                                                                            (parentElement: any) => [
                                                                                            this.html(`e1r1k11r1k2212l1111l1r1k1111-${row['id']}-${action['operation']}`, "path", parentElement, { attrs: { "d": { type: 'binding', value: action['labelKey'] === 'admin.resource.view' ? 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6' : 'm15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z', factory: () => action['labelKey'] === 'admin.resource.view' ? 'M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Zm10-3a3 3 0 1 0 0 6 3 3 0 0 0 0-6' : 'm15 5 4 4M4 20l4-1L20 7a2.8 2.8 0 0 0-4-4L4 15z', stateKeys: [] } } })
                                                                                            ])
                                                                                        ]),
                                                                                    this.text('\n'),
                                                                                    this.text('                                            ')
                                                                                    );
                                                                                }
                                                                                else {
                                                                                    reactiveContents.push(
                                                                                    this.html(`e1r1k11r1k2212l1111l1r1k21-${row['id']}-${action['operation']}`, "button", parentElement,
                                                                                        { classes: [{ type: 'static', value: "btn btn-sm btn-icon sa-admin-icon-action" }, { type: 'binding', value: "btn-ghost-success", factory: () => action['operation'] === 'restore', stateKeys: [] }, { type: 'binding', value: "btn-ghost-danger", factory: () => action['operation'] !== 'restore', stateKeys: [] }], attrs: { "type": { type: 'static', value: "button" }, "title": { type: 'binding', value: App.Helper.text(action['labelKey']), factory: () => App.Helper.text(action['labelKey']), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text(action['labelKey']), factory: () => App.Helper.text(action['labelKey']), stateKeys: [] }, "data-resource-operation": { type: 'binding', value: action['operation'], factory: () => action['operation'], stateKeys: [] }, "data-resource-id": { type: 'binding', value: row['id'], factory: () => row['id'], stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => locked, stateKeys: ["locked"] } }, events: { click: [{"handler":"transition","params":[action['operation'],row['id']]}] } },
                                                                                        (parentElement: any) => [
                                                                                        this.html(`e1r1k11r1k2212l1111l1r1k211-${row['id']}-${action['operation']}`, "svg", parentElement,
                                                                                            __sc2,
                                                                                            (parentElement: any) => [
                                                                                            this.html(`e1r1k11r1k2212l1111l1r1k2111-${row['id']}-${action['operation']}`, "path", parentElement, { attrs: { "d": { type: 'binding', value: action['operation'] === 'restore' ? 'M4 4v6h6M4 10a8 8 0 1 1 0 5' : 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7', factory: () => action['operation'] === 'restore' ? 'M4 4v6h6M4 10a8 8 0 1 1 0 5' : 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7', stateKeys: [] } } })
                                                                                            ])
                                                                                        ]),
                                                                                    this.text('\n')
                                                                                    );
                                                                                }
                                                                                return reactiveContents;
                                                                            }),
                                                                            this.text('                                        ')
                                                                    ], (action: any) => action['operation'], true, "div-1-rc-if-1-case_1-section-1-rc-if-1-case_2-div-2-table-1-tbody-2-foreach-1-tr-1-td-1-div-1-foreach-1", 0),
                                                                    this.text('                                    ')
                                                                    ])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                                ')
                                                            ]),
                                                        this.text('\n')
                                                    ], (row: any) => row['id'], true, "div-1-rc-if-1-case_1-section-1-rc-if-1-case_2-div-2-table-1-tbody-2-foreach-1", 1, ["canSelect", "data"])
                                                }),
                                                this.text('                        ')
                                            ]),
                                            this.text('\n'),
                                            this.text('                    ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`e1r1k11r1k22r1`, "if", parentReactive, parentElement, ["rows"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (rows.length === 0) {
                                                reactiveContents.push(
                                                this.html(`e1r1k11r1k22r1k11`, "div", parentElement,
                                                    __sc28,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                            '),
                                                    this.html(`e1r1k11r1k22r1k111`, "svg", parentElement,
                                                        __sc5,
                                                        (parentElement: any) => [
                                                        this.html(`e1r1k11r1k22r1k1111`, "path", parentElement, __sc6)
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            '),
                                                    this.html(`e1r1k11r1k22r1k112`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.output(`e1r1k11r1k22r1k112o1`, parentElement, true, ["data"], (parentElement: any) => data['listing']['q'] !== '' ? App.Helper.text('admin.resource.no_results') : (data['status'] === 'trash' ? App.Helper.text('admin.resource.trash_empty') : App.Helper.text('admin.resource.empty')))
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                            '),
                                                    this.reactive(`e1r1k11r1k22r1k11r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (data['listing']['q'] !== '') {
                                                            reactiveContents.push(
                                                            this.html(`e1r1k11r1k22r1k11r1k11`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: data['resetUrl'], factory: () => data['resetUrl'], stateKeys: ["data"] } } },
                                                                (parentElement: any) => [
                                                                this.text(String(App.Helper.text('admin.resource.reset_filters') ?? ''))
                                                                ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                        ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`e1r1k11r1k23`, "p", parentElement,
                                        __sc29,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.showing') ?? '')),
                                        this.text(' '),
                                        this.output(`e1r1k11r1k23o1`, parentElement, true, ["data"], (parentElement: any) => data['listing']['from'] ?? 0),
                                        this.text('–'),
                                        this.output(`e1r1k11r1k23o2`, parentElement, true, ["data"], (parentElement: any) => data['listing']['to'] ?? 0),
                                        this.text(' / '),
                                        this.output(`e1r1k11r1k23o3`, parentElement, true, ["data"], (parentElement: any) => data['listing']['total']),
                                        this.text(' '),
                                        this.text(String(App.Helper.text('admin.resource.results') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`e1r1k11r1k24`, "div", parentElement,
                                        __sc30,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`e1r1k11r1k24r1`, "if", parentReactive, parentElement, ["canSelect"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (canSelect) {
                                                reactiveContents.push(
                                                this.html(`e1r1k11r1k24r1k11`, "div", parentElement,
                                                    __sc31,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.html(`e1r1k11r1k24r1k111`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.text(String(App.Helper.text('admin.resource.selected') ?? '')),
                                                        this.text(': '),
                                                        this.html(`e1r1k11r1k24r1k1111`, "strong", parentElement, {}, (parentElement: any) => [
                                                            this.output(`e1r1k11r1k24r1k1111o1`, parentElement, true, ["selectedCount"], (parentElement: any) => selectedCount)
                                                        ])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.html(`e1r1k11r1k24r1k112`, "button", parentElement,
                                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => locked, stateKeys: ["locked"] } }, events: { click: [{"handler":"clearSelection","params":[]}] } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.text('admin.resource.clear_selection') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.reactive(`e1r1k11r1k24r1k11r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (data['status'] === 'active') {
                                                            reactiveContents.push(
                                                            this.html(`e1r1k11r1k24r1k11r1k11`, "button", parentElement,
                                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-soft-danger" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => !canTrash, stateKeys: ["canTrash"] } }, events: { click: [{"handler":"transition","params":['trash']}] } },
                                                                (parentElement: any) => [
                                                                this.html(`e1r1k11r1k24r1k11r1k111`, "i", parentElement, __sc32),
                                                                this.text(String(App.Helper.text('admin.resource.trash_selected') ?? ''))
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                            );
                                                        }
                                                        else {
                                                            reactiveContents.push(
                                                            this.html(`e1r1k11r1k24r1k11r1k21`, "button", parentElement,
                                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-soft-success" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => !canRestore, stateKeys: ["canRestore"] } }, events: { click: [{"handler":"transition","params":['restore']}] } },
                                                                (parentElement: any) => [
                                                                this.html(`e1r1k11r1k24r1k11r1k211`, "i", parentElement, __sc33),
                                                                this.text(String(App.Helper.text('admin.resource.restore_selected') ?? ''))
                                                                ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                    ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.html(`e1r1k11r1k241`, "nav", parentElement,
                                            { classes: [{ type: 'static', value: "sa-admin-pagination" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.pagination'), factory: () => App.Helper.text('admin.resource.pagination'), stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`e1r1k11r1k241r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (data['listing']['previous']) {
                                                    reactiveContents.push(
                                                    this.html(`e1r1k11r1k241r1k11`, "a", parentElement,
                                                        { attrs: { "rel": { type: 'static', value: "prev" }, "href": { type: 'binding', value: data['listing']['previous'], factory: () => data['listing']['previous'], stateKeys: ["data"] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.text('admin.resource.previous') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                    ')
                                                    );
                                                }
                                                else {
                                                    reactiveContents.push(
                                                    this.html(`e1r1k11r1k241r1k21`, "span", parentElement,
                                                        __sc34,
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.text('admin.resource.previous') ?? ''))
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`e1r1k11r1k241l2`, "foreach", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(data['listing']['pages'] ?? [], (page: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.text('                        '),
                                                    this.reactive(`e1r1k11r1k241l2r1-${page['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (page['current']) {
                                                            reactiveContents.push(
                                                            this.html(`e1r1k11r1k241l2r1k11-${page['key']}`, "span", parentElement,
                                                                __sc35,
                                                                (parentElement: any) => [
                                                                this.output(`e1r1k11r1k241l2r1k11o1-${page['key']}`, parentElement, true, [], (parentElement: any) => page['label'])
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                            );
                                                        }
                                                        else if (page['url']) {
                                                            reactiveContents.push(
                                                            this.html(`e1r1k11r1k241l2r1k21-${page['key']}`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: page['url'], factory: () => page['url'], stateKeys: [] }, "aria-label": { type: 'binding', value: `${App.Helper.text('admin.resource.page')} ${page['label']}`, factory: () => `${App.Helper.text('admin.resource.page')} ${page['label']}`, stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.output(`e1r1k11r1k241l2r1k21o1-${page['key']}`, parentElement, true, [], (parentElement: any) => page['label'])
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                            );
                                                        }
                                                        else {
                                                            reactiveContents.push(
                                                            this.html(`e1r1k11r1k241l2r1k31-${page['key']}`, "span", parentElement,
                                                                __sc36,
                                                                (parentElement: any) => [
                                                                this.output(`e1r1k11r1k241l2r1k31o1-${page['key']}`, parentElement, true, [], (parentElement: any) => page['label'])
                                                                ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                    ')
                                                ], (page: any) => page['key'], true, "div-1-rc-if-1-case_1-section-1-rc-if-1-case_2-div-4-nav-1-foreach-2", 1, [])
                                            }),
                                            this.text('                    '),
                                            this.reactive(`e1r1k11r1k241r3`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (data['listing']['next']) {
                                                    reactiveContents.push(
                                                    this.html(`e1r1k11r1k241r3k11`, "a", parentElement,
                                                        { attrs: { "rel": { type: 'static', value: "next" }, "href": { type: 'binding', value: data['listing']['next'], factory: () => data['listing']['next'], stateKeys: ["data"] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.text('admin.resource.next') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                    ')
                                                    );
                                                }
                                                else {
                                                    reactiveContents.push(
                                                    this.html(`e1r1k11r1k241r3k21`, "span", parentElement,
                                                        __sc34,
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.text('admin.resource.next') ?? ''))
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                ')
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
                        this.text('        ')
                        );
                    }
                    else {
                        reactiveContents.push(
                        this.text('            '),
                        this.html(`e1r1k21`, "nav", parentElement,
                            { classes: [{ type: 'static', value: "breadcrumb" }, { type: 'static', value: "sa-admin-resource-breadcrumb" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.location'), factory: () => App.Helper.text('admin.resource.location'), stateKeys: [] } } },
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e1r1k211`, "a", parentElement,
                                { attrs: { "href": { type: 'binding', value: data['listUrl'] ?? data['returnUrl'], factory: () => data['listUrl'] ?? data['returnUrl'], stateKeys: ["data"] } } },
                                (parentElement: any) => [
                                this.output(`e1r1k211o1`, parentElement, true, ["data"], (parentElement: any) => App.Helper.text(data['titleKey']))
                                ]),
                            this.html(`e1r1k212`, "span", parentElement,
                                __sc20,
                                (parentElement: any) => [
                                this.text('/')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e1r1k213`, "span", parentElement, {}, (parentElement: any) => [
                                this.output(`e1r1k213o1`, parentElement, true, ["data"], (parentElement: any) => data['mode'] === 'create' ? App.Helper.text('admin.resource.create') : (data['canSave'] ? App.Helper.text('admin.resource.edit') : App.Helper.text('admin.resource.view')))
                            ]),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`e1r1k22`, "section", parentElement,
                            { classes: [{ type: 'static', value: "card" }, { type: 'static', value: "sa-admin-card" }, { type: 'static', value: "sa-admin-resource-editor" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.details'), factory: () => App.Helper.text('admin.resource.details'), stateKeys: [] } } },
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e1r1k221`, "div", parentElement,
                                __sc37,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e1r1k2211`, "h2", parentElement,
                                    __sc38,
                                    (parentElement: any) => [
                                    this.output(`e1r1k2211o1`, parentElement, true, ["data"], (parentElement: any) => data['mode'] === 'create' ? App.Helper.text('admin.resource.create') : (data['canSave'] ? App.Helper.text('admin.resource.edit') : App.Helper.text('admin.resource.view')))
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e1r1k2212`, "p", parentElement, {}, (parentElement: any) => [
                                    this.output(`e1r1k2212o1`, parentElement, true, ["data"], (parentElement: any) => data['canSave'] ? App.Helper.text('admin.resource.required_hint') : App.Helper.text('admin.resource.read_only'))
                                ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e1r1k222`, "form", parentElement,
                                { attrs: { "method": { type: 'static', value: "post" }, "autocomplete": { type: 'static', value: "off" } }, events: { submit: [{"handler":"save","params":[]}] }, eventModifiers: { submit: ["prevent"] } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`e1r1k222r1`, "if", parentReactive, parentElement, ["data", "sections"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if ((data['formLayout'] ?? 'sections') === 'tabs' && sections.length > 1) {
                                        reactiveContents.push(
                                        this.html(`e1r1k222r1k11`, "div", parentElement,
                                            { classes: [{ type: 'static', value: "sa-admin-settings-tabs" }, { type: 'static', value: "sa-admin-form-tabs" }], attrs: { "role": { type: 'static', value: "tablist" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.input.form_sections'), factory: () => App.Helper.text('admin.input.form_sections'), stateKeys: [] } }, events: { keydown: [{"handler":"sectionKeydown","params":["@EVENT"]}] } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.reactive(`e1r1k222r1k11l1`, "foreach", parentReactive, parentElement, ["sections"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(sections, (section: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`e1r1k222r1k11l11-${section['key']}`, "button", parentElement,
                                                        { attrs: { "type": { type: 'static', value: "button" }, "role": { type: 'static', value: "tab" }, "tabindex": { type: 'binding', value: activeSection === section['key'] ? '0' : '-1', factory: () => activeSection === section['key'] ? '0' : '-1', stateKeys: ["activeSection"] }, "id": { type: 'binding', value: `resource-tab-${section['key']}`, factory: () => `resource-tab-${section['key']}`, stateKeys: [] }, "aria-controls": { type: 'binding', value: `resource-section-${section['key']}`, factory: () => `resource-section-${section['key']}`, stateKeys: [] }, "aria-selected": { type: 'binding', value: activeSection === section['key'] ? 'true' : 'false', factory: () => activeSection === section['key'] ? 'true' : 'false', stateKeys: ["activeSection"] } }, events: { click: [{"handler":"selectSection","params":[section['key']]}] } },
                                                        (parentElement: any) => [
                                                        this.output(`e1r1k222r1k11l11o1-${section['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(section['labelKey']))
                                                        ]),
                                                    this.text('\n')
                                                ], (section: any) => section['key'], true, "div-1-rc-if-1-case_2-section-2-form-2-rc-if-1-case_1-div-1-foreach-1", 1, ["activeSection"])
                                            }),
                                            this.text('                        ')
                                            ]),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('                    '),
                                this.reactive(`e1r1k222l2`, "foreach", parentReactive, parentElement, ["fieldEpoch"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach([fieldEpoch], (epoch: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.text('                        '),
                                        this.reactive(`e1r1k222l2l1-${epoch}`, "foreach", parentReactive, parentElement, ["sections"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(sections, (section: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.text('                            '),
                                                this.reactive(`e1r1k222l2l1r1-${epoch}-${section['key']}`, "if", parentReactive, parentElement, ["activeSection", "data"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if ((data['formLayout'] ?? 'sections') !== 'tabs' || activeSection === section['key']) {
                                                        reactiveContents.push(
                                                        this.html(`e1r1k222l2l1r1k11-${epoch}-${section['key']}`, "fieldset", parentElement,
                                                            { classes: [{ type: 'static', value: "sa-admin-form-fields" }, { type: 'static', value: "sa-admin-resource-fields" }], attrs: { "id": { type: 'binding', value: `resource-section-${section['key']}`, factory: () => `resource-section-${section['key']}`, stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => locked, stateKeys: ["locked"] } } },
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                    '),
                                                            this.html(`e1r1k222l2l1r1k111-${epoch}-${section['key']}`, "legend", parentElement,
                                                                { classes: [{ type: 'dynamic', factory: () => `${section['labelKey'] ? 'sa-admin-section-title' : 'visually-hidden sa-admin-visually-hidden'}`, stateKeys: [] }] },
                                                                (parentElement: any) => [
                                                                this.output(`e1r1k222l2l1r1k111o1-${epoch}-${section['key']}`, parentElement, true, [], (parentElement: any) => section['labelKey'] ? App.Helper.text(section['labelKey']) : App.Helper.text('admin.resource.details'))
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                                    '),
                                                            this.reactive(`e1r1k222l2l1r1k11r1-${epoch}-${section['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (section['descriptionKey'] ?? '') {
                                                                    reactiveContents.push(
                                                                    this.html(`e1r1k222l2l1r1k11r1k11-${epoch}-${section['key']}`, "p", parentElement,
                                                                        __sc39,
                                                                        (parentElement: any) => [
                                                                        this.output(`e1r1k222l2l1r1k11r1k11o1-${epoch}-${section['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(section['descriptionKey']))
                                                                        ]),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                    '),
                                                            ...this.__foreach(section['fields'], (field: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                    this.html(`e1r1k222l2l1r1k11l21-${epoch}-${section['key']}-${field['key']}`, "div", parentElement,
                                                                        { classes: [{ type: 'static', value: "sa-admin-form-field" }, { type: 'dynamic', factory: () => `${(field['span'] ?? '') === 'full' || field['type'] === 'textarea' ? 'sa-admin-field-wide' : ''}`, stateKeys: [] }] },
                                                                        (parentElement: any) => [
                                                                        this.text('\n'),
                                                                        this.text('                                            '),
                                                                        this.include(`e1r1k222l2l1r1k11l21c1-${epoch}-${section['key']}-${field['key']}`, __base__+'components.input', parentElement, ["data", "errors", "locked"], (parentElement: any) => ({"field": field, "error": errors[field['key']] ?? '', "locked": locked, "onChange": changeValue ?? null, "onMedia": openMedia ?? null, "mediaAvailable": (data['mediaEditor'] ?? null) !== null})),
                                                                        this.text('                                        ')
                                                                        ]),
                                                                    this.text('\n')
                                                            ], (field: any) => field['key'], true, "div-1-rc-if-1-case_2-section-2-form-2-foreach-2-foreach-1-rc-if-1-case_1-fieldset-1-foreach-2", 0),
                                                            this.text('                                ')
                                                            ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                        ')
                                            ], (section: any) => section['key'], true, "div-1-rc-if-1-case_2-section-2-form-2-foreach-2-foreach-1", 0)
                                        }),
                                        this.text('                    ')
                                    ], (epoch: any) => epoch, true, "div-1-rc-if-1-case_2-section-2-form-2-foreach-2", 0)
                                }),
                                this.text('                    '),
                                this.html(`e1r1k2221`, "div", parentElement,
                                    __sc40,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`e1r1k2221r1`, "if", parentReactive, parentElement, ["data"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (data['canSave']) {
                                            reactiveContents.push(
                                            this.html(`e1r1k2221r1k11`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-primary" }], attrs: { "id": { type: 'static', value: "resource-save" }, "type": { type: 'static', value: "submit" } }, props: { "disabled": { type: 'binding', factory: () => !canSave, stateKeys: ["canSave"] } } },
                                                (parentElement: any) => [
                                                this.html(`e1r1k2221r1k111`, "i", parentElement, __sc41),
                                                this.output(`e1r1k2221r1k11o1`, parentElement, true, ["busy"], (parentElement: any) => busy ? App.Helper.text('admin.resource.saving') : App.Helper.text('admin.resource.save'))
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`e1r1k2221r1k12`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || !dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"discard","params":[]}] } },
                                                (parentElement: any) => [
                                                this.html(`e1r1k2221r1k121`, "i", parentElement, __sc42),
                                                this.text(String(App.Helper.text('admin.resource.discard') ?? ''))
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.html(`e1r1k22211`, "button", parentElement,
                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"reload","params":[]}] } },
                                        (parentElement: any) => [
                                        this.html(`e1r1k222111`, "i", parentElement, __sc43),
                                        this.text(String(App.Helper.text('admin.resource.reload') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e1r1k22212`, "button", parentElement,
                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { click: [{"handler":"cancel","params":[]}] } },
                                        (parentElement: any) => [
                                        this.html(`e1r1k222121`, "i", parentElement, __sc44),
                                        this.text(String(App.Helper.text('admin.resource.cancel') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n'),
                        this.text('        ')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.reactive(`e1r2`, "if", parentReactive, parentElement, ["mediaOpen"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (mediaOpen) {
                        reactiveContents.push(
                        this.html(`e1r2k11`, "div", parentElement,
                            __sc45,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.include(`e1r2k11c1`, __base__+'components.media-library', parentElement, ["data", "imageOnly"], (parentElement: any) => ({"editor": data['mediaEditor'], "picker": true, "imageOnly": imageOnly, "onSelect": selectMedia, "onClose": closeMedia}))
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