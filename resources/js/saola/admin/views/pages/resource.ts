import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.pages.resource';
const __VIEW_NAMESPACE__ = 'admin.pages.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    hasSuperView: true,
    viewType: 'view',
    sections: {
        "heading":{
            "type":"long",
            "preloader":true,
            "useVars":true,
            "script":{}
        },
        "content":{
            "type":"long",
            "preloader":true,
            "useVars":true,
            "script":{}
        }
    },
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: true,
    hasFetchData: false,
    usesVars: true,
    hasSections: true,
    hasSectionPreload: true,
    hasPrerender: true,
    renderLongSections: ["heading","content"],
    renderSections: [],
    prerenderSections: ["heading","content"]
};

/**
 * Props của view — sinh tự động từ @props/@vars, không sửa tay.
 * Optional hết vì khai báo nào cũng có default.
 */
export interface ViewProps {
    page?: any;
    management?: any;
    screen?: string;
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
        let {page = {}, management = null, screen = '', navigation = [], currentPage = '', brand = '', branding = {}, locales = [], dictionaryPattern = '', uiLocale = '', account = {}}: { page?: any; management?: any; screen?: string; navigation?: any[]; currentPage?: string; brand?: string; branding?: any; locales?: any[]; dictionaryPattern?: string; uiLocale?: string; account?: any } = __data__;
        __STATE__.__.register('page', page);
        __STATE__.__.register('management', management);
        __STATE__.__.register('screen', screen);
        __STATE__.__.register('navigation', navigation);
        __STATE__.__.register('currentPage', currentPage);
        __STATE__.__.register('brand', brand);
        __STATE__.__.register('branding', branding);
        __STATE__.__.register('locales', locales);
        __STATE__.__.register('dictionaryPattern', dictionaryPattern);
        __STATE__.__.register('uiLocale', uiLocale);
        __STATE__.__.register('account', account);
        __UPDATE_DATA_TRAIT__.page = (__next: any) => { page = __next; updateStateByKey('page', __next); };
        __UPDATE_DATA_TRAIT__.management = (__next: any) => { management = __next; updateStateByKey('management', __next); };
        __UPDATE_DATA_TRAIT__.screen = (__next: any) => { screen = __next; updateStateByKey('screen', __next); };
        __UPDATE_DATA_TRAIT__.navigation = (__next: any) => { navigation = __next; updateStateByKey('navigation', __next); };
        __UPDATE_DATA_TRAIT__.currentPage = (__next: any) => { currentPage = __next; updateStateByKey('currentPage', __next); };
        __UPDATE_DATA_TRAIT__.brand = (__next: any) => { brand = __next; updateStateByKey('brand', __next); };
        __UPDATE_DATA_TRAIT__.branding = (__next: any) => { branding = __next; updateStateByKey('branding', __next); };
        __UPDATE_DATA_TRAIT__.locales = (__next: any) => { locales = __next; updateStateByKey('locales', __next); };
        __UPDATE_DATA_TRAIT__.dictionaryPattern = (__next: any) => { dictionaryPattern = __next; updateStateByKey('dictionaryPattern', __next); };
        __UPDATE_DATA_TRAIT__.uiLocale = (__next: any) => { uiLocale = __next; updateStateByKey('uiLocale', __next); };
        __UPDATE_DATA_TRAIT__.account = (__next: any) => { account = __next; updateStateByKey('account', __next); };
        const __VARIABLE_LIST__: any = ["page", "management", "screen", "navigation", "currentPage", "brand", "branding", "locales", "dictionaryPattern", "uiLocale", "account"];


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
            this.block('block-heading', 'heading', (parentElement: any) => [
            this.text('        '),
            this.html(`sheading-1`, "h1", parentElement,
                __sc1,
                (parentElement: any) => [
                this.output(`sheading-1o1`, parentElement, true, ["page"], (parentElement: any) => App.Helper.text(page['titleKey'] ?? 'admin.shell.title'))
                ]),
            this.text('\n'),
            this.text('    ')
            ]);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["management", "screen"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (management && screen) {
                    reactiveContents.push(
                    this.text('            '),
                    this.include(`scontent-r1k1c1`, screen, parentElement, ["management"], (parentElement: any) => ({"resource": management})),
                    this.text('        ')
                    );
                }
                else if (management) {
                    reactiveContents.push(
                    this.text('            '),
                    this.include(`scontent-r1k2c1`, __base__+'components.manager', parentElement, ["management"], (parentElement: any) => ({"resource": management})),
                    this.text('        ')
                    );
                }
                else {
                    reactiveContents.push(
                    this.text('            '),
                    this.include(`scontent-r1k3c1`, __base__+'components.resource', parentElement, ["page"], (parentElement: any) => ({"page": page})),
                    this.text('        ')
                    );
                }
                return reactiveContents;
            }),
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