import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.components.media-library';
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
    picker?: boolean;
    imageOnly?: boolean;
    onSelect?: any;
    onClose?: any;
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
        let {editor = {}, picker = false, imageOnly = false, onSelect = null, onClose = null}: { editor?: any; picker?: boolean; imageOnly?: boolean; onSelect?: any; onClose?: any } = __data__;
        __STATE__.__.register('editor', editor);
        __STATE__.__.register('picker', picker);
        __STATE__.__.register('imageOnly', imageOnly);
        __STATE__.__.register('onSelect', onSelect);
        __STATE__.__.register('onClose', onClose);
        const set$items = __STATE__.__.register('items');
        let items: any[] = editor['initial']['items'] ?? [];
        const setItems = (state: any[]) => {
            items = state;
            set$items(state);
        };
        __STATE__.__.setters.setItems = setItems;
        __STATE__.__.setters.items = setItems;
        const update$items = (value: any[]) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('items', value);
                items = value;
            }
        };
        const set$selected = __STATE__.__.register('selected');
        let selected: any = null;
        const setSelected = (state: any) => {
            selected = state;
            set$selected(state);
        };
        __STATE__.__.setters.setSelected = setSelected;
        __STATE__.__.setters.selected = setSelected;
        const update$selected = (value: any) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('selected', value);
                selected = value;
            }
        };
        const set$title = __STATE__.__.register('title');
        let title: string = '';
        const setTitle = (state: string) => {
            title = state;
            set$title(state);
        };
        __STATE__.__.setters.setTitle = setTitle;
        __STATE__.__.setters.title = setTitle;
        const update$title = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('title', value);
                title = value;
            }
        };
        const set$alt = __STATE__.__.register('alt');
        let alt: string = '';
        const setAlt = (state: string) => {
            alt = state;
            set$alt(state);
        };
        __STATE__.__.setters.setAlt = setAlt;
        __STATE__.__.setters.alt = setAlt;
        const update$alt = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('alt', value);
                alt = value;
            }
        };
        const set$caption = __STATE__.__.register('caption');
        let caption: string = '';
        const setCaption = (state: string) => {
            caption = state;
            set$caption(state);
        };
        __STATE__.__.setters.setCaption = setCaption;
        __STATE__.__.setters.caption = setCaption;
        const update$caption = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('caption', value);
                caption = value;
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
        const set$progress = __STATE__.__.register('progress');
        let progress: string = '';
        const setProgress = (state: string) => {
            progress = state;
            set$progress(state);
        };
        __STATE__.__.setters.setProgress = setProgress;
        __STATE__.__.setters.progress = setProgress;
        const update$progress = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('progress', value);
                progress = value;
            }
        };
        const set$total = __STATE__.__.register('total');
        let total: number = editor['initial']['total'] ?? 0;
        const setTotal = (state: number) => {
            total = state;
            set$total(state);
        };
        __STATE__.__.setters.setTotal = setTotal;
        __STATE__.__.setters.total = setTotal;
        const update$total = (value: number) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('total', value);
                total = value;
            }
        };
        const set$page = __STATE__.__.register('page');
        let page: number = 1;
        const setPage = (state: number) => {
            page = state;
            set$page(state);
        };
        __STATE__.__.setters.setPage = setPage;
        __STATE__.__.setters.page = setPage;
        const update$page = (value: number) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('page', value);
                page = value;
            }
        };
        const set$query = __STATE__.__.register('query');
        let query: string = '';
        const setQuery = (state: string) => {
            query = state;
            set$query(state);
        };
        __STATE__.__.setters.setQuery = setQuery;
        __STATE__.__.setters.query = setQuery;
        const update$query = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('query', value);
                query = value;
            }
        };
        const set$kind = __STATE__.__.register('kind');
        let kind: string = imageOnly ? 'image' : 'all';
        const setKind = (state: string) => {
            kind = state;
            set$kind(state);
        };
        __STATE__.__.setters.setKind = setKind;
        __STATE__.__.setters.kind = setKind;
        const update$kind = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('kind', value);
                kind = value;
            }
        };
        const set$status = __STATE__.__.register('status');
        let status: string = 'active';
        const setStatus = (state: string) => {
            status = state;
            set$status(state);
        };
        __STATE__.__.setters.setStatus = setStatus;
        __STATE__.__.setters.status = setStatus;
        const update$status = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('status', value);
                status = value;
            }
        };
        const set$dragging = __STATE__.__.register('dragging');
        let dragging: boolean = false;
        const setDragging = (state: boolean) => {
            dragging = state;
            set$dragging(state);
        };
        __STATE__.__.setters.setDragging = setDragging;
        __STATE__.__.setters.dragging = setDragging;
        const update$dragging = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('dragging', value);
                dragging = value;
            }
        };
        __UPDATE_DATA_TRAIT__.editor = (__next: any) => { editor = __next; updateStateByKey('editor', __next); };
        __UPDATE_DATA_TRAIT__.picker = (__next: any) => { picker = __next; updateStateByKey('picker', __next); };
        __UPDATE_DATA_TRAIT__.imageOnly = (__next: any) => { imageOnly = __next; updateStateByKey('imageOnly', __next); };
        __UPDATE_DATA_TRAIT__.onSelect = (__next: any) => { onSelect = __next; updateStateByKey('onSelect', __next); };
        __UPDATE_DATA_TRAIT__.onClose = (__next: any) => { onClose = __next; updateStateByKey('onClose', __next); };
        const __VARIABLE_LIST__: any = ["editor", "picker", "imageOnly", "onSelect", "onClose"];


        App.Admin.controllers.mediaLibrary($view, () => ({editor, picker, imageOnly, onSelect, onClose}));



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
                update$items(editor['initial']['items'] ?? []);
                update$selected(null);
                update$title('');
                update$alt('');
                update$caption('');
                update$busy(false);
                update$dirty(false);
                update$canSave(false);
                update$progress('');
                update$total(editor['initial']['total'] ?? 0);
                update$page(1);
                update$query('');
                update$kind(imageOnly ? 'image' : 'all');
                update$status('active');
                update$dragging(false);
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
                if (data.hasOwnProperty('editor')) { update$items(editor['initial']['items'] ?? []); }
                if (data.hasOwnProperty('editor')) { update$total(editor['initial']['total'] ?? 0); }
                if (data.hasOwnProperty('imageOnly')) { update$kind(imageOnly ? 'image' : 'all'); }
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
            const __sc1 = { classes: [{ type: 'static', value: "sa-admin-media-heading" }] };
            const __sc2 = { classes: [{ type: 'static', value: "card-header" }, { type: 'static', value: "fs-15" }] };
            const __sc3 = { classes: [{ type: 'static', value: "sa-admin-media-toolbar" }] };
            const __sc4 = { classes: [{ type: 'static', value: "sa-admin-media-loading" }], attrs: { "role": { type: 'static', value: "status" }, "aria-live": { type: 'static', value: "polite" } } };
            const __sc5 = { classes: [{ type: 'static', value: "sa-admin-media-query" }] };
            const __sc6 = { attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "1.8" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc7 = { attrs: { "cx": { type: 'static', value: "10.5" }, "cy": { type: 'static', value: "10.5" }, "r": { type: 'static', value: "6.5" } } };
            const __sc8 = { attrs: { "d": { type: 'static', value: "m16 16 5 5" } } };
            const __sc9 = { classes: [{ type: 'static', value: "sa-admin-media-public-hint" }] };
            const __sc10 = { classes: [{ type: 'static', value: "sa-admin-media-main" }] };
            const __sc11 = { classes: [{ type: 'static', value: "dz-message" }, { type: 'static', value: "needsclick" }] };
            const __sc12 = { classes: [{ type: 'static', value: "ri-upload-cloud-2-fill" }, { type: 'static', value: "display-5" }, { type: 'static', value: "text-muted" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc13 = { classes: [{ type: 'static', value: "sa-admin-dropzone-title" }] };
            const __sc14 = { classes: [{ type: 'static', value: "text-muted" }] };
            const __sc15 = { classes: [{ type: 'static', value: "sa-admin-media-file-kind" }] };
            const __sc16 = { classes: [{ type: 'static', value: "sa-admin-media-filename" }] };
            const __sc17 = { classes: [{ type: 'static', value: "sa-admin-media-empty" }], attrs: { "role": { type: 'static', value: "status" } } };
            const __sc18 = { attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "1.4" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc19 = { attrs: { "d": { type: 'static', value: "M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v10H3z" } } };
            const __sc20 = { attrs: { "d": { type: 'static', value: "M12 11v6m-3-3 3-3 3 3" } } };
            const __sc21 = { classes: [{ type: 'static', value: "sa-admin-media-pagination" }] };
            const __sc22 = { classes: [{ type: 'static', value: "sa-admin-media-meta" }] };
            const __sc23 = { attrs: { "for": { type: 'static', value: "media-title" } } };
            const __sc24 = { attrs: { "for": { type: 'static', value: "media-alt" } } };
            const __sc25 = { attrs: { "for": { type: 'static', value: "media-caption" } } };
            const __sc26 = { attrs: { "for": { type: 'static', value: "media-url" } } };
            const __sc27 = { classes: [{ type: 'static', value: "sa-admin-media-detail-actions" }] };
            const __sc28 = { classes: [{ type: 'static', value: "sa-admin-form-actions" }] };
            return this.wrapper((parentElement: any) => [
            this.html(`e1`, "section", parentElement,
                { classes: [{ type: 'static', value: "card" }, { type: 'static', value: "sa-admin-card" }, { type: 'static', value: "sa-admin-media" }], attrs: { "id": { type: 'static', value: "media-library" }, "tabindex": { type: 'static', value: "-1" }, "role": { type: 'binding', value: picker ? 'dialog' : 'region', factory: () => picker ? 'dialog' : 'region', stateKeys: ["picker"] }, "aria-modal": { type: 'binding', value: picker ? 'true' : 'false', factory: () => picker ? 'true' : 'false', stateKeys: ["picker"] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.media.title'), factory: () => App.Helper.text('admin.media.title'), stateKeys: [] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["picker"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (picker) {
                        reactiveContents.push(
                        this.html(`e1r1k11`, "div", parentElement,
                            __sc1,
                            (parentElement: any) => [
                            this.html(`e1r1k111`, "h2", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text(String(App.Helper.text('admin.media.choose') ?? ''))
                                ]),
                            this.html(`e1r1k112`, "button", parentElement,
                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { click: [{"handler":"close","params":[]}] } },
                                (parentElement: any) => [
                                this.text(String(App.Helper.text('admin.media.close') ?? ''))
                                ])
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.html(`e11`, "div", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e111`, "span", parentElement,
                        __sc4,
                        (parentElement: any) => [
                        this.output(`e111o1`, parentElement, true, ["busy"], (parentElement: any) => busy ? App.Helper.text('admin.media.loading') : ''),
                        this.text(' '),
                        this.output(`e111o2`, parentElement, true, ["busy", "progress"], (parentElement: any) => busy ? progress : '')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e112`, "form", parentElement,
                        { classes: [{ type: 'static', value: "sa-admin-media-search" }], events: { submit: [{"handler":"search","params":[]}] }, eventModifiers: { submit: ["prevent"] } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e1121`, "div", parentElement,
                            __sc5,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`e11211`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "type": { type: 'static', value: "search" }, "maxlength": { type: 'static', value: "100" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.search'), factory: () => App.Helper.text('admin.resource.search'), stateKeys: [] }, "placeholder": { type: 'binding', value: App.Helper.text('admin.media.search'), factory: () => App.Helper.text('admin.media.search'), stateKeys: [] }, "value": { type: 'binding', value: query, factory: () => query, stateKeys: ["query"] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { input: [{"handler":"updateQuery","params":["@EVENT"]}] } }),
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e11212`, "button", parentElement,
                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }, { type: 'static', value: "sa-admin-media-search-submit" }], attrs: { "type": { type: 'static', value: "submit" }, "title": { type: 'binding', value: App.Helper.text('admin.resource.search'), factory: () => App.Helper.text('admin.resource.search'), stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.search'), factory: () => App.Helper.text('admin.resource.search'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } } },
                                (parentElement: any) => [
                                this.html(`e112121`, "svg", parentElement,
                                    __sc6,
                                    (parentElement: any) => [
                                    this.html(`e1121211`, "circle", parentElement, __sc7),
                                    this.html(`e1121212`, "path", parentElement, __sc8)
                                    ])
                                ]),
                            this.text('\n'),
                            this.text('                ')
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.reactive(`e112r1`, "if", parentReactive, parentElement, ["imageOnly"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (!imageOnly) {
                                reactiveContents.push(
                                this.html(`e112r1k11`, "select", parentElement,
                                    { classes: [{ type: 'static', value: "form-select" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.media.kind'), factory: () => App.Helper.text('admin.media.kind'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { change: [{"handler":"changeKind","params":["@EVENT"]}] } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    ...this.__foreach(['all', 'image', 'video', 'audio', 'document'], (value: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`e112r1k11l11-${__loopIdentity}`, "option", parentElement,
                                                { attrs: { "value": { type: 'binding', value: value, factory: () => value, stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => value === kind, stateKeys: ["kind"] } } },
                                                (parentElement: any) => [
                                                this.output(`e112r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => App.Helper.text(App.Helper.sprintf('admin.media.kinds.%s', value)))
                                                ]),
                                            this.text('\n')
                                    ], undefined, true, "section-1-div-1-form-2-rc-if-1-case_1-select-1-foreach-1", 0),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                '),
                        this.reactive(`e112r2`, "if", parentReactive, parentElement, ["picker"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (!picker) {
                                reactiveContents.push(
                                this.html(`e112r2k11`, "select", parentElement,
                                    { classes: [{ type: 'static', value: "form-select" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.media.status'), factory: () => App.Helper.text('admin.media.status'), stateKeys: [] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { change: [{"handler":"changeStatus","params":["@EVENT"]}] } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e112r2k111`, "option", parentElement,
                                        { attrs: { "value": { type: 'static', value: "active" } }, props: { "selected": { type: 'binding', factory: () => status === 'active', stateKeys: ["status"] } } },
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.media.active') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e112r2k112`, "option", parentElement,
                                        { attrs: { "value": { type: 'static', value: "trash" } }, props: { "selected": { type: 'binding', factory: () => status === 'trash', stateKeys: ["status"] } } },
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.media.trash') ?? ''))
                                        ]),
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
                    this.text('        ')
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e12`, "p", parentElement,
                    __sc9,
                    (parentElement: any) => [
                    this.text(String(App.Helper.text('admin.media.public_hint') ?? ''))
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e13`, "div", parentElement,
                    { classes: [{ type: 'static', value: "sa-admin-media-body" }, { type: 'binding', value: "is-dragging", factory: () => dragging, stateKeys: ["dragging"] }], events: { dragover: [{"handler":"dragOver","params":[]}], dragleave: [{"handler":"dragLeave","params":["@EVENT"]}], drop: [{"handler":"dropFiles","params":["@EVENT"]}] }, eventModifiers: { dragover: ["prevent"], drop: ["prevent"] } },
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e131`, "div", parentElement,
                        __sc10,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.reactive(`e131r1`, "if", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (editor['permissions']['upload']) {
                                reactiveContents.push(
                                this.html(`e131r1k11`, "label", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-dropzone" }, { type: 'static', value: "dropzone" }, { type: 'binding', value: "is-dragging", factory: () => dragging, stateKeys: ["dragging"] }] },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e131r1k111`, "input", parentElement, { classes: [{ type: 'static', value: "visually-hidden" }, { type: 'static', value: "sa-admin-visually-hidden" }], attrs: { "id": { type: 'static', value: "media-upload" }, "type": { type: 'static', value: "file" }, "multiple": { type: 'static', value: true }, "accept": { type: 'binding', value: imageOnly ? 'image/jpeg,image/png,image/gif,image/webp,image/x-icon,image/vnd.microsoft.icon' : editor['accept'], factory: () => imageOnly ? 'image/jpeg,image/png,image/gif,image/webp,image/x-icon,image/vnd.microsoft.icon' : editor['accept'], stateKeys: ["editor", "imageOnly"] } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty, stateKeys: ["busy", "dirty"] } }, events: { change: [{"handler":"upload","params":["@EVENT"]}] } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e131r1k112`, "span", parentElement,
                                        __sc11,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`e131r1k1121`, "i", parentElement, __sc12),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`e131r1k1122`, "span", parentElement,
                                            __sc13,
                                            (parentElement: any) => [
                                            this.output(`e131r1k1122o1`, parentElement, true, ["dragging"], (parentElement: any) => dragging ? App.Helper.text('admin.media.drop_active') : App.Helper.text('admin.media.drop_title'))
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`e131r1k1123`, "small", parentElement,
                                            __sc14,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.media.drop_hint') ?? ''))
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                '),
                        this.html(`e1311`, "div", parentElement,
                            { classes: [{ type: 'static', value: "sa-admin-media-grid" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.media.title'), factory: () => App.Helper.text('admin.media.title'), stateKeys: [] }, "aria-busy": { type: 'binding', value: busy ? 'true' : 'false', factory: () => busy ? 'true' : 'false', stateKeys: ["busy"] } } },
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                    '),
                            this.reactive(`e1311l1`, "foreach", parentReactive, parentElement, ["items"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(items, (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`e1311l11-${item['id']}`, "button", parentElement,
                                        { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }, { type: 'static', value: "sa-admin-media-tile" }, { type: 'binding', value: "is-selected", factory: () => selected && selected['id'] === item['id'], stateKeys: ["selected"] }], attrs: { "type": { type: 'static', value: "button" }, "aria-pressed": { type: 'binding', value: selected && selected['id'] === item['id'] ? 'true' : 'false', factory: () => selected && selected['id'] === item['id'] ? 'true' : 'false', stateKeys: ["selected"] } }, props: { "disabled": { type: 'binding', factory: () => busy, stateKeys: ["busy"] } }, events: { click: [{"handler":"selectItem","params":[() => item]}] } },
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`e1311l11r1-${item['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (item['kind'] === 'image') {
                                                reactiveContents.push(
                                                this.html(`e1311l11r1k11-${item['id']}`, "img", parentElement, { attrs: { "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: item['url'], factory: () => item['url'], stateKeys: [] }, "alt": { type: 'binding', value: item['alt'], factory: () => item['alt'], stateKeys: [] } } }),
                                                this.text('\n'),
                                                this.text('                            ')
                                                );
                                            }
                                            else {
                                                reactiveContents.push(
                                                this.html(`e1311l11r1k21-${item['id']}`, "span", parentElement,
                                                    __sc15,
                                                    (parentElement: any) => [
                                                    this.output(`e1311l11r1k21o1-${item['id']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(App.Helper.sprintf('admin.media.kinds.%s', item['kind'])))
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                            '),
                                        this.html(`e1311l111-${item['id']}`, "span", parentElement,
                                            __sc16,
                                            (parentElement: any) => [
                                            this.output(`e1311l111o1-${item['id']}`, parentElement, true, [], (parentElement: any) => item['title'])
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                ], (item: any) => item['id'], true, "section-1-div-3-div-1-div-1-foreach-1", 1, ["selected"])
                            }),
                            this.text('                ')
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.reactive(`e131r2`, "if", parentReactive, parentElement, ["busy", "items"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (items.length === 0 && !busy) {
                                reactiveContents.push(
                                this.html(`e131r2k11`, "div", parentElement,
                                    __sc17,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e131r2k111`, "svg", parentElement,
                                        __sc18,
                                        (parentElement: any) => [
                                        this.html(`e131r2k1111`, "path", parentElement, __sc19),
                                        this.html(`e131r2k1112`, "path", parentElement, __sc20)
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e131r2k112`, "strong", parentElement, {}, (parentElement: any) => [
                                        this.output(`e131r2k112o1`, parentElement, true, ["query", "status"], (parentElement: any) => query !== '' || status === 'trash' ? App.Helper.text('admin.media.no_results') : App.Helper.text('admin.media.empty_title'))
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`e131r2k11r1`, "if", parentReactive, parentElement, ["editor", "status"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (editor['permissions']['upload'] && status === 'active') {
                                            reactiveContents.push(
                                            this.html(`e131r2k11r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.media.empty') ?? ''))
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
                        this.reactive(`e131r3`, "if", parentReactive, parentElement, ["total"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (total > 0) {
                                reactiveContents.push(
                                this.html(`e131r3k11`, "div", parentElement,
                                    __sc21,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e131r3k111`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.total') ?? '')),
                                        this.text(': '),
                                        this.output(`e131r3k111o1`, parentElement, true, ["total"], (parentElement: any) => total)
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`e131r3k11r1`, "if", parentReactive, parentElement, ["total"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (total > 24) {
                                            reactiveContents.push(
                                            this.text('                            '),
                                            this.html(`e131r3k11r1k11`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || page <= 1, stateKeys: ["busy", "page"] } }, events: { click: [{"handler":"changePage","params":[-1]}] } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.resource.previous') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`e131r3k11r1k12`, "span", parentElement, {}, (parentElement: any) => [
                                                this.output(`e131r3k11r1k12o1`, parentElement, true, ["page"], (parentElement: any) => page)
                                            ]),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`e131r3k11r1k13`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || page * 24 >= total, stateKeys: ["busy", "page", "total"] } }, events: { click: [{"handler":"changePage","params":[1]}] } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.resource.next') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                        ')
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
                        this.text('            ')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.reactive(`e13r1`, "if", parentReactive, parentElement, ["selected"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (selected) {
                            reactiveContents.push(
                            this.html(`e13r1k11`, "aside", parentElement,
                                { classes: [{ type: 'static', value: "sa-admin-media-details" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.media.details'), factory: () => App.Helper.text('admin.media.details'), stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`e13r1k11r1`, "if", parentReactive, parentElement, ["selected"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (selected['kind'] === 'image') {
                                        reactiveContents.push(
                                        this.html(`e13r1k11r1k11`, "img", parentElement, { classes: [{ type: 'static', value: "sa-admin-media-preview" }], attrs: { "src": { type: 'binding', value: selected['url'], factory: () => selected['url'], stateKeys: ["selected"] }, "alt": { type: 'binding', value: selected['alt'], factory: () => selected['alt'], stateKeys: ["selected"] } } }),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('                    '),
                                this.html(`e13r1k111`, "p", parentElement,
                                    __sc22,
                                    (parentElement: any) => [
                                    this.output(`e13r1k111o1`, parentElement, true, ["selected"], (parentElement: any) => selected['filename']),
                                    this.text(' · '),
                                    this.output(`e13r1k111o2`, parentElement, true, ["selected"], (parentElement: any) => selected['sizeLabel']),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`e13r1k111r1`, "if", parentReactive, parentElement, ["selected"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (selected['width']) {
                                            reactiveContents.push(
                                            this.text('                            · '),
                                            this.output(`e13r1k111r1k1o1`, parentElement, true, ["selected"], (parentElement: any) => selected['width']),
                                            this.text(' × '),
                                            this.output(`e13r1k111r1k1o2`, parentElement, true, ["selected"], (parentElement: any) => selected['height']),
                                            this.text('\n'),
                                            this.text('                        ')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e13r1k112`, "fieldset", parentElement,
                                    { props: { "disabled": { type: 'binding', factory: () => busy || selected['trashed'] || !editor['permissions']['update'], stateKeys: ["busy", "editor", "selected"] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e13r1k1121`, "label", parentElement,
                                        __sc23,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.media.name') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e13r1k1122`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "media-title" }, "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "200" }, "placeholder": { type: 'binding', value: App.Helper.text('admin.media.title_placeholder'), factory: () => App.Helper.text('admin.media.title_placeholder'), stateKeys: [] }, "value": { type: 'binding', value: title, factory: () => title, stateKeys: ["title"] } }, events: { input: [{"handler":"editTitle","params":["@EVENT"]}] } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e13r1k1123`, "label", parentElement,
                                        __sc24,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.media.alt') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e13r1k1124`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "media-alt" }, "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "200" }, "placeholder": { type: 'binding', value: App.Helper.text('admin.media.alt_placeholder'), factory: () => App.Helper.text('admin.media.alt_placeholder'), stateKeys: [] }, "value": { type: 'binding', value: alt, factory: () => alt, stateKeys: ["alt"] } }, events: { input: [{"handler":"editAlt","params":["@EVENT"]}] } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e13r1k1125`, "label", parentElement,
                                        __sc25,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.media.caption') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`e13r1k1126`, "textarea", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "media-caption" }, "rows": { type: 'static', value: "2" }, "maxlength": { type: 'static', value: "2000" }, "placeholder": { type: 'binding', value: App.Helper.text('admin.media.caption_placeholder'), factory: () => App.Helper.text('admin.media.caption_placeholder'), stateKeys: [] } }, events: { input: [{"handler":"editCaption","params":["@EVENT"]}] }, content: { factory: () => String(caption ?? ''), stateKeys: ["caption"] } }),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e13r1k113`, "label", parentElement,
                                    __sc26,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.text('admin.media.url') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e13r1k114`, "input", parentElement, { classes: [{ type: 'static', value: "form-control" }], attrs: { "id": { type: 'static', value: "media-url" }, "type": { type: 'static', value: "text" }, "readonly": { type: 'static', value: true }, "value": { type: 'binding', value: selected['url'], factory: () => selected['url'], stateKeys: ["selected"] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`e13r1k115`, "div", parentElement,
                                    __sc27,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`e13r1k115r1`, "if", parentReactive, parentElement, ["editor"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (editor['permissions']['update']) {
                                            reactiveContents.push(
                                            this.text('                            '),
                                            this.html(`e13r1k115r1k11`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => !canSave, stateKeys: ["canSave"] } }, events: { click: [{"handler":"save","params":[]}] } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.settings.save') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`e13r1k115r1k12`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || !dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"discard","params":[]}] } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.settings.discard') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                        ')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`e13r1k115r2`, "if", parentReactive, parentElement, ["editor", "picker"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (editor['permissions']['delete'] && !picker) {
                                            reactiveContents.push(
                                            this.html(`e13r1k115r2k11`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty, stateKeys: ["busy", "dirty"] } }, events: { click: [{"handler":"move","params":[]}] } },
                                                (parentElement: any) => [
                                                this.output(`e13r1k115r2k11o1`, parentElement, true, ["selected"], (parentElement: any) => selected['trashed'] ? App.Helper.text('admin.media.restore') : App.Helper.text('admin.media.to_trash'))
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
                                ]),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('        ')
                    ]),
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r2`, "if", parentReactive, parentElement, ["picker"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (picker) {
                        reactiveContents.push(
                        this.html(`e1r2k11`, "div", parentElement,
                            __sc28,
                            (parentElement: any) => [
                            this.html(`e1r2k111`, "button", parentElement,
                                { classes: [{ type: 'static', value: "btn" }, { type: 'static', value: "btn-light" }], attrs: { "id": { type: 'static', value: "media-select" }, "type": { type: 'static', value: "button" } }, props: { "disabled": { type: 'binding', factory: () => busy || dirty || !selected || selected['trashed'], stateKeys: ["busy", "dirty", "selected"] } }, events: { click: [{"handler":"choose","params":[]}] } },
                                (parentElement: any) => [
                                this.text(String(App.Helper.text('admin.media.use') ?? ''))
                                ])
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