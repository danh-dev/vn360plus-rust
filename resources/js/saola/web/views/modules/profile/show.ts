import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.profile.show';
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
            "preloader":true,
            "useVars":true,
            "script":{}
        },
        "meta:description":{
            "type":"short",
            "preloader":true,
            "useVars":true,
            "script":{}
        },
        "meta:og:image":{
            "type":"short",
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
    renderLongSections: [],
    renderSections: [],
    prerenderSections: ["html:lang","meta:title","meta:description","meta:og:image"]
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
    pageContext?: string;
    blog?: Record<string, any>;
    layoutSchema?: Record<string, any>;
    zones?: Record<string, any>;
    layoutPresets?: Record<string, any>[];
    canUndoLayout?: boolean;
    audioConfig?: Record<string, any>;
    owner?: Record<string, any>;
    blogSettings?: Record<string, any>;
    latestBlast?: Record<string, any>;
    posts?: Record<string, any>[];
    friends?: Record<string, any>[];
    visitors?: Record<string, any>[];
    lists?: Record<string, any>[];
    tags?: Record<string, any>[];
    folders?: Record<string, any>[];
    calendar?: Record<string, any>;
    recentComments?: Record<string, any>[];
    guestbookEntries?: Record<string, any>[];
    photos?: Record<string, any>[];
    moodStrip?: Record<string, any>[];
    favoriteBlogs?: Record<string, any>[];
    relationship?: Record<string, any>;
    ownerOnline?: boolean;
    isFavorite?: boolean;
    isOwner?: boolean;
    preview?: Record<string, any>;
    themeEditor?: Record<string, any>;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', pageContext = 'home', blog = {}, layoutSchema = {}, zones = {}, layoutPresets = [], canUndoLayout = false, audioConfig = {}, owner = {}, blogSettings = {}, latestBlast = {}, posts = [], friends = [], visitors = [], lists = [], tags = [], folders = [], calendar = {}, recentComments = [], guestbookEntries = [], photos = [], moodStrip = [], favoriteBlogs = [], relationship = {}, ownerOnline = false, isFavorite = false, isOwner = false, preview = {}, themeEditor = {}}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; pageContext?: string; blog?: Record<string, any>; layoutSchema?: Record<string, any>; zones?: Record<string, any>; layoutPresets?: Record<string, any>[]; canUndoLayout?: boolean; audioConfig?: Record<string, any>; owner?: Record<string, any>; blogSettings?: Record<string, any>; latestBlast?: Record<string, any>; posts?: Record<string, any>[]; friends?: Record<string, any>[]; visitors?: Record<string, any>[]; lists?: Record<string, any>[]; tags?: Record<string, any>[]; folders?: Record<string, any>[]; calendar?: Record<string, any>; recentComments?: Record<string, any>[]; guestbookEntries?: Record<string, any>[]; photos?: Record<string, any>[]; moodStrip?: Record<string, any>[]; favoriteBlogs?: Record<string, any>[]; relationship?: Record<string, any>; ownerOnline?: boolean; isFavorite?: boolean; isOwner?: boolean; preview?: Record<string, any>; themeEditor?: Record<string, any> } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('pageContext', pageContext);
        __STATE__.__.register('blog', blog);
        __STATE__.__.register('layoutSchema', layoutSchema);
        __STATE__.__.register('zones', zones);
        __STATE__.__.register('layoutPresets', layoutPresets);
        __STATE__.__.register('canUndoLayout', canUndoLayout);
        __STATE__.__.register('audioConfig', audioConfig);
        __STATE__.__.register('owner', owner);
        __STATE__.__.register('blogSettings', blogSettings);
        __STATE__.__.register('latestBlast', latestBlast);
        __STATE__.__.register('posts', posts);
        __STATE__.__.register('friends', friends);
        __STATE__.__.register('visitors', visitors);
        __STATE__.__.register('lists', lists);
        __STATE__.__.register('tags', tags);
        __STATE__.__.register('folders', folders);
        __STATE__.__.register('calendar', calendar);
        __STATE__.__.register('recentComments', recentComments);
        __STATE__.__.register('guestbookEntries', guestbookEntries);
        __STATE__.__.register('photos', photos);
        __STATE__.__.register('moodStrip', moodStrip);
        __STATE__.__.register('favoriteBlogs', favoriteBlogs);
        __STATE__.__.register('relationship', relationship);
        __STATE__.__.register('ownerOnline', ownerOnline);
        __STATE__.__.register('isFavorite', isFavorite);
        __STATE__.__.register('isOwner', isOwner);
        __STATE__.__.register('preview', preview);
        __STATE__.__.register('themeEditor', themeEditor);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.pageContext = (__next: any) => { pageContext = __next; updateStateByKey('pageContext', __next); };
        __UPDATE_DATA_TRAIT__.blog = (__next: any) => { blog = __next; updateStateByKey('blog', __next); };
        __UPDATE_DATA_TRAIT__.layoutSchema = (__next: any) => { layoutSchema = __next; updateStateByKey('layoutSchema', __next); };
        __UPDATE_DATA_TRAIT__.zones = (__next: any) => { zones = __next; updateStateByKey('zones', __next); };
        __UPDATE_DATA_TRAIT__.layoutPresets = (__next: any) => { layoutPresets = __next; updateStateByKey('layoutPresets', __next); };
        __UPDATE_DATA_TRAIT__.canUndoLayout = (__next: any) => { canUndoLayout = __next; updateStateByKey('canUndoLayout', __next); };
        __UPDATE_DATA_TRAIT__.audioConfig = (__next: any) => { audioConfig = __next; updateStateByKey('audioConfig', __next); };
        __UPDATE_DATA_TRAIT__.owner = (__next: any) => { owner = __next; updateStateByKey('owner', __next); };
        __UPDATE_DATA_TRAIT__.blogSettings = (__next: any) => { blogSettings = __next; updateStateByKey('blogSettings', __next); };
        __UPDATE_DATA_TRAIT__.latestBlast = (__next: any) => { latestBlast = __next; updateStateByKey('latestBlast', __next); };
        __UPDATE_DATA_TRAIT__.posts = (__next: any) => { posts = __next; updateStateByKey('posts', __next); };
        __UPDATE_DATA_TRAIT__.friends = (__next: any) => { friends = __next; updateStateByKey('friends', __next); };
        __UPDATE_DATA_TRAIT__.visitors = (__next: any) => { visitors = __next; updateStateByKey('visitors', __next); };
        __UPDATE_DATA_TRAIT__.lists = (__next: any) => { lists = __next; updateStateByKey('lists', __next); };
        __UPDATE_DATA_TRAIT__.tags = (__next: any) => { tags = __next; updateStateByKey('tags', __next); };
        __UPDATE_DATA_TRAIT__.folders = (__next: any) => { folders = __next; updateStateByKey('folders', __next); };
        __UPDATE_DATA_TRAIT__.calendar = (__next: any) => { calendar = __next; updateStateByKey('calendar', __next); };
        __UPDATE_DATA_TRAIT__.recentComments = (__next: any) => { recentComments = __next; updateStateByKey('recentComments', __next); };
        __UPDATE_DATA_TRAIT__.guestbookEntries = (__next: any) => { guestbookEntries = __next; updateStateByKey('guestbookEntries', __next); };
        __UPDATE_DATA_TRAIT__.photos = (__next: any) => { photos = __next; updateStateByKey('photos', __next); };
        __UPDATE_DATA_TRAIT__.moodStrip = (__next: any) => { moodStrip = __next; updateStateByKey('moodStrip', __next); };
        __UPDATE_DATA_TRAIT__.favoriteBlogs = (__next: any) => { favoriteBlogs = __next; updateStateByKey('favoriteBlogs', __next); };
        __UPDATE_DATA_TRAIT__.relationship = (__next: any) => { relationship = __next; updateStateByKey('relationship', __next); };
        __UPDATE_DATA_TRAIT__.ownerOnline = (__next: any) => { ownerOnline = __next; updateStateByKey('ownerOnline', __next); };
        __UPDATE_DATA_TRAIT__.isFavorite = (__next: any) => { isFavorite = __next; updateStateByKey('isFavorite', __next); };
        __UPDATE_DATA_TRAIT__.isOwner = (__next: any) => { isOwner = __next; updateStateByKey('isOwner', __next); };
        __UPDATE_DATA_TRAIT__.preview = (__next: any) => { preview = __next; updateStateByKey('preview', __next); };
        __UPDATE_DATA_TRAIT__.themeEditor = (__next: any) => { themeEditor = __next; updateStateByKey('themeEditor', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "pageContext", "blog", "layoutSchema", "zones", "layoutPresets", "canUndoLayout", "audioConfig", "owner", "blogSettings", "latestBlast", "posts", "friends", "visitors", "lists", "tags", "folders", "calendar", "recentComments", "guestbookEntries", "photos", "moodStrip", "favoriteBlogs", "relationship", "ownerOnline", "isFavorite", "isOwner", "preview", "themeEditor"];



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
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "blogCssUrl": blog['css_url']});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-preview-bar" }, { type: 'static', value: "platform-protected-island" }], attrs: { "role": { type: 'static', value: "status" } } };
            const __sc2 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "button" }, "data-copy": { type: 'static', value: "#y360-preview-css" } } };
            const __sc3 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'static', value: "/cai-dat-blog#tab-css" } } };
            const __sc4 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'static', value: "/kho-giao-dien" } } };
            const __sc5 = { classes: [{ type: 'static', value: "y360-preview-warnings" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-layout-toolbar" }, { type: 'static', value: "platform-protected-island" }], attrs: { "id": { type: 'static', value: "y360-layout-toolbar" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-dlg-title" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-layout" } } };
            const __sc9 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-module" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "button" }, "id": { type: 'static', value: "y360-layout-undo-local" } } };
            const __sc12 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/layout/undo" }, "style": { type: 'static', value: "display:inline;" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "button" }, "id": { type: 'static', value: "y360-layout-save-btn" } } };
            const __sc15 = { attrs: { "id": { type: 'static', value: "y360-layout-save-status" }, "style": { type: 'static', value: "font-size:12px;" }, "role": { type: 'static', value: "status" } } };
            const __sc16 = { attrs: { "style": { type: 'static', value: "flex-basis:100%;" } } };
            const __sc17 = { classes: [{ type: 'static', value: "y360-dlg" }], attrs: { "id": { type: 'static', value: "y360-dlg-layout" }, "popover": { type: 'static', value: true } } };
            const __sc18 = { classes: [{ type: 'static', value: "y360-dlg-head" }] };
            const __sc19 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-layout" }, "popovertargetaction": { type: 'static', value: "hide" }, "aria-label": { type: 'static', value: "Đóng" } } };
            const __sc20 = { classes: [{ type: 'static', value: "y360-dlg-body" }] };
            const __sc21 = { classes: [{ type: 'static', value: "y360-presets" }], attrs: { "role": { type: 'static', value: "radiogroup" }, "aria-label": { type: 'static', value: "Mẫu bố cục" } } };
            const __sc22 = { classes: [{ type: 'static', value: "y360-dlg-foot" }] };
            const __sc23 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-layout" }, "popovertargetaction": { type: 'static', value: "hide" } } };
            const __sc24 = { classes: [{ type: 'static', value: "y360-dlg" }], attrs: { "id": { type: 'static', value: "y360-dlg-theme" }, "popover": { type: 'static', value: true } } };
            const __sc25 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme" }, "popovertargetaction": { type: 'static', value: "hide" }, "aria-label": { type: 'static', value: "Đóng" } } };
            const __sc26 = { classes: [{ type: 'static', value: "y360-theme-choices" }] };
            const __sc27 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme-preset" } } };
            const __sc28 = { attrs: { "aria-hidden": { type: 'static', value: "true" } } };
            const __sc29 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme-custom" } } };
            const __sc30 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme" }, "popovertargetaction": { type: 'static', value: "hide" } } };
            const __sc31 = { classes: [{ type: 'static', value: "y360-dlg" }], attrs: { "id": { type: 'static', value: "y360-dlg-theme-preset" }, "popover": { type: 'static', value: true } } };
            const __sc32 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme-preset" }, "popovertargetaction": { type: 'static', value: "hide" }, "aria-label": { type: 'static', value: "Đóng" } } };
            const __sc33 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/theme" } } };
            const __sc34 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc35 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "return" }, "value": { type: 'static', value: "blog" } } };
            const __sc36 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "apply_preset_tokens" }, "value": { type: 'static', value: "1" } } };
            const __sc37 = { classes: [{ type: 'static', value: "y360-theme-grid" }], attrs: { "role": { type: 'static', value: "radiogroup" }, "aria-label": { type: 'static', value: "Mẫu giao diện" } } };
            const __sc38 = { attrs: { "href": { type: 'static', value: "/kho-giao-dien" } } };
            const __sc39 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme" } } };
            const __sc40 = { attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc41 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme-preset" }, "popovertargetaction": { type: 'static', value: "hide" } } };
            const __sc42 = { classes: [{ type: 'static', value: "y360-dlg" }], attrs: { "id": { type: 'static', value: "y360-dlg-theme-custom" }, "popover": { type: 'static', value: true } } };
            const __sc43 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme-custom" }, "popovertargetaction": { type: 'static', value: "hide" }, "aria-label": { type: 'static', value: "Đóng" } } };
            const __sc44 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "css_submitted" }, "value": { type: 'static', value: "1" } } };
            const __sc45 = { classes: [{ type: 'static', value: "y360-color-table" }] };
            const __sc46 = { classes: [{ type: 'static', value: "y360-css-box" }], attrs: { "for": { type: 'static', value: "y360-dlg-css" } } };
            const __sc47 = { attrs: { "href": { type: 'static', value: "/huong-dan-css" } } };
            const __sc48 = { attrs: { "type": { type: 'static', value: "submit" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "POST" }, "formaction": { type: 'static', value: "/kho-giao-dien/xem-thu" } } };
            const __sc49 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-theme-custom" }, "popovertargetaction": { type: 'static', value: "hide" } } };
            const __sc50 = { classes: [{ type: 'static', value: "y360-dlg" }], attrs: { "id": { type: 'static', value: "y360-dlg-module" }, "popover": { type: 'static', value: true } } };
            const __sc51 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-module" }, "popovertargetaction": { type: 'static', value: "hide" }, "aria-label": { type: 'static', value: "Đóng" } } };
            const __sc52 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/modules" }, "data-layout-autosave": { type: 'static', value: true } } };
            const __sc53 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "name": { type: 'static', value: "title" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "80" }, "placeholder": { type: 'static', value: "Tên module" }, "aria-label": { type: 'static', value: "Tên module" } } };
            const __sc54 = { classes: [{ type: 'static', value: "y360-zonemap" }], attrs: { "role": { type: 'static', value: "radiogroup" }, "aria-label": { type: 'static', value: "Vị trí" } } };
            const __sc55 = { classes: [{ type: 'static', value: "is-top" }] };
            const __sc56 = { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "zone" }, "value": { type: 'static', value: "top" } } };
            const __sc57 = { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "zone" }, "value": { type: 'static', value: "col_left" } } };
            const __sc58 = { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "zone" }, "value": { type: 'static', value: "col_main" } } };
            const __sc59 = { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "zone" }, "value": { type: 'static', value: "col_right" }, "checked": { type: 'static', value: true } } };
            const __sc60 = { classes: [{ type: 'static', value: "is-bottom" }] };
            const __sc61 = { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "zone" }, "value": { type: 'static', value: "bottom" } } };
            const __sc62 = { attrs: { "type": { type: 'static', value: "button" }, "popovertarget": { type: 'static', value: "y360-dlg-module" }, "popovertargetaction": { type: 'static', value: "hide" } } };
            const __sc63 = { classes: [{ type: 'static', value: "y360-blog-banner" }], attrs: { "id": { type: 'static', value: "yblogtitle" } } };
            const __sc64 = { classes: [{ type: 'static', value: "y360-blog-banner-bar" }, { type: 'static', value: "mbd" }] };
            const __sc65 = { classes: [{ type: 'static', value: "y360-blog-banner-title" }] };
            const __sc66 = { classes: [{ type: 'static', value: "y360-blog-banner-desc" }] };
            const __sc67 = { classes: [{ type: 'static', value: "platform-protected-island" }], attrs: { "style": { type: 'static', value: "display:flex;gap:8px;flex-wrap:wrap;align-items:center;" } } };
            const __sc68 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "button" }, "id": { type: 'static', value: "y360-portal-edit-toggle" } } };
            const __sc69 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'static', value: "/viet-bai" } } };
            const __sc70 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'static', value: "/cai-dat-blog" } } };
            const __sc71 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc72 = { classes: [{ type: 'static', value: "y360-blog-subnav" }], attrs: { "aria-label": { type: 'static', value: "Điều hướng trong Blog" } } };
            const __sc73 = { classes: [{ type: 'static', value: "y360-portal-zone-top" }], attrs: { "data-portal-zone": { type: 'static', value: "top" } } };
            const __sc74 = { classes: [{ type: 'static', value: "y360-portal-columns" }] };
            const __sc75 = { classes: [{ type: 'static', value: "y360-portal-col" }, { type: 'static', value: "y360-col-left" }], attrs: { "data-portal-zone": { type: 'static', value: "col_left" } } };
            const __sc76 = { classes: [{ type: 'static', value: "y360-portal-col" }, { type: 'static', value: "y360-col-main" }], attrs: { "data-portal-zone": { type: 'static', value: "col_main" } } };
            const __sc77 = { classes: [{ type: 'static', value: "y360-portal-col" }, { type: 'static', value: "y360-col-right" }], attrs: { "data-portal-zone": { type: 'static', value: "col_right" } } };
            const __sc78 = { classes: [{ type: 'static', value: "y360-portal-zone-bottom" }], attrs: { "data-portal-zone": { type: 'static', value: "bottom" } } };
            const __sc79 = { classes: [{ type: 'static', value: "y360-report-bar" }, { type: 'static', value: "platform-protected-island" }] };
            const __sc80 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "reason" }, "value": { type: 'static', value: "content_violation" } } };
            const __sc81 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['blog_title'] + ' — ' + __site['general']['website_name']);
            this.section('meta:description', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['blog_description'] !== '' ? blogSettings['blog_description'] : __site['seo']['meta_description']);
            this.section('meta:og:image', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['header_image_url'] !== '' ? blogSettings['header_image_url'] : __site['seo']['og_image_url']);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                { classes: [{ type: 'static', value: "y360-blog-canvas" }, { type: 'dynamic', factory: () => `y360-font-${blogSettings['blog_font']}`, stateKeys: ["blogSettings"] }, { type: 'dynamic', factory: () => `y360-pattern-${blogSettings['blog_bg_pattern']}`, stateKeys: ["blogSettings"] }, { type: 'dynamic', factory: () => `y360-preset-${blog['layout_preset']}`, stateKeys: ["blog"] }, { type: 'dynamic', factory: () => `y360-layout-${blogSettings['blog_layout']}`, stateKeys: ["blogSettings"] }], attrs: { "id": { type: 'static', value: "blog-canvas" }, "data-blog-id": { type: 'binding', value: blog['id'], factory: () => blog['id'], stateKeys: ["blog"] }, "data-blog-slug": { type: 'binding', value: blog['slug'], factory: () => blog['slug'], stateKeys: ["blog"] }, "data-blog-title": { type: 'binding', value: blogSettings['blog_title'], factory: () => blogSettings['blog_title'], stateKeys: ["blogSettings"] }, "data-page-context": { type: 'binding', value: pageContext, factory: () => pageContext, stateKeys: ["pageContext"] }, "data-layout-preset": { type: 'binding', value: blog['layout_preset'], factory: () => blog['layout_preset'], stateKeys: ["blog"] }, "data-theme-css-url": { type: 'binding', value: blog['css_url'], factory: () => blog['css_url'], stateKeys: ["blog"] }, "data-audio-config": { type: 'binding', value: App.Helper.json_encode(audioConfig), factory: () => App.Helper.json_encode(audioConfig), stateKeys: ["audioConfig"] }, "data-is-owner": { type: 'binding', value: isOwner ? '1' : '0', factory: () => isOwner ? '1' : '0', stateKeys: ["isOwner"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-1r1`, "if", parentReactive, parentElement, ["preview"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (App.Helper.count(preview) > 0) {
                        reactiveContents.push(
                        this.html(`scontent-1r1k11`, "div", parentElement,
                            __sc1,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r1k111`, "span", parentElement, {}, (parentElement: any) => [
                                this.html(`scontent-1r1k1111`, "strong", parentElement, {}, (parentElement: any) => [
                                    this.text('Đang xem thử: '),
                                    this.output(`scontent-1r1k1111o1`, parentElement, true, ["preview"], (parentElement: any) => preview['name']),
                                    this.text('.')
                                ]),
                                this.text(' Chỉ bạn thấy, chưa lưu gì vào blog.')
                            ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r1k112`, "button", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('Sao chép CSS')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-1r1k11r1`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (isOwner) {
                                    reactiveContents.push(
                                    this.html(`scontent-1r1k11r1k11`, "a", parentElement,
                                        __sc3,
                                        (parentElement: any) => [
                                        this.text('Mở trang soạn CSS')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                '),
                            this.html(`scontent-1r1k113`, "a", parentElement,
                                __sc4,
                                (parentElement: any) => [
                                this.text('Kho giao diện')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r1k114`, "a", parentElement,
                                { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: blog['home_url'], factory: () => blog['home_url'], stateKeys: ["blog"] } } },
                                (parentElement: any) => [
                                this.text('Thoát xem thử')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-1r1k11r2`, "if", parentReactive, parentElement, ["preview"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(preview['warnings'] ?? []) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-1r1k11r2k11`, "ul", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`scontent-1r1k11r2k11l1`, "foreach", parentReactive, parentElement, ["preview"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(preview['warnings'] ?? [], (warning: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-1r1k11r2k11l11-${warning}`, "li", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-1r1k11r2k11l11o1-${warning}`, parentElement, true, [], (parentElement: any) => warning)
                                                ]),
                                                this.text('\n')
                                            ], (warning: any) => warning, true, "block-content-div-1-rc-if-1-case_1-div-1-rc-if-2-case_1-ul-1-foreach-1", 1, [])
                                        }),
                                        this.text('                ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                '),
                            this.html(`scontent-1r1k115`, "textarea", parentElement, { attrs: { "id": { type: 'static', value: "y360-preview-css" }, "hidden": { type: 'static', value: true }, "readonly": { type: 'static', value: true }, "aria-label": { type: 'static', value: "CSS đang xem thử" } }, content: { factory: () => String(preview['css'] ?? ''), stateKeys: ["preview"] } }),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('\n'),
                this.text('            '),
                this.reactive(`scontent-1r2`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                    const reactiveContents = [];
                    if (isOwner) {
                        reactiveContents.push(
                        this.html(`scontent-1r2k11`, "div", parentElement,
                            __sc6,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k111`, "strong", parentElement,
                                __sc7,
                                (parentElement: any) => [
                                this.text('Sửa cách bố trí trang')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k112`, "button", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('▦ Bố trí')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k113`, "button", parentElement,
                                __sc9,
                                (parentElement: any) => [
                                this.text('🎨 Theme')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k114`, "button", parentElement,
                                __sc10,
                                (parentElement: any) => [
                                this.text('＋ Thêm module')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k115`, "button", parentElement,
                                __sc11,
                                (parentElement: any) => [
                                this.text('↶ Hoàn tác bước vừa sửa')
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-1r2k11r1`, "if", parentReactive, parentElement, ["canUndoLayout"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (canUndoLayout) {
                                    reactiveContents.push(
                                    this.html(`scontent-1r2k11r1k11`, "form", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-1r2k11r1k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-1r2k11r1k112`, "button", parentElement,
                                            __sc13,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.portal.undo_layout') ?? ''))
                                            ]),
                                        this.text('\n'),
                                        this.text('                ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                '),
                            this.html(`scontent-1r2k116`, "button", parentElement,
                                __sc14,
                                (parentElement: any) => [
                                this.text('💾 '),
                                this.text(String(App.Helper.trans('y360.portal.save_layout') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k117`, "span", parentElement, __sc15),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k118`, "small", parentElement,
                                __sc16,
                                (parentElement: any) => [
                                this.text('Mỗi module có hai biểu tượng: 👁 ẩn/hiện tiêu đề, 🗑 gỡ khỏi trang (↩ để thêm lại); kéo thanh tiêu đề để đổi vị trí. Bấm "Lưu" để giữ vị trí và trạng thái.')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k119`, "div", parentElement,
                                __sc17,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k1191`, "div", parentElement,
                                    __sc18,
                                    (parentElement: any) => [
                                    this.html(`scontent-1r2k11911`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Bố trí trang')
                                    ]),
                                    this.html(`scontent-1r2k11912`, "button", parentElement,
                                        __sc19,
                                        (parentElement: any) => [
                                        this.text('✕')
                                        ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k1192`, "div", parentElement,
                                    __sc20,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11921`, "div", parentElement,
                                        __sc21,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-1r2k11921l1`, "foreach", parentReactive, parentElement, ["layoutPresets"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(layoutPresets, (p: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-1r2k11921l11-${p['key']}`, "label", parentElement, {}, (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-1r2k11921l111-${p['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.html(`scontent-1r2k11921l1111-${p['key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "y360-preset" }, "value": { type: 'binding', value: p['key'], factory: () => p['key'], stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => blog['layout_preset'] === p['key'], stateKeys: ["blog"] } } }),
                                                        this.text(' '),
                                                        this.output(`scontent-1r2k11921l111o1-${p['key']}`, parentElement, true, [], (parentElement: any) => p['label'])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-1r2k11921l112-${p['key']}`, "span", parentElement,
                                                        { classes: [{ type: 'static', value: "y360-thumb" }, { type: 'dynamic', factory: () => `y360-thumb-${p['key']}`, stateKeys: [] }], attrs: { "aria-hidden": { type: 'static', value: "true" } } },
                                                        (parentElement: any) => [
                                                        this.html(`scontent-1r2k11921l1121-${p['key']}`, "i", parentElement, {}),
                                                        this.html(`scontent-1r2k11921l1122-${p['key']}`, "i", parentElement, {}),
                                                        this.html(`scontent-1r2k11921l1123-${p['key']}`, "i", parentElement, {})
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                ]),
                                                this.text('\n')
                                            ], (p: any) => p['key'], true, "block-content-div-1-rc-if-2-case_1-div-1-div-9-div-2-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k1193`, "div", parentElement,
                                    __sc22,
                                    (parentElement: any) => [
                                    this.html(`scontent-1r2k11931`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Chọn xong, bấm "Lưu bố cục" trên thanh công cụ.')
                                    ]),
                                    this.html(`scontent-1r2k11932`, "button", parentElement,
                                        __sc23,
                                        (parentElement: any) => [
                                        this.text('Đóng')
                                        ])
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k11e10_`, "div", parentElement,
                                __sc24,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k11e10_1`, "div", parentElement,
                                    __sc18,
                                    (parentElement: any) => [
                                    this.html(`scontent-1r2k11e10_11`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Chọn theme cho blog')
                                    ]),
                                    this.html(`scontent-1r2k11e10_12`, "button", parentElement,
                                        __sc25,
                                        (parentElement: any) => [
                                        this.text('✕')
                                        ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k11e10_2`, "div", parentElement,
                                    __sc20,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e10_21`, "div", parentElement,
                                        __sc26,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e10_211`, "button", parentElement,
                                            __sc27,
                                            (parentElement: any) => [
                                            this.html(`scontent-1r2k11e10_2111`, "b", parentElement,
                                                __sc28,
                                                (parentElement: any) => [
                                                this.text('🖼️')
                                                ]),
                                            this.html(`scontent-1r2k11e10_2112`, "strong", parentElement, {}, (parentElement: any) => [
                                                this.text('Chọn theme có sẵn')
                                            ]),
                                            this.html(`scontent-1r2k11e10_2113`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Chọn một mẫu trong bộ sưu tập. Người mới nên dùng cách này.')
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e10_212`, "button", parentElement,
                                            __sc29,
                                            (parentElement: any) => [
                                            this.html(`scontent-1r2k11e10_2121`, "b", parentElement,
                                                __sc28,
                                                (parentElement: any) => [
                                                this.text('🛠️')
                                                ]),
                                            this.html(`scontent-1r2k11e10_2122`, "strong", parentElement, {}, (parentElement: any) => [
                                                this.text('Chế độ tự chỉnh sửa')
                                            ]),
                                            this.html(`scontent-1r2k11e10_2123`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Tự chọn màu từng phần và viết CSS riêng.')
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k11e10_3`, "div", parentElement,
                                    __sc22,
                                    (parentElement: any) => [
                                    this.html(`scontent-1r2k11e10_31`, "button", parentElement,
                                        __sc30,
                                        (parentElement: any) => [
                                        this.text('Hủy')
                                        ])
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-1r2k11e11_`, "div", parentElement,
                                __sc31,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k11e11_1`, "div", parentElement,
                                    __sc18,
                                    (parentElement: any) => [
                                    this.html(`scontent-1r2k11e11_11`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Chọn theme có sẵn')
                                    ]),
                                    this.html(`scontent-1r2k11e11_12`, "button", parentElement,
                                        __sc32,
                                        (parentElement: any) => [
                                        this.text('✕')
                                        ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k11e11_2`, "form", parentElement,
                                    __sc33,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e11_21`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e11_22`, "input", parentElement, __sc34),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e11_23`, "input", parentElement, __sc35),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e11_24`, "input", parentElement, __sc36),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e11_25`, "div", parentElement,
                                        __sc20,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e11_251`, "div", parentElement,
                                            __sc37,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-1r2k11e11_251l1`, "foreach", parentReactive, parentElement, ["themeEditor"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(themeEditor['themes'] ?? [], (t: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-1r2k11e11_251l11-${t['key']}`, "label", parentElement, {}, (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-1r2k11e11_251l111-${t['key']}`, "i", parentElement,
                                                            { attrs: { "aria-hidden": { type: 'static', value: "true" }, "style": { type: 'binding', value: `background:${t['bg']}`, factory: () => `background:${t['bg']}`, stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.html(`scontent-1r2k11e11_251l1111-${t['key']}`, "u", parentElement, { attrs: { "style": { type: 'binding', value: `background:${t['head']}`, factory: () => `background:${t['head']}`, stateKeys: [] } } }),
                                                            this.html(`scontent-1r2k11e11_251l1112-${t['key']}`, "u", parentElement, { attrs: { "style": { type: 'binding', value: `background:${t['link']}`, factory: () => `background:${t['link']}`, stateKeys: [] } } })
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-1r2k11e11_251l112-${t['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                            this.html(`scontent-1r2k11e11_251l1121-${t['key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "base_preset_id" }, "required": { type: 'static', value: true }, "value": { type: 'binding', value: t['key'], factory: () => t['key'], stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => t['current'], stateKeys: [] }, "disabled": { type: 'binding', factory: () => t['locked'], stateKeys: [] } } }),
                                                            this.text(' '),
                                                            this.output(`scontent-1r2k11e11_251l112o1-${t['key']}`, parentElement, true, [], (parentElement: any) => t['label'])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                    ]),
                                                    this.text('\n')
                                                ], (t: any) => t['key'], true, "block-content-div-1-rc-if-2-case_1-div-1-div-11-form-2-div-5-div-1-foreach-1", 1, [])
                                            }),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e11_252`, "p", parentElement, {}, (parentElement: any) => [
                                            this.text('CSS tự tạo (nếu có) vẫn được giữ và có thể đè lên mẫu; xóa nó ở "Chế độ tự chỉnh sửa". '),
                                            this.html(`scontent-1r2k11e11_2521`, "a", parentElement,
                                                __sc38,
                                                (parentElement: any) => [
                                                this.text('Xem thử trong Kho giao diện')
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e11_26`, "div", parentElement,
                                        __sc22,
                                        (parentElement: any) => [
                                        this.html(`scontent-1r2k11e11_261`, "button", parentElement,
                                            __sc39,
                                            (parentElement: any) => [
                                            this.text('Trước')
                                            ]),
                                        this.html(`scontent-1r2k11e11_262`, "button", parentElement,
                                            __sc40,
                                            (parentElement: any) => [
                                            this.text('Xong')
                                            ]),
                                        this.html(`scontent-1r2k11e11_263`, "button", parentElement,
                                            __sc41,
                                            (parentElement: any) => [
                                            this.text('Hủy')
                                            ])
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
                            this.html(`scontent-1r2k11e12_`, "div", parentElement,
                                __sc42,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k11e12_1`, "div", parentElement,
                                    __sc18,
                                    (parentElement: any) => [
                                    this.html(`scontent-1r2k11e12_11`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Tự chỉnh giao diện')
                                    ]),
                                    this.html(`scontent-1r2k11e12_12`, "button", parentElement,
                                        __sc43,
                                        (parentElement: any) => [
                                        this.text('✕')
                                        ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k11e12_2`, "form", parentElement,
                                    __sc33,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e12_21`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e12_22`, "input", parentElement, __sc34),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e12_23`, "input", parentElement, __sc35),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e12_24`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "base_preset_id" }, "value": { type: 'binding', value: themeEditor['current'] ?? 'classic', factory: () => themeEditor['current'] ?? 'classic', stateKeys: ["themeEditor"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e12_25`, "input", parentElement, __sc44),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e12_26`, "div", parentElement,
                                        __sc20,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e12_261`, "p", parentElement, {}, (parentElement: any) => [
                                            this.text('Bạn chỉnh màu từng phần, hoặc giữ nguyên.')
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e12_262`, "div", parentElement,
                                            __sc45,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-1r2k11e12_262l1`, "foreach", parentReactive, parentElement, ["themeEditor"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(themeEditor['colors'] ?? [], (c: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-1r2k11e12_262l11-${c['name']}`, "label", parentElement, {}, (parentElement: any) => [
                                                        this.html(`scontent-1r2k11e12_262l111-${c['name']}`, "span", parentElement, {}, (parentElement: any) => [
                                                            this.output(`scontent-1r2k11e12_262l111o1-${c['name']}`, parentElement, true, [], (parentElement: any) => c['label'])
                                                        ]),
                                                        this.html(`scontent-1r2k11e12_262l112-${c['name']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "color" }, "name": { type: 'binding', value: c['name'], factory: () => c['name'], stateKeys: [] }, "value": { type: 'binding', value: c['value'], factory: () => c['value'], stateKeys: [] } } })
                                                    ]),
                                                    this.text('\n')
                                                ], (c: any) => c['name'], true, "block-content-div-1-rc-if-2-case_1-div-1-div-12-form-2-div-6-div-2-foreach-1", 1, [])
                                            }),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e12_263`, "label", parentElement,
                                            __sc46,
                                            (parentElement: any) => [
                                            this.text('CSS tự tạo')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e12_264`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "id": { type: 'static', value: "y360-dlg-css" }, "name": { type: 'static', value: "raw_custom_css" }, "rows": { type: 'static', value: "6" }, "maxlength": { type: 'static', value: "40000" } }, content: { factory: () => String(themeEditor['css'] ?? ''), stateKeys: ["themeEditor"] } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e12_265`, "p", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-1r2k11e12_2651`, "a", parentElement,
                                                __sc47,
                                                (parentElement: any) => [
                                                this.text('Hướng dẫn viết CSS')
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e12_27`, "div", parentElement,
                                        __sc22,
                                        (parentElement: any) => [
                                        this.html(`scontent-1r2k11e12_271`, "button", parentElement,
                                            __sc48,
                                            (parentElement: any) => [
                                            this.text('Xem trước CSS')
                                            ]),
                                        this.html(`scontent-1r2k11e12_272`, "button", parentElement,
                                            __sc39,
                                            (parentElement: any) => [
                                            this.text('Trước')
                                            ]),
                                        this.html(`scontent-1r2k11e12_273`, "button", parentElement,
                                            __sc40,
                                            (parentElement: any) => [
                                            this.text('Xong')
                                            ]),
                                        this.html(`scontent-1r2k11e12_274`, "button", parentElement,
                                            __sc49,
                                            (parentElement: any) => [
                                            this.text('Hủy')
                                            ])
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
                            this.html(`scontent-1r2k11e13_`, "div", parentElement,
                                __sc50,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k11e13_1`, "div", parentElement,
                                    __sc18,
                                    (parentElement: any) => [
                                    this.html(`scontent-1r2k11e13_11`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Thêm module')
                                    ]),
                                    this.html(`scontent-1r2k11e13_12`, "button", parentElement,
                                        __sc51,
                                        (parentElement: any) => [
                                        this.text('✕')
                                        ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-1r2k11e13_2`, "form", parentElement,
                                    __sc52,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e13_21`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e13_22`, "input", parentElement, __sc35),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e13_23`, "div", parentElement,
                                        __sc20,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e13_231`, "input", parentElement, __sc53),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e13_232`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "name": { type: 'static', value: "content_text" }, "rows": { type: 'static', value: "3" }, "maxlength": { type: 'static', value: "10000" }, "placeholder": { type: 'static', value: "Nội dung" }, "aria-label": { type: 'static', value: "Nội dung module" } }, content: { factory: () => '', stateKeys: [] } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e13_233`, "p", parentElement, {}, (parentElement: any) => [
                                            this.text('Chọn chỗ muốn đặt module:')
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1r2k11e13_234`, "div", parentElement,
                                            __sc54,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1r2k11e13_2341`, "label", parentElement,
                                                __sc55,
                                                (parentElement: any) => [
                                                this.html(`scontent-1r2k11e13_23411`, "input", parentElement, __sc56),
                                                this.text(' Đầu trang')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1r2k11e13_2342`, "label", parentElement, {}, (parentElement: any) => [
                                                this.html(`scontent-1r2k11e13_23421`, "input", parentElement, __sc57),
                                                this.text(' Cột trái')
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1r2k11e13_2343`, "label", parentElement, {}, (parentElement: any) => [
                                                this.html(`scontent-1r2k11e13_23431`, "input", parentElement, __sc58),
                                                this.text(' Cột giữa')
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1r2k11e13_2344`, "label", parentElement, {}, (parentElement: any) => [
                                                this.html(`scontent-1r2k11e13_23441`, "input", parentElement, __sc59),
                                                this.text(' Cột phải')
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1r2k11e13_2345`, "label", parentElement,
                                                __sc60,
                                                (parentElement: any) => [
                                                this.html(`scontent-1r2k11e13_23451`, "input", parentElement, __sc61),
                                                this.text(' Cuối trang')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1r2k11e13_24`, "div", parentElement,
                                        __sc22,
                                        (parentElement: any) => [
                                        this.html(`scontent-1r2k11e13_241`, "button", parentElement,
                                            __sc40,
                                            (parentElement: any) => [
                                            this.text('Đồng ý')
                                            ]),
                                        this.html(`scontent-1r2k11e13_242`, "button", parentElement,
                                            __sc62,
                                            (parentElement: any) => [
                                            this.text('Hủy')
                                            ])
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
                        this.text('\n')
                        );
                    }
                    return reactiveContents;
                }),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "div", parentElement,
                    __sc63,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-11r1`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (owner['header_image_url'] !== '') {
                            reactiveContents.push(
                            this.html(`scontent-11r1k11`, "img", parentElement, { classes: [{ type: 'static', value: "y360-profile-cover-img" }], attrs: { "fetchpriority": { type: 'static', value: "high" }, "src": { type: 'binding', value: owner['header_image_url'], factory: () => owner['header_image_url'], stateKeys: ["owner"] }, "alt": { type: 'binding', value: blogSettings['blog_title'], factory: () => blogSettings['blog_title'], stateKeys: ["blogSettings"] }, "width": { type: 'binding', value: blog['banner_width'], factory: () => blog['banner_width'], stateKeys: ["blog"] }, "height": { type: 'binding', value: blog['banner_height'], factory: () => blog['banner_height'], stateKeys: ["blog"] } } }),
                            this.text('\n')
                            );
                        }
                        return reactiveContents;
                    }),
                    this.text('                '),
                    this.html(`scontent-111`, "div", parentElement,
                        __sc64,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1111`, "div", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-11111`, "h1", parentElement,
                                __sc65,
                                (parentElement: any) => [
                                this.output(`scontent-11111o1`, parentElement, true, ["blogSettings"], (parentElement: any) => blogSettings['blog_title'])
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1111r1`, "if", parentReactive, parentElement, ["blogSettings"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (blogSettings['blog_description'] !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1111r1k11`, "p", parentElement,
                                        __sc66,
                                        (parentElement: any) => [
                                        this.output(`scontent-1111r1k11o1`, parentElement, true, ["blogSettings"], (parentElement: any) => blogSettings['blog_description'])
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
                        this.html(`scontent-1112`, "div", parentElement,
                            __sc67,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1112r1`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (isOwner) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r1k11`, "button", parentElement,
                                        __sc68,
                                        (parentElement: any) => [
                                        this.text('⚙ '),
                                        this.text(String(App.Helper.trans('y360.portal.edit_layout') ?? ''))
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1112r2`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (isOwner) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r2k11`, "a", parentElement,
                                        __sc69,
                                        (parentElement: any) => [
                                        this.text('✍️ '),
                                        this.text(String(App.Helper.trans('y360.nav.write') ?? ''))
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1112r3`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (isOwner) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r3k11`, "a", parentElement,
                                        __sc70,
                                        (parentElement: any) => [
                                        this.text('🎨 Blog Studio')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1112r4`, "if", parentReactive, parentElement, ["authUser", "isFavorite", "isOwner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (!isOwner && App.Helper.count(authUser) > 0 && !isFavorite) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r4k11`, "form", parentElement,
                                        { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "display:inline;" }, "action": { type: 'binding', value: `/${blog['slug']}/yeu-thich`, factory: () => `/${blog['slug']}/yeu-thich`, stateKeys: ["blog"] } } },
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112r4k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112r4k112`, "button", parentElement,
                                            __sc13,
                                            (parentElement: any) => [
                                            this.text('☆ '),
                                            this.text(String(App.Helper.trans('y360.portal.add_favorite') ?? ''))
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('                        '),
                            this.reactive(`scontent-1112r5`, "if", parentReactive, parentElement, ["authUser", "isFavorite", "isOwner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (!isOwner && App.Helper.count(authUser) > 0 && isFavorite) {
                                    reactiveContents.push(
                                    this.html(`scontent-1112r5k11`, "form", parentElement,
                                        { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "display:inline;" }, "action": { type: 'binding', value: `/${blog['slug']}/yeu-thich`, factory: () => `/${blog['slug']}/yeu-thich`, stateKeys: ["blog"] } } },
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112r5k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112r5k112`, "input", parentElement, __sc71),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112r5k113`, "button", parentElement,
                                            __sc13,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.portal.remove_favorite') ?? ''))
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
                    this.text('                '),
                    this.html(`scontent-112`, "nav", parentElement,
                        __sc72,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1121`, "a", parentElement,
                            { classes: [{ type: 'static', value: "is-active" }], attrs: { "href": { type: 'binding', value: blog['home_url'], factory: () => blog['home_url'], stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text(String(App.Helper.trans('y360.portal.nav_home') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1122`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: blog['entries_url'], factory: () => blog['entries_url'], stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text(String(App.Helper.trans('y360.portal.nav_entries') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1123`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: `${blog['home_url']}/album`, factory: () => `${blog['home_url']}/album`, stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text('Album ảnh')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1124`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: blog['guestbook_url'], factory: () => blog['guestbook_url'], stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text(String(App.Helper.trans('y360.portal.nav_guestbook') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1125`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: blog['profile_url'], factory: () => blog['profile_url'], stateKeys: ["blog"] } } },
                            (parentElement: any) => [
                            this.text(String(App.Helper.trans('y360.portal.nav_profile') ?? ''))
                            ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "div", parentElement,
                    __sc73,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-12l1`, "foreach", parentReactive, parentElement, ["zones"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(zones['top'], (mod: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-12l11-${mod['module_key']}`, "div", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.include(`scontent-12l11c1-${mod['module_key']}`, __base__+'components.portal-module', parentElement, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"], (parentElement: any) => ({"mod": mod, "blog": blog, "owner": owner, "blogSettings": blogSettings, "latestBlast": latestBlast, "posts": posts, "friends": friends, "visitors": visitors, "lists": lists, "tags": tags, "folders": folders, "calendar": calendar, "recentComments": recentComments, "guestbookEntries": guestbookEntries, "favoriteBlogs": favoriteBlogs, "photos": photos, "moodStrip": moodStrip, "isFavorite": isFavorite, "relationship": relationship, "audioConfig": audioConfig, "isOwner": isOwner, "ownerOnline": ownerOnline, "csrfToken": csrfToken})),
                                this.text('                ')
                            ]),
                            this.text('\n')
                        ], (mod: any) => mod['module_key'], true, "block-content-div-1-div-2-foreach-1", 1, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"])
                    }),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-13`, "div", parentElement,
                    __sc74,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-131`, "div", parentElement,
                        __sc75,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-131l1`, "foreach", parentReactive, parentElement, ["zones"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(zones['col_left'], (mod: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-131l11-${mod['module_key']}`, "div", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.include(`scontent-131l11c1-${mod['module_key']}`, __base__+'components.portal-module', parentElement, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"], (parentElement: any) => ({"mod": mod, "blog": blog, "owner": owner, "blogSettings": blogSettings, "latestBlast": latestBlast, "posts": posts, "friends": friends, "visitors": visitors, "lists": lists, "tags": tags, "folders": folders, "calendar": calendar, "recentComments": recentComments, "guestbookEntries": guestbookEntries, "favoriteBlogs": favoriteBlogs, "photos": photos, "moodStrip": moodStrip, "isFavorite": isFavorite, "relationship": relationship, "audioConfig": audioConfig, "isOwner": isOwner, "ownerOnline": ownerOnline, "csrfToken": csrfToken})),
                                    this.text('                    ')
                                ]),
                                this.text('\n')
                            ], (mod: any) => mod['module_key'], true, "block-content-div-1-div-3-div-1-foreach-1", 1, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"])
                        }),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-132`, "div", parentElement,
                        __sc76,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-132l1`, "foreach", parentReactive, parentElement, ["zones"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(zones['col_main'], (mod: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-132l11-${mod['module_key']}`, "div", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.include(`scontent-132l11c1-${mod['module_key']}`, __base__+'components.portal-module', parentElement, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"], (parentElement: any) => ({"mod": mod, "blog": blog, "owner": owner, "blogSettings": blogSettings, "latestBlast": latestBlast, "posts": posts, "friends": friends, "visitors": visitors, "lists": lists, "tags": tags, "folders": folders, "calendar": calendar, "recentComments": recentComments, "guestbookEntries": guestbookEntries, "favoriteBlogs": favoriteBlogs, "photos": photos, "moodStrip": moodStrip, "isFavorite": isFavorite, "relationship": relationship, "audioConfig": audioConfig, "isOwner": isOwner, "ownerOnline": ownerOnline, "csrfToken": csrfToken})),
                                    this.text('                    ')
                                ]),
                                this.text('\n')
                            ], (mod: any) => mod['module_key'], true, "block-content-div-1-div-3-div-2-foreach-1", 1, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"])
                        }),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-133`, "div", parentElement,
                        __sc77,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-133l1`, "foreach", parentReactive, parentElement, ["zones"], (parentReactive: any, parentElement: any) => {
                            return this.__foreach(zones['col_right'], (mod: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                this.html(`scontent-133l11-${mod['module_key']}`, "div", parentElement, {}, (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.include(`scontent-133l11c1-${mod['module_key']}`, __base__+'components.portal-module', parentElement, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"], (parentElement: any) => ({"mod": mod, "blog": blog, "owner": owner, "blogSettings": blogSettings, "latestBlast": latestBlast, "posts": posts, "friends": friends, "visitors": visitors, "lists": lists, "tags": tags, "folders": folders, "calendar": calendar, "recentComments": recentComments, "guestbookEntries": guestbookEntries, "favoriteBlogs": favoriteBlogs, "photos": photos, "moodStrip": moodStrip, "isFavorite": isFavorite, "relationship": relationship, "audioConfig": audioConfig, "isOwner": isOwner, "ownerOnline": ownerOnline, "csrfToken": csrfToken})),
                                    this.text('                    ')
                                ]),
                                this.text('\n')
                            ], (mod: any) => mod['module_key'], true, "block-content-div-1-div-3-div-3-foreach-1", 1, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"])
                        }),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-14`, "div", parentElement,
                    __sc78,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-14l1`, "foreach", parentReactive, parentElement, ["zones"], (parentReactive: any, parentElement: any) => {
                        return this.__foreach(zones['bottom'], (mod: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                            this.html(`scontent-14l11-${mod['module_key']}`, "div", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.include(`scontent-14l11c1-${mod['module_key']}`, __base__+'components.portal-module', parentElement, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"], (parentElement: any) => ({"mod": mod, "blog": blog, "owner": owner, "blogSettings": blogSettings, "latestBlast": latestBlast, "posts": posts, "friends": friends, "visitors": visitors, "lists": lists, "tags": tags, "folders": folders, "calendar": calendar, "recentComments": recentComments, "guestbookEntries": guestbookEntries, "favoriteBlogs": favoriteBlogs, "photos": photos, "moodStrip": moodStrip, "isFavorite": isFavorite, "relationship": relationship, "audioConfig": audioConfig, "isOwner": isOwner, "ownerOnline": ownerOnline, "csrfToken": csrfToken})),
                                this.text('                ')
                            ]),
                            this.text('\n')
                        ], (mod: any) => mod['module_key'], true, "block-content-div-1-div-4-foreach-1", 1, ["audioConfig", "blog", "blogSettings", "calendar", "csrfToken", "favoriteBlogs", "folders", "friends", "guestbookEntries", "isFavorite", "isOwner", "latestBlast", "lists", "moodStrip", "owner", "ownerOnline", "photos", "posts", "recentComments", "relationship", "tags", "visitors"])
                    }),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-15`, "div", parentElement,
                    __sc79,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-151`, "span", parentElement, {}, (parentElement: any) => [
                        this.output(`scontent-151o1`, parentElement, true, ["blogSettings"], (parentElement: any) => blogSettings['blog_title']),
                        this.text(' · Blog trên 360° Plus')
                    ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-152`, "form", parentElement,
                        { attrs: { "method": { type: 'static', value: "post" }, "style": { type: 'static', value: "display:inline-flex;gap:6px;align-items:center;" }, "action": { type: 'binding', value: `/${blog['slug']}/bao-cao`, factory: () => `/${blog['slug']}/bao-cao`, stateKeys: ["blog"] } } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1521`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1522`, "input", parentElement, __sc80),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1523`, "button", parentElement,
                            __sc81,
                            (parentElement: any) => [
                            this.text('⚑ '),
                            this.text(String(App.Helper.trans('y360.portal.report_blog') ?? ''))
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
            this.text('    ')
            ]);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "blogCssUrl": blog['css_url']});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;