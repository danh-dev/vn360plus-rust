import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.components.resource';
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
    page?: any;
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
        let {page = {}}: { page?: any } = __data__;
        __STATE__.__.register('page', page);
        __UPDATE_DATA_TRAIT__.page = (__next: any) => { page = __next; updateStateByKey('page', __next); };
        const __VARIABLE_LIST__: any = ["page"];


        App.Admin.controllers.resource($view, () => ({page}));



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
            const __sc1 = { classes: [{ type: 'static', value: "sa-admin-fields" }] };
            const __sc2 = { classes: [{ type: 'static', value: "sa-admin-field" }] };
            const __sc3 = { attrs: { "for": { type: 'static', value: "resource-search" } } };
            const __sc4 = { attrs: { "for": { type: 'static', value: "resource-sort" } } };
            const __sc5 = { attrs: { "id": { type: 'static', value: "resource-sort" }, "name": { type: 'static', value: "sort" } } };
            const __sc6 = { classes: [{ type: 'static', value: "sa-admin-visually-hidden" }], attrs: { "for": { type: 'static', value: "resource-direction" } } };
            const __sc7 = { attrs: { "id": { type: 'static', value: "resource-direction" }, "name": { type: 'static', value: "direction" } } };
            const __sc8 = { attrs: { "for": { type: 'static', value: "resource-size" } } };
            const __sc9 = { attrs: { "id": { type: 'static', value: "resource-size" }, "name": { type: 'static', value: "per_page" } } };
            const __sc10 = { attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc11 = { classes: [{ type: 'static', value: "sa-admin-table-scroll" }] };
            const __sc12 = { classes: [{ type: 'static', value: "sa-admin-table" }] };
            const __sc13 = { attrs: { "scope": { type: 'static', value: "col" } } };
            const __sc14 = { classes: [{ type: 'static', value: "sa-admin-badge" }] };
            const __sc15 = { classes: [{ type: 'static', value: "sa-admin-empty" }] };
            return this.wrapper((parentElement: any) => [
            this.reactive(`r1`, "if", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (page['fields'].length > 0) {
                    reactiveContents.push(
                    this.text('    '),
                    this.html(`r1k11`, "section", parentElement,
                        { classes: [{ type: 'static', value: "sa-admin-card" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.details'), factory: () => App.Helper.text('admin.resource.details'), stateKeys: [] } } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('        '),
                        this.html(`r1k111`, "h2", parentElement, {}, (parentElement: any) => [
                            this.text(String(App.Helper.text('admin.resource.details') ?? ''))
                        ]),
                        this.text('\n'),
                        this.text('        '),
                        this.html(`r1k112`, "dl", parentElement,
                            __sc1,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112l1`, "foreach", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(page['fields'], (field: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.text('                '),
                                    this.html(`r1k112l11-${field['key']}`, "div", parentElement,
                                        __sc2,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`r1k112l111-${field['key']}`, "dt", parentElement, {}, (parentElement: any) => [
                                            this.output(`r1k112l111o1-${field['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(field['labelKey']))
                                        ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`r1k112l112-${field['key']}`, "dd", parentElement, {}, (parentElement: any) => [
                                            this.output(`r1k112l112o1-${field['key']}`, parentElement, true, [], (parentElement: any) => field['value'])
                                        ]),
                                        this.text('\n'),
                                        this.text('                ')
                                        ]),
                                    this.text('\n'),
                                    this.text('            ')
                                ], (field: any) => field['key'], true, "rc-if-1-case_1-section-1-dl-2-foreach-1", 1, [])
                            }),
                            this.text('        ')
                            ]),
                        this.text('\n'),
                        this.text('    ')
                        ]),
                    this.text('\n'),
                    this.text('    ')
                    );
                }
                return reactiveContents;
            }),
            this.text('    '),
            this.reactive(`r2`, "if", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (page['columns'].length > 0) {
                    reactiveContents.push(
                    this.text('        '),
                    this.html(`r2k11`, "section", parentElement,
                        { classes: [{ type: 'static', value: "sa-admin-card" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.records'), factory: () => App.Helper.text('admin.resource.records'), stateKeys: [] } } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`r2k11r1`, "if", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (page['fields'].length > 0) {
                                reactiveContents.push(
                                this.text('                '),
                                this.html(`r2k11r1k11`, "h2", parentElement, {}, (parentElement: any) => [
                                    this.text(String(App.Helper.text('admin.resource.records') ?? ''))
                                ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            '),
                        this.reactive(`r2k11r2`, "if", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (page['listing'] ?? null) {
                                reactiveContents.push(
                                this.text('                '),
                                this.html(`r2k11r2k11`, "form", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-list-filters" }], attrs: { "method": { type: 'static', value: "get" }, "action": { type: 'binding', value: page['listing']['action'], factory: () => page['listing']['action'], stateKeys: ["page"] } }, events: { submit: [{"handler":"filter","params":["@EVENT"]}] }, eventModifiers: { submit: ["prevent"] } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "locale" }, "value": { type: 'binding', value: page['listing']['locale'], factory: () => page['listing']['locale'], stateKeys: ["page"] } } }),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k112`, "label", parentElement,
                                        __sc3,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.search') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k113`, "input", parentElement, { attrs: { "id": { type: 'static', value: "resource-search" }, "name": { type: 'static', value: "q" }, "type": { type: 'static', value: "search" }, "maxlength": { type: 'static', value: "100" }, "placeholder": { type: 'binding', value: App.Helper.text('admin.resource.search'), factory: () => App.Helper.text('admin.resource.search'), stateKeys: [] }, "value": { type: 'binding', value: page['listing']['search'], factory: () => page['listing']['search'], stateKeys: ["page"] } } }),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k114`, "label", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.sort') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k115`, "select", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.reactive(`r2k11r2k115l1`, "foreach", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(page['listing']['sortOptions'], (option: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.text('                            '),
                                                this.html(`r2k11r2k115l11-${__loopIdentity}`, "option", parentElement,
                                                    { attrs: { "value": { type: 'binding', value: option['key'], factory: () => option['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => option['key'] === page['listing']['sort'], stateKeys: ["page"] } } },
                                                    (parentElement: any) => [
                                                    this.output(`r2k11r2k115l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => App.Helper.text(option['labelKey']))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                            ], undefined, true, "rc-if-2-case_1-section-1-rc-if-2-case_1-form-1-select-5-foreach-1", 0)
                                        }),
                                        this.text('                    ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k116`, "label", parentElement,
                                        __sc6,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.direction') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k117`, "select", parentElement,
                                        __sc7,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.html(`r2k11r2k1171`, "option", parentElement,
                                            { attrs: { "value": { type: 'static', value: "asc" } }, props: { "selected": { type: 'binding', factory: () => page['listing']['direction'] === 'asc', stateKeys: ["page"] } } },
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.resource.ascending') ?? ''))
                                            ]),
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.html(`r2k11r2k1172`, "option", parentElement,
                                            { attrs: { "value": { type: 'static', value: "desc" } }, props: { "selected": { type: 'binding', factory: () => page['listing']['direction'] === 'desc', stateKeys: ["page"] } } },
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.text('admin.resource.descending') ?? ''))
                                            ]),
                                        this.text('\n'),
                                        this.text('                    ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k118`, "label", parentElement,
                                        __sc8,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.per_page') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k119`, "select", parentElement,
                                        __sc9,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.reactive(`r2k11r2k119l1`, "foreach", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(page['listing']['pageSizes'], (size: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.text('                            '),
                                                this.html(`r2k11r2k119l11-${__loopIdentity}`, "option", parentElement,
                                                    { attrs: { "value": { type: 'binding', value: size, factory: () => size, stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => size === page['listing']['perPage'], stateKeys: ["page"] } } },
                                                    (parentElement: any) => [
                                                    this.output(`r2k11r2k119l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => size)
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                            ], undefined, true, "rc-if-2-case_1-section-1-rc-if-2-case_1-form-1-select-9-foreach-1", 0)
                                        }),
                                        this.text('                    ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r2k11e10_`, "button", parentElement,
                                        __sc10,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.apply') ?? ''))
                                        ]),
                                    this.text('\n'),
                                    this.text('                ')
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('            '),
                        this.html(`r2k111`, "div", parentElement,
                            __sc11,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`r2k1111`, "table", parentElement,
                                __sc12,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`r2k11111`, "thead", parentElement, {}, (parentElement: any) => [
                                    this.html(`r2k111111`, "tr", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                        '),
                                        this.reactive(`r2k111111l1`, "foreach", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(page['columns'], (column: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.text('                            '),
                                                this.html(`r2k111111l11-${column['key']}`, "th", parentElement,
                                                    __sc13,
                                                    (parentElement: any) => [
                                                    this.output(`r2k111111l11o1-${column['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(column['labelKey']))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                            ], (column: any) => column['key'], true, "rc-if-2-case_1-section-1-div-1-table-1-thead-1-tr-1-foreach-1", 1, [])
                                        }),
                                        this.text('                    ')
                                    ])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`r2k11112`, "tbody", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`r2k11112l1`, "foreach", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(page['rows'], (row: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.text('                            '),
                                            this.html(`r2k11112l11-${__loopIdentity}`, "tr", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.reactive(`r2k11112l11l1-${__loopIdentity}`, "foreach", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(page['columns'], (column: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.text('                                    '),
                                                        this.html(`r2k11112l11l11-${__loopIdentity}-${column['key']}`, "td", parentElement, {}, (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.reactive(`r2k11112l11l11r1-${__loopIdentity}-${column['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (column['renderer'] === 'badge') {
                                                                    reactiveContents.push(
                                                                    this.text('                                            '),
                                                                    this.html(`r2k11112l11l11r1k11-${__loopIdentity}-${column['key']}`, "span", parentElement,
                                                                        __sc14,
                                                                        (parentElement: any) => [
                                                                        this.output(`r2k11112l11l11r1k11o1-${__loopIdentity}-${column['key']}`, parentElement, true, [], (parentElement: any) => row[column['key']])
                                                                        ]),
                                                                    this.text('\n'),
                                                                    this.text('                                        ')
                                                                    );
                                                                }
                                                                else {
                                                                    reactiveContents.push(
                                                                    this.text('                                            '),
                                                                    this.output(`r2k11112l11l11r1k2o1-${__loopIdentity}-${column['key']}`, parentElement, true, [], (parentElement: any) => row[column['key']]),
                                                                    this.text('\n'),
                                                                    this.text('                                        ')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                    ')
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                    ], (column: any) => column['key'], true, "rc-if-2-case_1-section-1-div-1-table-1-tbody-2-foreach-1-tr-1-foreach-1", 0)
                                                }),
                                                this.text('                            ')
                                            ]),
                                            this.text('\n'),
                                            this.text('                        ')
                                        ], undefined, true, "rc-if-2-case_1-section-1-div-1-table-1-tbody-2-foreach-1", 0)
                                    }),
                                    this.text('                    ')
                                ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`r2k111r1`, "if", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (page['rows'].length === 0) {
                                    reactiveContents.push(
                                    this.text('                    '),
                                    this.html(`r2k111r1k11`, "p", parentElement,
                                        __sc15,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.empty') ?? ''))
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
                        this.reactive(`r2k11r3`, "if", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (page['listing'] ?? null) {
                                reactiveContents.push(
                                this.text('                '),
                                this.html(`r2k11r3k11`, "nav", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-pagination" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.resource.pagination'), factory: () => App.Helper.text('admin.resource.pagination'), stateKeys: [] } } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.html(`r2k11r3k111`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.text('admin.resource.total') ?? '')),
                                        this.text(': '),
                                        this.output(`r2k11r3k111o1`, parentElement, true, ["page"], (parentElement: any) => page['listing']['total']),
                                        this.text(' · '),
                                        this.text(String(App.Helper.text('admin.resource.page') ?? '')),
                                        this.text(' '),
                                        this.output(`r2k11r3k111o2`, parentElement, true, ["page"], (parentElement: any) => page['listing']['page']),
                                        this.text(' / '),
                                        this.output(`r2k11r3k111o3`, parentElement, true, ["page"], (parentElement: any) => page['listing']['lastPage'])
                                    ]),
                                    this.text('\n'),
                                    this.text('                    '),
                                    this.reactive(`r2k11r3k11r1`, "if", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (page['listing']['previous']) {
                                            reactiveContents.push(
                                            this.text('                        '),
                                            this.html(`r2k11r3k11r1k11`, "a", parentElement,
                                                { attrs: { "rel": { type: 'static', value: "prev" }, "href": { type: 'binding', value: page['listing']['previous'], factory: () => page['listing']['previous'], stateKeys: ["page"] } } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.resource.previous') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                    ')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                    '),
                                    this.reactive(`r2k11r3k11r2`, "if", parentReactive, parentElement, ["page"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (page['listing']['next']) {
                                            reactiveContents.push(
                                            this.text('                        '),
                                            this.html(`r2k11r3k11r2k11`, "a", parentElement,
                                                { attrs: { "rel": { type: 'static', value: "next" }, "href": { type: 'binding', value: page['listing']['next'], factory: () => page['listing']['next'], stateKeys: ["page"] } } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.resource.next') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                    ')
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