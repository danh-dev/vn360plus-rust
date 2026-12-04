import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.components.portal-module';
const __VIEW_NAMESPACE__ = 'web.components.';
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
    mod?: Record<string, any>;
    blog?: Record<string, any>;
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
    isFavorite?: boolean;
    favoriteBlogs?: Record<string, any>[];
    relationship?: Record<string, any>;
    audioConfig?: Record<string, any>;
    ownerOnline?: boolean;
    isOwner?: boolean;
    csrfToken?: string;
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
        let {mod = {}, blog = {}, owner = {}, blogSettings = {}, latestBlast = {}, posts = [], friends = [], visitors = [], lists = [], tags = [], folders = [], calendar = {}, recentComments = [], guestbookEntries = [], photos = [], moodStrip = [], isFavorite = false, favoriteBlogs = [], relationship = {}, audioConfig = {}, ownerOnline = false, isOwner = false, csrfToken = ''}: { mod?: Record<string, any>; blog?: Record<string, any>; owner?: Record<string, any>; blogSettings?: Record<string, any>; latestBlast?: Record<string, any>; posts?: Record<string, any>[]; friends?: Record<string, any>[]; visitors?: Record<string, any>[]; lists?: Record<string, any>[]; tags?: Record<string, any>[]; folders?: Record<string, any>[]; calendar?: Record<string, any>; recentComments?: Record<string, any>[]; guestbookEntries?: Record<string, any>[]; photos?: Record<string, any>[]; moodStrip?: Record<string, any>[]; isFavorite?: boolean; favoriteBlogs?: Record<string, any>[]; relationship?: Record<string, any>; audioConfig?: Record<string, any>; ownerOnline?: boolean; isOwner?: boolean; csrfToken?: string } = __data__;
        __STATE__.__.register('mod', mod);
        __STATE__.__.register('blog', blog);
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
        __STATE__.__.register('isFavorite', isFavorite);
        __STATE__.__.register('favoriteBlogs', favoriteBlogs);
        __STATE__.__.register('relationship', relationship);
        __STATE__.__.register('audioConfig', audioConfig);
        __STATE__.__.register('ownerOnline', ownerOnline);
        __STATE__.__.register('isOwner', isOwner);
        __STATE__.__.register('csrfToken', csrfToken);
        __UPDATE_DATA_TRAIT__.mod = (__next: any) => { mod = __next; updateStateByKey('mod', __next); };
        __UPDATE_DATA_TRAIT__.blog = (__next: any) => { blog = __next; updateStateByKey('blog', __next); };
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
        __UPDATE_DATA_TRAIT__.isFavorite = (__next: any) => { isFavorite = __next; updateStateByKey('isFavorite', __next); };
        __UPDATE_DATA_TRAIT__.favoriteBlogs = (__next: any) => { favoriteBlogs = __next; updateStateByKey('favoriteBlogs', __next); };
        __UPDATE_DATA_TRAIT__.relationship = (__next: any) => { relationship = __next; updateStateByKey('relationship', __next); };
        __UPDATE_DATA_TRAIT__.audioConfig = (__next: any) => { audioConfig = __next; updateStateByKey('audioConfig', __next); };
        __UPDATE_DATA_TRAIT__.ownerOnline = (__next: any) => { ownerOnline = __next; updateStateByKey('ownerOnline', __next); };
        __UPDATE_DATA_TRAIT__.isOwner = (__next: any) => { isOwner = __next; updateStateByKey('isOwner', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        const __VARIABLE_LIST__: any = ["mod", "blog", "owner", "blogSettings", "latestBlast", "posts", "friends", "visitors", "lists", "tags", "folders", "calendar", "recentComments", "guestbookEntries", "photos", "moodStrip", "isFavorite", "favoriteBlogs", "relationship", "audioConfig", "ownerOnline", "isOwner", "csrfToken"];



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
            const __sc1 = { classes: [{ type: 'static', value: "y360-box-head" }, { type: 'static', value: "rctop" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-drag-grip" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-mod-title-text" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-mod-edit-controls" }, { type: 'static', value: "platform-protected-island" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "button" }, "data-mod-action": { type: 'static', value: "up" }, "title": { type: 'static', value: "Lên" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "button" }, "data-mod-action": { type: 'static', value: "down" }, "title": { type: 'static', value: "Xuống" } } };
            const __sc7 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "button" }, "data-mod-action": { type: 'static', value: "switch-col" }, "title": { type: 'static', value: "Chuyển cột" } } };
            const __sc8 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "button" }, "data-mod-action": { type: 'static', value: "toggle-title" } } };
            const __sc9 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "button" }, "data-mod-action": { type: 'static', value: "toggle-visible" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "href": { type: 'static', value: "/cai-dat-blog#tab-layout" } } };
            const __sc11 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "DELETE" } } };
            const __sc12 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "return" }, "value": { type: 'static', value: "blog" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "mbd" }, { type: 'static', value: "bd" }] };
            const __sc15 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);font-size:12px;" } } };
            const __sc16 = { classes: [{ type: 'static', value: "y360-profile-card" }] };
            const __sc17 = { classes: [{ type: 'static', value: "y360-avatar-thumbs" }] };
            const __sc18 = { classes: [{ type: 'static', value: "y360-muted" }] };
            const __sc19 = { classes: [{ type: 'static', value: "y360-online" }] };
            const __sc20 = { classes: [{ type: 'static', value: "y360-badge" }] };
            const __sc21 = { attrs: { "style": { type: 'static', value: "margin:6px 0 0;font-style:italic;" } } };
            const __sc22 = { classes: [{ type: 'static', value: "y360-profile-actions" }] };
            const __sc23 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'static', value: "/cai-dat" } } };
            const __sc24 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc25 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc26 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "search" }, "name": { type: 'static', value: "q" }, "placeholder": { type: 'static', value: "Tìm bài viết..." } } };
            const __sc27 = { classes: [{ type: 'static', value: "y360-cal-head" }] };
            const __sc28 = { classes: [{ type: 'static', value: "y360-cal" }] };
            const __sc29 = { attrs: { "style": { type: 'static', value: "margin:0;" } } };
            const __sc30 = { classes: [{ type: 'static', value: "y360-bullets" }] };
            const __sc31 = { classes: [{ type: 'static', value: "y360-clock" }], attrs: { "role": { type: 'static', value: "img" }, "aria-label": { type: 'static', value: "Đồng hồ" } } };
            const __sc32 = { classes: [{ type: 'static', value: "is-hour" }] };
            const __sc33 = { classes: [{ type: 'static', value: "is-minute" }] };
            const __sc34 = { classes: [{ type: 'static', value: "is-second" }] };
            const __sc35 = { attrs: { "style": { type: 'static', value: "margin:0;color:var(--y360-muted);" } } };
            const __sc36 = { attrs: { "style": { type: 'static', value: "margin:0 0 8px;" } } };
            const __sc37 = { classes: [{ type: 'static', value: "y360-moodnav" }] };
            const __sc38 = { classes: [{ type: 'static', value: "y360-moods" }] };
            const __sc39 = { classes: [{ type: 'static', value: "list" }, { type: 'static', value: "y360-module-list" }] };
            const __sc40 = { attrs: { "style": { type: 'static', value: "display:flex;gap:6px;flex-wrap:wrap;" } } };
            const __sc41 = { classes: [{ type: 'static', value: "y360-friends-grid" }] };
            const __sc42 = { attrs: { "style": { type: 'static', value: "margin-top:0;white-space:pre-line;" } } };
            const __sc43 = { classes: [{ type: 'static', value: "y360-interests" }] };
            const __sc44 = { attrs: { "style": { type: 'static', value: "margin-bottom:10px;" } } };
            const __sc45 = { attrs: { "style": { type: 'static', value: "margin:4px 0 0 18px;padding:0;" } } };
            const __sc46 = { attrs: { "style": { type: 'static', value: "color:var(--y360-muted);" } } };
            const __sc47 = { classes: [{ type: 'static', value: "y360-blast-banner" }], attrs: { "style": { type: 'static', value: "margin-bottom:0;" } } };
            const __sc48 = { classes: [{ type: 'static', value: "y360-blast-icon" }] };
            const __sc49 = { attrs: { "style": { type: 'static', value: "font-size:12px;color:var(--y360-muted);margin-top:4px;" } } };
            const __sc50 = { attrs: { "type": { type: 'static', value: "search" }, "name": { type: 'static', value: "q" }, "aria-label": { type: 'static', value: "Tìm bài viết" } } };
            const __sc51 = { classes: [{ type: 'static', value: "y360-gbtn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc52 = { classes: [{ type: 'static', value: "y360-entry-meta" }] };
            const __sc53 = { classes: [{ type: 'static', value: "y360-entry-foot" }] };
            const __sc54 = { classes: [{ type: 'static', value: "y360-pagebar" }] };
            const __sc55 = { classes: [{ type: 'static', value: "y360-music-box" }] };
            const __sc56 = { attrs: { "style": { type: 'static', value: "font-size:12px;color:var(--y360-muted);" } } };
            const __sc57 = { attrs: { "style": { type: 'static', value: "margin-top:8px;" } } };
            const __sc58 = { attrs: { "style": { type: 'static', value: "margin-top:6px;" } } };
            const __sc59 = { attrs: { "style": { type: 'static', value: "margin:0 0 8px;color:var(--y360-muted);" } } };
            const __sc60 = { attrs: { "style": { type: 'static', value: "margin-bottom:8px;padding-bottom:6px;border-bottom:1px dashed var(--y360-border);" } } };
            const __sc61 = { attrs: { "style": { type: 'static', value: "font-size:12px;white-space:pre-line;" } } };
            const __sc62 = { attrs: { "style": { type: 'static', value: "display:flex;align-items:center;gap:8px;margin-bottom:8px;" } } };
            const __sc63 = { classes: [{ type: 'static', value: "y360-photo-thumbs" }] };
            const __sc64 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;margin-bottom:6px;" } } };
            const __sc65 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;" } } };
            const __sc66 = { classes: [{ type: 'static', value: "y360-prose" }] };
            return this.wrapper((parentElement: any) => [
            this.reactive(`r1`, "if", parentReactive, parentElement, ["isOwner", "mod"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (mod['is_visible'] || isOwner) {
                    reactiveContents.push(
                    this.html(`r1k11`, "section", parentElement,
                        { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "ycntmod" }, { type: 'static', value: "y360-portal-module" }, { type: 'dynamic', factory: () => `${mod['hide_title'] ? 'is-title-hidden' : ''}`, stateKeys: ["mod"] }, { type: 'dynamic', factory: () => `${!mod['is_visible'] ? 'is-module-hidden' : ''}`, stateKeys: ["mod"] }], attrs: { "id": { type: 'binding', value: mod['dom_id'], factory: () => mod['dom_id'], stateKeys: ["mod"] }, "data-module-key": { type: 'binding', value: mod['module_key'], factory: () => mod['module_key'], stateKeys: ["mod"] }, "data-module-type": { type: 'binding', value: mod['module_type'], factory: () => mod['module_type'], stateKeys: ["mod"] }, "data-hide-title": { type: 'binding', value: mod['hide_title'] ? '1' : '0', factory: () => mod['hide_title'] ? '1' : '0', stateKeys: ["mod"] }, "data-is-visible": { type: 'binding', value: mod['is_visible'] ? '1' : '0', factory: () => mod['is_visible'] ? '1' : '0', stateKeys: ["mod"] } } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('        '),
                        this.html(`r1k111`, "div", parentElement,
                            __sc1,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.html(`r1k1111`, "span", parentElement,
                                { classes: [{ type: 'static', value: "y360-mod-drag-handle" }], attrs: { "title": { type: 'binding', value: isOwner ? 'Kéo thanh tiêu đề để sắp xếp' : '', factory: () => isOwner ? 'Kéo thanh tiêu đề để sắp xếp' : '', stateKeys: ["isOwner"] } } },
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                '),
                                this.reactive(`r1k1111r1`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (isOwner) {
                                        reactiveContents.push(
                                        this.html(`r1k1111r1k11`, "span", parentElement,
                                            __sc2,
                                            (parentElement: any) => [
                                            this.text('⋮⋮')
                                            ]),
                                        this.text('\n')
                                        );
                                    }
                                    return reactiveContents;
                                }),
                                this.text('                '),
                                this.html(`r1k11111`, "span", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.output(`r1k11111o1`, parentElement, true, ["mod"], (parentElement: any) => mod['title'])
                                    ]),
                                this.text('\n'),
                                this.text('            ')
                                ]),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k111r1`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (isOwner) {
                                    reactiveContents.push(
                                    this.html(`r1k111r1k11`, "div", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k111r1k111`, "button", parentElement,
                                            __sc5,
                                            (parentElement: any) => [
                                            this.text('↑')
                                            ]),
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k111r1k112`, "button", parentElement,
                                            __sc6,
                                            (parentElement: any) => [
                                            this.text('↓')
                                            ]),
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k111r1k113`, "button", parentElement,
                                            __sc7,
                                            (parentElement: any) => [
                                            this.text('⇄')
                                            ]),
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k111r1k114`, "button", parentElement,
                                            __sc8,
                                            (parentElement: any) => [
                                            this.output(`r1k111r1k114o1`, parentElement, true, ["mod"], (parentElement: any) => mod['hide_title'] ? 'Hiện tiêu đề' : 'Ẩn tiêu đề')
                                            ]),
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k111r1k115`, "button", parentElement,
                                            __sc9,
                                            (parentElement: any) => [
                                            this.output(`r1k111r1k115o1`, parentElement, true, ["mod"], (parentElement: any) => mod['is_visible'] ? 'Gỡ' : 'Thêm lại')
                                            ]),
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k111r1k11r1`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (mod['module_type'] === 'custom_rich') {
                                                reactiveContents.push(
                                                this.html(`r1k111r1k11r1k11`, "a", parentElement,
                                                    __sc10,
                                                    (parentElement: any) => [
                                                    this.text('Sửa')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k111r1k11r2`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (mod['module_type'] === 'custom_rich') {
                                                reactiveContents.push(
                                                this.html(`r1k111r1k11r2k11`, "form", parentElement,
                                                    { attrs: { "method": { type: 'static', value: "post" }, "data-layout-autosave": { type: 'static', value: true }, "data-confirm": { type: 'static', value: "Xóa hẳn module này?" }, "action": { type: 'binding', value: `/cai-dat-blog/modules/${mod['module_key']}`, factory: () => `/cai-dat-blog/modules/${mod['module_key']}`, stateKeys: ["mod"] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k111r1k11r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k111r1k11r2k112`, "input", parentElement, __sc11),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k111r1k11r2k113`, "input", parentElement, __sc12),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k111r1k11r2k114`, "button", parentElement,
                                                        __sc13,
                                                        (parentElement: any) => [
                                                        this.text('Xóa')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('            ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('        ')
                            ]),
                        this.text('\n'),
                        this.text('\n'),
                        this.text('        '),
                        this.html(`r1k112`, "div", parentElement,
                            __sc14,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r1`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'banner_top' || mod['module_type'] === 'banner_bottom') {
                                    reactiveContents.push(
                                    this.html(`r1k112r1k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r1k11r1`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if ((mod['config']['image_url'] ?? '') !== '') {
                                                reactiveContents.push(
                                                this.html(`r1k112r1k11r1k11`, "img", parentElement, { attrs: { "style": { type: 'static', value: "width:100%;height:auto;border-radius:4px;display:block;" }, "src": { type: 'binding', value: mod['config']['image_url'], factory: () => mod['config']['image_url'], stateKeys: ["mod"] }, "alt": { type: 'binding', value: mod['title'], factory: () => mod['title'], stateKeys: ["mod"] } } }),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r1k11r2`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if ((mod['config']['image_url'] ?? '') === '') {
                                                reactiveContents.push(
                                                this.html(`r1k112r1k11r2k11`, "div", parentElement,
                                                    __sc15,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.output(`r1k112r1k11r2k11o1`, parentElement, true, ["mod"], (parentElement: any) => mod['title']),
                                                    this.text(' (Có thể tải ảnh banner riêng trong Blog Studio).'),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r2`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'profile') {
                                    reactiveContents.push(
                                    this.html(`r1k112r2k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k112r2k111`, "div", parentElement,
                                            __sc16,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r2k1111`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-gbtn" }], attrs: { "href": { type: 'binding', value: blog['home_url'], factory: () => blog['home_url'], stateKeys: ["blog"] } } },
                                                (parentElement: any) => [
                                                this.text('🏠 Trang chủ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r2k1112`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar" }], attrs: { "width": { type: 'static', value: "130" }, "height": { type: 'static', value: "130" }, "src": { type: 'binding', value: owner['avatar_url'], factory: () => owner['avatar_url'], stateKeys: ["owner"] }, "alt": { type: 'binding', value: owner['display_name'], factory: () => owner['display_name'], stateKeys: ["owner"] } } }),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k111r1`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (App.Helper.count(owner['extra_avatars'] ?? []) > 0) {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k111r1k11`, "div", parentElement,
                                                        __sc17,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k111r1k111`, "button", parentElement,
                                                            { attrs: { "type": { type: 'static', value: "button" }, "aria-label": { type: 'static', value: "Xem ảnh chính" }, "data-avatar": { type: 'binding', value: owner['avatar_url'], factory: () => owner['avatar_url'], stateKeys: ["owner"] } } },
                                                            (parentElement: any) => [
                                                            this.html(`r1k112r2k111r1k1111`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: owner['avatar_url'], factory: () => owner['avatar_url'], stateKeys: ["owner"] } } })
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.reactive(`r1k112r2k111r1k11l1`, "foreach", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                                            return this.__foreach(owner['extra_avatars'], (extra: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                this.html(`r1k112r2k111r1k11l11-${__loopIdentity}`, "button", parentElement,
                                                                    { attrs: { "type": { type: 'static', value: "button" }, "aria-label": { type: 'static', value: "Xem ảnh khác" }, "data-avatar": { type: 'binding', value: extra, factory: () => extra, stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.html(`r1k112r2k111r1k11l111-${__loopIdentity}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: extra, factory: () => extra, stateKeys: [] } } })
                                                                    ]),
                                                                this.text('\n')
                                                            ], undefined, true, "rc-if-1-case_1-section-1-div-2-rc-if-2-case_1-div-1-div-1-rc-if-1-case_1-div-1-foreach-1", 1, [])
                                                        }),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.html(`r1k112r2k1113`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-nick" }], attrs: { "href": { type: 'binding', value: blog['profile_url'], factory: () => blog['profile_url'], stateKeys: ["blog"] } } },
                                                (parentElement: any) => [
                                                this.output(`r1k112r2k1113o1`, parentElement, true, ["owner"], (parentElement: any) => owner['display_name'])
                                                ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r2k1114`, "div", parentElement,
                                                __sc18,
                                                (parentElement: any) => [
                                                this.output(`r1k112r2k1114o1`, parentElement, true, ["owner"], (parentElement: any) => '@' + owner['username'])
                                                ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k111r2`, "if", parentReactive, parentElement, ["ownerOnline"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (ownerOnline) {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k111r2k11`, "div", parentElement,
                                                        __sc19,
                                                        (parentElement: any) => [
                                                        this.text('Đang trực tuyến')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k111r3`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (owner['is_plus']) {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k111r3k11`, "span", parentElement,
                                                        __sc20,
                                                        (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.profile.plus_badge') ?? ''))
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k111r4`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (owner['tagline'] !== '') {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k111r4k11`, "p", parentElement,
                                                        __sc21,
                                                        (parentElement: any) => [
                                                        this.output(`r1k112r2k111r4k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['tagline'])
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
                                        this.html(`r1k112r2k112`, "div", parentElement,
                                            __sc22,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k112r1`, "if", parentReactive, parentElement, ["isOwner"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (isOwner) {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k112r1k11`, "a", parentElement,
                                                        __sc23,
                                                        (parentElement: any) => [
                                                        this.text('Sửa hồ sơ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k112r2`, "if", parentReactive, parentElement, ["isFavorite", "relationship"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (relationship['status'] !== 'guest' && relationship['status'] !== 'self' && !isFavorite) {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k112r2k11`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/${blog['slug']}/yeu-thich`, factory: () => `/${blog['slug']}/yeu-thich`, stateKeys: ["blog"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r2k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r2k112`, "button", parentElement,
                                                            __sc24,
                                                            (parentElement: any) => [
                                                            this.text('Blog ưa thích')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k112r3`, "if", parentReactive, parentElement, ["relationship"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (relationship['status'] === 'blocked') {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k112r3k11`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${owner['username']}/chan`, factory: () => `/ban-be/${owner['username']}/chan`, stateKeys: ["owner"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r3k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r3k112`, "input", parentElement, __sc11),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r3k113`, "button", parentElement,
                                                            __sc24,
                                                            (parentElement: any) => [
                                                            this.text('Bỏ chặn')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k112r4`, "if", parentReactive, parentElement, ["relationship"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (relationship['status'] !== 'guest' && relationship['status'] !== 'self' && relationship['status'] !== 'blocked') {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k112r4k11`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${owner['username']}/chan`, factory: () => `/ban-be/${owner['username']}/chan`, stateKeys: ["owner"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r4k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r4k112`, "button", parentElement,
                                                            __sc24,
                                                            (parentElement: any) => [
                                                            this.text('Chặn')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k112r5`, "if", parentReactive, parentElement, ["relationship"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (relationship['status'] === 'none') {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k112r5k11`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${owner['username']}`, factory: () => `/ban-be/${owner['username']}`, stateKeys: ["owner"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r5k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r5k112`, "button", parentElement,
                                                            __sc25,
                                                            (parentElement: any) => [
                                                            this.text(String(App.Helper.trans('y360.profile.add_friend') ?? ''))
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k112r6`, "if", parentReactive, parentElement, ["relationship"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (relationship['status'] === 'pending_sent') {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k112r6k11`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${relationship['friendship_id']}`, factory: () => `/ban-be/${relationship['friendship_id']}`, stateKeys: ["relationship"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r6k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r6k112`, "input", parentElement, __sc11),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r6k113`, "button", parentElement,
                                                            __sc24,
                                                            (parentElement: any) => [
                                                            this.text(String(App.Helper.trans('y360.profile.cancel_request') ?? ''))
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k112r7`, "if", parentReactive, parentElement, ["relationship"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (relationship['status'] === 'pending_received') {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k112r7k11`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${relationship['friendship_id']}/chap-nhan`, factory: () => `/ban-be/${relationship['friendship_id']}/chap-nhan`, stateKeys: ["relationship"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r7k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r7k112`, "button", parentElement,
                                                            __sc25,
                                                            (parentElement: any) => [
                                                            this.text(String(App.Helper.trans('y360.profile.accept_friend') ?? ''))
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.reactive(`r1k112r2k112r8`, "if", parentReactive, parentElement, ["relationship"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if (relationship['status'] === 'accepted') {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r2k112r8k11`, "form", parentElement,
                                                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${relationship['friendship_id']}`, factory: () => `/ban-be/${relationship['friendship_id']}`, stateKeys: ["relationship"] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r8k111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r8k112`, "input", parentElement, __sc11),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r2k112r8k113`, "button", parentElement,
                                                            __sc24,
                                                            (parentElement: any) => [
                                                            this.text(String(App.Helper.trans('y360.profile.unfriend') ?? ''))
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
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
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r3`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'search') {
                                    reactiveContents.push(
                                    this.html(`r1k112r3k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k112r3k111`, "form", parentElement,
                                            { attrs: { "method": { type: 'static', value: "get" }, "style": { type: 'static', value: "display:flex;gap:6px;" }, "action": { type: 'binding', value: blog['entries_url'], factory: () => blog['entries_url'], stateKeys: ["blog"] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r3k1111`, "input", parentElement, __sc26),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r3k1112`, "button", parentElement,
                                                __sc24,
                                                (parentElement: any) => [
                                                this.text('Tìm')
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
                            this.reactive(`r1k112r4`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'calendar') {
                                    reactiveContents.push(
                                    this.html(`r1k112r4k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k112r4k111`, "div", parentElement,
                                            __sc27,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r4k1111`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: `${blog['entries_url']}?month=${calendar['month_param']}`, factory: () => `${blog['entries_url']}?month=${calendar['month_param']}`, stateKeys: ["blog", "calendar"] } } },
                                                (parentElement: any) => [
                                                this.output(`r1k112r4k1111o1`, parentElement, true, ["calendar"], (parentElement: any) => calendar['month_label'])
                                                ]),
                                            this.text('\n'),
                                            this.text('                ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k112r4k112`, "div", parentElement,
                                            __sc28,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r4k1121`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('S')
                                            ]),
                                            this.html(`r1k112r4k1122`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('M')
                                            ]),
                                            this.html(`r1k112r4k1123`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('T')
                                            ]),
                                            this.html(`r1k112r4k1124`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('W')
                                            ]),
                                            this.html(`r1k112r4k1125`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('T')
                                            ]),
                                            this.html(`r1k112r4k1126`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('F')
                                            ]),
                                            this.html(`r1k112r4k1127`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('S')
                                            ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`r1k112r4k112l1`, "foreach", parentReactive, parentElement, ["calendar"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(calendar['cells'], (c: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`r1k112r4k112l11-${c['key']}`, "span", parentElement,
                                                        { classes: [{ type: 'dynamic', factory: () => `${c['has'] ? 'has-post' : ''}`, stateKeys: [] }] },
                                                        (parentElement: any) => [
                                                        this.output(`r1k112r4k112l11o1-${c['key']}`, parentElement, true, [], (parentElement: any) => c['day'])
                                                        ]),
                                                    this.text('\n')
                                                ], (c: any) => c['key'], true, "rc-if-1-case_1-section-1-div-2-rc-if-4-case_1-div-1-div-2-foreach-1", 1, [])
                                            }),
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
                            this.reactive(`r1k112r5`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'latest') {
                                    reactiveContents.push(
                                    this.html(`r1k112r5k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r5k11r1`, "if", parentReactive, parentElement, ["posts"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(posts) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r5k11r1k11`, "p", parentElement,
                                                    __sc29,
                                                    (parentElement: any) => [
                                                    this.text('Chưa có bài.')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.html(`r1k112r5k111`, "ul", parentElement,
                                            __sc30,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`r1k112r5k111l1`, "foreach", parentReactive, parentElement, ["posts"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(posts, (p: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`r1k112r5k111l11-${p['id']}`, "li", parentElement, {}, (parentElement: any) => [
                                                        this.html(`r1k112r5k111l111-${p['id']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: p['url'], factory: () => p['url'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`r1k112r5k111l111o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['title'])
                                                            ])
                                                    ]),
                                                    this.text('\n')
                                                ], (p: any) => p['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-5-case_1-div-1-ul-1-foreach-1", 1, [])
                                            }),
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
                            this.reactive(`r1k112r6`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'clock') {
                                    reactiveContents.push(
                                    this.html(`r1k112r6k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k112r6k111`, "div", parentElement,
                                            __sc31,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r6k1111`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('12')
                                            ]),
                                            this.html(`r1k112r6k1112`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('3')
                                            ]),
                                            this.html(`r1k112r6k1113`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('6')
                                            ]),
                                            this.html(`r1k112r6k1114`, "b", parentElement, {}, (parentElement: any) => [
                                                this.text('9')
                                            ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r6k1115`, "i", parentElement, __sc32),
                                            this.html(`r1k112r6k1116`, "i", parentElement, __sc33),
                                            this.html(`r1k112r6k1117`, "i", parentElement, __sc34),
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
                            this.reactive(`r1k112r7`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'moods') {
                                    reactiveContents.push(
                                    this.html(`r1k112r7k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r7k11r1`, "if", parentReactive, parentElement, ["moodStrip"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(moodStrip) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r7k11r1k11`, "p", parentElement,
                                                    __sc35,
                                                    (parentElement: any) => [
                                                    this.text('Chưa có tâm trạng nào.')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r7k11r2`, "if", parentReactive, parentElement, ["moodStrip"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(moodStrip) > 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r7k11r2k11`, "p", parentElement,
                                                    __sc36,
                                                    (parentElement: any) => [
                                                    this.text('Từ '),
                                                    this.output(`r1k112r7k11r2k11o1`, parentElement, true, ["moodStrip"], (parentElement: any) => moodStrip[0]['published_day']),
                                                    this.text(' đến '),
                                                    this.output(`r1k112r7k11r2k11o2`, parentElement, true, ["moodStrip"], (parentElement: any) => moodStrip[App.Helper.count(moodStrip) - 1]['published_day'])
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.html(`r1k112r7k111`, "div", parentElement,
                                            __sc37,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`r1k112r7k111r1`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if ((mod['older_url'] ?? '') !== '') {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r7k111r1k11`, "a", parentElement,
                                                        { classes: [{ type: 'static', value: "y360-moodnav-btn" }], attrs: { "title": { type: 'static', value: "Cũ hơn" }, "aria-label": { type: 'static', value: "Tâm trạng cũ hơn" }, "href": { type: 'binding', value: mod['older_url'], factory: () => mod['older_url'], stateKeys: ["mod"] } } },
                                                        (parentElement: any) => [
                                                        this.text('◀')
                                                        ]),
                                                    this.text('\n')
                                                    );
                                                }
                                                return reactiveContents;
                                            }),
                                            this.text('                    '),
                                            this.html(`r1k112r7k1111`, "div", parentElement,
                                                __sc38,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                        '),
                                                this.reactive(`r1k112r7k1111l1`, "foreach", parentReactive, parentElement, ["moodStrip"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(moodStrip, (md: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`r1k112r7k1111l11-${md['id']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: md['url'], factory: () => md['url'], stateKeys: [] }, "title": { type: 'binding', value: `${md['mood']} · ${md['published_label']}`, factory: () => `${md['mood']} · ${md['published_label']}`, stateKeys: [] }, "aria-label": { type: 'binding', value: `${md['mood']}: ${md['title']}`, factory: () => `${md['mood']}: ${md['title']}`, stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`r1k112r7k1111l11o1-${md['id']}`, parentElement, true, [], (parentElement: any) => md['mood_icon'])
                                                            ]),
                                                        this.text('\n')
                                                    ], (md: any) => md['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-7-case_1-div-1-div-1-div-1-foreach-1", 1, [])
                                                }),
                                                this.text('                    ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`r1k112r7k111r2`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                                const reactiveContents = [];
                                                if ((mod['newer_url'] ?? '') !== '') {
                                                    reactiveContents.push(
                                                    this.html(`r1k112r7k111r2k11`, "a", parentElement,
                                                        { classes: [{ type: 'static', value: "y360-moodnav-btn" }], attrs: { "title": { type: 'static', value: "Mới hơn" }, "aria-label": { type: 'static', value: "Tâm trạng mới hơn" }, "href": { type: 'binding', value: mod['newer_url'], factory: () => mod['newer_url'], stateKeys: ["mod"] } } },
                                                        (parentElement: any) => [
                                                        this.text('▶')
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
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r8`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'folders') {
                                    reactiveContents.push(
                                    this.html(`r1k112r8k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r8k11r1`, "if", parentReactive, parentElement, ["folders"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(folders) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r8k11r1k11`, "p", parentElement,
                                                    __sc35,
                                                    (parentElement: any) => [
                                                    this.text('Chưa tạo thư mục phân loại nào.')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r8k11r2`, "if", parentReactive, parentElement, ["folders"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(folders) > 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r8k11r2k11`, "ul", parentElement,
                                                    __sc39,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.reactive(`r1k112r8k11r2k11l1`, "foreach", parentReactive, parentElement, ["folders"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(folders, (f: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`r1k112r8k11r2k11l11-${f['id']}`, "li", parentElement, {}, (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                        '),
                                                                this.html(`r1k112r8k11r2k11l111-${f['id']}`, "a", parentElement,
                                                                    { attrs: { "href": { type: 'binding', value: f['url'], factory: () => f['url'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.text('📁 '),
                                                                    this.output(`r1k112r8k11r2k11l111o1-${f['id']}`, parentElement, true, [], (parentElement: any) => f['name'])
                                                                    ]),
                                                                this.text('\n'),
                                                                this.text('                        '),
                                                                this.html(`r1k112r8k11r2k11l112-${f['id']}`, "span", parentElement,
                                                                    __sc20,
                                                                    (parentElement: any) => [
                                                                    this.output(`r1k112r8k11r2k11l112o1-${f['id']}`, parentElement, true, [], (parentElement: any) => f['count'])
                                                                    ]),
                                                                this.text('\n'),
                                                                this.text('                    ')
                                                            ]),
                                                            this.text('\n')
                                                        ], (f: any) => f['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-8-case_1-div-1-rc-if-2-case_1-ul-1-foreach-1", 1, [])
                                                    }),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r9`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'tags') {
                                    reactiveContents.push(
                                    this.html(`r1k112r9k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r9k11r1`, "if", parentReactive, parentElement, ["tags"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(tags) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r9k11r1k11`, "p", parentElement,
                                                    __sc35,
                                                    (parentElement: any) => [
                                                    this.text('Chưa có thẻ nào.')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r9k11r2`, "if", parentReactive, parentElement, ["tags"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(tags) > 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r9k11r2k11`, "div", parentElement,
                                                    __sc40,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.reactive(`r1k112r9k11r2k11l1`, "foreach", parentReactive, parentElement, ["tags"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(tags, (tag: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`r1k112r9k11r2k11l11-${tag['slug']}`, "a", parentElement,
                                                                { classes: [{ type: 'static', value: "y360-badge" }], attrs: { "href": { type: 'binding', value: `${blog['entries_url']}?tag=${tag['slug']}`, factory: () => `${blog['entries_url']}?tag=${tag['slug']}`, stateKeys: ["blog"] } } },
                                                                (parentElement: any) => [
                                                                this.text('#'),
                                                                this.output(`r1k112r9k11r2k11l11o1-${tag['slug']}`, parentElement, true, [], (parentElement: any) => tag['name'])
                                                                ]),
                                                            this.text('\n')
                                                        ], (tag: any) => tag['slug'], true, "rc-if-1-case_1-section-1-div-2-rc-if-9-case_1-div-1-rc-if-2-case_1-div-1-foreach-1", 1, ["blog"])
                                                    }),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r10_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'friends') {
                                    reactiveContents.push(
                                    this.html(`r1k112r10_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r10_k11r1`, "if", parentReactive, parentElement, ["friends"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(friends) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r10_k11r1k11`, "p", parentElement,
                                                    __sc29,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.profile.no_friends') ?? ''))
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r10_k11r2`, "if", parentReactive, parentElement, ["friends"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(friends) > 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r10_k11r2k11`, "div", parentElement,
                                                    __sc41,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.reactive(`r1k112r10_k11r2k11l1`, "foreach", parentReactive, parentElement, ["friends"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(friends, (friend: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`r1k112r10_k11r2k11l11-${friend['id']}`, "a", parentElement,
                                                                { classes: [{ type: 'static', value: "y360-friend-tile" }], attrs: { "href": { type: 'binding', value: friend['profile_url'], factory: () => friend['profile_url'], stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                        '),
                                                                this.html(`r1k112r10_k11r2k11l111-${friend['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: friend['avatar_url'], factory: () => friend['avatar_url'], stateKeys: [] } } }),
                                                                this.text('\n'),
                                                                this.text('                        '),
                                                                this.html(`r1k112r10_k11r2k11l112-${friend['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`r1k112r10_k11r2k11l112o1-${friend['id']}`, parentElement, true, [], (parentElement: any) => friend['display_name'])
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                    ')
                                                                ]),
                                                            this.text('\n')
                                                        ], (friend: any) => friend['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-10-case_1-div-1-rc-if-2-case_1-div-1-foreach-1", 1, [])
                                                    }),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r11_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'about_blog') {
                                    reactiveContents.push(
                                    this.html(`r1k112r11_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r11_k11r1`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (owner['about'] !== '') {
                                                reactiveContents.push(
                                                this.html(`r1k112r11_k11r1k11`, "p", parentElement,
                                                    __sc42,
                                                    (parentElement: any) => [
                                                    this.output(`r1k112r11_k11r1k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['about'])
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r11_k11r2`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (owner['location'] !== '') {
                                                reactiveContents.push(
                                                this.html(`r1k112r11_k11r2k11`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.html(`r1k112r11_k11r2k111`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.profile.location') ?? '')),
                                                        this.text(':')
                                                    ]),
                                                    this.text(' '),
                                                    this.output(`r1k112r11_k11r2k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['location'])
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r11_k11r3`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (owner['birthday'] !== '') {
                                                reactiveContents.push(
                                                this.html(`r1k112r11_k11r3k11`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.html(`r1k112r11_k11r3k111`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.profile.birthday') ?? '')),
                                                        this.text(':')
                                                    ]),
                                                    this.text(' '),
                                                    this.output(`r1k112r11_k11r3k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['birthday'])
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r11_k11r4`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (owner['gender'] !== '') {
                                                reactiveContents.push(
                                                this.html(`r1k112r11_k11r4k11`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.html(`r1k112r11_k11r4k111`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.text(String(App.Helper.trans('y360.profile.gender') ?? '')),
                                                        this.text(':')
                                                    ]),
                                                    this.text(' '),
                                                    this.output(`r1k112r11_k11r4k11o1`, parentElement, true, ["owner"], (parentElement: any) => owner['gender'])
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r11_k11r5`, "if", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(owner['interests'] ?? []) > 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r11_k11r5k11`, "div", parentElement,
                                                    __sc43,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r11_k11r5k111`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.text('Sở thích:')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.reactive(`r1k112r11_k11r5k11l1`, "foreach", parentReactive, parentElement, ["owner"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(owner['interests'], (interest: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`r1k112r11_k11r5k11l11-${__loopIdentity}`, "span", parentElement,
                                                                __sc20,
                                                                (parentElement: any) => [
                                                                this.output(`r1k112r11_k11r5k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => interest)
                                                                ]),
                                                            this.text('\n')
                                                        ], undefined, true, "rc-if-1-case_1-section-1-div-2-rc-if-11-case_1-div-1-rc-if-5-case_1-div-1-foreach-1", 1, [])
                                                    }),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r12_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'lists') {
                                    reactiveContents.push(
                                    this.html(`r1k112r12_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r12_k11r1`, "if", parentReactive, parentElement, ["lists"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(lists) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r12_k11r1k11`, "p", parentElement,
                                                    __sc29,
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.profile.no_lists') ?? ''))
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r12_k11l2`, "foreach", parentReactive, parentElement, ["lists"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(lists, (list: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`r1k112r12_k11l21-${list['type']}`, "div", parentElement,
                                                    __sc44,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r12_k11l211-${list['type']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.output(`r1k112r12_k11l211o1-${list['type']}`, parentElement, true, [], (parentElement: any) => list['title'])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r12_k11l212-${list['type']}`, "ul", parentElement,
                                                        __sc45,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        ...this.__foreach(list['items'], (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                                this.html(`r1k112r12_k11l212l11-${list['type']}-${__loopIdentity}`, "li", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`r1k112r12_k11l212l11o1-${list['type']}-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => item)
                                                                ]),
                                                                this.text('\n')
                                                        ], undefined, true, "rc-if-1-case_1-section-1-div-2-rc-if-12-case_1-div-1-foreach-2-div-1-ul-2-foreach-1", 0),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                            ], (list: any) => list['type'], true, "rc-if-1-case_1-section-1-div-2-rc-if-12-case_1-div-1-foreach-2", 1, [])
                                        }),
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r13_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'blast') {
                                    reactiveContents.push(
                                    this.html(`r1k112r13_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r13_k11r1`, "if", parentReactive, parentElement, ["latestBlast"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(latestBlast) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r13_k11r1k11`, "div", parentElement,
                                                    __sc46,
                                                    (parentElement: any) => [
                                                    this.text('Chưa có Blast nào.')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r13_k11r2`, "if", parentReactive, parentElement, ["latestBlast"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(latestBlast) > 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r13_k11r2k11`, "div", parentElement,
                                                    __sc47,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r13_k11r2k111`, "span", parentElement,
                                                        __sc48,
                                                        (parentElement: any) => [
                                                        this.output(`r1k112r13_k11r2k111o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['symbol'])
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r13_k11r2k112`, "div", parentElement, {}, (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r13_k11r2k1121`, "div", parentElement, {}, (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                            '),
                                                            this.html(`r1k112r13_k11r2k11211`, "span", parentElement,
                                                                __sc20,
                                                                (parentElement: any) => [
                                                                this.output(`r1k112r13_k11r2k11211o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['mood_symbol']),
                                                                this.text(' '),
                                                                this.output(`r1k112r13_k11r2k11211o2`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['mood_label'])
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                            '),
                                                            this.html(`r1k112r13_k11r2k11212`, "span", parentElement, {}, (parentElement: any) => [
                                                                this.output(`r1k112r13_k11r2k11212o1`, parentElement, false, ["latestBlast"], (parentElement: any) => latestBlast['content_html'])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                        ')
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r13_k11r2k1122`, "div", parentElement,
                                                            __sc49,
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                            '),
                                                            this.output(`r1k112r13_k11r2k1122o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['created_label']),
                                                            this.text(' ·'),
                                                            this.text('\n'),
                                                            this.text('                            '),
                                                            this.html(`r1k112r13_k11r2k11221`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: latestBlast['url'], factory: () => latestBlast['url'], stateKeys: ["latestBlast"] } } },
                                                                (parentElement: any) => [
                                                                this.text('Trả lời ('),
                                                                this.output(`r1k112r13_k11r2k11221o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['reply_count']),
                                                                this.text(')')
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                            '),
                                                            this.reactive(`r1k112r13_k11r2k1122r1`, "if", parentReactive, parentElement, ["latestBlast"], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (latestBlast['link'] !== '') {
                                                                    reactiveContents.push(
                                                                    this.html(`r1k112r13_k11r2k1122r1k11`, "span", parentElement, {}, (parentElement: any) => [
                                                                        this.text(' · '),
                                                                        this.html(`r1k112r13_k11r2k1122r1k111`, "a", parentElement,
                                                                            { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener noreferrer" }, "href": { type: 'binding', value: latestBlast['link'], factory: () => latestBlast['link'], stateKeys: ["latestBlast"] } } },
                                                                            (parentElement: any) => [
                                                                            this.output(`r1k112r13_k11r2k1122r1k111o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['link'])
                                                                            ])
                                                                    ]),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                        ')
                                                            ]),
                                                        this.text('\n'),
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
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r14_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'entries') {
                                    reactiveContents.push(
                                    this.html(`r1k112r14_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k112r14_k111`, "form", parentElement,
                                            { classes: [{ type: 'static', value: "y360-entry-search" }], attrs: { "method": { type: 'static', value: "get" }, "action": { type: 'binding', value: blog['entries_url'], factory: () => blog['entries_url'], stateKeys: ["blog"] } } },
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r14_k1111`, "input", parentElement, __sc50),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r14_k1112`, "button", parentElement,
                                                __sc51,
                                                (parentElement: any) => [
                                                this.text('Tìm')
                                                ]),
                                            this.text('\n'),
                                            this.text('                ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r14_k11r1`, "if", parentReactive, parentElement, ["posts"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(posts) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r14_k11r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.profile.no_posts') ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r14_k11l2`, "foreach", parentReactive, parentElement, ["posts"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(posts, (post: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`r1k112r14_k11l21-${post['id']}`, "article", parentElement,
                                                    { classes: [{ type: 'static', value: "y360-post-card" }, { type: 'static', value: "y360-entry" }, { type: 'dynamic', factory: () => `${post['is_highlighted'] ? 'is-highlighted' : ''}`, stateKeys: [] }] },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r14_k11l211-${post['id']}`, "h3", parentElement, {}, (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.reactive(`r1k112r14_k11l211r1-${post['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (post['mood_icon'] !== '') {
                                                                reactiveContents.push(
                                                                this.html(`r1k112r14_k11l211r1k11-${post['id']}`, "span", parentElement,
                                                                    { classes: [{ type: 'static', value: "y360-entry-mood" }], attrs: { "title": { type: 'binding', value: post['mood'], factory: () => post['mood'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.output(`r1k112r14_k11l211r1k11o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['mood_icon'])
                                                                    ]),
                                                                this.text('\n')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                        '),
                                                        this.reactive(`r1k112r14_k11l211r2-${post['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (post['is_highlighted']) {
                                                                reactiveContents.push(
                                                                this.html(`r1k112r14_k11l211r2k11-${post['id']}`, "span", parentElement,
                                                                    { classes: [{ type: 'static', value: "y360-highlight-star" }], attrs: { "title": { type: 'binding', value: App.Helper.trans('y360.portal.highlighted_badge'), factory: () => App.Helper.trans('y360.portal.highlighted_badge'), stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.text('★')
                                                                    ]),
                                                                this.text('\n')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                        '),
                                                        this.html(`r1k112r14_k11l2111-${post['id']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: post['url'], factory: () => post['url'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`r1k112r14_k11l2111o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['title'])
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r14_k11l212-${post['id']}`, "div", parentElement,
                                                        __sc52,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r14_k11l2121-${post['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                            this.text('Đăng ngày: '),
                                                            this.output(`r1k112r14_k11l2121o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['published_label'])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.reactive(`r1k112r14_k11l212r1-${post['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (post['folder_name'] !== '') {
                                                                reactiveContents.push(
                                                                this.html(`r1k112r14_k11l212r1k11-${post['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                    this.text('Thư mục: '),
                                                                    this.html(`r1k112r14_k11l212r1k111-${post['id']}`, "a", parentElement,
                                                                        { attrs: { "href": { type: 'binding', value: `${blog['entries_url']}?folder=${post['folder_slug']}`, factory: () => `${blog['entries_url']}?folder=${post['folder_slug']}`, stateKeys: ["blog"] } } },
                                                                        (parentElement: any) => [
                                                                        this.output(`r1k112r14_k11l212r1k111o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['folder_name'])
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
                                                    this.html(`r1k112r14_k11l213-${post['id']}`, "p", parentElement, {}, (parentElement: any) => [
                                                        this.output(`r1k112r14_k11l213o1-${post['id']}`, parentElement, false, [], (parentElement: any) => post['excerpt_html'])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r14_k11l214-${post['id']}`, "div", parentElement,
                                                        __sc53,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r14_k11l2141-${post['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                            this.output(`r1k112r14_k11l2141o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['visibility_label'])
                                                        ]),
                                                        this.text(' |'),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r14_k11l2142-${post['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                            this.output(`r1k112r14_k11l2142o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['view_count']),
                                                            this.text(' '),
                                                            this.output(`r1k112r14_k11l2142o2-${post['id']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.blog.views'))
                                                        ]),
                                                        this.text(' |'),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r14_k11l2143-${post['id']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: `${post['url']}#comments`, factory: () => `${post['url']}#comments`, stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.text('Lời bình ('),
                                                            this.output(`r1k112r14_k11l2143o1-${post['id']}`, parentElement, true, [], (parentElement: any) => post['comment_count']),
                                                            this.text(')')
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                            ], (post: any) => post['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-14-case_1-div-1-foreach-2", 1, ["blog"])
                                        }),
                                        this.text('                '),
                                        this.html(`r1k112r14_k112`, "div", parentElement,
                                            __sc54,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r14_k1121`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: blog['entries_url'], factory: () => blog['entries_url'], stateKeys: ["blog"] } } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.view_all_posts') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r14_k1122`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: blog['rss_url'], factory: () => blog['rss_url'], stateKeys: ["blog"] } } },
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.rss_feed') ?? ''))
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
                            this.reactive(`r1k112r15_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'music') {
                                    reactiveContents.push(
                                    this.html(`r1k112r15_k11`, "div", parentElement,
                                        __sc55,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r15_k11r1`, "if", parentReactive, parentElement, ["audioConfig", "blogSettings"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (!audioConfig['enabled'] && blogSettings['music_title'] === '') {
                                                reactiveContents.push(
                                                this.html(`r1k112r15_k11r1k11`, "div", parentElement,
                                                    __sc15,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    Chưa bật nhạc nền. Chủ blog có thể chọn HTML5 Audio, Spotify, SoundCloud hoặc YouTube trong Blog Studio.'),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r15_k11r2`, "if", parentReactive, parentElement, ["audioConfig", "blogSettings"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (audioConfig['enabled'] || blogSettings['music_title'] !== '') {
                                                reactiveContents.push(
                                                this.html(`r1k112r15_k11r2k11`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r15_k11r2k111`, "div", parentElement, {}, (parentElement: any) => [
                                                        this.html(`r1k112r15_k11r2k1111`, "strong", parentElement, {}, (parentElement: any) => [
                                                            this.text('🎵 '),
                                                            this.output(`r1k112r15_k11r2k1111o1`, parentElement, true, ["audioConfig", "blogSettings"], (parentElement: any) => audioConfig['title'] !== '' ? audioConfig['title'] : blogSettings['music_title'])
                                                        ])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.reactive(`r1k112r15_k11r2k11r1`, "if", parentReactive, parentElement, ["audioConfig"], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if ((audioConfig['artist'] ?? '') !== '') {
                                                            reactiveContents.push(
                                                            this.html(`r1k112r15_k11r2k11r1k11`, "div", parentElement,
                                                                __sc56,
                                                                (parentElement: any) => [
                                                                this.output(`r1k112r15_k11r2k11r1k11o1`, parentElement, true, ["audioConfig"], (parentElement: any) => audioConfig['artist'])
                                                                ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                    '),
                                                    this.reactive(`r1k112r15_k11r2k11r2`, "if", parentReactive, parentElement, ["audioConfig"], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (audioConfig['provider'] === 'youtube' && audioConfig['embed_url'] !== '') {
                                                            reactiveContents.push(
                                                            this.html(`r1k112r15_k11r2k11r2k11`, "div", parentElement,
                                                                __sc57,
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                        '),
                                                                this.html(`r1k112r15_k11r2k11r2k111`, "iframe", parentElement, { attrs: { "width": { type: 'static', value: "220" }, "height": { type: 'static', value: "200" }, "style": { type: 'static', value: "width:100%;min-width:220px;min-height:200px;border:0;border-radius:4px;" }, "title": { type: 'static', value: "YouTube Blog Module" }, "allow": { type: 'static', value: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" }, "allowfullscreen": { type: 'static', value: true }, "referrerpolicy": { type: 'static', value: "strict-origin-when-cross-origin" }, "src": { type: 'binding', value: audioConfig['embed_url'], factory: () => audioConfig['embed_url'], stateKeys: ["audioConfig"] } } }),
                                                                this.text('\n'),
                                                                this.text('                    ')
                                                                ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                    '),
                                                    this.reactive(`r1k112r15_k11r2k11r3`, "if", parentReactive, parentElement, ["audioConfig", "blogSettings"], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (blogSettings['music_url'] !== '' && (audioConfig['provider'] ?? 'none') === 'none') {
                                                            reactiveContents.push(
                                                            this.html(`r1k112r15_k11r2k11r3k11`, "div", parentElement,
                                                                __sc58,
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                        '),
                                                                this.html(`r1k112r15_k11r2k11r3k111`, "a", parentElement,
                                                                    { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener noreferrer" }, "href": { type: 'binding', value: blogSettings['music_url'], factory: () => blogSettings['music_url'], stateKeys: ["blogSettings"] } } },
                                                                    (parentElement: any) => [
                                                                    this.text('Nghe bài hát ↗')
                                                                    ]),
                                                                this.text('\n'),
                                                                this.text('                    ')
                                                                ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                ')
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('            ')
                                        ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r16_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'guestbook') {
                                    reactiveContents.push(
                                    this.html(`r1k112r16_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r16_k11r1`, "if", parentReactive, parentElement, ["guestbookEntries"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(guestbookEntries) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r16_k11r1k11`, "p", parentElement,
                                                    __sc59,
                                                    (parentElement: any) => [
                                                    this.text('Chưa có lưu bút nào.')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r16_k11l2`, "foreach", parentReactive, parentElement, ["guestbookEntries"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(guestbookEntries, (gb: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`r1k112r16_k11l21-${gb['id']}`, "div", parentElement,
                                                    __sc60,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r16_k11l211-${gb['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                        this.html(`r1k112r16_k11l2111-${gb['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                            this.html(`r1k112r16_k11l21111-${gb['id']}`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: gb['author_url'], factory: () => gb['author_url'], stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.output(`r1k112r16_k11l21111o1-${gb['id']}`, parentElement, true, [], (parentElement: any) => gb['author_name'])
                                                                ])
                                                        ]),
                                                        this.text(' '),
                                                        this.html(`r1k112r16_k11l2112-${gb['id']}`, "small", parentElement,
                                                            __sc46,
                                                            (parentElement: any) => [
                                                            this.output(`r1k112r16_k11l2112o1-${gb['id']}`, parentElement, true, [], (parentElement: any) => gb['created_label'])
                                                            ])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r16_k11l212-${gb['id']}`, "div", parentElement,
                                                        __sc61,
                                                        (parentElement: any) => [
                                                        this.output(`r1k112r16_k11l212o1-${gb['id']}`, parentElement, false, [], (parentElement: any) => gb['content_html'])
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                            ], (gb: any) => gb['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-16-case_1-div-1-foreach-2", 1, [])
                                        }),
                                        this.text('                '),
                                        this.html(`r1k112r16_k111`, "a", parentElement,
                                            { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: blog['guestbook_url'], factory: () => blog['guestbook_url'], stateKeys: ["blog"] } } },
                                            (parentElement: any) => [
                                            this.text('Mở Sổ lưu bút →')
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
                            this.reactive(`r1k112r17_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'recent_comments') {
                                    reactiveContents.push(
                                    this.html(`r1k112r17_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r17_k11r1`, "if", parentReactive, parentElement, ["recentComments"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(recentComments) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r17_k11r1k11`, "p", parentElement,
                                                    __sc35,
                                                    (parentElement: any) => [
                                                    this.text('Chưa có bình luận mới.')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r17_k11r2`, "if", parentReactive, parentElement, ["recentComments"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(recentComments) > 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r17_k11r2k11`, "ul", parentElement,
                                                    __sc39,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.reactive(`r1k112r17_k11r2k11l1`, "foreach", parentReactive, parentElement, ["recentComments"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(recentComments, (cm: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`r1k112r17_k11r2k11l11-${cm['id']}`, "li", parentElement, {}, (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                        '),
                                                                this.html(`r1k112r17_k11r2k11l111-${cm['id']}`, "a", parentElement,
                                                                    { attrs: { "href": { type: 'binding', value: cm['post_url'], factory: () => cm['post_url'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.html(`r1k112r17_k11r2k11l1111-${cm['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                                        this.output(`r1k112r17_k11r2k11l1111o1-${cm['id']}`, parentElement, true, [], (parentElement: any) => cm['author_name'])
                                                                    ]),
                                                                    this.text(': '),
                                                                    this.html(`r1k112r17_k11r2k11l1112-${cm['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                        this.output(`r1k112r17_k11r2k11l1112o1-${cm['id']}`, parentElement, false, [], (parentElement: any) => cm['excerpt_html'])
                                                                    ])
                                                                    ]),
                                                                this.text('\n'),
                                                                this.text('                    ')
                                                            ]),
                                                            this.text('\n')
                                                        ], (cm: any) => cm['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-17-case_1-div-1-rc-if-2-case_1-ul-1-foreach-1", 1, [])
                                                    }),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r18_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'visitors') {
                                    reactiveContents.push(
                                    this.html(`r1k112r18_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r18_k11r1`, "if", parentReactive, parentElement, ["visitors"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(visitors) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r18_k11r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.profile.no_visitors') ?? ''))
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r18_k11l2`, "foreach", parentReactive, parentElement, ["visitors"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(visitors, (visitor: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`r1k112r18_k11l21-${visitor['id']}`, "div", parentElement,
                                                    __sc62,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r18_k11l211-${visitor['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: visitor['avatar_url'], factory: () => visitor['avatar_url'], stateKeys: [] } } }),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r18_k11l212-${visitor['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r18_k11l2121-${visitor['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                            this.html(`r1k112r18_k11l21211-${visitor['id']}`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: visitor['profile_url'], factory: () => visitor['profile_url'], stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.output(`r1k112r18_k11l21211o1-${visitor['id']}`, parentElement, true, [], (parentElement: any) => visitor['display_name'])
                                                                ])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r18_k11l2122-${visitor['id']}`, "small", parentElement,
                                                            __sc46,
                                                            (parentElement: any) => [
                                                            this.output(`r1k112r18_k11l2122o1-${visitor['id']}`, parentElement, true, [], (parentElement: any) => visitor['visited_label'])
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                            ], (visitor: any) => visitor['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-18-case_1-div-1-foreach-2", 1, [])
                                        }),
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r19_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'favorite_blogs') {
                                    reactiveContents.push(
                                    this.html(`r1k112r19_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r19_k11r1`, "if", parentReactive, parentElement, ["favoriteBlogs"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(favoriteBlogs) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r19_k11r1k11`, "p", parentElement,
                                                    __sc35,
                                                    (parentElement: any) => [
                                                    this.text('Chưa thêm Blog yêu thích nào.')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.reactive(`r1k112r19_k11r2`, "if", parentReactive, parentElement, ["favoriteBlogs"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(favoriteBlogs) > 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r19_k11r2k11`, "ul", parentElement,
                                                    __sc39,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.reactive(`r1k112r19_k11r2k11l1`, "foreach", parentReactive, parentElement, ["favoriteBlogs"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(favoriteBlogs, (fb: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`r1k112r19_k11r2k11l11-${fb['id']}`, "li", parentElement, {}, (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                        '),
                                                                this.html(`r1k112r19_k11r2k11l111-${fb['id']}`, "a", parentElement,
                                                                    { attrs: { "href": { type: 'binding', value: fb['url'], factory: () => fb['url'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.text('★ '),
                                                                    this.output(`r1k112r19_k11r2k11l111o1-${fb['id']}`, parentElement, true, [], (parentElement: any) => fb['title']),
                                                                    this.text(' ('),
                                                                    this.output(`r1k112r19_k11r2k11l111o2-${fb['id']}`, parentElement, true, [], (parentElement: any) => fb['owner_name']),
                                                                    this.text(')')
                                                                    ]),
                                                                this.text('\n'),
                                                                this.text('                    ')
                                                            ]),
                                                            this.text('\n')
                                                        ], (fb: any) => fb['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-19-case_1-div-1-rc-if-2-case_1-ul-1-foreach-1", 1, [])
                                                    }),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('            ')
                                    ]),
                                    this.text('\n')
                                    );
                                }
                                return reactiveContents;
                            }),
                            this.text('\n'),
                            this.text('            '),
                            this.reactive(`r1k112r20_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'photos') {
                                    reactiveContents.push(
                                    this.html(`r1k112r20_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r20_k11r1`, "if", parentReactive, parentElement, ["photos"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(photos) === 0) {
                                                reactiveContents.push(
                                                this.html(`r1k112r20_k11r1k11`, "p", parentElement,
                                                    __sc59,
                                                    (parentElement: any) => [
                                                    this.text('Album chưa có ảnh.')
                                                    ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                '),
                                        this.html(`r1k112r20_k111`, "div", parentElement,
                                            __sc63,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.reactive(`r1k112r20_k111l1`, "foreach", parentReactive, parentElement, ["photos"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(photos, (ph: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`r1k112r20_k111l11-${ph['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: ph['page_url'], factory: () => ph['page_url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                        '),
                                                        this.html(`r1k112r20_k111l111-${ph['id']}`, "img", parentElement, { attrs: { "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: ph['url'], factory: () => ph['url'], stateKeys: [] }, "alt": { type: 'binding', value: ph['caption'] !== '' ? ph['caption'] : ph['album'], factory: () => ph['caption'] !== '' ? ph['caption'] : ph['album'], stateKeys: [] } } }),
                                                        this.text('\n'),
                                                        this.text('                    ')
                                                        ]),
                                                    this.text('\n')
                                                ], (ph: any) => ph['id'], true, "rc-if-1-case_1-section-1-div-2-rc-if-20-case_1-div-1-div-1-foreach-1", 1, [])
                                            }),
                                            this.text('                ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k112r20_k112`, "a", parentElement,
                                            { attrs: { "href": { type: 'binding', value: `${blog['home_url']}/album`, factory: () => `${blog['home_url']}/album`, stateKeys: ["blog"] } } },
                                            (parentElement: any) => [
                                            this.text('Xem album →')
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
                            this.reactive(`r1k112r21_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'counter') {
                                    reactiveContents.push(
                                    this.html(`r1k112r21_k11`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.html(`r1k112r21_k111`, "div", parentElement,
                                            __sc64,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r21_k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.portal.pageviews') ?? '')),
                                                this.text(':')
                                            ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r21_k1112`, "strong", parentElement, {}, (parentElement: any) => [
                                                this.output(`r1k112r21_k1112o1`, parentElement, true, ["blog"], (parentElement: any) => blog['pageview_count'])
                                            ]),
                                            this.text('\n'),
                                            this.text('                ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                '),
                                        this.reactive(`r1k112r21_k11l1`, "foreach", parentReactive, parentElement, ["blog"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(blog['stats'] ?? [], (st: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`r1k112r21_k11l11-${st['key']}`, "div", parentElement,
                                                    __sc64,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r21_k11l111-${st['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.output(`r1k112r21_k11l111o1-${st['key']}`, parentElement, true, [], (parentElement: any) => st['label']),
                                                        this.text(':')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                    '),
                                                    this.html(`r1k112r21_k11l112-${st['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.output(`r1k112r21_k11l112o1-${st['key']}`, parentElement, true, [], (parentElement: any) => st['value'])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                ')
                                                    ]),
                                                this.text('\n')
                                            ], (st: any) => st['key'], true, "rc-if-1-case_1-section-1-div-2-rc-if-21-case_1-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                '),
                                        this.html(`r1k112r21_k112`, "div", parentElement,
                                            __sc65,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r21_k1121`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.portal.online_now') ?? '')),
                                                this.text(':')
                                            ]),
                                            this.text('\n'),
                                            this.text('                    '),
                                            this.html(`r1k112r21_k1122`, "span", parentElement,
                                                __sc20,
                                                (parentElement: any) => [
                                                this.text('● '),
                                                this.output(`r1k112r21_k1122o1`, parentElement, true, ["blog"], (parentElement: any) => blog['online_count']),
                                                this.text(' đang xem')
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
                            this.reactive(`r1k112r22_`, "if", parentReactive, parentElement, ["mod"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (mod['module_type'] === 'custom_rich') {
                                    reactiveContents.push(
                                    this.html(`r1k112r22_k11`, "div", parentElement,
                                        __sc66,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                '),
                                        this.output(`r1k112r22_k11o1`, parentElement, false, ["mod"], (parentElement: any) => mod['config']['rendered_html'] ?? ''),
                                        this.text('\n'),
                                        this.text('            ')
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