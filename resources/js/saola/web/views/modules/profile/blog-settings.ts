import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.profile.blog-settings';
const __VIEW_NAMESPACE__ = 'web.modules.profile.';
const __VIEW_TYPE__ = 'view';
const __VIEW_CONFIG__ = {
    hasSuperView: true,
    viewType: 'view',
    sections: {
        "html:lang":{
            "type":"short",
            "preloader":false,
            "useVars":false,
            "script":{}
        },
        "meta:title":{
            "type":"short",
            "preloader":false,
            "useVars":false,
            "script":{}
        }
    },
    wrapperConfig: { enable: false, tag: null, subscribe: true, attributes: {} },
    hasAwaitData: true,
    hasFetchData: false,
    usesVars: true,
    hasSections: true,
    hasSectionPreload: false,
    hasPrerender: true,
    renderLongSections: [],
    renderSections: [],
    prerenderSections: ["html:lang","meta:title"]
};

/**
 * Props của view — sinh tự động từ @props/@vars, không sửa tay.
 * Optional hết vì khai báo nào cũng có default.
 */
export interface ViewProps {
    pageTheme?: string;
    authUser?: Record<string, any>;
    csrfToken?: string;
    flashNotice?: string;
    formErrors?: string[];
    cssWarnings?: string[];
    blogSettings?: Record<string, any>;
    blogId?: string;
    designTokens?: Record<string, any>;
    rawCustomCss?: string;
    sanitizedCssPreview?: string;
    audioConfig?: Record<string, any>;
    portalModules?: Record<string, any>[];
    customModuleCount?: number;
    maxCustomModules?: number;
    folders?: Record<string, any>[];
    portalLayouts?: Record<string, any>[];
    themes?: Record<string, any>[];
    layouts?: Record<string, any>[];
    fonts?: Record<string, any>[];
    patterns?: Record<string, any>[];
    cursors?: Record<string, any>[];
    perPageOptions?: number[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], cssWarnings = [], blogSettings = {}, blogId = "", designTokens = {}, rawCustomCss = '', sanitizedCssPreview = '', audioConfig = {}, portalModules = [], customModuleCount = 0, maxCustomModules = 10, folders = [], portalLayouts = [], themes = [], layouts = [], fonts = [], patterns = [], cursors = [], perPageOptions = [5, 10, 15, 20]}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; cssWarnings?: string[]; blogSettings?: Record<string, any>; blogId?: string; designTokens?: Record<string, any>; rawCustomCss?: string; sanitizedCssPreview?: string; audioConfig?: Record<string, any>; portalModules?: Record<string, any>[]; customModuleCount?: number; maxCustomModules?: number; folders?: Record<string, any>[]; portalLayouts?: Record<string, any>[]; themes?: Record<string, any>[]; layouts?: Record<string, any>[]; fonts?: Record<string, any>[]; patterns?: Record<string, any>[]; cursors?: Record<string, any>[]; perPageOptions?: number[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('cssWarnings', cssWarnings);
        __STATE__.__.register('blogSettings', blogSettings);
        __STATE__.__.register('blogId', blogId);
        __STATE__.__.register('designTokens', designTokens);
        __STATE__.__.register('rawCustomCss', rawCustomCss);
        __STATE__.__.register('sanitizedCssPreview', sanitizedCssPreview);
        __STATE__.__.register('audioConfig', audioConfig);
        __STATE__.__.register('portalModules', portalModules);
        __STATE__.__.register('customModuleCount', customModuleCount);
        __STATE__.__.register('maxCustomModules', maxCustomModules);
        __STATE__.__.register('folders', folders);
        __STATE__.__.register('portalLayouts', portalLayouts);
        __STATE__.__.register('themes', themes);
        __STATE__.__.register('layouts', layouts);
        __STATE__.__.register('fonts', fonts);
        __STATE__.__.register('patterns', patterns);
        __STATE__.__.register('cursors', cursors);
        __STATE__.__.register('perPageOptions', perPageOptions);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.cssWarnings = (__next: any) => { cssWarnings = __next; updateStateByKey('cssWarnings', __next); };
        __UPDATE_DATA_TRAIT__.blogSettings = (__next: any) => { blogSettings = __next; updateStateByKey('blogSettings', __next); };
        __UPDATE_DATA_TRAIT__.blogId = (__next: any) => { blogId = __next; updateStateByKey('blogId', __next); };
        __UPDATE_DATA_TRAIT__.designTokens = (__next: any) => { designTokens = __next; updateStateByKey('designTokens', __next); };
        __UPDATE_DATA_TRAIT__.rawCustomCss = (__next: any) => { rawCustomCss = __next; updateStateByKey('rawCustomCss', __next); };
        __UPDATE_DATA_TRAIT__.sanitizedCssPreview = (__next: any) => { sanitizedCssPreview = __next; updateStateByKey('sanitizedCssPreview', __next); };
        __UPDATE_DATA_TRAIT__.audioConfig = (__next: any) => { audioConfig = __next; updateStateByKey('audioConfig', __next); };
        __UPDATE_DATA_TRAIT__.portalModules = (__next: any) => { portalModules = __next; updateStateByKey('portalModules', __next); };
        __UPDATE_DATA_TRAIT__.customModuleCount = (__next: any) => { customModuleCount = __next; updateStateByKey('customModuleCount', __next); };
        __UPDATE_DATA_TRAIT__.maxCustomModules = (__next: any) => { maxCustomModules = __next; updateStateByKey('maxCustomModules', __next); };
        __UPDATE_DATA_TRAIT__.folders = (__next: any) => { folders = __next; updateStateByKey('folders', __next); };
        __UPDATE_DATA_TRAIT__.portalLayouts = (__next: any) => { portalLayouts = __next; updateStateByKey('portalLayouts', __next); };
        __UPDATE_DATA_TRAIT__.themes = (__next: any) => { themes = __next; updateStateByKey('themes', __next); };
        __UPDATE_DATA_TRAIT__.layouts = (__next: any) => { layouts = __next; updateStateByKey('layouts', __next); };
        __UPDATE_DATA_TRAIT__.fonts = (__next: any) => { fonts = __next; updateStateByKey('fonts', __next); };
        __UPDATE_DATA_TRAIT__.patterns = (__next: any) => { patterns = __next; updateStateByKey('patterns', __next); };
        __UPDATE_DATA_TRAIT__.cursors = (__next: any) => { cursors = __next; updateStateByKey('cursors', __next); };
        __UPDATE_DATA_TRAIT__.perPageOptions = (__next: any) => { perPageOptions = __next; updateStateByKey('perPageOptions', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "cssWarnings", "blogSettings", "blogId", "designTokens", "rawCustomCss", "sanitizedCssPreview", "audioConfig", "portalModules", "customModuleCount", "maxCustomModules", "folders", "portalLayouts", "themes", "layouts", "fonts", "patterns", "cursors", "perPageOptions"];



        this.__ctrl__.setUserDefinedConfig({

        });

        this.__ctrl__.setup({
            superView: `${__layout__+"y360"}`,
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
            let parentElement = this.parentElement;
            let parentReactive = null;
            this.section('html:lang', { type: 'static', contentType: 'text', stateKeys: [] }, () => 'vi');
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => App.Helper.trans('y360.blog_settings.title') + ' — ' + __site['general']['website_name']);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-settings" }, { type: 'static', value: "y360-classic" }, { type: 'static', value: "y360-classic-green" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-settings-main" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-badge" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc8 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-warn" }], attrs: { "role": { type: 'static', value: "status" } } };
            const __sc9 = { classes: [{ type: 'static', value: "y360-studio-nav" }], attrs: { "id": { type: 'static', value: "y360-studio-tabs" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-tab-link" }, { type: 'static', value: "is-active" }], attrs: { "type": { type: 'static', value: "button" }, "data-studio-tab": { type: 'static', value: "identity" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "type": { type: 'static', value: "button" }, "data-studio-tab": { type: 'static', value: "layout" } } };
            const __sc12 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "type": { type: 'static', value: "button" }, "data-studio-tab": { type: 'static', value: "theme" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "type": { type: 'static', value: "button" }, "data-studio-tab": { type: 'static', value: "css" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "type": { type: 'static', value: "button" }, "data-studio-tab": { type: 'static', value: "audio" } } };
            const __sc15 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "type": { type: 'static', value: "button" }, "data-studio-tab": { type: 'static', value: "export" } } };
            const __sc16 = { attrs: { "data-studio-panel": { type: 'static', value: "identity" } } };
            const __sc17 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog" }, "enctype": { type: 'static', value: "multipart/form-data" } } };
            const __sc18 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc19 = { classes: [{ type: 'static', value: "y360-settings-section" }] };
            const __sc20 = { classes: [{ type: 'static', value: "y360-form-grid-2" }] };
            const __sc21 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc22 = { attrs: { "for": { type: 'static', value: "bs-title" } } };
            const __sc23 = { attrs: { "for": { type: 'static', value: "bs-slug" } } };
            const __sc24 = { attrs: { "for": { type: 'static', value: "bs-desc" } } };
            const __sc25 = { attrs: { "for": { type: 'static', value: "bs-sig" } } };
            const __sc26 = { attrs: { "for": { type: 'static', value: "bs-header" } } };
            const __sc27 = { attrs: { "style": { type: 'static', value: "margin-bottom:8px;" } } };
            const __sc28 = { attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:6px;font-weight:400;" } } };
            const __sc29 = { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "remove_header_image" }, "value": { type: 'static', value: "1" } } };
            const __sc30 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "bs-header" }, "type": { type: 'static', value: "file" }, "name": { type: 'static', value: "header_image" }, "accept": { type: 'static', value: "image/png,image/jpeg,image/gif,image/webp" } } };
            const __sc31 = { classes: [{ type: 'static', value: "y360-field" }], attrs: { "style": { type: 'static', value: "display:flex;align-items:center;gap:8px;" } } };
            const __sc32 = { attrs: { "for": { type: 'static', value: "bs-plus" }, "style": { type: 'static', value: "margin:0;" } } };
            const __sc33 = { attrs: { "for": { type: 'static', value: "bs-theme" } } };
            const __sc34 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "bs-theme" }, "name": { type: 'static', value: "theme" } } };
            const __sc35 = { attrs: { "for": { type: 'static', value: "bs-font" } } };
            const __sc36 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "bs-font" }, "name": { type: 'static', value: "blog_font" } } };
            const __sc37 = { attrs: { "for": { type: 'static', value: "bs-pattern" } } };
            const __sc38 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "bs-pattern" }, "name": { type: 'static', value: "blog_bg_pattern" } } };
            const __sc39 = { attrs: { "for": { type: 'static', value: "bs-per-page" } } };
            const __sc40 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "bs-per-page" }, "name": { type: 'static', value: "posts_per_page" } } };
            const __sc41 = { attrs: { "for": { type: 'static', value: "bs-visibility" } } };
            const __sc42 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "bs-visibility" }, "name": { type: 'static', value: "default_visibility" } } };
            const __sc43 = { attrs: { "for": { type: 'static', value: "bs-allow-comments" }, "style": { type: 'static', value: "margin:0;font-weight:400;" } } };
            const __sc44 = { classes: [{ type: 'static', value: "y360-form-actions" }] };
            const __sc45 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc46 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "reset" } } };
            const __sc47 = { attrs: { "data-studio-panel": { type: 'static', value: "layout" }, "style": { type: 'static', value: "display:none;" } } };
            const __sc48 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/layout" }, "style": { type: 'static', value: "display:flex;gap:10px;align-items:center;flex-wrap:wrap;" } } };
            const __sc49 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "name": { type: 'static', value: "layout_preset" }, "aria-label": { type: 'static', value: "Mẫu bố cục" }, "style": { type: 'static', value: "max-width:420px;" } } };
            const __sc50 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/modules" } } };
            const __sc51 = { attrs: { "for": { type: 'static', value: "cm-title" } } };
            const __sc52 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "cm-title" }, "name": { type: 'static', value: "title" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "80" }, "placeholder": { type: 'static', value: "Ví dụ: Bộ đếm / Tâm sự / Quy định kết bạn" } } };
            const __sc53 = { attrs: { "for": { type: 'static', value: "cm-zone" } } };
            const __sc54 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "cm-zone" }, "name": { type: 'static', value: "zone" } } };
            const __sc55 = { attrs: { "value": { type: 'static', value: "col_right" } } };
            const __sc56 = { attrs: { "value": { type: 'static', value: "col_left" } } };
            const __sc57 = { attrs: { "value": { type: 'static', value: "col_main" } } };
            const __sc58 = { attrs: { "value": { type: 'static', value: "top" } } };
            const __sc59 = { attrs: { "value": { type: 'static', value: "bottom" } } };
            const __sc60 = { attrs: { "for": { type: 'static', value: "cm-content" } } };
            const __sc61 = { classes: [{ type: 'static', value: "y360-field" }], attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;" } } };
            const __sc62 = { attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:6px;margin:0;font-weight:400;" } } };
            const __sc63 = { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "hide_title" }, "value": { type: 'static', value: "1" } } };
            const __sc64 = { classes: [{ type: 'static', value: "y360-post-card" }] };
            const __sc65 = { classes: [{ type: 'static', value: "y360-form-grid-2" }], attrs: { "style": { type: 'static', value: "align-items:end;" } } };
            const __sc66 = { classes: [{ type: 'static', value: "y360-field" }], attrs: { "style": { type: 'static', value: "margin-bottom:4px;" } } };
            const __sc67 = { attrs: { "style": { type: 'static', value: "display:flex;gap:12px;align-items:center;flex-wrap:wrap;padding-bottom:6px;" } } };
            const __sc68 = { attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:4px;margin:0;font-weight:400;" } } };
            const __sc69 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "is_visible" }, "value": { type: 'static', value: "0" } } };
            const __sc70 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "hide_title" }, "value": { type: 'static', value: "0" } } };
            const __sc71 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc72 = { classes: [{ type: 'static', value: "y360-field" }], attrs: { "style": { type: 'static', value: "margin-top:6px;" } } };
            const __sc73 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc74 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-danger" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc75 = { attrs: { "data-studio-panel": { type: 'static', value: "theme" }, "style": { type: 'static', value: "display:none;" } } };
            const __sc76 = { attrs: { "id": { type: 'static', value: "y360-theme-studio-form" }, "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/theme" }, "enctype": { type: 'static', value: "multipart/form-data" } } };
            const __sc77 = { attrs: { "for": { type: 'static', value: "ts-preset" } } };
            const __sc78 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "ts-preset" }, "name": { type: 'static', value: "base_preset_id" } } };
            const __sc79 = { attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-weight:400;" } } };
            const __sc80 = { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "apply_preset_tokens" }, "value": { type: 'static', value: "1" } } };
            const __sc81 = { attrs: { "for": { type: 'static', value: "ts-cursor" } } };
            const __sc82 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "ts-cursor" }, "name": { type: 'static', value: "blog_cursor" } } };
            const __sc83 = { attrs: { "style": { type: 'static', value: "margin-top:6px;font-size:12px;" } } };
            const __sc84 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "file" }, "name": { type: 'static', value: "cursor_image" }, "accept": { type: 'static', value: "image/png,image/gif,image/webp" } } };
            const __sc85 = { classes: [{ type: 'static', value: "y360-form-grid-2" }], attrs: { "style": { type: 'static', value: "grid-template-columns:repeat(auto-fit,minmax(160px,1fr));" } } };
            const __sc86 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "name": { type: 'static', value: "blog_bg_attachment" } } };
            const __sc87 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "file" }, "name": { type: 'static', value: "bg_image" }, "accept": { type: 'static', value: "image/png,image/jpeg,image/gif,image/webp" } } };
            const __sc88 = { attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:6px;margin-top:4px;font-weight:400;" } } };
            const __sc89 = { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "remove_bg_image" }, "value": { type: 'static', value: "1" } } };
            const __sc90 = { classes: [{ type: 'static', value: "y360-live-preview-box" }], attrs: { "id": { type: 'static', value: "y360-live-preview-box" } } };
            const __sc91 = { classes: [{ type: 'static', value: "y360-preview-card" }] };
            const __sc92 = { classes: [{ type: 'static', value: "y360-preview-head" }] };
            const __sc93 = { classes: [{ type: 'static', value: "y360-preview-body" }] };
            const __sc94 = { attrs: { "href": { type: 'static', value: "#preview" } } };
            const __sc95 = { attrs: { "data-studio-panel": { type: 'static', value: "css" }, "style": { type: 'static', value: "display:none;" } } };
            const __sc96 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/theme" } } };
            const __sc97 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "css_submitted" }, "value": { type: 'static', value: "1" } } };
            const __sc98 = { attrs: { "style": { type: 'static', value: "font-size:12px;color:var(--y360-muted);" } } };
            const __sc99 = { attrs: { "href": { type: 'static', value: "/huong-dan-css" } } };
            const __sc100 = { attrs: { "href": { type: 'static', value: "/kho-giao-dien" } } };
            const __sc101 = { attrs: { "for": { type: 'static', value: "raw-custom-css" } } };
            const __sc102 = { classes: [{ type: 'static', value: "y360-code-preview" }] };
            const __sc103 = { attrs: { "data-studio-panel": { type: 'static', value: "audio" }, "style": { type: 'static', value: "display:none;" } } };
            const __sc104 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/audio" }, "enctype": { type: 'static', value: "multipart/form-data" } } };
            const __sc105 = { classes: [{ type: 'static', value: "y360-field" }], attrs: { "style": { type: 'static', value: "display:flex;gap:16px;flex-wrap:wrap;" } } };
            const __sc106 = { attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:6px;margin:0;" } } };
            const __sc107 = { attrs: { "for": { type: 'static', value: "au-provider" } } };
            const __sc108 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "au-provider" }, "name": { type: 'static', value: "audio_provider" } } };
            const __sc109 = { attrs: { "for": { type: 'static', value: "au-url" } } };
            const __sc110 = { attrs: { "for": { type: 'static', value: "au-title" } } };
            const __sc111 = { attrs: { "for": { type: 'static', value: "au-artist" } } };
            const __sc112 = { attrs: { "for": { type: 'static', value: "au-file" } } };
            const __sc113 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "au-file" }, "type": { type: 'static', value: "file" }, "name": { type: 'static', value: "audio_file" }, "accept": { type: 'static', value: "audio/*" } } };
            const __sc114 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/folders" }, "style": { type: 'static', value: "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;" } } };
            const __sc115 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "style": { type: 'static', value: "max-width:240px;" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "name" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "80" }, "placeholder": { type: 'static', value: "Tên thư mục mới (vd: Nhật ký)" } } };
            const __sc116 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "style": { type: 'static', value: "flex:1;min-width:180px;" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "description" }, "maxlength": { type: 'static', value: "255" }, "placeholder": { type: 'static', value: "Mô tả ngắn (không bắt buộc)" } } };
            const __sc117 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);" } } };
            const __sc118 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px dashed var(--y360-border);" } } };
            const __sc119 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc120 = { attrs: { "data-studio-panel": { type: 'static', value: "export" }, "style": { type: 'static', value: "display:none;" } } };
            const __sc121 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'static', value: "/cai-dat-blog/export" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.include(`scontent-1c1`, __base__+'components.settings-nav', parentElement, ["authUser", "blogSettings"], (parentElement: any) => ({"username": authUser['username'] ?? '', "home": blogSettings['blog_slug'] ?? '', "current": 'blog'})),
                this.text('        '),
                this.html(`scontent-11`, "div", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-111`, "section", parentElement,
                        __sc3,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-1111`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11111`, "span", parentElement, {}, (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.blog_settings.title') ?? '')),
                                this.text(' — '),
                                this.text(String(App.Helper.trans('y360.portal.studio_title') ?? ''))
                            ]),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-1111r1`, "if", parentReactive, parentElement, ["blogSettings"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (blogSettings['is_plus']) {
                                    reactiveContents.push(
                                    this.html(`scontent-1111r1k11`, "span", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.profile.plus_badge') ?? ''))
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
                        this.html(`scontent-1112`, "div", parentElement,
                            __sc6,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-1112r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(formErrors) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r1k11`, "div", parentElement,
                                        __sc7,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`scontent-1112r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-1112r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-1112r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                                ]),
                                                this.text('\n')
                                            ], undefined, true, "block-content-div-1-div-1-section-1-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-1112r2`, "if", parentReactive, parentElement, ["cssWarnings"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(cssWarnings) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r2k11`, "div", parentElement,
                                        __sc8,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-1112r2k111`, "strong", parentElement, {}, (parentElement: any) => [
                                            this.text('Một số dòng CSS đã bị bỏ để an toàn:')
                                        ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`scontent-1112r2k11l1`, "foreach", parentReactive, parentElement, ["cssWarnings"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(cssWarnings, (w: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-1112r2k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.text('• '),
                                                    this.output(`scontent-1112r2k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => w)
                                                ]),
                                                this.text('\n')
                                            ], undefined, true, "block-content-div-1-div-1-section-1-div-2-rc-if-2-case_1-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11121`, "div", parentElement,
                                __sc9,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111211`, "button", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.portal.tab_identity') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111212`, "button", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.portal.tab_layout') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111213`, "button", parentElement,
                                    __sc12,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.portal.tab_theme') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111214`, "button", parentElement,
                                    __sc13,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.portal.tab_css') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111215`, "button", parentElement,
                                    __sc14,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.portal.tab_audio') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111216`, "button", parentElement,
                                    __sc15,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.portal.tab_export') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11122`, "div", parentElement,
                                __sc16,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111221`, "form", parentElement,
                                    __sc17,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112212`, "input", parentElement, __sc18),
                                    this.text('\n'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112213`, "div", parentElement,
                                        __sc19,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122131`, "h3", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.blog_settings.identity_section') ?? ''))
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122132`, "div", parentElement,
                                            __sc20,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221321`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112213211`, "label", parentElement,
                                                    __sc22,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.blog_settings.blog_title_label') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112213212`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "bs-title" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "blog_title" }, "maxlength": { type: 'static', value: "120" }, "value": { type: 'binding', value: blogSettings['blog_title'], factory: () => blogSettings['blog_title'], stateKeys: ["blogSettings"] }, "placeholder": { type: 'binding', value: App.Helper.trans('y360.blog_settings.blog_title_placeholder'), factory: () => App.Helper.trans('y360.blog_settings.blog_title_placeholder'), stateKeys: [] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221322`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112213221`, "label", parentElement,
                                                    __sc23,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.portal.slug_label') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112213222`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "bs-slug" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "blog_slug" }, "maxlength": { type: 'static', value: "30" }, "placeholder": { type: 'static', value: "ten-blog-cua-ban" }, "value": { type: 'binding', value: blogSettings['blog_slug'], factory: () => blogSettings['blog_slug'], stateKeys: ["blogSettings"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122133`, "div", parentElement,
                                            __sc21,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221331`, "label", parentElement,
                                                __sc24,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.blog_settings.blog_desc_label') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221332`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "bs-desc" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "blog_description" }, "maxlength": { type: 'static', value: "300" }, "value": { type: 'binding', value: blogSettings['blog_description'], factory: () => blogSettings['blog_description'], stateKeys: ["blogSettings"] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122134`, "div", parentElement,
                                            __sc21,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221341`, "label", parentElement,
                                                __sc25,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.blog_settings.blog_signature_label') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221342`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "id": { type: 'static', value: "bs-sig" }, "name": { type: 'static', value: "blog_signature" }, "rows": { type: 'static', value: "2" }, "maxlength": { type: 'static', value: "300" } }, content: { factory: () => String(blogSettings['blog_signature'] ?? ''), stateKeys: ["blogSettings"] } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122135`, "div", parentElement,
                                            __sc21,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221351`, "label", parentElement,
                                                __sc26,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.header_image_label') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-11122135r1`, "if", parentReactive, parentElement, ["blogSettings"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (blogSettings['header_image_url'] !== '') {
                                                    reactiveContents.push(
                                                    this.html(`scontent-11122135r1k11`, "div", parentElement,
                                                        __sc27,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-11122135r1k111`, "div", parentElement, { classes: [{ type: 'static', value: "y360-profile-cover" }], attrs: { "style": { type: 'binding', value: `height:110px;background-image:url('${blogSettings['header_image_url']}')`, factory: () => `height:110px;background-image:url('${blogSettings['header_image_url']}')`, stateKeys: ["blogSettings"] } } }),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-11122135r1k112`, "label", parentElement,
                                                            __sc28,
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.html(`scontent-11122135r1k1121`, "input", parentElement, __sc29),
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.html(`scontent-11122135r1k1122`, "span", parentElement, {}, (parentElement: any) => [
                                                                this.text(String(App.Helper.trans('y360.blog_settings.remove_header') ?? ''))
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                                    ')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                                '),
                                            this.html(`scontent-111221352`, "input", parentElement, __sc30),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112214`, "div", parentElement,
                                        __sc19,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122141`, "h3", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.blog_settings.appearance_section') ?? ''))
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122142`, "div", parentElement,
                                            __sc31,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221421`, "input", parentElement, { attrs: { "id": { type: 'static', value: "bs-plus" }, "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "is_plus" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => blogSettings['is_plus'], stateKeys: ["blogSettings"] } } }),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221422`, "label", parentElement,
                                                __sc32,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.blog_settings.plus_toggle') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122143`, "div", parentElement,
                                            __sc20,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221431`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112214311`, "label", parentElement,
                                                    __sc33,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.profile.theme_label') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112214312`, "select", parentElement,
                                                    __sc34,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.reactive(`scontent-1112214312l1`, "foreach", parentReactive, parentElement, ["themes"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(themes, (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-1112214312l11-${item['key']}`, "option", parentElement,
                                                                { attrs: { "value": { type: 'binding', value: item['key'], factory: () => item['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => blogSettings['theme'] === item['key'], stateKeys: ["blogSettings"] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-1112214312l11o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['label'])
                                                                ]),
                                                            this.text('\n')
                                                        ], (item: any) => item['key'], true, "block-content-div-1-div-1-section-1-div-2-div-2-form-1-div-4-div-3-div-1-select-2-foreach-1", 1, [])
                                                    }),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221432`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112214321`, "label", parentElement,
                                                    __sc35,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.blog_settings.font_label') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112214322`, "select", parentElement,
                                                    __sc36,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.reactive(`scontent-1112214322l1`, "foreach", parentReactive, parentElement, ["fonts"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(fonts, (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-1112214322l11-${item['key']}`, "option", parentElement,
                                                                { attrs: { "value": { type: 'binding', value: item['key'], factory: () => item['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => blogSettings['blog_font'] === item['key'], stateKeys: ["blogSettings"] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-1112214322l11o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['label'])
                                                                ]),
                                                            this.text('\n')
                                                        ], (item: any) => item['key'], true, "block-content-div-1-div-1-section-1-div-2-div-2-form-1-div-4-div-3-div-2-select-2-foreach-1", 1, [])
                                                    }),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221433`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112214331`, "label", parentElement,
                                                    __sc37,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.blog_settings.pattern_label') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112214332`, "select", parentElement,
                                                    __sc38,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.reactive(`scontent-1112214332l1`, "foreach", parentReactive, parentElement, ["patterns"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(patterns, (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-1112214332l11-${item['key']}`, "option", parentElement,
                                                                { attrs: { "value": { type: 'binding', value: item['key'], factory: () => item['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => blogSettings['blog_bg_pattern'] === item['key'], stateKeys: ["blogSettings"] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-1112214332l11o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['label'])
                                                                ]),
                                                            this.text('\n')
                                                        ], (item: any) => item['key'], true, "block-content-div-1-div-1-section-1-div-2-div-2-form-1-div-4-div-3-div-3-select-2-foreach-1", 1, [])
                                                    }),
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
                                        ]),
                                    this.text('\n'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112215`, "div", parentElement,
                                        __sc19,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122151`, "h3", parentElement, {}, (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.blog_settings.defaults_section') ?? ''))
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122152`, "div", parentElement,
                                            __sc20,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221521`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112215211`, "label", parentElement,
                                                    __sc39,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.blog_settings.posts_per_page') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112215212`, "select", parentElement,
                                                    __sc40,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.reactive(`scontent-1112215212l1`, "foreach", parentReactive, parentElement, ["perPageOptions"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(perPageOptions, (countOpt: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-1112215212l11-${countOpt}`, "option", parentElement,
                                                                { attrs: { "value": { type: 'binding', value: countOpt, factory: () => countOpt, stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => blogSettings['posts_per_page'] === countOpt, stateKeys: ["blogSettings"] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-1112215212l11o1-${countOpt}`, parentElement, true, [], (parentElement: any) => countOpt),
                                                                this.text(' bài / trang')
                                                                ]),
                                                            this.text('\n')
                                                        ], (countOpt: any) => countOpt, true, "block-content-div-1-div-1-section-1-div-2-div-2-form-1-div-5-div-2-div-1-select-2-foreach-1", 1, [])
                                                    }),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221522`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112215221`, "label", parentElement,
                                                    __sc41,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.blog_settings.default_visibility') ?? ''))
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112215222`, "select", parentElement,
                                                    __sc42,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11122152221`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "public" } }, props: { "selected": { type: 'binding', factory: () => blogSettings['default_visibility'] === 'public', stateKeys: ["blogSettings"] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.blog.visibility_public') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11122152222`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "friends" } }, props: { "selected": { type: 'binding', factory: () => blogSettings['default_visibility'] === 'friends', stateKeys: ["blogSettings"] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.blog.visibility_friends') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11122152223`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "family" } }, props: { "selected": { type: 'binding', factory: () => blogSettings['default_visibility'] === 'family', stateKeys: ["blogSettings"] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.blog.visibility_family') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11122152224`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "close" } }, props: { "selected": { type: 'binding', factory: () => blogSettings['default_visibility'] === 'close', stateKeys: ["blogSettings"] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.blog.visibility_close') ?? ''))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11122152225`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "private" } }, props: { "selected": { type: 'binding', factory: () => blogSettings['default_visibility'] === 'private', stateKeys: ["blogSettings"] } } },
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.blog.visibility_private') ?? ''))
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
                                        this.text('                            '),
                                        this.html(`scontent-11122153`, "div", parentElement,
                                            __sc31,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221531`, "input", parentElement, { attrs: { "id": { type: 'static', value: "bs-allow-comments" }, "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "default_allow_comments" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => blogSettings['default_allow_comments'], stateKeys: ["blogSettings"] } } }),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111221532`, "label", parentElement,
                                                __sc43,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.blog_settings.default_allow_comments') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112216`, "div", parentElement,
                                        __sc44,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122161`, "button", parentElement,
                                            __sc45,
                                            (parentElement: any) => [
                                            this.text('OK')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122162`, "button", parentElement,
                                            __sc46,
                                            (parentElement: any) => [
                                            this.text('Hủy')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11122163`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: `/${blogSettings['blog_slug'] ?? ''}`, factory: () => `/${blogSettings['blog_slug'] ?? ''}`, stateKeys: ["blogSettings"] } } },
                                            (parentElement: any) => [
                                            this.text('Trở lại trang chủ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11123`, "div", parentElement,
                                __sc47,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111231`, "div", parentElement,
                                    __sc19,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112311`, "h3", parentElement, {}, (parentElement: any) => [
                                        this.text('Mẫu bố trí 2–3 cột')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112312`, "form", parentElement,
                                        __sc48,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11123121`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11123122`, "input", parentElement, __sc18),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11123123`, "select", parentElement,
                                            __sc49,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-11123123l1`, "foreach", parentReactive, parentElement, ["portalLayouts"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(portalLayouts, (pl: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-11123123l11-${pl['key']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'binding', value: pl['key'], factory: () => pl['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => blogSettings['layout_preset'] === pl['key'], stateKeys: ["blogSettings"] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-11123123l11o1-${pl['key']}`, parentElement, true, [], (parentElement: any) => pl['label'])
                                                        ]),
                                                    this.text('\n')
                                                ], (pl: any) => pl['key'], true, "block-content-div-1-div-1-section-1-div-2-div-3-div-1-form-2-select-3-foreach-1", 1, [])
                                            }),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11123124`, "button", parentElement,
                                            __sc45,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.portal.save_layout') ?? ''))
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11123125`, "a", parentElement,
                                            { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: `/${blogSettings['blog_slug']}?edit_layout=1`, factory: () => `/${blogSettings['blog_slug']}?edit_layout=1`, stateKeys: ["blogSettings"] } } },
                                            (parentElement: any) => [
                                            this.text('Kéo & Thả trực tiếp trên Blog →')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111232`, "div", parentElement,
                                    __sc19,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112321`, "h3", parentElement, {}, (parentElement: any) => [
                                        this.text('Thêm module tự tạo ('),
                                        this.output(`scontent-1112321o1`, parentElement, true, ["customModuleCount"], (parentElement: any) => customModuleCount),
                                        this.text(' / '),
                                        this.output(`scontent-1112321o2`, parentElement, true, ["maxCustomModules"], (parentElement: any) => maxCustomModules),
                                        this.text(')')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112322`, "form", parentElement,
                                        __sc50,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11123221`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11123222`, "div", parentElement,
                                            __sc20,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111232221`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112322211`, "label", parentElement,
                                                    __sc51,
                                                    (parentElement: any) => [
                                                    this.text('Tiêu đề Module')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112322212`, "input", parentElement, __sc52),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111232222`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112322221`, "label", parentElement,
                                                    __sc53,
                                                    (parentElement: any) => [
                                                    this.text('Vùng hiển thị ban đầu')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112322222`, "select", parentElement,
                                                    __sc54,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11123222221`, "option", parentElement,
                                                        __sc55,
                                                        (parentElement: any) => [
                                                        this.text('Cột phải')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11123222222`, "option", parentElement,
                                                        __sc56,
                                                        (parentElement: any) => [
                                                        this.text('Cột trái')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11123222223`, "option", parentElement,
                                                        __sc57,
                                                        (parentElement: any) => [
                                                        this.text('Cột chính (giữa)')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11123222224`, "option", parentElement,
                                                        __sc58,
                                                        (parentElement: any) => [
                                                        this.text('Đầu trang (Top Banner)')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11123222225`, "option", parentElement,
                                                        __sc59,
                                                        (parentElement: any) => [
                                                        this.text('Cuối trang (Bottom)')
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
                                        this.text('                            '),
                                        this.html(`scontent-11123223`, "div", parentElement,
                                            __sc21,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111232231`, "label", parentElement,
                                                __sc60,
                                                (parentElement: any) => [
                                                this.text('Nội dung')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111232232`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "id": { type: 'static', value: "cm-content" }, "name": { type: 'static', value: "content_text" }, "rows": { type: 'static', value: "3" }, "maxlength": { type: 'static', value: "10000" } }, content: { factory: () => '', stateKeys: [] } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11123224`, "div", parentElement,
                                            __sc61,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111232241`, "label", parentElement,
                                                __sc62,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112322411`, "input", parentElement, __sc63),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112322412`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.portal.hide_title_label') ?? ''))
                                                ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111232242`, "button", parentElement,
                                                __sc45,
                                                (parentElement: any) => [
                                                this.text('+ Thêm Module tự thiết kế')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111233`, "div", parentElement,
                                    __sc19,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112331`, "h3", parentElement, {}, (parentElement: any) => [
                                        this.text('Các module hiện có')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-111233l1`, "foreach", parentReactive, parentElement, ["portalModules"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(portalModules, (m: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-111233l11-${m['module_key']}`, "div", parentElement,
                                                __sc64,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-111233l111-${m['module_key']}`, "form", parentElement,
                                                    { attrs: { "method": { type: 'static', value: "post" }, "enctype": { type: 'static', value: "multipart/form-data" }, "action": { type: 'binding', value: `/cai-dat-blog/modules/${m['module_key']}`, factory: () => `/cai-dat-blog/modules/${m['module_key']}`, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-111233l1111-${m['module_key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-111233l1112-${m['module_key']}`, "input", parentElement, __sc18),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-111233l1113-${m['module_key']}`, "div", parentElement,
                                                        __sc65,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-111233l11131-${m['module_key']}`, "div", parentElement,
                                                            __sc66,
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.html(`scontent-111233l111311-${m['module_key']}`, "label", parentElement, {}, (parentElement: any) => [
                                                                this.output(`scontent-111233l111311o1-${m['module_key']}`, parentElement, true, [], (parentElement: any) => m['module_type']),
                                                                this.text(' ('),
                                                                this.output(`scontent-111233l111311o2-${m['module_key']}`, parentElement, true, [], (parentElement: any) => m['module_key']),
                                                                this.text(')')
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.html(`scontent-111233l111312-${m['module_key']}`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "title" }, "aria-label": { type: 'static', value: "Tên module" }, "maxlength": { type: 'static', value: "80" }, "value": { type: 'binding', value: m['title'], factory: () => m['title'], stateKeys: [] } } }),
                                                            this.text('\n'),
                                                            this.text('                                    ')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-111233l11132-${m['module_key']}`, "div", parentElement,
                                                            __sc67,
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.html(`scontent-111233l111321-${m['module_key']}`, "label", parentElement,
                                                                __sc68,
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                            '),
                                                                this.html(`scontent-111233l1113211-${m['module_key']}`, "input", parentElement, __sc69),
                                                                this.text('\n'),
                                                                this.text('                                            '),
                                                                this.html(`scontent-111233l1113212-${m['module_key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "is_visible" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => m['is_visible'], stateKeys: [] } } }),
                                                                this.text('\n'),
                                                                this.text('                                            '),
                                                                this.html(`scontent-111233l1113213-${m['module_key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                    this.text('Hiển thị')
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                        ')
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.html(`scontent-111233l111322-${m['module_key']}`, "label", parentElement,
                                                                __sc68,
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                            '),
                                                                this.html(`scontent-111233l1113221-${m['module_key']}`, "input", parentElement, __sc70),
                                                                this.text('\n'),
                                                                this.text('                                            '),
                                                                this.html(`scontent-111233l1113222-${m['module_key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "hide_title" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => m['hide_title'], stateKeys: [] } } }),
                                                                this.text('\n'),
                                                                this.text('                                            '),
                                                                this.html(`scontent-111233l1113223-${m['module_key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                    this.text('Ẩn tiêu đề')
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                        ')
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.html(`scontent-111233l111323-${m['module_key']}`, "button", parentElement,
                                                                __sc71,
                                                                (parentElement: any) => [
                                                                this.text('Cập nhật')
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                                    ')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.reactive(`scontent-111233l111r1-${m['module_key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (m['is_custom']) {
                                                            reactiveContents.push(
                                                            this.html(`scontent-111233l111r1k11-${m['module_key']}`, "div", parentElement,
                                                                __sc72,
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-111233l111r1k111-${m['module_key']}`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "name": { type: 'static', value: "content_text" }, "rows": { type: 'static', value: "2" }, "aria-label": { type: 'static', value: "Nội dung module" } }, content: { factory: () => String(m['content_text'] ?? ''), stateKeys: [] } }),
                                                                this.text('\n'),
                                                                this.text('                                ')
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
                                                this.reactive(`scontent-111233l11r1-${m['module_key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (m['is_custom']) {
                                                        reactiveContents.push(
                                                        this.html(`scontent-111233l11r1k11-${m['module_key']}`, "form", parentElement,
                                                            { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "margin-top:6px;" }, "action": { type: 'binding', value: `/cai-dat-blog/modules/${m['module_key']}`, factory: () => `/cai-dat-blog/modules/${m['module_key']}`, stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-111233l11r1k111-${m['module_key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-111233l11r1k112-${m['module_key']}`, "input", parentElement, __sc73),
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-111233l11r1k113-${m['module_key']}`, "button", parentElement,
                                                                __sc74,
                                                                (parentElement: any) => [
                                                                this.text('Xóa module này')
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                            ')
                                                            ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                        ], (m: any) => m['module_key'], true, "block-content-div-1-div-1-section-1-div-2-div-3-div-3-foreach-1", 1, ["csrfToken"])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11124`, "div", parentElement,
                                __sc75,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111241`, "form", parentElement,
                                    __sc76,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112411`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112412`, "input", parentElement, __sc18),
                                    this.text('\n'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112413`, "div", parentElement,
                                        __sc19,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11124131`, "h3", parentElement, {}, (parentElement: any) => [
                                            this.text('Chọn theme và chỉnh màu')
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11124132`, "div", parentElement,
                                            __sc20,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241321`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413211`, "label", parentElement,
                                                    __sc77,
                                                    (parentElement: any) => [
                                                    this.text('Theme nền')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413212`, "select", parentElement,
                                                    __sc78,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.reactive(`scontent-1112413212l1`, "foreach", parentReactive, parentElement, ["themes"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(themes, (t: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-1112413212l11-${t['key']}`, "option", parentElement,
                                                                { attrs: { "value": { type: 'binding', value: t['key'], factory: () => t['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => blogSettings['theme'] === t['key'], stateKeys: ["blogSettings"] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-1112413212l11o1-${t['key']}`, parentElement, true, [], (parentElement: any) => t['label'])
                                                                ]),
                                                            this.text('\n')
                                                        ], (t: any) => t['key'], true, "block-content-div-1-div-1-section-1-div-2-div-4-form-1-div-3-div-2-div-1-select-2-foreach-1", 1, [])
                                                    }),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413213`, "label", parentElement,
                                                    __sc79,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11124132131`, "input", parentElement, __sc80),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11124132132`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.text('Ghi đè bảng màu hiện tại bằng màu chuẩn của Theme vừa chọn')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241322`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413221`, "label", parentElement,
                                                    __sc81,
                                                    (parentElement: any) => [
                                                    this.text('Con trỏ chuột')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413222`, "select", parentElement,
                                                    __sc82,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.reactive(`scontent-1112413222l1`, "foreach", parentReactive, parentElement, ["cursors"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(cursors, (cur: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-1112413222l11-${cur['key']}`, "option", parentElement,
                                                                { attrs: { "value": { type: 'binding', value: cur['key'], factory: () => cur['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => (designTokens['blog_cursor'] ?? 'auto') === cur['key'], stateKeys: ["designTokens"] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-1112413222l11o1-${cur['key']}`, parentElement, true, [], (parentElement: any) => cur['label'])
                                                                ]),
                                                            this.text('\n')
                                                        ], (cur: any) => cur['key'], true, "block-content-div-1-div-1-section-1-div-2-div-4-form-1-div-3-div-2-div-2-select-2-foreach-1", 1, [])
                                                    }),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413223`, "div", parentElement,
                                                    __sc83,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        Hoặc tải ảnh con trỏ ≤ 32×32px: '),
                                                    this.html(`scontent-11124132231`, "input", parentElement, __sc84),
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
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11124133`, "div", parentElement,
                                            __sc85,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241331`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413311`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('Màu nền Blog')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413312`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "color" }, "name": { type: 'static', value: "blog_bg_color" }, "value": { type: 'binding', value: designTokens['blog_bg_color'], factory: () => designTokens['blog_bg_color'], stateKeys: ["designTokens"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241332`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413321`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('Màu tiêu đề Module')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413322`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "color" }, "name": { type: 'static', value: "module_title_color" }, "value": { type: 'binding', value: designTokens['module_title_color'], factory: () => designTokens['module_title_color'], stateKeys: ["designTokens"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241333`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413331`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('Màu chữ tiêu đề')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413332`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "color" }, "name": { type: 'static', value: "module_title_text_color" }, "value": { type: 'binding', value: designTokens['module_title_text_color'], factory: () => designTokens['module_title_text_color'], stateKeys: ["designTokens"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241334`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413341`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('Màu chữ nội dung')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413342`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "color" }, "name": { type: 'static', value: "blog_text_color" }, "value": { type: 'binding', value: designTokens['blog_text_color'], factory: () => designTokens['blog_text_color'], stateKeys: ["designTokens"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241335`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413351`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('Màu liên kết (Link)')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413352`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "color" }, "name": { type: 'static', value: "blog_link_color" }, "value": { type: 'binding', value: designTokens['blog_link_color'], factory: () => designTokens['blog_link_color'], stateKeys: ["designTokens"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241336`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413361`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('Độ mờ hộp (0.35–1.0)')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413362`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "number" }, "step": { type: 'static', value: "0.01" }, "min": { type: 'static', value: "0.35" }, "max": { type: 'static', value: "1" }, "name": { type: 'static', value: "module_opacity" }, "value": { type: 'binding', value: designTokens['module_opacity'] ?? 0.96, factory: () => designTokens['module_opacity'] ?? 0.96, stateKeys: ["designTokens"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241337`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413371`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('Làm mờ kính (Blur px)')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413372`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "number" }, "min": { type: 'static', value: "0" }, "max": { type: 'static', value: "20" }, "name": { type: 'static', value: "module_backdrop_blur" }, "value": { type: 'binding', value: designTokens['blur_px'], factory: () => designTokens['blur_px'], stateKeys: ["designTokens"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241338`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413381`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('Kiểu ảnh nền')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413382`, "select", parentElement,
                                                    __sc86,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11124133821`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "scroll" } }, props: { "selected": { type: 'binding', factory: () => (designTokens['blog_bg_attachment'] ?? 'scroll') === 'scroll', stateKeys: ["designTokens"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Cuộn theo trang')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11124133822`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "fixed" } }, props: { "selected": { type: 'binding', factory: () => (designTokens['blog_bg_attachment'] ?? 'scroll') === 'fixed', stateKeys: ["designTokens"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Cố định (Fixed)')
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
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11124134`, "div", parentElement,
                                            __sc20,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241341`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413411`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('Tải ảnh nền trang Blog (tối đa 5 MB, GIF 2 MB)')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413412`, "input", parentElement, __sc87),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413413`, "label", parentElement,
                                                    __sc88,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11124134131`, "input", parentElement, __sc89),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11124134132`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.text('Xóa ảnh nền hiện tại')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111241342`, "div", parentElement,
                                                __sc90,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112413421`, "div", parentElement,
                                                    __sc91,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11124134211`, "div", parentElement,
                                                        __sc92,
                                                        (parentElement: any) => [
                                                        this.text('Xem trước')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11124134212`, "div", parentElement,
                                                        __sc93,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                            Văn bản mẫu trên trang Blog 360° Plus và '),
                                                        this.html(`scontent-111241342121`, "a", parentElement,
                                                            __sc94,
                                                            (parentElement: any) => [
                                                            this.text('liên kết thử nghiệm')
                                                            ]),
                                                        this.text('.'),
                                                        this.text('\n'),
                                                        this.text('                                        ')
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
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11124135`, "button", parentElement,
                                            __sc45,
                                            (parentElement: any) => [
                                            this.text('Lưu giao diện')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11125`, "div", parentElement,
                                __sc95,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111251`, "form", parentElement,
                                    __sc96,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112511`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112512`, "input", parentElement, __sc18),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112513`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "base_preset_id" }, "value": { type: 'binding', value: blogSettings['theme'], factory: () => blogSettings['theme'], stateKeys: ["blogSettings"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112514`, "input", parentElement, __sc97),
                                    this.text('\n'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112515`, "div", parentElement,
                                        __sc19,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11125151`, "h3", parentElement, {}, (parentElement: any) => [
                                            this.text('CSS tự tạo')
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11125152`, "p", parentElement,
                                            __sc98,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                Viết CSS để trang trí blog theo ý bạn. Những dòng có thể gây hại (tải tệp từ trang ngoài, che nút hệ thống…) sẽ tự bị bỏ.'),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11125153`, "div", parentElement,
                                            __sc21,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111251531`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text('Chưa biết bắt đầu từ đâu? '),
                                                this.html(`scontent-1112515311`, "a", parentElement,
                                                    __sc99,
                                                    (parentElement: any) => [
                                                    this.text('Hướng dẫn thiết kế blog')
                                                    ]),
                                                this.text(' (tải được tệp .md để nhờ AI) · '),
                                                this.html(`scontent-1112515312`, "a", parentElement,
                                                    __sc100,
                                                    (parentElement: any) => [
                                                    this.text('Kho giao diện')
                                                    ])
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111251532`, "label", parentElement,
                                                __sc101,
                                                (parentElement: any) => [
                                                this.text('Mã CSS (tối đa 32 KB)')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111251533`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "id": { type: 'static', value: "raw-custom-css" }, "style": { type: 'static', value: "font-family:monospace;" }, "name": { type: 'static', value: "raw_custom_css" }, "rows": { type: 'static', value: "10" } }, content: { factory: () => String(rawCustomCss ?? ''), stateKeys: ["rawCustomCss"] } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11125154`, "button", parentElement,
                                            __sc45,
                                            (parentElement: any) => [
                                            this.text('Lưu CSS')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-111251r1`, "if", parentReactive, parentElement, ["sanitizedCssPreview"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (sanitizedCssPreview !== '') {
                                            reactiveContents.push(
                                            this.html(`scontent-111251r1k11`, "div", parentElement,
                                                __sc19,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-111251r1k111`, "h3", parentElement, {}, (parentElement: any) => [
                                                    this.text('CSS đang áp dụng cho blog')
                                                ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-111251r1k112`, "pre", parentElement,
                                                    __sc102,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-111251r1k112o1`, parentElement, true, ["sanitizedCssPreview"], (parentElement: any) => sanitizedCssPreview)
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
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
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11126`, "div", parentElement,
                                __sc103,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111261`, "div", parentElement,
                                    __sc19,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112611`, "h3", parentElement, {}, (parentElement: any) => [
                                        this.text('Nhạc nền')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112612`, "form", parentElement,
                                        __sc104,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126121`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126122`, "input", parentElement, __sc18),
                                        this.text('\n'),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126123`, "div", parentElement,
                                            __sc105,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111261231`, "label", parentElement,
                                                __sc106,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612311`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "audio_enabled" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => audioConfig['enabled'], stateKeys: ["audioConfig"] } } }),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612312`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Bật nhạc nền trên blog')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111261232`, "label", parentElement,
                                                __sc62,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612321`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "audio_autoplay_opt_in" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => audioConfig['autoplay_opt_in'], stateKeys: ["audioConfig"] } } }),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612322`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Tự phát khi trình duyệt cho phép')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126124`, "div", parentElement,
                                            __sc20,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111261241`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612411`, "label", parentElement,
                                                    __sc107,
                                                    (parentElement: any) => [
                                                    this.text('Nguồn nhạc')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612412`, "select", parentElement,
                                                    __sc108,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11126124121`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "none" } }, props: { "selected": { type: 'binding', factory: () => audioConfig['provider'] === 'none', stateKeys: ["audioConfig"] } } },
                                                        (parentElement: any) => [
                                                        this.text('-- Tắt --')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11126124122`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "upload" } }, props: { "selected": { type: 'binding', factory: () => audioConfig['provider'] === 'upload', stateKeys: ["audioConfig"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Tệp nhạc tải lên')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11126124123`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "spotify" } }, props: { "selected": { type: 'binding', factory: () => audioConfig['provider'] === 'spotify', stateKeys: ["audioConfig"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Spotify')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11126124124`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "soundcloud" } }, props: { "selected": { type: 'binding', factory: () => audioConfig['provider'] === 'soundcloud', stateKeys: ["audioConfig"] } } },
                                                        (parentElement: any) => [
                                                        this.text('SoundCloud')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                        '),
                                                    this.html(`scontent-11126124125`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "youtube" } }, props: { "selected": { type: 'binding', factory: () => audioConfig['provider'] === 'youtube', stateKeys: ["audioConfig"] } } },
                                                        (parentElement: any) => [
                                                        this.text('YouTube')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                    ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111261242`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612421`, "label", parentElement,
                                                    __sc109,
                                                    (parentElement: any) => [
                                                    this.text('Liên kết Spotify / SoundCloud / YouTube hoặc địa chỉ tệp trên trang')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612422`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "au-url" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "audio_url" }, "placeholder": { type: 'static', value: "https://open.spotify.com/track/..." }, "value": { type: 'binding', value: audioConfig['source_url'], factory: () => audioConfig['source_url'], stateKeys: ["audioConfig"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126125`, "div", parentElement,
                                            __sc20,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111261251`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612511`, "label", parentElement,
                                                    __sc110,
                                                    (parentElement: any) => [
                                                    this.text('Tên bài hát')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612512`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "au-title" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "audio_title" }, "maxlength": { type: 'static', value: "120" }, "value": { type: 'binding', value: audioConfig['title'], factory: () => audioConfig['title'], stateKeys: ["audioConfig"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111261252`, "div", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612521`, "label", parentElement,
                                                    __sc111,
                                                    (parentElement: any) => [
                                                    this.text('Nghệ sĩ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112612522`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "au-artist" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "audio_artist" }, "maxlength": { type: 'static', value: "80" }, "value": { type: 'binding', value: audioConfig['artist'], factory: () => audioConfig['artist'], stateKeys: ["audioConfig"] } } }),
                                                this.text('\n'),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126126`, "div", parentElement,
                                            __sc21,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111261261`, "label", parentElement,
                                                __sc112,
                                                (parentElement: any) => [
                                                this.text('Hoặc tải tệp âm thanh từ máy (MP3/OGG/WAV/M4A, tối đa 15MB)')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111261262`, "input", parentElement, __sc113),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126127`, "button", parentElement,
                                            __sc45,
                                            (parentElement: any) => [
                                            this.text('Lưu cấu hình Nhạc nền')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111262`, "div", parentElement,
                                    __sc19,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112621`, "h3", parentElement, {}, (parentElement: any) => [
                                        this.text('Thư mục bài viết')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112622`, "form", parentElement,
                                        __sc114,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126221`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126222`, "input", parentElement, __sc115),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126223`, "input", parentElement, __sc116),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11126224`, "button", parentElement,
                                            __sc45,
                                            (parentElement: any) => [
                                            this.text('+ Tạo thư mục')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-111262r1`, "if", parentReactive, parentElement, ["folders"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(folders) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-111262r1k11`, "p", parentElement,
                                                __sc117,
                                                (parentElement: any) => [
                                                this.text('Chưa có thư mục nào.')
                                                ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-111262l2`, "foreach", parentReactive, parentElement, ["folders"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(folders, (f: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-111262l21-${f['id']}`, "div", parentElement,
                                                __sc118,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-111262l211-${f['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-111262l2111-${f['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.text('📁 '),
                                                        this.output(`scontent-111262l2111o1-${f['id']}`, parentElement, true, [], (parentElement: any) => f['name'])
                                                    ]),
                                                    this.text(' '),
                                                    this.html(`scontent-111262l2112-${f['id']}`, "small", parentElement,
                                                        __sc117,
                                                        (parentElement: any) => [
                                                        this.text('('),
                                                        this.output(`scontent-111262l2112o1-${f['id']}`, parentElement, true, [], (parentElement: any) => f['slug']),
                                                        this.text(')')
                                                        ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-111262l212-${f['id']}`, "form", parentElement,
                                                    { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/cai-dat-blog/folders/${f['id']}`, factory: () => `/cai-dat-blog/folders/${f['id']}`, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-111262l2121-${f['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-111262l2122-${f['id']}`, "input", parentElement, __sc73),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-111262l2123-${f['id']}`, "button", parentElement,
                                                        __sc119,
                                                        (parentElement: any) => [
                                                        this.text('Xóa')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                        ], (f: any) => f['id'], true, "block-content-div-1-div-1-section-1-div-2-div-6-div-2-foreach-2", 1, ["csrfToken"])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11127`, "div", parentElement,
                                __sc120,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111271`, "div", parentElement,
                                    __sc19,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112711`, "h3", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.portal.export_heading') ?? ''))
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112712`, "p", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.portal.export_desc') ?? ''))
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112713`, "a", parentElement,
                                        __sc121,
                                        (parentElement: any) => [
                                        this.text('⬇ '),
                                        this.text(String(App.Helper.trans('y360.portal.export_btn') ?? ''))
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
                        ]),
                    this.text('\n'),
                    this.text('        ')
                    ]),
                this.text('\n'),
                this.text('        ')
                ]),
            this.text('\n'),
            this.text('    ')
            ]);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;