import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.pages.ui-library';
const __VIEW_NAMESPACE__ = 'admin.pages.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    hasSuperView: true,
    viewType: 'view',
    sections: {},
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: true,
    hasFetchData: false,
    usesVars: true,
    hasSections: false,
    hasSectionPreload: false,
    hasPrerender: true,
    renderLongSections: [],
    renderSections: [],
    prerenderSections: []
};

/**
 * Props của view — sinh tự động từ @props/@vars, không sửa tay.
 * Optional hết vì khai báo nào cũng có default.
 */
export interface ViewProps {
    samples?: any;
    navigation?: any[];
    currentPage?: string;
    brand?: string;
    branding?: any;
    locales?: any[];
    dictionaryPattern?: string;
    uiLocale?: string;
    account?: any;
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
        let {samples = {}, navigation = [], currentPage = '', brand = '', branding = {}, locales = [], dictionaryPattern = '', uiLocale = '', account = {}}: { samples?: any; navigation?: any[]; currentPage?: string; brand?: string; branding?: any; locales?: any[]; dictionaryPattern?: string; uiLocale?: string; account?: any } = __data__;
        __STATE__.__.register('samples', samples);
        __STATE__.__.register('navigation', navigation);
        __STATE__.__.register('currentPage', currentPage);
        __STATE__.__.register('brand', brand);
        __STATE__.__.register('branding', branding);
        __STATE__.__.register('locales', locales);
        __STATE__.__.register('dictionaryPattern', dictionaryPattern);
        __STATE__.__.register('uiLocale', uiLocale);
        __STATE__.__.register('account', account);
        __UPDATE_DATA_TRAIT__.samples = (__next: any) => { samples = __next; updateStateByKey('samples', __next); };
        __UPDATE_DATA_TRAIT__.navigation = (__next: any) => { navigation = __next; updateStateByKey('navigation', __next); };
        __UPDATE_DATA_TRAIT__.currentPage = (__next: any) => { currentPage = __next; updateStateByKey('currentPage', __next); };
        __UPDATE_DATA_TRAIT__.brand = (__next: any) => { brand = __next; updateStateByKey('brand', __next); };
        __UPDATE_DATA_TRAIT__.branding = (__next: any) => { branding = __next; updateStateByKey('branding', __next); };
        __UPDATE_DATA_TRAIT__.locales = (__next: any) => { locales = __next; updateStateByKey('locales', __next); };
        __UPDATE_DATA_TRAIT__.dictionaryPattern = (__next: any) => { dictionaryPattern = __next; updateStateByKey('dictionaryPattern', __next); };
        __UPDATE_DATA_TRAIT__.uiLocale = (__next: any) => { uiLocale = __next; updateStateByKey('uiLocale', __next); };
        __UPDATE_DATA_TRAIT__.account = (__next: any) => { account = __next; updateStateByKey('account', __next); };
        const __VARIABLE_LIST__: any = ["samples", "navigation", "currentPage", "brand", "branding", "locales", "dictionaryPattern", "uiLocale", "account"];


        App.Admin.controllers.page($view, () => currentPage);



        this.__ctrl__.setUserDefinedConfig({

        });

