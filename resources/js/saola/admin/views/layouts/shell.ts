import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'admin.layouts.shell';
const __VIEW_NAMESPACE__ = 'admin.layouts.';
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
        let {navigation = [], currentPage = '', brand = '', branding = {}, locales = [], dictionaryPattern = '', uiLocale = '', account = {}}: { navigation?: any[]; currentPage?: string; brand?: string; branding?: any; locales?: any[]; dictionaryPattern?: string; uiLocale?: string; account?: any } = __data__;
        __STATE__.__.register('navigation', navigation);
        __STATE__.__.register('currentPage', currentPage);
        __STATE__.__.register('brand', brand);
        __STATE__.__.register('branding', branding);
        __STATE__.__.register('locales', locales);
        __STATE__.__.register('dictionaryPattern', dictionaryPattern);
        __STATE__.__.register('uiLocale', uiLocale);
        __STATE__.__.register('account', account);
        const set$menuOpen = __STATE__.__.register('menuOpen');
        let menuOpen: boolean = false;
        const setMenuOpen = (state: boolean) => {
            menuOpen = state;
            set$menuOpen(state);
        };
        __STATE__.__.setters.setMenuOpen = setMenuOpen;
        __STATE__.__.setters.menuOpen = setMenuOpen;
        const update$menuOpen = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('menuOpen', value);
                menuOpen = value;
            }
        };
        const set$sidebarCompact = __STATE__.__.register('sidebarCompact');
        let sidebarCompact: boolean = false;
        const setSidebarCompact = (state: boolean) => {
            sidebarCompact = state;
            set$sidebarCompact(state);
        };
        __STATE__.__.setters.setSidebarCompact = setSidebarCompact;
        __STATE__.__.setters.sidebarCompact = setSidebarCompact;
        const update$sidebarCompact = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('sidebarCompact', value);
                sidebarCompact = value;
            }
        };
        const set$compactView = __STATE__.__.register('compactView');
        let compactView: boolean = false;
        const setCompactView = (state: boolean) => {
            compactView = state;
            set$compactView(state);
        };
        __STATE__.__.setters.setCompactView = setCompactView;
        __STATE__.__.setters.compactView = setCompactView;
        const update$compactView = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('compactView', value);
                compactView = value;
            }
        };
        const set$mobileView = __STATE__.__.register('mobileView');
        let mobileView: boolean = false;
        const setMobileView = (state: boolean) => {
            mobileView = state;
            set$mobileView(state);
        };
        __STATE__.__.setters.setMobileView = setMobileView;
        __STATE__.__.setters.mobileView = setMobileView;
        const update$mobileView = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('mobileView', value);
                mobileView = value;
            }
        };
        const set$flyoutKey = __STATE__.__.register('flyoutKey');
        let flyoutKey: string = '';
        const setFlyoutKey = (state: string) => {
            flyoutKey = state;
            set$flyoutKey(state);
        };
        __STATE__.__.setters.setFlyoutKey = setFlyoutKey;
        __STATE__.__.setters.flyoutKey = setFlyoutKey;
        const update$flyoutKey = (value: string) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('flyoutKey', value);
                flyoutKey = value;
            }
        };
        const set$flyoutTop = __STATE__.__.register('flyoutTop');
        let flyoutTop: number = 0;
        const setFlyoutTop = (state: number) => {
            flyoutTop = state;
            set$flyoutTop(state);
        };
        __STATE__.__.setters.setFlyoutTop = setFlyoutTop;
        __STATE__.__.setters.flyoutTop = setFlyoutTop;
        const update$flyoutTop = (value: number) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('flyoutTop', value);
                flyoutTop = value;
            }
        };
        const set$navItems = __STATE__.__.register('navItems');
        let navItems: any[] = navigation;
        const setNavItems = (state: any[]) => {
            navItems = state;
            set$navItems(state);
        };
        __STATE__.__.setters.setNavItems = setNavItems;
        __STATE__.__.setters.navItems = setNavItems;
        const update$navItems = (value: any[]) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('navItems', value);
                navItems = value;
            }
        };
        const set$languageOpen = __STATE__.__.register('languageOpen');
        let languageOpen: boolean = false;
        const setLanguageOpen = (state: boolean) => {
            languageOpen = state;
            set$languageOpen(state);
        };
        __STATE__.__.setters.setLanguageOpen = setLanguageOpen;
        __STATE__.__.setters.languageOpen = setLanguageOpen;
        const update$languageOpen = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('languageOpen', value);
                languageOpen = value;
            }
        };
        const set$accountOpen = __STATE__.__.register('accountOpen');
        let accountOpen: boolean = false;
        const setAccountOpen = (state: boolean) => {
            accountOpen = state;
            set$accountOpen(state);
        };
        __STATE__.__.setters.setAccountOpen = setAccountOpen;
        __STATE__.__.setters.accountOpen = setAccountOpen;
        const update$accountOpen = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('accountOpen', value);
                accountOpen = value;
            }
        };
        const set$selectedLocale = __STATE__.__.register('selectedLocale');
        let selectedLocale: string = uiLocale;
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
        const set$languageBusy = __STATE__.__.register('languageBusy');
        let languageBusy: boolean = false;
        const setLanguageBusy = (state: boolean) => {
            languageBusy = state;
            set$languageBusy(state);
        };
        __STATE__.__.setters.setLanguageBusy = setLanguageBusy;
        __STATE__.__.setters.languageBusy = setLanguageBusy;
        const update$languageBusy = (value: boolean) => {
            if(__STATE__.__.canUpdateStateByKey){
                updateStateByKey('languageBusy', value);
                languageBusy = value;
            }
        };
        __UPDATE_DATA_TRAIT__.navigation = (__next: any) => { navigation = __next; updateStateByKey('navigation', __next); };
        __UPDATE_DATA_TRAIT__.currentPage = (__next: any) => { currentPage = __next; updateStateByKey('currentPage', __next); };
        __UPDATE_DATA_TRAIT__.brand = (__next: any) => { brand = __next; updateStateByKey('brand', __next); };
        __UPDATE_DATA_TRAIT__.branding = (__next: any) => { branding = __next; updateStateByKey('branding', __next); };
        __UPDATE_DATA_TRAIT__.locales = (__next: any) => { locales = __next; updateStateByKey('locales', __next); };
        __UPDATE_DATA_TRAIT__.dictionaryPattern = (__next: any) => { dictionaryPattern = __next; updateStateByKey('dictionaryPattern', __next); };
        __UPDATE_DATA_TRAIT__.uiLocale = (__next: any) => { uiLocale = __next; updateStateByKey('uiLocale', __next); };
        __UPDATE_DATA_TRAIT__.account = (__next: any) => { account = __next; updateStateByKey('account', __next); };
        const __VARIABLE_LIST__: any = ["navigation", "currentPage", "brand", "branding", "locales", "dictionaryPattern", "uiLocale", "account"];


        App.Admin.controllers.shell($view, () => ({navigation, currentPage, brand, locales, dictionaryPattern, uiLocale, account}));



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
                update$menuOpen(false);
                update$sidebarCompact(false);
                update$compactView(false);
                update$mobileView(false);
                update$flyoutKey('');
                update$flyoutTop(0);
                update$navItems(navigation);
                update$languageOpen(false);
                update$accountOpen(false);
                update$selectedLocale(uiLocale);
                update$languageBusy(false);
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
                if (data.hasOwnProperty('navigation')) { update$navItems(navigation); }
                if (data.hasOwnProperty('uiLocale')) { update$selectedLocale(uiLocale); }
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
            const __sc1 = { classes: [{ type: 'static', value: "sa-admin-skip" }], attrs: { "href": { type: 'static', value: "#admin-content" } } };
            const __sc2 = { classes: [{ type: 'static', value: "sa-admin-mark" }, { type: 'static', value: "sa-admin-brand-full" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc3 = { classes: [{ type: 'static', value: "sa-admin-nav-icon" }], attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "1.6" }, "stroke-linecap": { type: 'static', value: "round" }, "stroke-linejoin": { type: 'static', value: "round" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc4 = { classes: [{ type: 'static', value: "sa-admin-nav-label" }] };
            const __sc5 = { classes: [{ type: 'static', value: "sa-admin-chevron" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc6 = { classes: [{ type: 'static', value: "sa-admin-flyout-title" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc7 = { classes: [{ type: 'static', value: "sa-admin-chevron" }] };
            const __sc8 = { classes: [{ type: 'static', value: "sa-admin-main" }] };
            const __sc9 = { classes: [{ type: 'static', value: "sa-admin-topbar" }] };
            const __sc10 = { classes: [{ type: 'static', value: "sa-admin-header-icon" }], attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "1.8" }, "stroke-linecap": { type: 'static', value: "round" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc11 = { attrs: { "d": { type: 'static', value: "M4 6h16 M4 12h16 M4 18h16" } } };
            const __sc12 = { classes: [{ type: 'static', value: "sa-admin-header-actions" }] };
            const __sc13 = { classes: [{ type: 'static', value: "sa-admin-header-icon" }], attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "1.7" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc14 = { attrs: { "d": { type: 'static', value: "M3 11.5 12 4l9 7.5" } } };
            const __sc15 = { attrs: { "d": { type: 'static', value: "M5.5 10v9.5h13V10" } } };
            const __sc16 = { classes: [{ type: 'static', value: "sa-admin-site-label" }] };
            const __sc17 = { attrs: { "cx": { type: 'static', value: "12" }, "cy": { type: 'static', value: "12" }, "r": { type: 'static', value: "9" } } };
            const __sc18 = { attrs: { "cx": { type: 'static', value: "12" }, "cy": { type: 'static', value: "12" }, "rx": { type: 'static', value: "4" }, "ry": { type: 'static', value: "9" } } };
            const __sc19 = { attrs: { "d": { type: 'static', value: "M3 12h18" } } };
            const __sc20 = { classes: [{ type: 'static', value: "sa-admin-language-code" }] };
            const __sc21 = { classes: [{ type: 'static', value: "sa-admin-dropdown-chevron" }], attrs: { "viewBox": { type: 'static', value: "0 0 24 24" }, "fill": { type: 'static', value: "none" }, "stroke": { type: 'static', value: "currentColor" }, "stroke-width": { type: 'static', value: "1.8" }, "aria-hidden": { type: 'static', value: "true" } } };
            const __sc22 = { attrs: { "d": { type: 'static', value: "m6 9 6 6 6-6" } } };
            const __sc23 = { classes: [{ type: 'static', value: "sa-admin-popover-label" }] };
            const __sc24 = { classes: [{ type: 'static', value: "sa-admin-language-option-code" }] };
            const __sc25 = { classes: [{ type: 'static', value: "sa-admin-account" }, { type: 'static', value: "sa-admin-header-dropdown" }] };
            const __sc26 = { classes: [{ type: 'static', value: "sa-admin-avatar" }], attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc27 = { classes: [{ type: 'static', value: "sa-admin-account-caption" }] };
            const __sc28 = { classes: [{ type: 'static', value: "sa-admin-account-summary" }] };
            const __sc29 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc30 = { classes: [{ type: 'static', value: "sa-admin-logout" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc31 = { classes: [{ type: 'static', value: "sa-admin-content" }], attrs: { "id": { type: 'static', value: "admin-content" }, "tabindex": { type: 'static', value: "-1" } } };
            return this.wrapper((parentElement: any) => [
            this.text('    '),
            this.html(`e1`, "div", parentElement,
                { classes: [{ type: 'static', value: "saola-admin" }, { type: 'binding', value: "is-sidebar-compact", factory: () => compactView, stateKeys: ["compactView"] }, { type: 'binding', value: "is-mobile-menu-open", factory: () => menuOpen, stateKeys: ["menuOpen"] }] },
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.html(`e11`, "a", parentElement,
                    __sc1,
                    (parentElement: any) => [
                    this.text(String(App.Helper.text('admin.shell.skip') ?? ''))
                    ]),
                this.text('\n'),
                this.text('        '),
                this.reactive(`e1r1`, "if", parentReactive, parentElement, ["menuOpen"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (menuOpen) {
                        reactiveContents.push(
                        this.text('            '),
                        this.html(`e1r1k11`, "button", parentElement, { classes: [{ type: 'static', value: "sa-admin-sidebar-backdrop" }], attrs: { "type": { type: 'static', value: "button" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.shell.close_menu'), factory: () => App.Helper.text('admin.shell.close_menu'), stateKeys: [] } }, events: { click: [{"handler":"closeMenu","params":[]}] } }),
                        this.text('\n'),
                        this.text('        ')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('        '),
                this.html(`e12`, "aside", parentElement,
                    { classes: [{ type: 'static', value: "sa-admin-sidebar" }, { type: 'binding', value: "is-open", factory: () => menuOpen, stateKeys: ["menuOpen"] }], attrs: { "id": { type: 'static', value: "sa-admin-navigation" } } },
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e121`, "div", parentElement,
                        { classes: [{ type: 'static', value: "sa-admin-brand" }, { type: 'binding', value: "has-brand-text", factory: () => branding['showBrandText'] ?? true, stateKeys: ["branding"] }] },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.reactive(`e121r1`, "if", parentReactive, parentElement, ["branding"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if ((branding['logoUrl'] ?? '') !== '') {
                                reactiveContents.push(
                                this.text('                    '),
                                this.html(`e121r1k11`, "img", parentElement, { classes: [{ type: 'static', value: "sa-admin-brand-image" }, { type: 'static', value: "sa-admin-brand-full" }], attrs: { "src": { type: 'binding', value: branding['logoUrl'], factory: () => branding['logoUrl'], stateKeys: ["branding"] }, "alt": { type: 'binding', value: brand, factory: () => brand, stateKeys: ["brand"] } } }),
                                this.text('\n'),
                                this.text('                ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.text('                    '),
                                this.html(`e121r1k21`, "span", parentElement,
                                    __sc2,
                                    (parentElement: any) => [
                                    this.output(`e121r1k21o1`, parentElement, true, ["branding"], (parentElement: any) => branding['initials'] ?? '')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                '),
                        this.reactive(`e121r2`, "if", parentReactive, parentElement, ["branding"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (branding['showBrandText'] ?? true) {
                                reactiveContents.push(
                                this.text('                    '),
                                this.html(`e121r2k11`, "span", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-brand-label" }], attrs: { "title": { type: 'binding', value: brand, factory: () => brand, stateKeys: ["brand"] } } },
                                    (parentElement: any) => [
                                    this.output(`e121r2k11o1`, parentElement, true, ["brand"], (parentElement: any) => brand)
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                '),
                        this.reactive(`e121r3`, "if", parentReactive, parentElement, ["branding"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if ((branding['compactLogoUrl'] ?? '') !== '') {
                                reactiveContents.push(
                                this.text('                    '),
                                this.html(`e121r3k11`, "img", parentElement, { classes: [{ type: 'static', value: "sa-admin-brand-image" }, { type: 'static', value: "sa-admin-brand-small" }], attrs: { "src": { type: 'binding', value: branding['compactLogoUrl'], factory: () => branding['compactLogoUrl'], stateKeys: ["branding"] }, "alt": { type: 'binding', value: brand, factory: () => brand, stateKeys: ["brand"] } } }),
                                this.text('\n'),
                                this.text('                ')
                                );
                            }
                            else {
                                reactiveContents.push(
                                this.text('                    '),
                                this.html(`e121r3k21`, "span", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-mark" }, { type: 'static', value: "sa-admin-brand-small" }], attrs: { "aria-label": { type: 'binding', value: brand, factory: () => brand, stateKeys: ["brand"] } } },
                                    (parentElement: any) => [
                                    this.output(`e121r3k21o1`, parentElement, true, ["branding"], (parentElement: any) => branding['initials'] ?? '')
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
                    this.html(`e122`, "nav", parentElement,
                        { classes: [{ type: 'static', value: "sa-admin-nav-scroll" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.shell.navigation'), factory: () => App.Helper.text('admin.shell.navigation'), stateKeys: [] } }, events: { scroll: [{"handler":"closeFlyout","params":[]}] } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.reactive(`e122l1`, "foreach", parentReactive, parentElement, ["navItems"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(navItems, (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.text('                    '),
                                this.reactive(`e122l1r1-${item['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if ((item['children'] ?? []).length > 0) {
                                        reactiveContents.push(
                                        this.text('                        '),
                                        this.html(`e122l1r1k11-${item['key']}`, "div", parentElement,
                                            { classes: [{ type: 'static', value: "sa-admin-nav-group" }, { type: 'binding', value: "is-flyout-open", factory: () => compactView && flyoutKey === item['key'], stateKeys: ["compactView", "flyoutKey"] }, { type: 'binding', value: "is-side-flyout", factory: () => !mobileView && !compactView && !item['active'] && flyoutKey === item['key'], stateKeys: ["compactView", "flyoutKey", "mobileView"] }], events: { mouseenter: [{"handler":"hoverSubmenu","params":[item['key'],"@EVENT"]}], mouseleave: [{"handler":"leaveSubmenu","params":[item['key']]}], focusin: [{"handler":"focusSubmenu","params":[item['key'],"@EVENT"]}], focusout: [{"handler":"blurSubmenu","params":[item['key'],"@EVENT"]}] } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`e122l1r1k111-${item['key']}`, "button", parentElement,
                                                { classes: [{ type: 'static', value: "sa-admin-nav-item sa-admin-nav-parent" }, { type: 'binding', value: "is-active", factory: () => item['active'], stateKeys: [] }], attrs: { "type": { type: 'static', value: "button" }, "aria-label": { type: 'binding', value: App.Helper.text(item['titleKey']), factory: () => App.Helper.text(item['titleKey']), stateKeys: [] }, "aria-expanded": { type: 'binding', value: ((compactView || (!mobileView && !item['active'])) ? flyoutKey === item['key'] : item['open'] || flyoutKey === item['key']) ? 'true' : 'false', factory: () => ((compactView || (!mobileView && !item['active'])) ? flyoutKey === item['key'] : item['open'] || flyoutKey === item['key']) ? 'true' : 'false', stateKeys: ["compactView", "flyoutKey", "mobileView"] }, "aria-controls": { type: 'binding', value: `admin-submenu-${item['key']}`, factory: () => `admin-submenu-${item['key']}`, stateKeys: [] } }, events: { click: [{"handler":"toggleSubmenu","params":[item['key'],"@EVENT"]}] } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`e122l1r1k1111-${item['key']}`, "svg", parentElement,
                                                    __sc3,
                                                    (parentElement: any) => [
                                                    this.html(`e122l1r1k11111-${item['key']}`, "path", parentElement, { attrs: { "d": { type: 'binding', value: item['iconPath'] ?? 'M3 7V5h6l2 2h10v13H3z', factory: () => item['iconPath'] ?? 'M3 7V5h6l2 2h10v13H3z', stateKeys: [] } } })
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`e122l1r1k1112-${item['key']}`, "span", parentElement,
                                                    __sc4,
                                                    (parentElement: any) => [
                                                    this.output(`e122l1r1k1112o1-${item['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(item['titleKey']))
                                                    ]),
                                                this.html(`e122l1r1k1113-${item['key']}`, "span", parentElement, __sc5),
                                                this.text('\n'),
                                                this.text('                            ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.reactive(`e122l1r1k11r1-${item['key']}`, "if", parentReactive, parentElement, ["compactView", "flyoutKey", "mobileView"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if ((compactView || (!mobileView && !item['active'])) ? flyoutKey === item['key'] : item['open'] || flyoutKey === item['key']) {
                                                    reactiveContents.push(
                                                    this.text('                            '),
                                                    this.html(`e122l1r1k11r1k11-${item['key']}`, "ul", parentElement,
                                                        { classes: [{ type: 'static', value: "sa-admin-submenu" }], attrs: { "id": { type: 'binding', value: `admin-submenu-${item['key']}`, factory: () => `admin-submenu-${item['key']}`, stateKeys: [] }, "style": { type: 'binding', value: `--sa-admin-flyout-top: ${flyoutTop}px`, factory: () => `--sa-admin-flyout-top: ${flyoutTop}px`, stateKeys: ["flyoutTop"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                '),
                                                        this.reactive(`e122l1r1k11r1k11r1-${item['key']}`, "if", parentReactive, parentElement, ["compactView"], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (compactView) {
                                                                reactiveContents.push(
                                                                this.text('                                    '),
                                                                this.html(`e122l1r1k11r1k11r1k11-${item['key']}`, "li", parentElement,
                                                                    __sc6,
                                                                    (parentElement: any) => [
                                                                    this.html(`e122l1r1k11r1k11r1k111-${item['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                        this.output(`e122l1r1k11r1k11r1k111o1-${item['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(item['titleKey']))
                                                                    ]),
                                                                    this.html(`e122l1r1k11r1k11r1k112-${item['key']}`, "span", parentElement, __sc7)
                                                                    ]),
                                                                this.text('\n'),
                                                                this.text('                                ')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                                '),
                                                        ...this.__foreach(item['children'], (child: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                this.text('                                    '),
                                                                this.html(`e122l1r1k11r1k11l21-${item['key']}-${child['key']}`, "li", parentElement, {}, (parentElement: any) => [
                                                                    this.html(`e122l1r1k11r1k11l211-${item['key']}-${child['key']}`, "a", parentElement,
                                                                        { classes: [{ type: 'static', value: "sa-admin-nav-child" }, { type: 'binding', value: "is-active", factory: () => child['active'], stateKeys: [] }], attrs: { "href": { type: 'binding', value: child['url'], factory: () => child['url'], stateKeys: [] }, "aria-current": { type: 'binding', value: child['active'] ? 'page' : 'false', factory: () => child['active'] ? 'page' : 'false', stateKeys: [] } }, events: { click: [{"handler":"closeMenu","params":[]}] } },
                                                                        (parentElement: any) => [
                                                                        this.output(`e122l1r1k11r1k11l211o1-${item['key']}-${child['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(child['titleKey']))
                                                                        ])
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                ')
                                                        ], (child: any) => child['key'], true, "div-1-aside-2-nav-2-foreach-1-rc-if-1-case_1-div-1-rc-if-1-case_1-ul-1-foreach-2", 0),
                                                        this.text('                            ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                        ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                    ')
                                        );
                                    }
                                    else {
                                        reactiveContents.push(
                                        this.text('                        '),
                                        this.html(`e122l1r1k21-${item['key']}`, "div", parentElement,
                                            { classes: [{ type: 'static', value: "sa-admin-nav-group" }, { type: 'binding', value: "is-flyout-open", factory: () => compactView && flyoutKey === item['key'], stateKeys: ["compactView", "flyoutKey"] }], events: { mouseenter: [{"handler":"hoverSubmenu","params":[item['key'],"@EVENT"]}], mouseleave: [{"handler":"leaveSubmenu","params":[item['key']]}], focusin: [{"handler":"focusSubmenu","params":[item['key'],"@EVENT"]}], focusout: [{"handler":"blurSubmenu","params":[item['key'],"@EVENT"]}] } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                            '),
                                            this.html(`e122l1r1k211-${item['key']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "sa-admin-nav-item" }, { type: 'binding', value: "is-active", factory: () => item['active'] ?? false, stateKeys: [] }], attrs: { "href": { type: 'binding', value: item['url'], factory: () => item['url'], stateKeys: [] }, "aria-label": { type: 'binding', value: App.Helper.text(item['titleKey']), factory: () => App.Helper.text(item['titleKey']), stateKeys: [] }, "aria-current": { type: 'binding', value: (item['active'] ?? false) ? 'page' : 'false', factory: () => (item['active'] ?? false) ? 'page' : 'false', stateKeys: [] } }, events: { click: [{"handler":"closeMenu","params":[]}] } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`e122l1r1k2111-${item['key']}`, "svg", parentElement,
                                                    __sc3,
                                                    (parentElement: any) => [
                                                    this.html(`e122l1r1k21111-${item['key']}`, "path", parentElement, { attrs: { "d": { type: 'binding', value: item['iconPath'] ?? 'M3 7V5h6l2 2h10v13H3z', factory: () => item['iconPath'] ?? 'M3 7V5h6l2 2h10v13H3z', stateKeys: [] } } })
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`e122l1r1k2112-${item['key']}`, "span", parentElement,
                                                    __sc4,
                                                    (parentElement: any) => [
                                                    this.output(`e122l1r1k2112o1-${item['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(item['titleKey']))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.reactive(`e122l1r1k211r1-${item['key']}`, "if", parentReactive, parentElement, ["compactView", "flyoutKey"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (compactView && flyoutKey === item['key']) {
                                                        reactiveContents.push(
                                                        this.text('                                    '),
                                                        this.html(`e122l1r1k211r1k11-${item['key']}`, "span", parentElement,
                                                            { classes: [{ type: 'static', value: "sa-admin-flyout-label" }], attrs: { "aria-hidden": { type: 'static', value: "true" }, "style": { type: 'binding', value: `--sa-admin-flyout-top: ${flyoutTop}px`, factory: () => `--sa-admin-flyout-top: ${flyoutTop}px`, stateKeys: ["flyoutTop"] } } },
                                                            (parentElement: any) => [
                                                            this.output(`e122l1r1k211r1k11o1-${item['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(item['titleKey']))
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                            ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                        ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                    ')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('                ')
                            ], (item: any) => item['key'], true, "div-1-aside-2-nav-2-foreach-1", 1, ["compactView", "flyoutKey", "flyoutTop", "mobileView"])
                        }),
                        this.text('            ')
                        ]),
                    this.text('\n'),
                    this.text('        ')
                    ]),
                this.text('\n'),
                this.text('        '),
                this.html(`e13`, "div", parentElement,
                    __sc8,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e131`, "header", parentElement,
                        __sc9,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.html(`e1311`, "button", parentElement,
                            { classes: [{ type: 'static', value: "sa-admin-menu-toggle" }], attrs: { "id": { type: 'static', value: "admin-menu-toggle" }, "type": { type: 'static', value: "button" }, "aria-controls": { type: 'static', value: "sa-admin-navigation" }, "aria-label": { type: 'binding', value: mobileView ? App.Helper.text('admin.shell.menu') : (sidebarCompact ? App.Helper.text('admin.shell.expand_sidebar') : App.Helper.text('admin.shell.collapse_sidebar')), factory: () => mobileView ? App.Helper.text('admin.shell.menu') : (sidebarCompact ? App.Helper.text('admin.shell.expand_sidebar') : App.Helper.text('admin.shell.collapse_sidebar')), stateKeys: ["mobileView", "sidebarCompact"] }, "aria-expanded": { type: 'binding', value: (mobileView ? menuOpen : !sidebarCompact) ? 'true' : 'false', factory: () => (mobileView ? menuOpen : !sidebarCompact) ? 'true' : 'false', stateKeys: ["menuOpen", "mobileView", "sidebarCompact"] } }, events: { click: [{"handler":"toggleMenu","params":[]}] } },
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e13111`, "svg", parentElement,
                                __sc10,
                                (parentElement: any) => [
                                this.html(`e131111`, "path", parentElement, __sc11)
                                ]),
                            this.text('\n'),
                            this.text('                ')
                            ]),
                        this.text('\n'),
                        this.text('                '),
                        this.blockOutlet(`e131b1`, "heading", parentElement),
                        this.text('                '),
                        this.html(`e1312`, "div", parentElement,
                            __sc12,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e13121`, "a", parentElement,
                                { classes: [{ type: 'static', value: "sa-admin-header-trigger" }, { type: 'static', value: "sa-admin-site-link" }, { type: 'static', value: "btn" }, { type: 'static', value: "btn-ghost-secondary" }, { type: 'static', value: "shadow-none" }], attrs: { "href": { type: 'static', value: "/" }, "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.shell.open_site'), factory: () => App.Helper.text('admin.shell.open_site'), stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e131211`, "svg", parentElement,
                                    __sc13,
                                    (parentElement: any) => [
                                    this.html(`e1312111`, "path", parentElement, __sc14),
                                    this.html(`e1312112`, "path", parentElement, __sc15)
                                    ]),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e131212`, "span", parentElement,
                                    __sc16,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.text('admin.shell.open_site') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                    ')
                                ]),
                            this.text('\n'),
                            this.text('                    '),
                            this.html(`e13122`, "div", parentElement,
                                { classes: [{ type: 'static', value: "sa-admin-languages" }, { type: 'static', value: "sa-admin-header-dropdown" }], attrs: { "aria-label": { type: 'binding', value: App.Helper.text('admin.shell.language'), factory: () => App.Helper.text('admin.shell.language'), stateKeys: [] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e131221`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-header-trigger" }], attrs: { "id": { type: 'static', value: "admin-language-toggle" }, "type": { type: 'static', value: "button" }, "aria-controls": { type: 'static', value: "admin-language-menu" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.shell.language'), factory: () => App.Helper.text('admin.shell.language'), stateKeys: [] }, "aria-expanded": { type: 'binding', value: languageOpen ? 'true' : 'false', factory: () => languageOpen ? 'true' : 'false', stateKeys: ["languageOpen"] } }, props: { "disabled": { type: 'binding', factory: () => languageBusy, stateKeys: ["languageBusy"] } }, events: { click: [{"handler":"toggleLanguage","params":[]}] } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`e1312211`, "svg", parentElement,
                                        __sc13,
                                        (parentElement: any) => [
                                        this.html(`e13122111`, "circle", parentElement, __sc17),
                                        this.html(`e13122112`, "ellipse", parentElement, __sc18),
                                        this.html(`e13122113`, "path", parentElement, __sc19)
                                        ]),
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`e1312212`, "span", parentElement,
                                        __sc20,
                                        (parentElement: any) => [
                                        this.output(`e1312212o1`, parentElement, true, ["selectedLocale"], (parentElement: any) => selectedLocale)
                                        ]),
                                    this.html(`e1312213`, "svg", parentElement,
                                        __sc21,
                                        (parentElement: any) => [
                                        this.html(`e13122131`, "path", parentElement, __sc22)
                                        ]),
                                    this.text('\n'),
                                    this.text('                        ')
                                    ]),
                                this.text('\n'),
                                this.text('                        '),
                                this.reactive(`e13122r1`, "if", parentReactive, parentElement, ["languageOpen"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (languageOpen) {
                                        reactiveContents.push(
                                        this.text('                            '),
                                        this.html(`e13122r1k11`, "div", parentElement,
                                            { classes: [{ type: 'static', value: "sa-admin-header-popover" }], attrs: { "id": { type: 'static', value: "admin-language-menu" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.shell.language'), factory: () => App.Helper.text('admin.shell.language'), stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`e13122r1k111`, "p", parentElement,
                                                __sc23,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.text('admin.shell.language') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`e13122r1k11l1`, "foreach", parentReactive, parentElement, ["locales"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(locales, (language: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.text('                                    '),
                                                    this.html(`e13122r1k11l11-${language['code']}`, "button", parentElement,
                                                        { classes: [{ type: 'static', value: "sa-admin-language-option" }, { type: 'binding', value: "is-active", factory: () => language['code'] === selectedLocale, stateKeys: ["selectedLocale"] }], attrs: { "type": { type: 'static', value: "button" }, "data-locale": { type: 'binding', value: language['code'], factory: () => language['code'], stateKeys: [] }, "aria-pressed": { type: 'binding', value: language['code'] === selectedLocale ? 'true' : 'false', factory: () => language['code'] === selectedLocale ? 'true' : 'false', stateKeys: ["selectedLocale"] } }, props: { "disabled": { type: 'binding', factory: () => languageBusy, stateKeys: ["languageBusy"] } }, events: { click: [{"handler":"changeLanguage","params":[language['code']]}] } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                        '),
                                                        this.html(`e13122r1k11l111-${language['code']}`, "span", parentElement,
                                                            { attrs: { "lang": { type: 'binding', value: language['code'], factory: () => language['code'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`e13122r1k11l111o1-${language['code']}`, parentElement, true, [], (parentElement: any) => language['name'] ?? language['code'])
                                                            ]),
                                                        this.html(`e13122r1k11l112-${language['code']}`, "span", parentElement,
                                                            __sc24,
                                                            (parentElement: any) => [
                                                            this.output(`e13122r1k11l112o1-${language['code']}`, parentElement, true, [], (parentElement: any) => language['code'])
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                    ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                ')
                                                ], (language: any) => language['code'], true, "div-1-div-3-header-1-div-2-div-2-rc-if-1-case_1-div-1-foreach-1", 1, ["selectedLocale"])
                                            }),
                                            this.text('                            ')
                                            ]),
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
                            this.html(`e13123`, "div", parentElement,
                                __sc25,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`e131231`, "button", parentElement,
                                    { classes: [{ type: 'static', value: "sa-admin-account-trigger" }], attrs: { "id": { type: 'static', value: "admin-account-toggle" }, "type": { type: 'static', value: "button" }, "aria-controls": { type: 'static', value: "admin-account-menu" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.shell.account'), factory: () => App.Helper.text('admin.shell.account'), stateKeys: [] }, "aria-expanded": { type: 'binding', value: accountOpen ? 'true' : 'false', factory: () => accountOpen ? 'true' : 'false', stateKeys: ["accountOpen"] } }, events: { click: [{"handler":"toggleAccount","params":[]}] } },
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.reactive(`e131231r1`, "if", parentReactive, parentElement, ["account"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if ((account['avatar'] ?? '') !== '') {
                                            reactiveContents.push(
                                            this.text('                                '),
                                            this.html(`e131231r1k11`, "img", parentElement, { classes: [{ type: 'static', value: "sa-admin-avatar" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: account['avatar'], factory: () => account['avatar'], stateKeys: ["account"] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            );
                                        }
                                        else {
                                            reactiveContents.push(
                                            this.text('                                '),
                                            this.html(`e131231r1k21`, "span", parentElement,
                                                __sc26,
                                                (parentElement: any) => [
                                                this.output(`e131231r1k21o1`, parentElement, true, ["account"], (parentElement: any) => account['initials'] ?? 'U')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                            '),
                                    this.html(`e1312311`, "span", parentElement,
                                        __sc27,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`e13123111`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.output(`e13123111o1`, parentElement, true, ["account"], (parentElement: any) => (account['name'] ?? '') !== '' ? account['name'] : App.Helper.text('admin.shell.account'))
                                        ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.reactive(`e1312311r1`, "if", parentReactive, parentElement, ["account"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if ((account['subtitle'] ?? '') !== '') {
                                                reactiveContents.push(
                                                this.html(`e1312311r1k11`, "small", parentElement, {}, (parentElement: any) => [
                                                    this.output(`e1312311r1k11o1`, parentElement, true, ["account"], (parentElement: any) => account['subtitle'])
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                            ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`e1312312`, "svg", parentElement,
                                        __sc21,
                                        (parentElement: any) => [
                                        this.html(`e13123121`, "path", parentElement, __sc22)
                                        ]),
                                    this.text('\n'),
                                    this.text('                        ')
                                    ]),
                                this.text('\n'),
                                this.text('                        '),
                                this.reactive(`e13123r1`, "if", parentReactive, parentElement, ["accountOpen"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (accountOpen) {
                                        reactiveContents.push(
                                        this.text('                            '),
                                        this.html(`e13123r1k11`, "div", parentElement,
                                            { classes: [{ type: 'static', value: "sa-admin-header-popover" }], attrs: { "id": { type: 'static', value: "admin-account-menu" }, "aria-label": { type: 'binding', value: App.Helper.text('admin.shell.account'), factory: () => App.Helper.text('admin.shell.account'), stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`e13123r1k111`, "div", parentElement,
                                                __sc28,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`e13123r1k1111`, "strong", parentElement, {}, (parentElement: any) => [
                                                    this.output(`e13123r1k1111o1`, parentElement, true, ["account"], (parentElement: any) => (account['name'] ?? '') !== '' ? account['name'] : App.Helper.text('admin.shell.account'))
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`e13123r1k111r1`, "if", parentReactive, parentElement, ["account"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if ((account['email'] ?? '') !== '') {
                                                        reactiveContents.push(
                                                        this.text('                                        '),
                                                        this.html(`e13123r1k111r1k11`, "small", parentElement, {}, (parentElement: any) => [
                                                            this.output(`e13123r1k111r1k11o1`, parentElement, true, ["account"], (parentElement: any) => account['email'])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                    ')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`e13123r1k11l1`, "foreach", parentReactive, parentElement, ["account"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(account['links'] ?? [], (link: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.text('                                    '),
                                                    this.html(`e13123r1k11l11-${link['key']}`, "a", parentElement,
                                                        { classes: [{ type: 'static', value: "sa-admin-account-link" }], attrs: { "href": { type: 'binding', value: link['url'], factory: () => link['url'], stateKeys: [] } }, events: { click: [{"handler":"closeHeaderMenus","params":[]}] } },
                                                        (parentElement: any) => [
                                                        this.output(`e13123r1k11l11o1-${link['key']}`, parentElement, true, [], (parentElement: any) => App.Helper.text(link['titleKey']))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                ')
                                                ], (link: any) => link['key'], true, "div-1-div-3-header-1-div-2-div-3-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                            }),
                                            this.text('                                '),
                                            this.reactive(`e13123r1k11r2`, "if", parentReactive, parentElement, ["account"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if ((account['logoutUrl'] ?? '') !== '') {
                                                    reactiveContents.push(
                                                    this.text('                                    '),
                                                    this.html(`e13123r1k11r2k11`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: account['logoutUrl'], factory: () => account['logoutUrl'], stateKeys: ["account"] } }, events: { submit: [{"handler":"checkLogout","params":["@EVENT"]}] } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                        '),
                                                        this.html(`e13123r1k11r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: account['csrfToken'], factory: () => account['csrfToken'], stateKeys: ["account"] } } }),
                                                        this.text('\n'),
                                                        this.text('                                        '),
                                                        this.reactive(`e13123r1k11r2k11r1`, "if", parentReactive, parentElement, ["account"], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (account['logoutMethod'] === 'DELETE') {
                                                                reactiveContents.push(
                                                                this.text('                                            '),
                                                                this.html(`e13123r1k11r2k11r1k11`, "input", parentElement, __sc29),
                                                                this.text('\n'),
                                                                this.text('                                        ')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                                        '),
                                                        this.html(`e13123r1k11r2k112`, "button", parentElement,
                                                            __sc30,
                                                            (parentElement: any) => [
                                                            this.text(String(App.Helper.text('admin.shell.logout') ?? ''))
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                    ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                ')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('                    ')
                                ]),
                            this.text('\n'),
                            this.text('                ')
                            ]),
                        this.text('\n'),
                        this.text('            ')
                        ]),
                    this.text('\n'),
                    this.text('            '),
                    this.html(`e132`, "main", parentElement,
                        __sc31,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                '),
                        this.blockOutlet(`e132b1`, "content", parentElement),
                        this.text('            ')
                        ]),
                    this.text('\n'),
                    this.text('        ')
                    ]),
                this.text('\n'),
                this.text('    ')
                ]),
            this.text('\n'),
            this.text('    ')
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