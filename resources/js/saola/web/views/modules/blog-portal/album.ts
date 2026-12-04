import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.blog-portal.album';
const __VIEW_NAMESPACE__ = 'web.modules.blog-portal.';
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
    formErrors?: string[];
    pageContext?: string;
    blog?: Record<string, any>;
    owner?: Record<string, any>;
    blogSettings?: Record<string, any>;
    audioConfig?: Record<string, any>;
    photos?: Record<string, any>[];
    albums?: Record<string, any>[];
    activeAlbum?: string;
    albumNames?: string[];
    isOwner?: boolean;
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], pageContext = 'album', blog = {}, owner = {}, blogSettings = {}, audioConfig = {}, photos = [], albums = [], activeAlbum = '', albumNames = [], isOwner = false}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; pageContext?: string; blog?: Record<string, any>; owner?: Record<string, any>; blogSettings?: Record<string, any>; audioConfig?: Record<string, any>; photos?: Record<string, any>[]; albums?: Record<string, any>[]; activeAlbum?: string; albumNames?: string[]; isOwner?: boolean } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('pageContext', pageContext);
        __STATE__.__.register('blog', blog);
        __STATE__.__.register('owner', owner);
        __STATE__.__.register('blogSettings', blogSettings);
        __STATE__.__.register('audioConfig', audioConfig);
        __STATE__.__.register('photos', photos);
        __STATE__.__.register('albums', albums);
        __STATE__.__.register('activeAlbum', activeAlbum);
        __STATE__.__.register('albumNames', albumNames);
        __STATE__.__.register('isOwner', isOwner);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.pageContext = (__next: any) => { pageContext = __next; updateStateByKey('pageContext', __next); };
        __UPDATE_DATA_TRAIT__.blog = (__next: any) => { blog = __next; updateStateByKey('blog', __next); };
        __UPDATE_DATA_TRAIT__.owner = (__next: any) => { owner = __next; updateStateByKey('owner', __next); };
        __UPDATE_DATA_TRAIT__.blogSettings = (__next: any) => { blogSettings = __next; updateStateByKey('blogSettings', __next); };
        __UPDATE_DATA_TRAIT__.audioConfig = (__next: any) => { audioConfig = __next; updateStateByKey('audioConfig', __next); };
        __UPDATE_DATA_TRAIT__.photos = (__next: any) => { photos = __next; updateStateByKey('photos', __next); };
        __UPDATE_DATA_TRAIT__.albums = (__next: any) => { albums = __next; updateStateByKey('albums', __next); };
        __UPDATE_DATA_TRAIT__.activeAlbum = (__next: any) => { activeAlbum = __next; updateStateByKey('activeAlbum', __next); };
        __UPDATE_DATA_TRAIT__.albumNames = (__next: any) => { albumNames = __next; updateStateByKey('albumNames', __next); };
        __UPDATE_DATA_TRAIT__.isOwner = (__next: any) => { isOwner = __next; updateStateByKey('isOwner', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "pageContext", "blog", "owner", "blogSettings", "audioConfig", "photos", "albums", "activeAlbum", "albumNames", "isOwner"];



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
            const __sc1 = { classes: [{ type: 'static', value: "y360-blog-banner" }], attrs: { "id": { type: 'static', value: "yblogtitle" } } };
            const __sc2 = { classes: [{ type: 'static', value: "y360-blog-banner-bar" }, { type: 'static', value: "mbd" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-blog-banner-title" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-blog-banner-desc" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-blog-subnav" }], attrs: { "aria-label": { type: 'static', value: "Điều hướng trong Blog" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "ycntmod" }], attrs: { "id": { type: 'static', value: "album_box" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-box-head" }, { type: 'static', value: "rctop" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "mbd" }, { type: 'static', value: "bd" }] };
            const __sc9 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc10 = { classes: [{ type: 'static', value: "platform-protected-island" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/album" }, "enctype": { type: 'static', value: "multipart/form-data" }, "style": { type: 'static', value: "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;" } } };
            const __sc11 = { attrs: { "type": { type: 'static', value: "file" }, "name": { type: 'static', value: "photos[]" }, "accept": { type: 'static', value: "image/png,image/jpeg,image/gif,image/webp" }, "multiple": { type: 'static', value: true }, "required": { type: 'static', value: true }, "aria-label": { type: 'static', value: "Chọn ảnh (tối đa 10 ảnh, mỗi ảnh 5 MB, GIF 2 MB)" } } };
            const __sc12 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "style": { type: 'static', value: "max-width:200px;" }, "name": { type: 'static', value: "album" }, "maxlength": { type: 'static', value: "80" }, "placeholder": { type: 'static', value: "Tên album" }, "aria-label": { type: 'static', value: "Tên album" }, "list": { type: 'static', value: "y360-album-names" } } };
            const __sc13 = { attrs: { "id": { type: 'static', value: "y360-album-names" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "style": { type: 'static', value: "max-width:240px;" }, "name": { type: 'static', value: "caption" }, "maxlength": { type: 'static', value: "200" }, "placeholder": { type: 'static', value: "Chú thích" }, "aria-label": { type: 'static', value: "Chú thích" } } };
            const __sc15 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc16 = { attrs: { "href": { type: 'static', value: "/cai-dat-blog/quan-ly-album" } } };
            const __sc17 = { attrs: { "style": { type: 'static', value: "display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;" } } };
            const __sc18 = { classes: [{ type: 'static', value: "y360-album-access" }, { type: 'static', value: "platform-protected-island" }] };
            const __sc19 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat-blog/album-quyen" } } };
            const __sc20 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc21 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc22 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);" } } };
            const __sc23 = { classes: [{ type: 'static', value: "y360-photo-grid" }] };
            const __sc24 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc25 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => 'Album ảnh — ' + blogSettings['blog_title']);
            this.section('meta:description', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['blog_description'] !== '' ? blogSettings['blog_description'] : __site['seo']['meta_description']);
            this.section('meta:og:image', { type: 'reactive', contentType: 'text', stateKeys: ["blogSettings"] }, () => blogSettings['header_image_url'] !== '' ? blogSettings['header_image_url'] : __site['seo']['og_image_url']);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                { classes: [{ type: 'static', value: "y360-blog-canvas" }, { type: 'dynamic', factory: () => `y360-font-${blogSettings['blog_font']}`, stateKeys: ["blogSettings"] }, { type: 'dynamic', factory: () => `y360-pattern-${blogSettings['blog_bg_pattern']}`, stateKeys: ["blogSettings"] }], attrs: { "id": { type: 'static', value: "blog-canvas" }, "data-blog-id": { type: 'binding', value: blog['id'], factory: () => blog['id'], stateKeys: ["blog"] }, "data-blog-slug": { type: 'binding', value: blog['slug'], factory: () => blog['slug'], stateKeys: ["blog"] }, "data-blog-title": { type: 'binding', value: blogSettings['blog_title'], factory: () => blogSettings['blog_title'], stateKeys: ["blogSettings"] }, "data-page-context": { type: 'binding', value: pageContext, factory: () => pageContext, stateKeys: ["pageContext"] }, "data-theme-css-url": { type: 'binding', value: blog['css_url'], factory: () => blog['css_url'], stateKeys: ["blog"] }, "data-audio-config": { type: 'binding', value: App.Helper.json_encode(audioConfig), factory: () => App.Helper.json_encode(audioConfig), stateKeys: ["audioConfig"] } } },
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "div", parentElement,
                    __sc1,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-111`, "div", parentElement,
                        __sc2,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1111`, "div", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-11111`, "h1", parentElement,
                                __sc3,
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
                                        __sc4,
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
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-112`, "nav", parentElement,
                        __sc5,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1121`, "a", parentElement,
                            { attrs: { "href": { type: 'binding', value: blog['home_url'], factory: () => blog['home_url'], stateKeys: ["blog"] } } },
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
                            { classes: [{ type: 'static', value: "is-active" }], attrs: { "href": { type: 'binding', value: `${blog['home_url']}/album`, factory: () => `${blog['home_url']}/album`, stateKeys: ["blog"] } } },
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
                this.html(`scontent-12`, "section", parentElement,
                    __sc6,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-121`, "div", parentElement,
                        __sc7,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1211`, "span", parentElement, {}, (parentElement: any) => [
                            this.text('Album ảnh ('),
                            this.output(`scontent-1211o1`, parentElement, true, ["photos"], (parentElement: any) => App.Helper.count(photos)),
                            this.text(') '),
                            this.text('\n'),
                            this.reactive(`scontent-1211r1`, "if", parentReactive, parentElement, ["activeAlbum"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (activeAlbum !== '') {
                                    reactiveContents.push(
                                    this.html(`scontent-1211r1k11`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('· '),
                                        this.output(`scontent-1211r1k11o1`, parentElement, true, ["activeAlbum"], (parentElement: any) => activeAlbum)
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            })
                        ]),
                        this.text('\n'),
                        this.text('                ')
                        ]),
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-122`, "div", parentElement,
                        __sc8,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(formErrors) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r1k11`, "div", parentElement,
                                    __sc9,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-122r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-122r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-122r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                            ]),
                                            this.text('\n')
                                        ], undefined, true, "block-content-div-1-section-2-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r2`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (isOwner) {
                                reactiveContents.push(
                                this.html(`scontent-122r2k11`, "form", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k112`, "input", parentElement, __sc11),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k113`, "input", parentElement, __sc12),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k114`, "datalist", parentElement,
                                        __sc13,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-122r2k114l1`, "foreach", parentReactive, parentElement, ["albumNames"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(albumNames, (albumName: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-122r2k114l11-${__loopIdentity}`, "option", parentElement, { attrs: { "value": { type: 'binding', value: albumName, factory: () => albumName, stateKeys: [] } } }),
                                                this.text('\n')
                                            ], undefined, true, "block-content-div-1-section-2-div-2-rc-if-2-case_1-form-1-datalist-4-foreach-1", 1, [])
                                        }),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k115`, "input", parentElement, __sc14),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k116`, "button", parentElement,
                                        __sc15,
                                        (parentElement: any) => [
                                        this.text('Tải lên')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r2k117`, "a", parentElement,
                                        __sc16,
                                        (parentElement: any) => [
                                        this.text('Quản lý album')
                                        ]),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r3`, "if", parentReactive, parentElement, ["albums"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(albums) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r3k11`, "div", parentElement,
                                    __sc17,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r3k111`, "a", parentElement,
                                        { classes: [{ type: 'static', value: "y360-badge" }], attrs: { "href": { type: 'binding', value: `${blog['home_url']}/album`, factory: () => `${blog['home_url']}/album`, stateKeys: ["blog"] } } },
                                        (parentElement: any) => [
                                        this.text('Tất cả')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-122r3k11l1`, "foreach", parentReactive, parentElement, ["albums"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(albums, (al: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-122r3k11l11-${al['url']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-badge" }], attrs: { "href": { type: 'binding', value: al['url'], factory: () => al['url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('📁 '),
                                                this.output(`scontent-122r3k11l11o1-${al['url']}`, parentElement, true, [], (parentElement: any) => al['name'])
                                                ]),
                                            this.text('\n')
                                        ], (al: any) => al['url'], true, "block-content-div-1-section-2-div-2-rc-if-3-case_1-div-1-foreach-1", 1, [])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r4`, "if", parentReactive, parentElement, ["albums", "isOwner"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (isOwner && App.Helper.count(albums) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r4k11`, "details", parentElement,
                                    __sc18,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-122r4k111`, "summary", parentElement, {}, (parentElement: any) => [
                                        this.text('Quyền xem từng album')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-122r4k11l1`, "foreach", parentReactive, parentElement, ["albums"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(albums, (al: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-122r4k11l11-${al['url']}`, "form", parentElement,
                                                __sc19,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-122r4k11l111-${al['url']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-122r4k11l112-${al['url']}`, "input", parentElement, __sc20),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-122r4k11l113-${al['url']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "album" }, "value": { type: 'binding', value: al['name'], factory: () => al['name'], stateKeys: [] } } }),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-122r4k11l114-${al['url']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-122r4k11l114o1-${al['url']}`, parentElement, true, [], (parentElement: any) => al['name'])
                                                ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-122r4k11l115-${al['url']}`, "select", parentElement,
                                                    { classes: [{ type: 'static', value: "y360-select" }], attrs: { "name": { type: 'static', value: "visibility" }, "aria-label": { type: 'binding', value: `Quyền xem album ${al['name']}`, factory: () => `Quyền xem album ${al['name']}`, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-122r4k11l1151-${al['url']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "public" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'public', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-122r4k11l1151o1-${al['url']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_public'))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-122r4k11l1152-${al['url']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "friends" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'friends', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-122r4k11l1152o1-${al['url']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_friends'))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-122r4k11l1153-${al['url']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "family" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'family', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-122r4k11l1153o1-${al['url']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_family'))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-122r4k11l1154-${al['url']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "close" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'close', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-122r4k11l1154o1-${al['url']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_close'))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-122r4k11l1155-${al['url']}`, "option", parentElement,
                                                        { attrs: { "value": { type: 'static', value: "private" } }, props: { "selected": { type: 'binding', factory: () => al['visibility'] === 'private', stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-122r4k11l1155o1-${al['url']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.visibility_private'))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-122r4k11l116-${al['url']}`, "button", parentElement,
                                                    __sc21,
                                                    (parentElement: any) => [
                                                    this.text('Lưu')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                        ], (al: any) => al['url'], true, "block-content-div-1-section-2-div-2-rc-if-4-case_1-details-1-foreach-1", 1, ["csrfToken"])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-122r5`, "if", parentReactive, parentElement, ["photos"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(photos) === 0) {
                                reactiveContents.push(
                                this.html(`scontent-122r5k11`, "p", parentElement,
                                    __sc22,
                                    (parentElement: any) => [
                                    this.text('Album chưa có ảnh.')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.html(`scontent-1221`, "div", parentElement,
                            __sc23,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.reactive(`scontent-1221l1`, "foreach", parentReactive, parentElement, ["photos"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(photos, (ph: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-1221l11-${ph['id']}`, "figure", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1221l111-${ph['id']}`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: ph['page_url'], factory: () => ph['page_url'], stateKeys: [] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1221l1111-${ph['id']}`, "img", parentElement, { attrs: { "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: ph['url'], factory: () => ph['url'], stateKeys: [] }, "alt": { type: 'binding', value: ph['caption'] !== '' ? ph['caption'] : ph['album'], factory: () => ph['caption'] !== '' ? ph['caption'] : ph['album'], stateKeys: [] }, "width": { type: 'binding', value: ph['width'], factory: () => ph['width'], stateKeys: [] }, "height": { type: 'binding', value: ph['height'], factory: () => ph['height'], stateKeys: [] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1221l112-${ph['id']}`, "figcaption", parentElement, {}, (parentElement: any) => [
                                            this.output(`scontent-1221l112o1-${ph['id']}`, parentElement, true, [], (parentElement: any) => ph['caption'] !== '' ? ph['caption'] : ph['album']),
                                            this.text(' · '),
                                            this.html(`scontent-1221l1121-${ph['id']}`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: ph['page_url'], factory: () => ph['page_url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('Lời bình ('),
                                                this.output(`scontent-1221l1121o1-${ph['id']}`, parentElement, true, [], (parentElement: any) => ph['comment_count']),
                                                this.text(')')
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-1221l11r1-${ph['id']}`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (isOwner) {
                                                reactiveContents.push(
                                                this.html(`scontent-1221l11r1k11-${ph['id']}`, "form", parentElement,
                                                    { classes: [{ type: 'static', value: "platform-protected-island" }], attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/cai-dat-blog/album/${ph['id']}`, factory: () => `/cai-dat-blog/album/${ph['id']}`, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-1221l11r1k111-${ph['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-1221l11r1k112-${ph['id']}`, "input", parentElement, __sc24),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-1221l11r1k113-${ph['id']}`, "button", parentElement,
                                                        __sc25,
                                                        (parentElement: any) => [
                                                        this.text('Xóa')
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
                                ], (ph: any) => ph['id'], true, "block-content-div-1-section-2-div-2-div-1-foreach-1", 1, ["csrfToken", "isOwner"])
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