        this.__ctrl__.setup({
            superView: `${__base__+'layouts.shell'}`,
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
            this.superViewPath = `${__base__+'layouts.shell'}`;
            return this.extendView(this.superViewPath, {"navigation": navigation, "currentPage": currentPage, "brand": brand, "branding": branding, "locales": locales, "dictionaryPattern": dictionaryPattern, "uiLocale": uiLocale, "account": account});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { attrs: { "id": { type: 'static', value: "admin-page-title" } } };
            const __sc2 = { classes: [{ type: 'static', value: "text-muted" }] };
            const __sc3 = { classes: [{ type: 'static', value: "row" }], attrs: { "id": { type: 'static', value: "ui-cards" } } };
            const __sc4 = { classes: [{ type: 'static', value: "col-sm-6" }, { type: 'static', value: "col-xl-3" }] };
            const __sc5 = { classes: [{ type: 'static', value: "row" }] };
            const __sc6 = { classes: [{ type: 'static', value: "card" }] };
            const __sc7 = { classes: [{ type: 'static', value: "card-header" }] };
            const __sc8 = { classes: [{ type: 'static', value: "card-title" }, { type: 'static', value: "mb-0" }] };
            const __sc9 = { classes: [{ type: 'static', value: "card-body" }, { type: 'static', value: "d-flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-2" }] };
            const __sc10 = { classes: [{ type: 'static', value: "card-body" }, { type: 'static', value: "d-flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "align-items-center" }, { type: 'static', value: "gap-2" }] };
            const __sc11 = { classes: [{ type: 'static', value: "col-lg-6" }] };
            const __sc12 = { classes: [{ type: 'static', value: "card-body" }] };
            const __sc13 = { classes: [{ type: 'static', value: "d-flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-2" }, { type: 'static', value: "mb-4" }] };
            const __sc14 = { classes: [{ type: 'static', value: "d-flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-3" }] };
            const __sc15 = { classes: [{ type: 'static', value: "card-body" }, { type: 'static', value: "d-flex" }, { type: 'static', value: "flex-wrap" }, { type: 'static', value: "gap-3" }] };
            const __sc16 = { classes: [{ type: 'static', value: "mb-3" }] };
            const __sc17 = { classes: [{ type: 'static', value: "d-flex" }, { type: 'static', value: "gap-3" }, { type: 'static', value: "mb-3" }] };
            this.block('block-heading', 'heading', (parentElement: any) => [
            this.html(`sheading-1`, "h1", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text(String(App.Helper.text('admin.ui.title') ?? ''))
                ]),
            this.text('\n')
            ]);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "p", parentElement,
                __sc2,
                (parentElement: any) => [
                this.text('Velzon Material · UI samples')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-2`, "div", parentElement,
                __sc3,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-2l1`, "foreach", parentReactive, parentElement, ["samples"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(samples['cards'] ?? [], (card: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-2l11-${card['id']}`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.include(`scontent-2l11c1-${card['id']}`, __base__+'components.ui.card', parentElement, [], (parentElement: any) => ({"data": card}), { "action": (id: any) => App.Admin.notify(id, 'info') })
                            ]),
                        this.text('\n')
                    ], (card: any) => card['id'], true, "block-content-div-2-foreach-1", 1, [])
                }),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-3`, "div", parentElement,
                __sc5,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-3l1`, "foreach", parentReactive, parentElement, ["samples"], (parentReactive: any, parentElement: any) => {
                    return this.__foreach(samples['stats'] ?? [], (stat: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                        this.html(`scontent-3l11-${stat['label']}`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.include(`scontent-3l11c1-${stat['label']}`, __base__+'components.ui.stat-card', parentElement, [], (parentElement: any) => ({"data": stat}))
                            ]),
                        this.text('\n')
                    ], (stat: any) => stat['label'], true, "block-content-div-3-foreach-1", 1, [])
                }),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('        '),
            this.reactive(`scontent-l1`, "foreach", parentReactive, parentElement, ["samples"], (parentReactive: any, parentElement: any) => {
                return this.__foreach(samples['variants'] ?? [], (variant: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                    this.html(`scontent-l11-${variant['id']}`, "div", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.html(`scontent-l111-${variant['id']}`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.html(`scontent-l1111-${variant['id']}`, "h4", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.output(`scontent-l1111o1-${variant['id']}`, parentElement, true, [], (parentElement: any) => variant['title'])
                                ])
                            ]),
                        this.html(`scontent-l112-${variant['id']}`, "div", parentElement,
                            __sc9,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-l112l1-${variant['id']}`, "foreach", parentReactive, parentElement, ["samples"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(samples['colors'] ?? [], (color: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.text('                    '),
                                    this.include(`scontent-l112l1c1-${variant['id']}-${color}`, __base__+'components.ui.button', parentElement, [], (parentElement: any) => ({"data": {label: color, color: color, variant: variant['id'] === 'solid-rounded' ? 'solid' : variant['id'], rounded: variant['rounded'], action: variant['id'] + ':' + color}}), { "action": (id: any) => App.Admin.notify(id, 'info') }),
                                    this.text('                ')
                                ], (color: any) => color, true, "block-content-foreach-1-div-1-div-2-foreach-1", 0)
                            }),
                            this.text('            ')
                            ])
                        ]),
                    this.text('\n')
                ], (variant: any) => variant['id'], true, "block-content-foreach-1", 0)
            }),
            this.text('        '),
            this.html(`scontent-4`, "div", parentElement,
                __sc6,
                (parentElement: any) => [
                this.html(`scontent-41`, "div", parentElement,
                    __sc7,
                    (parentElement: any) => [
                    this.html(`scontent-411`, "h4", parentElement,
                        __sc8,
                        (parentElement: any) => [
                        this.text('Button sizes, icons and states')
                        ])
                    ]),
                this.html(`scontent-42`, "div", parentElement,
                    __sc10,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.include(`scontent-42c1`, __base__+'components.ui.button', parentElement, [], (parentElement: any) => ({"data": {label: 'Small', size: 'sm'}})),
                    this.text('            '),
                    this.include(`scontent-42c2`, __base__+'components.ui.button', parentElement, [], (parentElement: any) => ({"data": {label: 'Large', size: 'lg', icon: 'ri-add-line'}})),
                    this.text('            '),
                    this.include(`scontent-42c3`, __base__+'components.ui.button', parentElement, [], (parentElement: any) => ({"data": {label: 'Edit', icon: 'ri-edit-2-line', iconOnly: true, color: 'success', variant: 'ghost'}})),
                    this.text('            '),
                    this.include(`scontent-42c4`, __base__+'components.ui.button', parentElement, [], (parentElement: any) => ({"data": {label: 'Loading', loading: true}})),
                    this.text('            '),
                    this.include(`scontent-42c5`, __base__+'components.ui.button', parentElement, [], (parentElement: any) => ({"data": {label: 'Disabled', disabled: true}})),
                    this.text('        ')
                    ])
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-5`, "div", parentElement,
                __sc5,
                (parentElement: any) => [
                this.html(`scontent-51`, "div", parentElement,
                    __sc11,
                    (parentElement: any) => [
                    this.html(`scontent-511`, "div", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.html(`scontent-5111`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.html(`scontent-51111`, "h4", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('Alerts')
                                ])
                            ]),
                        this.html(`scontent-5112`, "div", parentElement,
                            __sc12,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`scontent-5112l1`, "foreach", parentReactive, parentElement, ["samples"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(samples['alerts'] ?? [], (alert: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.include(`scontent-5112l1c1-${alert['id']}`, __base__+'components.ui.alert', parentElement, [], (parentElement: any) => ({"data": alert}))
                                ], (alert: any) => alert['id'], true, "block-content-div-5-div-1-div-1-div-2-foreach-1", 1, [])
                            }),
                            this.text('        ')
                            ])
                        ])
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`scontent-52`, "div", parentElement,
                    __sc11,
                    (parentElement: any) => [
                    this.html(`scontent-521`, "div", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.html(`scontent-5211`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.html(`scontent-52111`, "h4", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('Badges and Avatars')
                                ])
                            ]),
                        this.html(`scontent-5212`, "div", parentElement,
                            __sc12,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.html(`scontent-52121`, "div", parentElement,
                                __sc13,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.reactive(`scontent-52121l1`, "foreach", parentReactive, parentElement, ["samples"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(samples['colors'] ?? [], (color: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.include(`scontent-52121l1c1-${color}`, __base__+'components.ui.badge', parentElement, [], (parentElement: any) => ({"data": {label: color, color: color, soft: true, rounded: true}}))
                                    ], (color: any) => color, true, "block-content-div-5-div-2-div-1-div-2-div-1-foreach-1", 1, [])
                                })
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.html(`scontent-52122`, "div", parentElement,
                                __sc14,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.reactive(`scontent-52122l1`, "foreach", parentReactive, parentElement, ["samples"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(samples['colors'] ?? [], (color: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.include(`scontent-52122l1c1-${color}`, __base__+'components.ui.avatar', parentElement, [], (parentElement: any) => ({"data": {initials: 'UI', label: color, color: color}}))
                                    ], (color: any) => color, true, "block-content-div-5-div-2-div-1-div-2-div-2-foreach-1", 1, [])
                                })
                                ]),
                            this.text('\n'),
                            this.text('        ')
                            ])
                        ]),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-522`, "div", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.html(`scontent-5221`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.html(`scontent-52211`, "h4", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('Dropdown, Modal and Offcanvas')
                                ])
                            ]),
                        this.html(`scontent-5222`, "div", parentElement,
                            __sc15,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.include(`scontent-5222c1`, __base__+'components.ui.dropdown', parentElement, ["samples"], (parentElement: any) => ({"data": samples['dropdown']}), { "action": (id: any) => App.Admin.notify(id, 'info') }),
                            this.text('            '),
                            this.include(`scontent-5222c2`, __base__+'components.ui.dialog', parentElement, ["samples"], (parentElement: any) => ({"data": samples['dialog']})),
                            this.text('            '),
                            this.include(`scontent-5222c3`, __base__+'components.ui.dialog', parentElement, ["samples"], (parentElement: any) => ({"data": samples['drawer']})),
                            this.text('        ')
                            ])
                        ])
                    ])
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-6`, "div", parentElement,
                __sc5,
                (parentElement: any) => [
                this.html(`scontent-61`, "div", parentElement,
                    __sc11,
                    (parentElement: any) => [
                    this.html(`scontent-611`, "div", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.html(`scontent-6111`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.html(`scontent-61111`, "h4", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('Tabs')
                                ])
                            ]),
                        this.html(`scontent-6112`, "div", parentElement,
                            __sc12,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.include(`scontent-6112c1`, __base__+'components.ui.tabs', parentElement, ["samples"], (parentElement: any) => ({"data": samples['tabs']}), { "change": (id: any) => App.Admin.notify(id, 'info') })
                            ])
                        ])
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`scontent-62`, "div", parentElement,
                    __sc11,
                    (parentElement: any) => [
                    this.html(`scontent-621`, "div", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.html(`scontent-6211`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.html(`scontent-62111`, "h4", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('Accordion')
                                ])
                            ]),
                        this.html(`scontent-6212`, "div", parentElement,
                            __sc12,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.include(`scontent-6212c1`, __base__+'components.ui.accordion', parentElement, ["samples"], (parentElement: any) => ({"data": samples['accordion']}))
                            ])
                        ])
                    ])
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-7`, "div", parentElement,
                __sc5,
                (parentElement: any) => [
                this.html(`scontent-71`, "div", parentElement,
                    __sc11,
                    (parentElement: any) => [
                    this.html(`scontent-711`, "div", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.html(`scontent-7111`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.html(`scontent-71111`, "h4", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('Progress, Spinners and Placeholders')
                                ])
                            ]),
                        this.html(`scontent-7112`, "div", parentElement,
                            __sc12,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.html(`scontent-71121`, "div", parentElement,
                                __sc16,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.include(`scontent-71121c1`, __base__+'components.ui.progress', parentElement, [], (parentElement: any) => ({"data": {value: 65, color: 'success', label: 'Progress', striped: true, showValue: true}}))
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.html(`scontent-71122`, "div", parentElement,
                                __sc17,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.include(`scontent-71122c1`, __base__+'components.ui.spinner', parentElement, [], (parentElement: any) => ({"data": {label: 'Loading'}})),
                                this.include(`scontent-71122c2`, __base__+'components.ui.spinner', parentElement, [], (parentElement: any) => ({"data": {label: 'Loading', grow: true, color: 'success'}}))
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.include(`scontent-7112c1`, __base__+'components.ui.placeholder', parentElement, [], (parentElement: any) => ({"data": {label: 'Loading content', widths: [12, 8, 6]}})),
                            this.text('        ')
                            ])
                        ])
                    ]),
                this.html(`scontent-72`, "div", parentElement,
                    __sc11,
                    (parentElement: any) => [
                    this.html(`scontent-721`, "div", parentElement,
                        __sc6,
                        (parentElement: any) => [
                        this.html(`scontent-7211`, "div", parentElement,
                            __sc7,
                            (parentElement: any) => [
                            this.html(`scontent-72111`, "h4", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('Breadcrumb, Pagination and Toast')
                                ])
                            ]),
                        this.html(`scontent-7212`, "div", parentElement,
                            __sc12,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.html(`scontent-72121`, "div", parentElement,
                                __sc16,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.include(`scontent-72121c1`, __base__+'components.ui.breadcrumb', parentElement, [], (parentElement: any) => ({"data": {label: 'Breadcrumb', items: [{id: 'home', label: 'Home', href: '#ui-cards'}, {id: 'ui', label: 'UI', active: true}]}}))
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.html(`scontent-72122`, "div", parentElement,
                                __sc16,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.include(`scontent-72122c1`, __base__+'components.ui.pagination', parentElement, ["samples"], (parentElement: any) => ({"data": samples['pagination']}), { "change": (page: any) => App.Admin.notify('Page ' + page, 'info') })
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.include(`scontent-7212c1`, __base__+'components.ui.toast', parentElement, ["samples"], (parentElement: any) => ({"data": samples['toast']})),
                            this.text('        ')
                            ])
                        ])
                    ])
                ]),
            this.text('\n'),
            this.text('        '),
            this.html(`scontent-8`, "div", parentElement,
                __sc6,
                (parentElement: any) => [
                this.text('\n'),
                this.include(`scontent-8c1`, __base__+'components.ui.empty-state', parentElement, [], (parentElement: any) => ({"data": {icon: 'ri-search-line', title: 'No results found', text: 'Try another search or clear the filters.', action: {label: 'Clear filters', action: 'clear-filters'}}}), { "action": (id: any) => App.Admin.notify(id, 'info') })
                ]),
            this.text('\n'),
            this.text('    ')
            ]);
            this.superViewPath = `${__base__+'layouts.shell'}`;
            return this.extendView(this.superViewPath, {"navigation": navigation, "currentPage": currentPage, "brand": brand, "branding": branding, "locales": locales, "dictionaryPattern": dictionaryPattern, "uiLocale": uiLocale, "account": account});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;