import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.community.index';
const __VIEW_NAMESPACE__ = 'web.modules.community.';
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
    prerenderSections: ["html:lang","meta:title","meta:description"]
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
    searchQuery?: string;
    searchType?: string;
    searchTypes?: Record<string, any>[];
    results?: Record<string, any>[];
    dailyBlogs?: Record<string, any>[];
    notices?: Record<string, any>[];
    hotTopics?: Record<string, any>[];
    featuredBloggers?: Record<string, any>[];
    latestPosts?: Record<string, any>[];
    showDashboard?: boolean;
    latestBlast?: Record<string, any>;
    emoticons?: Record<string, any>[];
    blastMoods?: Record<string, any>[];
    feedItems?: Record<string, any>[];
    prevUrl?: string;
    nextUrl?: string;
    pendingRequests?: Record<string, any>[];
    showWelcome?: boolean;
    themeSamples?: Record<string, any>[];
    myStats?: Record<string, any>[];
    myUrl?: string;
    metaTitle?: string;
    metaDescription?: string;
    myPosts?: Record<string, any>[];
    activity?: Record<string, any>[];
    myFriends?: Record<string, any>[];
    newMembers?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', searchQuery = '', searchType = 'post', searchTypes = [], results = [], dailyBlogs = [], notices = [], hotTopics = [], featuredBloggers = [], latestPosts = [], showDashboard = false, latestBlast = {}, emoticons = [], blastMoods = [], feedItems = [], prevUrl = '', nextUrl = '', pendingRequests = [], showWelcome = false, themeSamples = [], myStats = [], myUrl = '', metaTitle = '', metaDescription = '', myPosts = [], activity = [], myFriends = [], newMembers = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; searchQuery?: string; searchType?: string; searchTypes?: Record<string, any>[]; results?: Record<string, any>[]; dailyBlogs?: Record<string, any>[]; notices?: Record<string, any>[]; hotTopics?: Record<string, any>[]; featuredBloggers?: Record<string, any>[]; latestPosts?: Record<string, any>[]; showDashboard?: boolean; latestBlast?: Record<string, any>; emoticons?: Record<string, any>[]; blastMoods?: Record<string, any>[]; feedItems?: Record<string, any>[]; prevUrl?: string; nextUrl?: string; pendingRequests?: Record<string, any>[]; showWelcome?: boolean; themeSamples?: Record<string, any>[]; myStats?: Record<string, any>[]; myUrl?: string; metaTitle?: string; metaDescription?: string; myPosts?: Record<string, any>[]; activity?: Record<string, any>[]; myFriends?: Record<string, any>[]; newMembers?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('searchQuery', searchQuery);
        __STATE__.__.register('searchType', searchType);
        __STATE__.__.register('searchTypes', searchTypes);
        __STATE__.__.register('results', results);
        __STATE__.__.register('dailyBlogs', dailyBlogs);
        __STATE__.__.register('notices', notices);
        __STATE__.__.register('hotTopics', hotTopics);
        __STATE__.__.register('featuredBloggers', featuredBloggers);
        __STATE__.__.register('latestPosts', latestPosts);
        __STATE__.__.register('showDashboard', showDashboard);
        __STATE__.__.register('latestBlast', latestBlast);
        __STATE__.__.register('emoticons', emoticons);
        __STATE__.__.register('blastMoods', blastMoods);
        __STATE__.__.register('feedItems', feedItems);
        __STATE__.__.register('prevUrl', prevUrl);
        __STATE__.__.register('nextUrl', nextUrl);
        __STATE__.__.register('pendingRequests', pendingRequests);
        __STATE__.__.register('showWelcome', showWelcome);
        __STATE__.__.register('themeSamples', themeSamples);
        __STATE__.__.register('myStats', myStats);
        __STATE__.__.register('myUrl', myUrl);
        __STATE__.__.register('metaTitle', metaTitle);
        __STATE__.__.register('metaDescription', metaDescription);
        __STATE__.__.register('myPosts', myPosts);
        __STATE__.__.register('activity', activity);
        __STATE__.__.register('myFriends', myFriends);
        __STATE__.__.register('newMembers', newMembers);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.searchQuery = (__next: any) => { searchQuery = __next; updateStateByKey('searchQuery', __next); };
        __UPDATE_DATA_TRAIT__.searchType = (__next: any) => { searchType = __next; updateStateByKey('searchType', __next); };
        __UPDATE_DATA_TRAIT__.searchTypes = (__next: any) => { searchTypes = __next; updateStateByKey('searchTypes', __next); };
        __UPDATE_DATA_TRAIT__.results = (__next: any) => { results = __next; updateStateByKey('results', __next); };
        __UPDATE_DATA_TRAIT__.dailyBlogs = (__next: any) => { dailyBlogs = __next; updateStateByKey('dailyBlogs', __next); };
        __UPDATE_DATA_TRAIT__.notices = (__next: any) => { notices = __next; updateStateByKey('notices', __next); };
        __UPDATE_DATA_TRAIT__.hotTopics = (__next: any) => { hotTopics = __next; updateStateByKey('hotTopics', __next); };
        __UPDATE_DATA_TRAIT__.featuredBloggers = (__next: any) => { featuredBloggers = __next; updateStateByKey('featuredBloggers', __next); };
        __UPDATE_DATA_TRAIT__.latestPosts = (__next: any) => { latestPosts = __next; updateStateByKey('latestPosts', __next); };
        __UPDATE_DATA_TRAIT__.showDashboard = (__next: any) => { showDashboard = __next; updateStateByKey('showDashboard', __next); };
        __UPDATE_DATA_TRAIT__.latestBlast = (__next: any) => { latestBlast = __next; updateStateByKey('latestBlast', __next); };
        __UPDATE_DATA_TRAIT__.emoticons = (__next: any) => { emoticons = __next; updateStateByKey('emoticons', __next); };
        __UPDATE_DATA_TRAIT__.blastMoods = (__next: any) => { blastMoods = __next; updateStateByKey('blastMoods', __next); };
        __UPDATE_DATA_TRAIT__.feedItems = (__next: any) => { feedItems = __next; updateStateByKey('feedItems', __next); };
        __UPDATE_DATA_TRAIT__.prevUrl = (__next: any) => { prevUrl = __next; updateStateByKey('prevUrl', __next); };
        __UPDATE_DATA_TRAIT__.nextUrl = (__next: any) => { nextUrl = __next; updateStateByKey('nextUrl', __next); };
        __UPDATE_DATA_TRAIT__.pendingRequests = (__next: any) => { pendingRequests = __next; updateStateByKey('pendingRequests', __next); };
        __UPDATE_DATA_TRAIT__.showWelcome = (__next: any) => { showWelcome = __next; updateStateByKey('showWelcome', __next); };
        __UPDATE_DATA_TRAIT__.themeSamples = (__next: any) => { themeSamples = __next; updateStateByKey('themeSamples', __next); };
        __UPDATE_DATA_TRAIT__.myStats = (__next: any) => { myStats = __next; updateStateByKey('myStats', __next); };
        __UPDATE_DATA_TRAIT__.myUrl = (__next: any) => { myUrl = __next; updateStateByKey('myUrl', __next); };
        __UPDATE_DATA_TRAIT__.metaTitle = (__next: any) => { metaTitle = __next; updateStateByKey('metaTitle', __next); };
        __UPDATE_DATA_TRAIT__.metaDescription = (__next: any) => { metaDescription = __next; updateStateByKey('metaDescription', __next); };
        __UPDATE_DATA_TRAIT__.myPosts = (__next: any) => { myPosts = __next; updateStateByKey('myPosts', __next); };
        __UPDATE_DATA_TRAIT__.activity = (__next: any) => { activity = __next; updateStateByKey('activity', __next); };
        __UPDATE_DATA_TRAIT__.myFriends = (__next: any) => { myFriends = __next; updateStateByKey('myFriends', __next); };
        __UPDATE_DATA_TRAIT__.newMembers = (__next: any) => { newMembers = __next; updateStateByKey('newMembers', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "searchQuery", "searchType", "searchTypes", "results", "dailyBlogs", "notices", "hotTopics", "featuredBloggers", "latestPosts", "showDashboard", "latestBlast", "emoticons", "blastMoods", "feedItems", "prevUrl", "nextUrl", "pendingRequests", "showWelcome", "themeSamples", "myStats", "myUrl", "metaTitle", "metaDescription", "myPosts", "activity", "myFriends", "newMembers"];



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
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "searchQuery": searchQuery, "searchType": searchType});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-home" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc5 = { classes: [{ type: 'static', value: "y360-me" }] };
            const __sc6 = { classes: [{ type: 'static', value: "y360-stats" }] };
            const __sc7 = { classes: [{ type: 'static', value: "y360-shortcuts" }] };
            const __sc8 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'static', value: "/viet-bai" } } };
            const __sc9 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'static', value: "/cai-dat-blog" } } };
            const __sc10 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;" } } };
            const __sc11 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc12 = { attrs: { "href": { type: 'static', value: "/cong-dong" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-home-friends" }] };
            const __sc14 = { classes: [{ type: 'static', value: "y360-home-main" }] };
            const __sc15 = { classes: [{ type: 'static', value: "y360-blast-banner" }] };
            const __sc16 = { classes: [{ type: 'static', value: "y360-blast-icon" }] };
            const __sc17 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/blast" } } };
            const __sc18 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc19 = { attrs: { "style": { type: 'static', value: "display:flex;gap:8px;flex-wrap:wrap;align-items:center;" } } };
            const __sc20 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "name": { type: 'static', value: "mood_type" }, "style": { type: 'static', value: "width:auto;" }, "aria-label": { type: 'static', value: "Sắc thái Blast" } } };
            const __sc21 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "name": { type: 'static', value: "icon" }, "style": { type: 'static', value: "width:auto;" }, "aria-label": { type: 'static', value: "Biểu tượng cảm xúc" } } };
            const __sc22 = { classes: [{ type: 'static', value: "y360-post-card" }] };
            const __sc23 = { classes: [{ type: 'static', value: "y360-post-meta" }] };
            const __sc24 = { classes: [{ type: 'static', value: "y360-badge" }] };
            const __sc25 = { classes: [{ type: 'static', value: "y360-blast-banner" }], attrs: { "style": { type: 'static', value: "margin:6px 0 0;" } } };
            const __sc26 = { attrs: { "style": { type: 'static', value: "display:flex;justify-content:space-between;margin-top:14px;" } } };
            const __sc27 = { classes: [{ type: 'static', value: "y360-daily" }] };
            const __sc28 = { classes: [{ type: 'static', value: "y360-daily-pages" }] };
            const __sc29 = { classes: [{ type: 'static', value: "y360-latest" }] };
            const __sc30 = { attrs: { "href": { type: 'static', value: "/thong-bao" } } };
            const __sc31 = { attrs: { "href": { type: 'static', value: "/viet-bai" } } };
            const __sc32 = { classes: [{ type: 'static', value: "y360-notice" }] };
            const __sc33 = { classes: [{ type: 'static', value: "y360-topic" }] };
            const __sc34 = { classes: [{ type: 'static', value: "y360-subtabs" }], attrs: { "aria-label": { type: 'static', value: "Mục trong Cộng đồng" } } };
            const __sc35 = { classes: [{ type: 'static', value: "y360-tab-link" }, { type: 'static', value: "is-active" }], attrs: { "href": { type: 'static', value: "/cong-dong" } } };
            const __sc36 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "href": { type: 'static', value: "/nhom" } } };
            const __sc37 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "href": { type: 'static', value: "/danh-gia" } } };
            const __sc38 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-search-results" }] };
            const __sc39 = { classes: [{ type: 'static', value: "y360-community" }] };
            const __sc40 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-hero" }] };
            const __sc41 = { attrs: { "src": { type: 'static', value: "/static/saola/decor/classic/joinus.jpg" }, "alt": { type: 'static', value: "" } } };
            const __sc42 = { classes: [{ type: 'static', value: "y360-hero-join" }] };
            const __sc43 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "href": { type: 'static', value: "/dang-ky" } } };
            const __sc44 = { attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
            const __sc45 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "y360-bloggers" }] };
            const __sc46 = { attrs: { "style": { type: 'static', value: "text-align:right;margin:8px 0 0;" } } };
            const __sc47 = { classes: [{ type: 'static', value: "y360-bullets" }] };
            const __sc48 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'static', value: "/dang-nhap" } } };
            const __sc49 = { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'static', value: "y360-iconbody" }, { type: 'static', value: "is-idea" }] };
            const __sc50 = { classes: [{ type: 'static', value: "y360-more-line" }] };
            const __sc51 = { attrs: { "href": { type: 'static', value: "/nhom" } } };
            const __sc52 = { classes: [{ type: 'static', value: "y360-samples" }] };
            const __sc53 = { attrs: { "href": { type: 'static', value: "/kho-giao-dien" } } };
            const __sc54 = { classes: [{ type: 'static', value: "y360-linkhub" }], attrs: { "aria-label": { type: 'static', value: "Khám phá" } } };
            const __sc55 = { attrs: { "href": { type: 'static', value: "/" } } };
            const __sc56 = { attrs: { "href": { type: 'static', value: "/ban-be" } } };
            const __sc57 = { attrs: { "href": { type: 'static', value: "/danh-gia" } } };
            const __sc58 = { classes: [{ type: 'static', value: "y360-linkhub-all" }], attrs: { "href": { type: 'static', value: "/cong-dong" } } };
            const __sc59 = { attrs: { "href": { type: 'static', value: "/cai-dat" } } };
            const __sc60 = { attrs: { "href": { type: 'static', value: "/tin-nhan" } } };
            const __sc61 = { attrs: { "href": { type: 'static', value: "/cai-dat#doi-mat-khau" } } };
            const __sc62 = { attrs: { "href": { type: 'static', value: "/dang-ky" } } };
            const __sc63 = { attrs: { "href": { type: 'static', value: "/quen-mat-khau" } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["metaTitle"] }, () => metaTitle);
            this.section('meta:description', { type: 'reactive', contentType: 'text', stateKeys: ["metaDescription"] }, () => metaDescription);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.text('\n'),
            this.text('        '),
            this.reactive(`scontent-r1`, "if", parentReactive, parentElement, ["showDashboard"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (showDashboard) {
                    reactiveContents.push(
                    this.html(`scontent-r1k11`, "div", parentElement,
                        __sc1,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k111`, "aside", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r1k1111`, "section", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11111`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k111111`, "span", parentElement, {}, (parentElement: any) => [
                                        this.output(`scontent-r1k111111o1`, parentElement, true, ["authUser"], (parentElement: any) => authUser['display_name'])
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11112`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-r1k111121`, "div", parentElement,
                                        __sc5,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-r1k1111211`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: authUser['avatar_url'], factory: () => authUser['avatar_url'], stateKeys: ["authUser"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-r1k1111212`, "div", parentElement, {}, (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-r1k11112121`, "strong", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-r1k11112121o1`, parentElement, true, ["authUser"], (parentElement: any) => '@' + authUser['username'])
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-r1k11112122`, "div", parentElement, {}, (parentElement: any) => [
                                                this.html(`scontent-r1k111121221`, "a", parentElement,
                                                    { attrs: { "href": { type: 'binding', value: myUrl, factory: () => myUrl, stateKeys: ["myUrl"] } } },
                                                    (parentElement: any) => [
                                                    this.text(String(App.Helper.trans('y360.nav.my_360') ?? ''))
                                                    ])
                                            ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                        ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-r1k111122`, "div", parentElement,
                                        __sc6,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-r1k111122l1`, "foreach", parentReactive, parentElement, ["myStats"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(myStats, (s: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-r1k111122l11-${s['key']}`, "a", parentElement,
                                                    { attrs: { "href": { type: 'binding', value: s['url'], factory: () => s['url'], stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.html(`scontent-r1k111122l111-${s['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k111122l111o1-${s['key']}`, parentElement, true, [], (parentElement: any) => s['value'])
                                                    ]),
                                                    this.html(`scontent-r1k111122l112-${s['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k111122l112o1-${s['key']}`, parentElement, true, [], (parentElement: any) => s['label'])
                                                    ])
                                                    ]),
                                                this.text('\n')
                                            ], (s: any) => s['key'], true, "block-content-rc-if-1-case_1-div-1-aside-1-section-1-div-2-div-2-foreach-1", 1, [])
                                        }),
                                        this.text('                        ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-r1k111123`, "p", parentElement,
                                        __sc7,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-r1k1111231`, "a", parentElement,
                                            __sc8,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.nav.write') ?? ''))
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-r1k1111232`, "a", parentElement,
                                            __sc9,
                                            (parentElement: any) => [
                                            this.text('Thiết kế blog')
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
                            this.html(`scontent-r1k1112`, "section", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11121`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k111211`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.home.pending_requests') ?? ''))
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11122`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11122r1`, "if", parentReactive, parentElement, ["pendingRequests"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(pendingRequests) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-r1k11122r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.home.no_pending') ?? ''))
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11122l2`, "foreach", parentReactive, parentElement, ["pendingRequests"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(pendingRequests, (req: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-r1k11122l21-${req['id']}`, "div", parentElement,
                                                __sc10,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11122l211-${req['id']}`, "a", parentElement,
                                                    { attrs: { "href": { type: 'binding', value: `/${req['username']}`, factory: () => `/${req['username']}`, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.output(`scontent-r1k11122l211o1-${req['id']}`, parentElement, true, [], (parentElement: any) => req['display_name'])
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11122l212-${req['id']}`, "form", parentElement,
                                                    { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: `/ban-be/${req['id']}/chap-nhan`, factory: () => `/ban-be/${req['id']}/chap-nhan`, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k11122l2121-${req['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k11122l2122-${req['id']}`, "button", parentElement,
                                                        __sc11,
                                                        (parentElement: any) => [
                                                        this.output(`scontent-r1k11122l2122o1-${req['id']}`, parentElement, true, [], (parentElement: any) => App.Helper.trans('y360.friends.accept'))
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                        ], (req: any) => req['id'], true, "block-content-rc-if-1-case_1-div-1-aside-1-section-2-div-2-foreach-2", 1, ["csrfToken"])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r1k1113`, "section", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11131`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k111311`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Bạn bè của tôi')
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11132`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11132r1`, "if", parentReactive, parentElement, ["myFriends"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(myFriends) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-r1k11132r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text('Chưa có bạn nào. Ghé '),
                                                this.html(`scontent-r1k11132r1k111`, "a", parentElement,
                                                    __sc12,
                                                    (parentElement: any) => [
                                                    this.text('Cộng đồng')
                                                    ]),
                                                this.text(' để làm quen.')
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.html(`scontent-r1k111321`, "div", parentElement,
                                        __sc13,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-r1k111321l1`, "foreach", parentReactive, parentElement, ["myFriends"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(myFriends, (f: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-r1k111321l11-${f['username']}`, "a", parentElement,
                                                    { classes: [{ type: 'dynamic', factory: () => `${f['online'] ? 'is-online' : ''}`, stateKeys: [] }], attrs: { "href": { type: 'binding', value: `/${f['username']}`, factory: () => `/${f['username']}`, stateKeys: [] }, "title": { type: 'binding', value: `${f['name']}${f['online'] ? ' (đang trực tuyến)' : ''}`, factory: () => `${f['name']}${f['online'] ? ' (đang trực tuyến)' : ''}`, stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k111321l111-${f['username']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: f['avatar'], factory: () => f['avatar'], stateKeys: [] } } }),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k111321l112-${f['username']}`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k111321l112o1-${f['username']}`, parentElement, true, [], (parentElement: any) => f['name'])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n')
                                            ], (f: any) => f['username'], true, "block-content-rc-if-1-case_1-div-1-aside-1-section-3-div-2-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                        ')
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
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k112`, "div", parentElement,
                            __sc14,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r1k1121`, "section", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11211`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k112111`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.blast.heading') ?? ''))
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11212`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11212r1`, "if", parentReactive, parentElement, ["latestBlast"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(latestBlast) > 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-r1k11212r1k11`, "div", parentElement,
                                                __sc15,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11212r1k111`, "span", parentElement,
                                                    __sc16,
                                                    (parentElement: any) => [
                                                    this.output(`scontent-r1k11212r1k111o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['symbol'])
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11212r1k112`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k11212r1k1121`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k11212r1k1121o1`, parentElement, false, ["latestBlast"], (parentElement: any) => latestBlast['content_html'])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.reactive(`scontent-r1k11212r1k112r1`, "if", parentReactive, parentElement, ["latestBlast"], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (latestBlast['link'] !== '') {
                                                            reactiveContents.push(
                                                            this.html(`scontent-r1k11212r1k112r1k11`, "span", parentElement, {}, (parentElement: any) => [
                                                                this.text(' · '),
                                                                this.html(`scontent-r1k11212r1k112r1k111`, "a", parentElement,
                                                                    { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener noreferrer" }, "href": { type: 'binding', value: latestBlast['link'], factory: () => latestBlast['link'], stateKeys: ["latestBlast"] } } },
                                                                    (parentElement: any) => [
                                                                    this.output(`scontent-r1k11212r1k112r1k111o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['link'])
                                                                    ])
                                                            ]),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                                · '),
                                                    this.html(`scontent-r1k11212r1k1122`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: latestBlast['url'], factory: () => latestBlast['url'], stateKeys: ["latestBlast"] } } },
                                                        (parentElement: any) => [
                                                        this.text('Trả lời ('),
                                                        this.output(`scontent-r1k11212r1k1122o1`, parentElement, true, ["latestBlast"], (parentElement: any) => latestBlast['reply_count']),
                                                        this.text(')')
                                                        ]),
                                                    this.text('\n'),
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
                                    this.text('                        '),
                                    this.html(`scontent-r1k112121`, "form", parentElement,
                                        __sc17,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-r1k1121211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-r1k1121212`, "div", parentElement,
                                            __sc18,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-r1k11212121`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "name": { type: 'static', value: "content" }, "maxlength": { type: 'static', value: "150" }, "required": { type: 'static', value: true }, "placeholder": { type: 'binding', value: App.Helper.trans('y360.blast.placeholder'), factory: () => App.Helper.trans('y360.blast.placeholder'), stateKeys: [] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-r1k1121213`, "div", parentElement,
                                            __sc19,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-r1k11212131`, "select", parentElement,
                                                __sc20,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-r1k11212131l1`, "foreach", parentReactive, parentElement, ["blastMoods"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(blastMoods, (bm: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-r1k11212131l11-${bm['key']}`, "option", parentElement,
                                                            { attrs: { "value": { type: 'binding', value: bm['key'], factory: () => bm['key'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`scontent-r1k11212131l11o1-${bm['key']}`, parentElement, true, [], (parentElement: any) => bm['symbol']),
                                                            this.text(' '),
                                                            this.output(`scontent-r1k11212131l11o2-${bm['key']}`, parentElement, true, [], (parentElement: any) => bm['label'])
                                                            ]),
                                                        this.text('\n')
                                                    ], (bm: any) => bm['key'], true, "block-content-rc-if-1-case_1-div-1-div-2-section-1-div-2-form-1-div-3-select-1-foreach-1", 1, [])
                                                }),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-r1k11212132`, "select", parentElement,
                                                __sc21,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-r1k11212132l1`, "foreach", parentReactive, parentElement, ["emoticons"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(emoticons, (emo: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-r1k11212132l11-${emo['key']}`, "option", parentElement,
                                                            { attrs: { "value": { type: 'binding', value: emo['key'], factory: () => emo['key'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`scontent-r1k11212132l11o1-${emo['key']}`, parentElement, true, [], (parentElement: any) => emo['symbol']),
                                                            this.text(' '),
                                                            this.output(`scontent-r1k11212132l11o2-${emo['key']}`, parentElement, true, [], (parentElement: any) => emo['label'])
                                                            ]),
                                                        this.text('\n')
                                                    ], (emo: any) => emo['key'], true, "block-content-rc-if-1-case_1-div-1-div-2-section-1-div-2-form-1-div-3-select-2-foreach-1", 1, [])
                                                }),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-r1k11212133`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "name": { type: 'static', value: "link" }, "type": { type: 'static', value: "url" }, "style": { type: 'static', value: "flex:1;min-width:180px;" }, "placeholder": { type: 'binding', value: App.Helper.trans('y360.blast.link_placeholder'), factory: () => App.Helper.trans('y360.blast.link_placeholder'), stateKeys: [] } } }),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-r1k11212134`, "button", parentElement,
                                                __sc11,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.blast.submit') ?? ''))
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
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r1k1122`, "section", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11221`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k112211`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text(String(App.Helper.trans('y360.home.feed_heading') ?? ''))
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11222`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11222r1`, "if", parentReactive, parentElement, ["feedItems"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(feedItems) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-r1k11222r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.home.feed_empty') ?? ''))
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11222l2`, "foreach", parentReactive, parentElement, ["feedItems"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(feedItems, (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-r1k11222l21-${item['key']}`, "article", parentElement,
                                                __sc22,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11222l211-${item['key']}`, "div", parentElement,
                                                    __sc23,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k11222l2111-${item['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.html(`scontent-r1k11222l21111-${item['key']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: item['author_url'], factory: () => item['author_url'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`scontent-r1k11222l21111o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['author_name'])
                                                            ])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k11222l2112-${item['key']}`, "span", parentElement,
                                                        __sc24,
                                                        (parentElement: any) => [
                                                        this.output(`scontent-r1k11222l2112o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['type_label'])
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k11222l2113-${item['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k11222l2113o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['time_label'])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.reactive(`scontent-r1k11222l21r1-${item['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (item['type'] === 'blast') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-r1k11222l21r1k11-${item['key']}`, "div", parentElement,
                                                            __sc25,
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r1k11222l21r1k111-${item['key']}`, "span", parentElement,
                                                                __sc16,
                                                                (parentElement: any) => [
                                                                this.output(`scontent-r1k11222l21r1k111o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['symbol'])
                                                                ]),
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r1k11222l21r1k112-${item['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                this.html(`scontent-r1k11222l21r1k1121-${item['key']}`, "span", parentElement,
                                                                    __sc24,
                                                                    (parentElement: any) => [
                                                                    this.output(`scontent-r1k11222l21r1k1121o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['mood_symbol']),
                                                                    this.text(' '),
                                                                    this.output(`scontent-r1k11222l21r1k1121o2-${item['key']}`, parentElement, true, [], (parentElement: any) => item['mood_label'])
                                                                    ]),
                                                                this.text(' '),
                                                                this.html(`scontent-r1k11222l21r1k1122-${item['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`scontent-r1k11222l21r1k1122o1-${item['key']}`, parentElement, false, [], (parentElement: any) => item['content_html'])
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-r1k11222l21r1k1123-${item['key']}`, "a", parentElement,
                                                                    { attrs: { "href": { type: 'binding', value: item['reply_url'], factory: () => item['reply_url'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.text('Trả lời ('),
                                                                    this.output(`scontent-r1k11222l21r1k1123o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['reply_count']),
                                                                    this.text(')')
                                                                    ])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                            ')
                                                            ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                            '),
                                                this.reactive(`scontent-r1k11222l21r2-${item['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (item['type'] === 'post') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-r1k11222l21r2k11-${item['key']}`, "div", parentElement, {}, (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r1k11222l21r2k111-${item['key']}`, "h3", parentElement, {}, (parentElement: any) => [
                                                                this.html(`scontent-r1k11222l21r2k1111-${item['key']}`, "a", parentElement,
                                                                    { attrs: { "href": { type: 'binding', value: item['url'], factory: () => item['url'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.output(`scontent-r1k11222l21r2k1111o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['title'])
                                                                    ])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r1k11222l21r2k112-${item['key']}`, "p", parentElement, {}, (parentElement: any) => [
                                                                this.output(`scontent-r1k11222l21r2k112o1-${item['key']}`, parentElement, false, [], (parentElement: any) => item['excerpt_html'])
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
                                        ], (item: any) => item['key'], true, "block-content-rc-if-1-case_1-div-1-div-2-section-2-div-2-foreach-2", 1, [])
                                    }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11222r3`, "if", parentReactive, parentElement, ["nextUrl", "prevUrl"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (prevUrl !== '' || nextUrl !== '') {
                                            reactiveContents.push(
                                            this.html(`scontent-r1k11222r3k11`, "div", parentElement,
                                                __sc26,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.reactive(`scontent-r1k11222r3k11r1`, "if", parentReactive, parentElement, ["prevUrl"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (prevUrl !== '') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-r1k11222r3k11r1k11`, "a", parentElement,
                                                            { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: prevUrl, factory: () => prevUrl, stateKeys: ["prevUrl"] } } },
                                                            (parentElement: any) => [
                                                            this.text('‹ Mới hơn')
                                                            ]),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                            '),
                                                this.reactive(`scontent-r1k11222r3k11r2`, "if", parentReactive, parentElement, ["prevUrl"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (prevUrl === '') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-r1k11222r3k11r2k11`, "span", parentElement, {}),
                                                        this.text('\n')
                                                        );
                                                    }
                                                    return reactiveContents;
                                                }),
                                                this.text('                            '),
                                                this.reactive(`scontent-r1k11222r3k11r3`, "if", parentReactive, parentElement, ["nextUrl"], (parentReactive: any, parentElement: any) => {
                                                    const reactiveContents = [];
                                                    if (nextUrl !== '') {
                                                        reactiveContents.push(
                                                        this.html(`scontent-r1k11222r3k11r3k11`, "a", parentElement,
                                                            { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "href": { type: 'binding', value: nextUrl, factory: () => nextUrl, stateKeys: ["nextUrl"] } } },
                                                            (parentElement: any) => [
                                                            this.text('Cũ hơn ›')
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
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r1k1123`, "section", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11231`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k112311`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Blog mỗi ngày')
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11232`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11232r1`, "if", parentReactive, parentElement, ["dailyBlogs"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(dailyBlogs) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-r1k11232r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text('Chưa có bài công khai nào trong 30 ngày qua.')
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.html(`scontent-r1k112321`, "div", parentElement,
                                        __sc27,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-r1k112321l1`, "foreach", parentReactive, parentElement, ["dailyBlogs"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(dailyBlogs, (d: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-r1k112321l11-${d['id']}`, "input", parentElement, { classes: [{ type: 'static', value: "y360-daily-radio" }, { type: 'dynamic', factory: () => `y360-daily-r${d['index']}`, stateKeys: [] }], attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "y360-daily" }, "id": { type: 'binding', value: `daily-${d['index']}`, factory: () => `daily-${d['index']}`, stateKeys: [] }, "aria-label": { type: 'binding', value: `Bài ${d['index']}: ${d['title']}`, factory: () => `Bài ${d['index']}: ${d['title']}`, stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => d['index'] === 1, stateKeys: [] } } }),
                                                this.text('\n')
                                            ], (d: any) => d['id'], true, "block-content-rc-if-1-case_1-div-1-div-2-section-3-div-2-div-1-foreach-1", 1, [])
                                        }),
                                        this.text('                            '),
                                        this.reactive(`scontent-r1k112321l2`, "foreach", parentReactive, parentElement, ["dailyBlogs"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(dailyBlogs, (d: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-r1k112321l21-${d['id']}`, "article", parentElement,
                                                    { classes: [{ type: 'static', value: "y360-daily-slide" }, { type: 'dynamic', factory: () => `y360-daily-s${d['index']}`, stateKeys: [] }] },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k112321l211-${d['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: d['url'], factory: () => d['url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.html(`scontent-r1k112321l2111-${d['id']}`, "img", parentElement, { attrs: { "src": { type: 'binding', value: d['image'], factory: () => d['image'], stateKeys: [] }, "alt": { type: 'binding', value: d['title'], factory: () => d['title'], stateKeys: [] } } })
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k112321l212-${d['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-r1k112321l2121-${d['id']}`, "h2", parentElement, {}, (parentElement: any) => [
                                                            this.html(`scontent-r1k112321l21211-${d['id']}`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: d['url'], factory: () => d['url'], stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-r1k112321l21211o1-${d['id']}`, parentElement, true, [], (parentElement: any) => d['title'])
                                                                ])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-r1k112321l2122-${d['id']}`, "p", parentElement, {}, (parentElement: any) => [
                                                            this.output(`scontent-r1k112321l2122o1-${d['id']}`, parentElement, false, [], (parentElement: any) => d['excerpt_html'])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.reactive(`scontent-r1k112321l212r1-${d['id']}`, "if", parentReactive, parentElement, ["showWelcome"], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (showWelcome) {
                                                                reactiveContents.push(
                                                                this.html(`scontent-r1k112321l212r1k11-${d['id']}`, "a", parentElement,
                                                                    { classes: [{ type: 'static', value: "y360-more" }], attrs: { "href": { type: 'binding', value: d['url'], factory: () => d['url'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.text('Xem thêm »')
                                                                    ]),
                                                                this.text('\n')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                                    '),
                                                        this.html(`scontent-r1k112321l2123-${d['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                                            this.html(`scontent-r1k112321l21231-${d['id']}`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: d['author_url'], factory: () => d['author_url'], stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-r1k112321l21231o1-${d['id']}`, parentElement, true, [], (parentElement: any) => d['author_name'])
                                                                ]),
                                                            this.text(' · '),
                                                            this.output(`scontent-r1k112321l2123o1-${d['id']}`, parentElement, true, [], (parentElement: any) => d['time_label'])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n')
                                            ], (d: any) => d['id'], true, "block-content-rc-if-1-case_1-div-1-div-2-section-3-div-2-div-1-foreach-2", 1, ["showWelcome"])
                                        }),
                                        this.text('                            '),
                                        this.html(`scontent-r1k1123211`, "div", parentElement,
                                            __sc28,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-r1k1123211l1`, "foreach", parentReactive, parentElement, ["dailyBlogs"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(dailyBlogs, (d: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-r1k1123211l11-${d['id']}`, "label", parentElement,
                                                        { classes: [{ type: 'dynamic', factory: () => `y360-daily-l${d['index']}`, stateKeys: [] }], attrs: { "for": { type: 'binding', value: `daily-${d['index']}`, factory: () => `daily-${d['index']}`, stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-r1k1123211l11o1-${d['id']}`, parentElement, true, [], (parentElement: any) => d['index'])
                                                        ]),
                                                    this.text('\n')
                                                ], (d: any) => d['id'], true, "block-content-rc-if-1-case_1-div-1-div-2-section-3-div-2-div-1-div-1-foreach-1", 1, [])
                                            }),
                                            this.text('                            ')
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
                            this.html(`scontent-r1k1124`, "section", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11241`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k112411`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Mới từ cộng đồng')
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11242`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11242r1`, "if", parentReactive, parentElement, ["latestPosts"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(latestPosts) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-r1k11242r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text('Chưa có bài viết nào.')
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11242l2`, "foreach", parentReactive, parentElement, ["latestPosts"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(latestPosts, (p: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-r1k11242l21-${p['id']}`, "article", parentElement,
                                                __sc29,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11242l211-${p['id']}`, "a", parentElement,
                                                    { attrs: { "href": { type: 'binding', value: p['author_url'], factory: () => p['author_url'], stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.html(`scontent-r1k11242l2111-${p['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "src": { type: 'binding', value: p['avatar'], factory: () => p['avatar'], stateKeys: [] }, "alt": { type: 'binding', value: p['author_name'], factory: () => p['author_name'], stateKeys: [] } } })
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11242l212-${p['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k11242l2121-${p['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                                        this.html(`scontent-r1k11242l21211-${p['id']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: p['author_url'], factory: () => p['author_url'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`scontent-r1k11242l21211o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['author_name'])
                                                            ]),
                                                        this.text(' · '),
                                                        this.output(`scontent-r1k11242l2121o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['time_label'])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k11242l2122-${p['id']}`, "h3", parentElement, {}, (parentElement: any) => [
                                                        this.html(`scontent-r1k11242l21221-${p['id']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: p['url'], factory: () => p['url'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`scontent-r1k11242l21221o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['title'])
                                                            ])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r1k11242l2123-${p['id']}`, "p", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k11242l2123o1-${p['id']}`, parentElement, false, [], (parentElement: any) => p['excerpt_html'])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                        ], (p: any) => p['id'], true, "block-content-rc-if-1-case_1-div-1-div-2-section-4-div-2-foreach-2", 1, [])
                                    }),
                                    this.text('                        '),
                                    this.html(`scontent-r1k112421`, "p", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-r1k1124211`, "a", parentElement,
                                            __sc12,
                                            (parentElement: any) => [
                                            this.text('Xem thêm ở Cộng đồng ›')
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
                        this.text('\n'),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r1k113`, "aside", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r1k1131`, "section", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11311`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k113111`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Mới trên blog của bạn')
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11312`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11312r1`, "if", parentReactive, parentElement, ["activity"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(activity) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-r1k11312r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text('Chưa có bình luận, trả lời hay lưu bút nào.')
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11312l2`, "foreach", parentReactive, parentElement, ["activity"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(activity, (a: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-r1k11312l21-${a['key']}`, "a", parentElement,
                                                { classes: [{ type: 'static', value: "y360-activity" }], attrs: { "href": { type: 'binding', value: a['url'], factory: () => a['url'], stateKeys: [] } } },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11312l211-${a['key']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: a['avatar'], factory: () => a['avatar'], stateKeys: [] } } }),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11312l212-${a['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-r1k11312l2121-${a['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k11312l2121o1-${a['key']}`, parentElement, true, [], (parentElement: any) => a['who'])
                                                    ]),
                                                    this.text(' '),
                                                    this.output(`scontent-r1k11312l212o1-${a['key']}`, parentElement, true, [], (parentElement: any) => a['action']),
                                                    this.html(`scontent-r1k11312l2122-${a['key']}`, "small", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k11312l2122o1-${a['key']}`, parentElement, false, [], (parentElement: any) => a['text_html'])
                                                    ]),
                                                    this.html(`scontent-r1k11312l2123-${a['key']}`, "small", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k11312l2123o1-${a['key']}`, parentElement, true, [], (parentElement: any) => a['time_label'])
                                                    ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                        ], (a: any) => a['key'], true, "block-content-rc-if-1-case_1-div-1-aside-3-section-1-div-2-foreach-2", 1, [])
                                    }),
                                    this.text('                        '),
                                    this.html(`scontent-r1k113121`, "p", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-r1k1131211`, "a", parentElement,
                                            __sc30,
                                            (parentElement: any) => [
                                            this.text('Xem tất cả thông báo ›')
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
                            this.reactive(`scontent-r1k113r1`, "if", parentReactive, parentElement, ["featuredBloggers"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(featuredBloggers) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-r1k113r1k11`, "section", parentElement,
                                        __sc2,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r1k113r1k111`, "div", parentElement,
                                            __sc3,
                                            (parentElement: any) => [
                                            this.html(`scontent-r1k113r1k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Blogger nổi bật')
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r1k113r1k112`, "div", parentElement,
                                            __sc4,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.reactive(`scontent-r1k113r1k112l1`, "foreach", parentReactive, parentElement, ["featuredBloggers"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(featuredBloggers, (g: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-r1k113r1k112l11-${g['key']}`, "a", parentElement,
                                                        { classes: [{ type: 'static', value: "y360-activity" }], attrs: { "href": { type: 'binding', value: g['url'], factory: () => g['url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                            '),
                                                        this.html(`scontent-r1k113r1k112l111-${g['key']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: g['image'], factory: () => g['image'], stateKeys: [] } } }),
                                                        this.text('\n'),
                                                        this.text('                            '),
                                                        this.html(`scontent-r1k113r1k112l112-${g['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                            this.html(`scontent-r1k113r1k112l1121-${g['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                                this.output(`scontent-r1k113r1k112l1121o1-${g['key']}`, parentElement, true, [], (parentElement: any) => g['title'])
                                                            ]),
                                                            this.html(`scontent-r1k113r1k112l1122-${g['key']}`, "small", parentElement, {}, (parentElement: any) => [
                                                                this.output(`scontent-r1k113r1k112l1122o1-${g['key']}`, parentElement, true, [], (parentElement: any) => g['tagline'] !== '' ? g['tagline'] : g['subtitle'])
                                                            ])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                        ')
                                                        ]),
                                                    this.text('\n')
                                                ], (g: any) => g['key'], true, "block-content-rc-if-1-case_1-div-1-aside-3-rc-if-1-case_1-section-1-div-2-foreach-1", 1, [])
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
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r1k1132`, "section", parentElement,
                                __sc2,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11321`, "div", parentElement,
                                    __sc3,
                                    (parentElement: any) => [
                                    this.html(`scontent-r1k113211`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Bài của bạn')
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r1k11322`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11322r1`, "if", parentReactive, parentElement, ["myPosts"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(myPosts) === 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-r1k11322r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text('Bạn chưa viết bài nào. '),
                                                this.html(`scontent-r1k11322r1k111`, "a", parentElement,
                                                    __sc31,
                                                    (parentElement: any) => [
                                                    this.text('Viết bài đầu tiên')
                                                    ])
                                            ]),
                                            this.text('\n')
                                            );
                                        }
                                        return reactiveContents;
                                    }),
                                    this.text('                        '),
                                    this.reactive(`scontent-r1k11322l2`, "foreach", parentReactive, parentElement, ["myPosts"], (parentReactive: any, parentElement: any) => {
                                        return this.__foreach(myPosts, (m: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                            this.html(`scontent-r1k11322l21-${m['id']}`, "div", parentElement,
                                                __sc32,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11322l211-${m['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-r1k11322l2111-${m['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: m['url'], factory: () => m['url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.output(`scontent-r1k11322l2111o1-${m['id']}`, parentElement, true, [], (parentElement: any) => m['title'])
                                                        ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r1k11322l212-${m['id']}`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-r1k11322l2121-${m['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                                        this.output(`scontent-r1k11322l2121o1-${m['id']}`, parentElement, true, [], (parentElement: any) => m['meta'])
                                                    ])
                                                ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n')
                                        ], (m: any) => m['id'], true, "block-content-rc-if-1-case_1-div-1-aside-3-section-2-div-2-foreach-2", 1, [])
                                    }),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                ')
                                ]),
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-r1k113r2`, "if", parentReactive, parentElement, ["newMembers"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(newMembers) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-r1k113r2k11`, "section", parentElement,
                                        __sc2,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r1k113r2k111`, "div", parentElement,
                                            __sc3,
                                            (parentElement: any) => [
                                            this.html(`scontent-r1k113r2k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Chào thành viên mới')
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r1k113r2k112`, "div", parentElement,
                                            __sc4,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.reactive(`scontent-r1k113r2k112l1`, "foreach", parentReactive, parentElement, ["newMembers"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(newMembers, (m: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-r1k113r2k112l11-${m['key']}`, "a", parentElement,
                                                        { classes: [{ type: 'static', value: "y360-activity" }], attrs: { "href": { type: 'binding', value: m['url'], factory: () => m['url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                            '),
                                                        this.html(`scontent-r1k113r2k112l111-${m['key']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: m['image'], factory: () => m['image'], stateKeys: [] } } }),
                                                        this.text('\n'),
                                                        this.text('                            '),
                                                        this.html(`scontent-r1k113r2k112l112-${m['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                            this.html(`scontent-r1k113r2k112l1121-${m['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                                this.output(`scontent-r1k113r2k112l1121o1-${m['key']}`, parentElement, true, [], (parentElement: any) => m['title'])
                                                            ]),
                                                            this.html(`scontent-r1k113r2k112l1122-${m['key']}`, "small", parentElement, {}, (parentElement: any) => [
                                                                this.text('Tham gia '),
                                                                this.output(`scontent-r1k113r2k112l1122o1-${m['key']}`, parentElement, true, [], (parentElement: any) => m['joined'])
                                                            ])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                        ')
                                                        ]),
                                                    this.text('\n')
                                                ], (m: any) => m['key'], true, "block-content-rc-if-1-case_1-div-1-aside-3-rc-if-2-case_1-section-1-div-2-foreach-1", 1, [])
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
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-r1k113r3`, "if", parentReactive, parentElement, ["notices"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(notices) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-r1k113r3k11`, "section", parentElement,
                                        __sc2,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r1k113r3k111`, "div", parentElement,
                                            __sc3,
                                            (parentElement: any) => [
                                            this.html(`scontent-r1k113r3k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Biên tập viên')
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r1k113r3k112`, "div", parentElement,
                                            __sc4,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.reactive(`scontent-r1k113r3k112l1`, "foreach", parentReactive, parentElement, ["notices"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(notices, (n: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-r1k113r3k112l11-${n['id']}`, "article", parentElement,
                                                        __sc32,
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                            '),
                                                        this.reactive(`scontent-r1k113r3k112l11r1-${n['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (n['url'] === '') {
                                                                reactiveContents.push(
                                                                this.html(`scontent-r1k113r3k112l11r1k11-${n['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`scontent-r1k113r3k112l11r1k11o1-${n['id']}`, parentElement, true, [], (parentElement: any) => n['title'])
                                                                ]),
                                                                this.text('\n')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                            '),
                                                        this.reactive(`scontent-r1k113r3k112l11r2-${n['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (n['url'] !== '') {
                                                                reactiveContents.push(
                                                                this.html(`scontent-r1k113r3k112l11r2k11-${n['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                                    this.html(`scontent-r1k113r3k112l11r2k111-${n['id']}`, "a", parentElement,
                                                                        { attrs: { "href": { type: 'binding', value: n['url'], factory: () => n['url'], stateKeys: [] } } },
                                                                        (parentElement: any) => [
                                                                        this.output(`scontent-r1k113r3k112l11r2k111o1-${n['id']}`, parentElement, true, [], (parentElement: any) => n['title'])
                                                                        ])
                                                                ]),
                                                                this.text('\n')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                            '),
                                                        this.reactive(`scontent-r1k113r3k112l11r3-${n['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                            const reactiveContents = [];
                                                            if (n['body'] !== '') {
                                                                reactiveContents.push(
                                                                this.html(`scontent-r1k113r3k112l11r3k11-${n['id']}`, "p", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`scontent-r1k113r3k112l11r3k11o1-${n['id']}`, parentElement, true, [], (parentElement: any) => n['body'])
                                                                ]),
                                                                this.text('\n')
                                                                );
                                                            }
                                                            return reactiveContents;
                                                        }),
                                                        this.text('                            '),
                                                        this.html(`scontent-r1k113r3k112l111-${n['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                                            this.output(`scontent-r1k113r3k112l111o1-${n['id']}`, parentElement, true, [], (parentElement: any) => n['date'])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                        ')
                                                        ]),
                                                    this.text('\n')
                                                ], (n: any) => n['id'], true, "block-content-rc-if-1-case_1-div-1-aside-3-rc-if-3-case_1-section-1-div-2-foreach-1", 1, [])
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
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-r1k113l4`, "foreach", parentReactive, parentElement, ["hotTopics"], (parentReactive: any, parentElement: any) => {
                                return this.__foreach(hotTopics, (topic: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                    this.html(`scontent-r1k113l41-${topic['slug']}`, "section", parentElement,
                                        __sc2,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r1k113l411-${topic['slug']}`, "div", parentElement,
                                            __sc3,
                                            (parentElement: any) => [
                                            this.html(`scontent-r1k113l4111-${topic['slug']}`, "span", parentElement, {}, (parentElement: any) => [
                                                this.text('Chủ đề nóng: #'),
                                                this.output(`scontent-r1k113l4111o1-${topic['slug']}`, parentElement, true, [], (parentElement: any) => topic['name'])
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r1k113l412-${topic['slug']}`, "div", parentElement,
                                            __sc4,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r1k113l4121-${topic['slug']}`, "small", parentElement, {}, (parentElement: any) => [
                                                this.output(`scontent-r1k113l4121o1-${topic['slug']}`, parentElement, true, [], (parentElement: any) => topic['count']),
                                                this.text(' bài trong 60 ngày qua')
                                            ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r1k113l4122-${topic['slug']}`, "div", parentElement,
                                                __sc33,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                ...this.__foreach(topic['posts'], (tp: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-r1k113l4122l11-${topic['slug']}-${tp['id']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: tp['url'], factory: () => tp['url'], stateKeys: [] }, "title": { type: 'binding', value: tp['title'], factory: () => tp['title'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r1k113l4122l111-${topic['slug']}-${tp['id']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: tp['avatar'], factory: () => tp['avatar'], stateKeys: [] } } }),
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r1k113l4122l112-${topic['slug']}-${tp['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                this.output(`scontent-r1k113l4122l112o1-${topic['slug']}-${tp['id']}`, parentElement, true, [], (parentElement: any) => tp['author_name'])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                            ')
                                                            ]),
                                                        this.text('\n')
                                                ], (tp: any) => tp['id'], true, "block-content-rc-if-1-case_1-div-1-aside-3-foreach-4-section-1-div-2-div-2-foreach-1", 0),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                    ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                ')
                                        ]),
                                    this.text('\n')
                                ], (topic: any) => topic['slug'], true, "block-content-rc-if-1-case_1-div-1-aside-3-foreach-4", 1, [])
                            }),
                            this.text('            ')
                        ]),
                        this.text('\n'),
                        this.text('        ')
                        ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            }),
            this.text('\n'),
            this.text('        '),
            this.reactive(`scontent-r2`, "if", parentReactive, parentElement, ["showDashboard"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (!showDashboard) {
                    reactiveContents.push(
                    this.html(`scontent-r2k11`, "div", parentElement,
                        { classes: [{ type: 'dynamic', factory: () => `${showWelcome ? 'y360-welcome' : ''}`, stateKeys: ["showWelcome"] }] },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.reactive(`scontent-r2k11r1`, "if", parentReactive, parentElement, ["showWelcome"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (!showWelcome) {
                                reactiveContents.push(
                                this.html(`scontent-r2k11r1k11`, "nav", parentElement,
                                    __sc34,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`scontent-r2k11r1k111`, "a", parentElement,
                                        __sc35,
                                        (parentElement: any) => [
                                        this.text('Blog')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`scontent-r2k11r1k112`, "a", parentElement,
                                        __sc36,
                                        (parentElement: any) => [
                                        this.text('Nhóm')
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`scontent-r2k11r1k113`, "a", parentElement,
                                        __sc37,
                                        (parentElement: any) => [
                                        this.text('Đánh giá')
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
                        this.reactive(`scontent-r2k11r2`, "if", parentReactive, parentElement, ["searchQuery"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (searchQuery !== '') {
                                reactiveContents.push(
                                this.html(`scontent-r2k11r2k11`, "section", parentElement,
                                    __sc38,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`scontent-r2k11r2k111`, "div", parentElement,
                                        __sc3,
                                        (parentElement: any) => [
                                        this.html(`scontent-r2k11r2k1111`, "span", parentElement, {}, (parentElement: any) => [
                                            this.text('Kết quả cho “'),
                                            this.output(`scontent-r2k11r2k1111o1`, parentElement, true, ["searchQuery"], (parentElement: any) => searchQuery),
                                            this.text('” ('),
                                            this.output(`scontent-r2k11r2k1111o2`, parentElement, true, ["results"], (parentElement: any) => App.Helper.count(results)),
                                            this.text(')')
                                        ])
                                        ]),
                                    this.text('\n'),
                                    this.text('                '),
                                    this.html(`scontent-r2k11r2k112`, "div", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.reactive(`scontent-r2k11r2k112r1`, "if", parentReactive, parentElement, ["results"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(results) === 0) {
                                                reactiveContents.push(
                                                this.html(`scontent-r2k11r2k112r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.text('Không tìm thấy gì phù hợp.')
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                    '),
                                        this.reactive(`scontent-r2k11r2k112l2`, "foreach", parentReactive, parentElement, ["results"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(results, (r: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-r2k11r2k112l21-${r['key']}`, "a", parentElement,
                                                    { classes: [{ type: 'static', value: "y360-result" }], attrs: { "href": { type: 'binding', value: r['url'], factory: () => r['url'], stateKeys: [] } } },
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                        '),
                                                    this.reactive(`scontent-r2k11r2k112l21r1-${r['key']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                        const reactiveContents = [];
                                                        if (r['image'] !== '') {
                                                            reactiveContents.push(
                                                            this.html(`scontent-r2k11r2k112l21r1k11-${r['key']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: r['image'], factory: () => r['image'], stateKeys: [] } } }),
                                                            this.text('\n')
                                                            );
                                                        }
                                                        return reactiveContents;
                                                    }),
                                                    this.text('                        '),
                                                    this.html(`scontent-r2k11r2k112l211-${r['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                        this.html(`scontent-r2k11r2k112l2111-${r['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                            this.output(`scontent-r2k11r2k112l2111o1-${r['key']}`, parentElement, true, [], (parentElement: any) => r['title'])
                                                        ]),
                                                        this.html(`scontent-r2k11r2k112l2112-${r['key']}`, "small", parentElement, {}, (parentElement: any) => [
                                                            this.output(`scontent-r2k11r2k112l2112o1-${r['key']}`, parentElement, true, [], (parentElement: any) => r['subtitle'])
                                                        ])
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                    ')
                                                    ]),
                                                this.text('\n')
                                            ], (r: any) => r['key'], true, "block-content-rc-if-2-case_1-div-1-rc-if-2-case_1-section-1-div-2-foreach-2", 1, [])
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
                        this.html(`scontent-r2k111`, "div", parentElement,
                            __sc39,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r2k1111`, "div", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-r2k1111r1`, "if", parentReactive, parentElement, ["showWelcome"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (showWelcome) {
                                        reactiveContents.push(
                                        this.html(`scontent-r2k1111r1k11`, "section", parentElement,
                                            __sc40,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1111r1k111`, "img", parentElement, __sc41),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1111r1k112`, "div", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1111r1k1121`, "h1", parentElement, {}, (parentElement: any) => [
                                                    this.text('Hãy cùng blog thật vui!')
                                                ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1111r1k1122`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.text('Nhiều tính năng tùy chỉnh hấp dẫn'),
                                                    this.html(`scontent-r2k1111r1k11221`, "br", parentElement, {}),
                                                    this.text('Kết nối với nhiều bạn bè hơn'),
                                                    this.html(`scontent-r2k1111r1k11222`, "br", parentElement, {}),
                                                    this.text('Thêm nhiều module thú vị vào trang')
                                                ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                            ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1111r1k113`, "div", parentElement,
                                                __sc42,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1111r1k1131`, "a", parentElement,
                                                    __sc43,
                                                    (parentElement: any) => [
                                                    this.text('Đăng ký!')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1111r1k1132`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Đã có tài khoản '),
                                                    this.html(`scontent-r2k1111r1k11321`, "a", parentElement,
                                                        __sc44,
                                                        (parentElement: any) => [
                                                        this.text('Đăng nhập')
                                                        ]),
                                                    this.text('.')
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
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r2k11111`, "section", parentElement,
                                    __sc2,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-r2k111111`, "div", parentElement,
                                        __sc3,
                                        (parentElement: any) => [
                                        this.html(`scontent-r2k1111111`, "span", parentElement, {}, (parentElement: any) => [
                                            this.text('Blog mỗi ngày')
                                        ])
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-r2k111112`, "div", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-r2k111112r1`, "if", parentReactive, parentElement, ["dailyBlogs"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(dailyBlogs) === 0) {
                                                reactiveContents.push(
                                                this.html(`scontent-r2k111112r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.text('Chưa có bài công khai nào trong 30 ngày qua.')
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                            '),
                                        this.html(`scontent-r2k1111121`, "div", parentElement,
                                            __sc27,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-r2k1111121l1`, "foreach", parentReactive, parentElement, ["dailyBlogs"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(dailyBlogs, (d: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-r2k1111121l11-${d['id']}`, "input", parentElement, { classes: [{ type: 'static', value: "y360-daily-radio" }, { type: 'dynamic', factory: () => `y360-daily-r${d['index']}`, stateKeys: [] }], attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "y360-daily" }, "id": { type: 'binding', value: `daily-${d['index']}`, factory: () => `daily-${d['index']}`, stateKeys: [] }, "aria-label": { type: 'binding', value: `Bài ${d['index']}: ${d['title']}`, factory: () => `Bài ${d['index']}: ${d['title']}`, stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => d['index'] === 1, stateKeys: [] } } }),
                                                    this.text('\n')
                                                ], (d: any) => d['id'], true, "block-content-rc-if-2-case_1-div-1-div-1-div-1-section-1-div-2-div-1-foreach-1", 1, [])
                                            }),
                                            this.text('                                '),
                                            this.reactive(`scontent-r2k1111121l2`, "foreach", parentReactive, parentElement, ["dailyBlogs"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(dailyBlogs, (d: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-r2k1111121l21-${d['id']}`, "article", parentElement,
                                                        { classes: [{ type: 'static', value: "y360-daily-slide" }, { type: 'dynamic', factory: () => `y360-daily-s${d['index']}`, stateKeys: [] }] },
                                                        (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-r2k1111121l211-${d['id']}`, "a", parentElement,
                                                            { attrs: { "href": { type: 'binding', value: d['url'], factory: () => d['url'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.html(`scontent-r2k1111121l2111-${d['id']}`, "img", parentElement, { attrs: { "src": { type: 'binding', value: d['image'], factory: () => d['image'], stateKeys: [] }, "alt": { type: 'binding', value: d['title'], factory: () => d['title'], stateKeys: [] } } })
                                                            ]),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-r2k1111121l212-${d['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.html(`scontent-r2k1111121l2121-${d['id']}`, "h2", parentElement, {}, (parentElement: any) => [
                                                                this.html(`scontent-r2k1111121l21211-${d['id']}`, "a", parentElement,
                                                                    { attrs: { "href": { type: 'binding', value: d['url'], factory: () => d['url'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.output(`scontent-r2k1111121l21211o1-${d['id']}`, parentElement, true, [], (parentElement: any) => d['title'])
                                                                    ])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.html(`scontent-r2k1111121l2122-${d['id']}`, "p", parentElement, {}, (parentElement: any) => [
                                                                this.output(`scontent-r2k1111121l2122o1-${d['id']}`, parentElement, false, [], (parentElement: any) => d['excerpt_html'])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.reactive(`scontent-r2k1111121l212r1-${d['id']}`, "if", parentReactive, parentElement, ["showWelcome"], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (showWelcome) {
                                                                    reactiveContents.push(
                                                                    this.html(`scontent-r2k1111121l212r1k11-${d['id']}`, "a", parentElement,
                                                                        { classes: [{ type: 'static', value: "y360-more" }], attrs: { "href": { type: 'binding', value: d['url'], factory: () => d['url'], stateKeys: [] } } },
                                                                        (parentElement: any) => [
                                                                        this.text('Xem thêm »')
                                                                        ]),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                        '),
                                                            this.html(`scontent-r2k1111121l2123-${d['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                                                this.html(`scontent-r2k1111121l21231-${d['id']}`, "a", parentElement,
                                                                    { attrs: { "href": { type: 'binding', value: d['author_url'], factory: () => d['author_url'], stateKeys: [] } } },
                                                                    (parentElement: any) => [
                                                                    this.output(`scontent-r2k1111121l21231o1-${d['id']}`, parentElement, true, [], (parentElement: any) => d['author_name'])
                                                                    ]),
                                                                this.text(' · '),
                                                                this.output(`scontent-r2k1111121l2123o1-${d['id']}`, parentElement, true, [], (parentElement: any) => d['time_label'])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                                    ')
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                        ]),
                                                    this.text('\n')
                                                ], (d: any) => d['id'], true, "block-content-rc-if-2-case_1-div-1-div-1-div-1-section-1-div-2-div-1-foreach-2", 1, ["showWelcome"])
                                            }),
                                            this.text('                                '),
                                            this.html(`scontent-r2k11111211`, "div", parentElement,
                                                __sc28,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-r2k11111211l1`, "foreach", parentReactive, parentElement, ["dailyBlogs"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(dailyBlogs, (d: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-r2k11111211l11-${d['id']}`, "label", parentElement,
                                                            { classes: [{ type: 'dynamic', factory: () => `y360-daily-l${d['index']}`, stateKeys: [] }], attrs: { "for": { type: 'binding', value: `daily-${d['index']}`, factory: () => `daily-${d['index']}`, stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`scontent-r2k11111211l11o1-${d['id']}`, parentElement, true, [], (parentElement: any) => d['index'])
                                                            ]),
                                                        this.text('\n')
                                                    ], (d: any) => d['id'], true, "block-content-rc-if-2-case_1-div-1-div-1-div-1-section-1-div-2-div-1-div-1-foreach-1", 1, [])
                                                }),
                                                this.text('                                ')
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
                                this.reactive(`scontent-r2k1111r2`, "if", parentReactive, parentElement, ["featuredBloggers"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (App.Helper.count(featuredBloggers) > 0) {
                                        reactiveContents.push(
                                        this.html(`scontent-r2k1111r2k11`, "section", parentElement,
                                            __sc2,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1111r2k111`, "div", parentElement,
                                                __sc3,
                                                (parentElement: any) => [
                                                this.html(`scontent-r2k1111r2k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Blogger nổi bật')
                                                ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1111r2k112`, "div", parentElement,
                                                __sc45,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.reactive(`scontent-r2k1111r2k112l1`, "foreach", parentReactive, parentElement, ["featuredBloggers"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(featuredBloggers, (b: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-r2k1111r2k112l11-${b['key']}`, "a", parentElement,
                                                            { classes: [{ type: 'static', value: "y360-blogger" }], attrs: { "href": { type: 'binding', value: b['url'], factory: () => b['url'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r2k1111r2k112l111-${b['key']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: b['image'], factory: () => b['image'], stateKeys: [] } } }),
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r2k1111r2k112l112-${b['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-r2k1111r2k112l1121-${b['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`scontent-r2k1111r2k112l1121o1-${b['key']}`, parentElement, true, [], (parentElement: any) => b['title'])
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-r2k1111r2k112l1122-${b['key']}`, "small", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`scontent-r2k1111r2k112l1122o1-${b['key']}`, parentElement, true, [], (parentElement: any) => b['tagline'] !== '' ? b['tagline'] : b['subtitle'])
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                ')
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                            ')
                                                            ]),
                                                        this.text('\n')
                                                    ], (b: any) => b['key'], true, "block-content-rc-if-2-case_1-div-1-div-1-div-1-rc-if-2-case_1-section-1-div-2-foreach-1", 1, [])
                                                }),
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
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r2k11112`, "section", parentElement,
                                    __sc2,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-r2k111121`, "div", parentElement,
                                        __sc3,
                                        (parentElement: any) => [
                                        this.html(`scontent-r2k1111211`, "span", parentElement, {}, (parentElement: any) => [
                                            this.text('Bài mới nhất')
                                        ])
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-r2k111122`, "div", parentElement,
                                        __sc4,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.reactive(`scontent-r2k111122r1`, "if", parentReactive, parentElement, ["latestPosts"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (App.Helper.count(latestPosts) === 0) {
                                                reactiveContents.push(
                                                this.html(`scontent-r2k111122r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.text('Chưa có bài viết nào.')
                                                ]),
                                                this.text('\n')
                                                );
                                            }
                                            return reactiveContents;
                                        }),
                                        this.text('                            '),
                                        this.reactive(`scontent-r2k111122l2`, "foreach", parentReactive, parentElement, ["latestPosts"], (parentReactive: any, parentElement: any) => {
                                            return this.__foreach(latestPosts, (p: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                this.html(`scontent-r2k111122l21-${p['id']}`, "article", parentElement,
                                                    __sc29,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r2k111122l211-${p['id']}`, "a", parentElement,
                                                        { attrs: { "href": { type: 'binding', value: p['author_url'], factory: () => p['author_url'], stateKeys: [] } } },
                                                        (parentElement: any) => [
                                                        this.html(`scontent-r2k111122l2111-${p['id']}`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar-sm" }], attrs: { "src": { type: 'binding', value: p['avatar'], factory: () => p['avatar'], stateKeys: [] }, "alt": { type: 'binding', value: p['author_name'], factory: () => p['author_name'], stateKeys: [] } } })
                                                        ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r2k111122l212-${p['id']}`, "div", parentElement, {}, (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-r2k111122l2121-${p['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                                            this.html(`scontent-r2k111122l21211-${p['id']}`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: p['author_url'], factory: () => p['author_url'], stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-r2k111122l21211o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['author_name'])
                                                                ]),
                                                            this.text(' · '),
                                                            this.output(`scontent-r2k111122l2121o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['time_label'])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-r2k111122l2122-${p['id']}`, "h3", parentElement, {}, (parentElement: any) => [
                                                            this.html(`scontent-r2k111122l21221-${p['id']}`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: p['url'], factory: () => p['url'], stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.output(`scontent-r2k111122l21221o1-${p['id']}`, parentElement, true, [], (parentElement: any) => p['title'])
                                                                ])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-r2k111122l2123-${p['id']}`, "p", parentElement, {}, (parentElement: any) => [
                                                            this.output(`scontent-r2k111122l2123o1-${p['id']}`, parentElement, false, [], (parentElement: any) => p['excerpt_html'])
                                                        ]),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n')
                                            ], (p: any) => p['id'], true, "block-content-rc-if-2-case_1-div-1-div-1-div-1-section-2-div-2-foreach-2", 1, [])
                                        }),
                                        this.text('                            '),
                                        this.reactive(`scontent-r2k111122r3`, "if", parentReactive, parentElement, ["latestPosts", "showWelcome"], (parentReactive: any, parentElement: any) => {
                                            const reactiveContents = [];
                                            if (showWelcome && App.Helper.count(latestPosts) > 0) {
                                                reactiveContents.push(
                                                this.html(`scontent-r2k111122r3k11`, "p", parentElement,
                                                    __sc46,
                                                    (parentElement: any) => [
                                                    this.html(`scontent-r2k111122r3k111`, "a", parentElement,
                                                        __sc12,
                                                        (parentElement: any) => [
                                                        this.text('Xem thêm »')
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
                            this.text('\n'),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r2k1112`, "aside", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-r2k1112r1`, "if", parentReactive, parentElement, ["authUser", "showWelcome"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (App.Helper.count(authUser) === 0 && !showWelcome) {
                                        reactiveContents.push(
                                        this.html(`scontent-r2k1112r1k11`, "section", parentElement,
                                            __sc2,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r1k111`, "div", parentElement,
                                                __sc3,
                                                (parentElement: any) => [
                                                this.html(`scontent-r2k1112r1k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Hãy cùng blog thật vui!')
                                                ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r1k112`, "div", parentElement,
                                                __sc4,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1112r1k1121`, "ul", parentElement,
                                                    __sc47,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r2k1112r1k11211`, "li", parentElement, {}, (parentElement: any) => [
                                                        this.text('Nhiều tính năng tùy chỉnh hấp dẫn')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r2k1112r1k11212`, "li", parentElement, {}, (parentElement: any) => [
                                                        this.text('Kết nối với nhiều bạn bè hơn')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.html(`scontent-r2k1112r1k11213`, "li", parentElement, {}, (parentElement: any) => [
                                                        this.text('Thêm module thú vị vào trang')
                                                    ]),
                                                    this.text('\n'),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1112r1k1122`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-r2k1112r1k11221`, "a", parentElement,
                                                        __sc43,
                                                        (parentElement: any) => [
                                                        this.text('Đăng ký')
                                                        ]),
                                                    this.text(' '),
                                                    this.html(`scontent-r2k1112r1k11222`, "a", parentElement,
                                                        __sc48,
                                                        (parentElement: any) => [
                                                        this.text('Đăng nhập')
                                                        ])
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
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-r2k1112r2`, "if", parentReactive, parentElement, ["newMembers"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (App.Helper.count(newMembers) > 0) {
                                        reactiveContents.push(
                                        this.html(`scontent-r2k1112r2k11`, "section", parentElement,
                                            __sc2,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r2k111`, "div", parentElement,
                                                __sc3,
                                                (parentElement: any) => [
                                                this.html(`scontent-r2k1112r2k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Chào thành viên mới')
                                                ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r2k112`, "div", parentElement,
                                                __sc4,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.reactive(`scontent-r2k1112r2k112l1`, "foreach", parentReactive, parentElement, ["newMembers"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(newMembers, (m: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-r2k1112r2k112l11-${m['key']}`, "a", parentElement,
                                                            { classes: [{ type: 'static', value: "y360-activity" }], attrs: { "href": { type: 'binding', value: m['url'], factory: () => m['url'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r2k1112r2k112l111-${m['key']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: m['image'], factory: () => m['image'], stateKeys: [] } } }),
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.html(`scontent-r2k1112r2k112l112-${m['key']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                this.html(`scontent-r2k1112r2k112l1121-${m['key']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`scontent-r2k1112r2k112l1121o1-${m['key']}`, parentElement, true, [], (parentElement: any) => m['title'])
                                                                ]),
                                                                this.html(`scontent-r2k1112r2k112l1122-${m['key']}`, "small", parentElement, {}, (parentElement: any) => [
                                                                    this.text('Tham gia '),
                                                                    this.output(`scontent-r2k1112r2k112l1122o1-${m['key']}`, parentElement, true, [], (parentElement: any) => m['joined'])
                                                                ])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                            ')
                                                            ]),
                                                        this.text('\n')
                                                    ], (m: any) => m['key'], true, "block-content-rc-if-2-case_1-div-1-div-1-aside-2-rc-if-2-case_1-section-1-div-2-foreach-1", 1, [])
                                                }),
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
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-r2k1112r3`, "if", parentReactive, parentElement, ["notices"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (App.Helper.count(notices) > 0) {
                                        reactiveContents.push(
                                        this.html(`scontent-r2k1112r3k11`, "section", parentElement,
                                            __sc2,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r3k111`, "div", parentElement,
                                                __sc3,
                                                (parentElement: any) => [
                                                this.html(`scontent-r2k1112r3k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Biên tập viên')
                                                ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r3k112`, "div", parentElement,
                                                { classes: [{ type: 'static', value: "y360-box-body" }, { type: 'dynamic', factory: () => `${showWelcome ? 'y360-iconbody is-talk' : ''}`, stateKeys: ["showWelcome"] }] },
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.reactive(`scontent-r2k1112r3k112l1`, "foreach", parentReactive, parentElement, ["notices"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(notices, (n: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-r2k1112r3k112l11-${n['id']}`, "article", parentElement,
                                                            __sc32,
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                '),
                                                            this.reactive(`scontent-r2k1112r3k112l11r1-${n['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (n['url'] === '') {
                                                                    reactiveContents.push(
                                                                    this.html(`scontent-r2k1112r3k112l11r1k11-${n['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                                        this.output(`scontent-r2k1112r3k112l11r1k11o1-${n['id']}`, parentElement, true, [], (parentElement: any) => n['title'])
                                                                    ]),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                '),
                                                            this.reactive(`scontent-r2k1112r3k112l11r2-${n['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (n['url'] !== '') {
                                                                    reactiveContents.push(
                                                                    this.html(`scontent-r2k1112r3k112l11r2k11-${n['id']}`, "strong", parentElement, {}, (parentElement: any) => [
                                                                        this.html(`scontent-r2k1112r3k112l11r2k111-${n['id']}`, "a", parentElement,
                                                                            { attrs: { "href": { type: 'binding', value: n['url'], factory: () => n['url'], stateKeys: [] } } },
                                                                            (parentElement: any) => [
                                                                            this.output(`scontent-r2k1112r3k112l11r2k111o1-${n['id']}`, parentElement, true, [], (parentElement: any) => n['title'])
                                                                            ])
                                                                    ]),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                '),
                                                            this.reactive(`scontent-r2k1112r3k112l11r3-${n['id']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (n['body'] !== '') {
                                                                    reactiveContents.push(
                                                                    this.html(`scontent-r2k1112r3k112l11r3k11-${n['id']}`, "p", parentElement, {}, (parentElement: any) => [
                                                                        this.output(`scontent-r2k1112r3k112l11r3k11o1-${n['id']}`, parentElement, true, [], (parentElement: any) => n['body'])
                                                                    ]),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                '),
                                                            this.html(`scontent-r2k1112r3k112l111-${n['id']}`, "small", parentElement, {}, (parentElement: any) => [
                                                                this.output(`scontent-r2k1112r3k112l111o1-${n['id']}`, parentElement, true, [], (parentElement: any) => n['date'])
                                                            ]),
                                                            this.text('\n'),
                                                            this.text('                            ')
                                                            ]),
                                                        this.text('\n')
                                                    ], (n: any) => n['id'], true, "block-content-rc-if-2-case_1-div-1-div-1-aside-2-rc-if-3-case_1-section-1-div-2-foreach-1", 1, [])
                                                }),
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
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-r2k1112r4`, "if", parentReactive, parentElement, ["showWelcome"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (showWelcome) {
                                        reactiveContents.push(
                                        this.html(`scontent-r2k1112r4k11`, "section", parentElement,
                                            __sc2,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r4k111`, "div", parentElement,
                                                __sc3,
                                                (parentElement: any) => [
                                                this.html(`scontent-r2k1112r4k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Đề xuất tính năng mới')
                                                ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r4k112`, "div", parentElement,
                                                __sc49,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1112r4k1121`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.text('Hãy tham gia góp ý cùng cộng đồng 360plus: nêu ý kiến, đóng góp của bạn và nhận xét về các đề xuất mới nhất.')
                                                ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1112r4k1122`, "p", parentElement,
                                                    __sc50,
                                                    (parentElement: any) => [
                                                    this.html(`scontent-r2k1112r4k11221`, "a", parentElement,
                                                        __sc51,
                                                        (parentElement: any) => [
                                                        this.text('Đề xuất tính năng mới')
                                                        ])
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
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-r2k1112r5`, "if", parentReactive, parentElement, ["showWelcome"], (parentReactive: any, parentElement: any) => {
                                    const reactiveContents = [];
                                    if (showWelcome) {
                                        reactiveContents.push(
                                        this.html(`scontent-r2k1112r5k11`, "section", parentElement,
                                            __sc2,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r5k111`, "div", parentElement,
                                                __sc3,
                                                (parentElement: any) => [
                                                this.html(`scontent-r2k1112r5k1111`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Chọn một diện mạo')
                                                ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112r5k112`, "div", parentElement,
                                                __sc4,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1112r5k1121`, "div", parentElement,
                                                    __sc52,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    this.reactive(`scontent-r2k1112r5k1121l1`, "foreach", parentReactive, parentElement, ["themeSamples"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(themeSamples, (t: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-r2k1112r5k1121l11-${t['slug']}`, "a", parentElement,
                                                                __sc53,
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-r2k1112r5k1121l111-${t['slug']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: `/static/saola/decor/bia-${t['slug']}.svg`, factory: () => `/static/saola/decor/bia-${t['slug']}.svg`, stateKeys: [] } } }),
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-r2k1112r5k1121l112-${t['slug']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`scontent-r2k1112r5k1121l112o1-${t['slug']}`, parentElement, true, [], (parentElement: any) => t['name'])
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                ')
                                                                ]),
                                                            this.text('\n')
                                                        ], (t: any) => t['slug'], true, "block-content-rc-if-2-case_1-div-1-div-1-aside-2-rc-if-5-case_1-section-1-div-2-div-1-foreach-1", 1, [])
                                                    }),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1112r5k1122`, "p", parentElement, {}, (parentElement: any) => [
                                                    this.html(`scontent-r2k1112r5k11221`, "a", parentElement,
                                                        __sc53,
                                                        (parentElement: any) => [
                                                        this.text('Xem cả kho giao diện ›')
                                                        ])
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
                                this.text('\n'),
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-r2k1112l6`, "foreach", parentReactive, parentElement, ["hotTopics"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(hotTopics, (topic: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`scontent-r2k1112l61-${topic['slug']}`, "section", parentElement,
                                            __sc2,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112l611-${topic['slug']}`, "div", parentElement,
                                                __sc3,
                                                (parentElement: any) => [
                                                this.html(`scontent-r2k1112l6111-${topic['slug']}`, "span", parentElement, {}, (parentElement: any) => [
                                                    this.text('Chủ đề nóng: #'),
                                                    this.output(`scontent-r2k1112l6111o1-${topic['slug']}`, parentElement, true, [], (parentElement: any) => topic['name'])
                                                ])
                                                ]),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-r2k1112l612-${topic['slug']}`, "div", parentElement,
                                                __sc4,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1112l6121-${topic['slug']}`, "small", parentElement, {}, (parentElement: any) => [
                                                    this.output(`scontent-r2k1112l6121o1-${topic['slug']}`, parentElement, true, [], (parentElement: any) => topic['count']),
                                                    this.text(' bài trong 60 ngày qua')
                                                ]),
                                                this.text('\n'),
                                                this.text('                            '),
                                                this.html(`scontent-r2k1112l6122-${topic['slug']}`, "div", parentElement,
                                                    __sc33,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                '),
                                                    ...this.__foreach(topic['posts'], (tp: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-r2k1112l6122l11-${topic['slug']}-${tp['id']}`, "a", parentElement,
                                                                { attrs: { "href": { type: 'binding', value: tp['url'], factory: () => tp['url'], stateKeys: [] }, "title": { type: 'binding', value: tp['title'], factory: () => tp['title'], stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-r2k1112l6122l111-${topic['slug']}-${tp['id']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: tp['avatar'], factory: () => tp['avatar'], stateKeys: [] } } }),
                                                                this.text('\n'),
                                                                this.text('                                    '),
                                                                this.html(`scontent-r2k1112l6122l112-${topic['slug']}-${tp['id']}`, "span", parentElement, {}, (parentElement: any) => [
                                                                    this.output(`scontent-r2k1112l6122l112o1-${topic['slug']}-${tp['id']}`, parentElement, true, [], (parentElement: any) => tp['author_name'])
                                                                ]),
                                                                this.text('\n'),
                                                                this.text('                                ')
                                                                ]),
                                                            this.text('\n')
                                                    ], (tp: any) => tp['id'], true, "block-content-rc-if-2-case_1-div-1-div-1-aside-2-foreach-6-section-1-div-2-div-2-foreach-1", 0),
                                                    this.text('                            ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                        ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                    ')
                                            ]),
                                        this.text('\n')
                                    ], (topic: any) => topic['slug'], true, "block-content-rc-if-2-case_1-div-1-div-1-aside-2-foreach-6", 1, [])
                                }),
                                this.text('                ')
                            ]),
                            this.text('\n'),
                            this.text('            ')
                            ]),
                        this.text('\n'),
                        this.text('\n'),
                        this.text('        ')
                        ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            }),
            this.text('\n'),
            this.text('        '),
            this.text('\n'),
            this.text('        '),
            this.reactive(`scontent-r3`, "if", parentReactive, parentElement, ["showDashboard", "showWelcome"], (parentReactive: any, parentElement: any) => {
                const reactiveContents = [];
                if (showWelcome || showDashboard) {
                    reactiveContents.push(
                    this.html(`scontent-r3k11`, "nav", parentElement,
                        __sc54,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r3k111`, "div", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r3k1111`, "strong", parentElement, {}, (parentElement: any) => [
                                this.text('Cùng trên 360plus')
                            ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r3k1112`, "ul", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r3k11121`, "li", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-r3k111211`, "a", parentElement,
                                        __sc55,
                                        (parentElement: any) => [
                                        this.text('Trang chủ 360plus')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r3k11122`, "li", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-r3k111221`, "a", parentElement,
                                        { attrs: { "href": { type: 'binding', value: App.Helper.count(authUser) > 0 ? '/' + authUser['username'] : '/dang-nhap', factory: () => App.Helper.count(authUser) > 0 ? '/' + authUser['username'] : '/dang-nhap', stateKeys: ["authUser"] } } },
                                        (parentElement: any) => [
                                        this.text('Blog của tôi')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r3k11123`, "li", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-r3k111231`, "a", parentElement,
                                        __sc31,
                                        (parentElement: any) => [
                                        this.text('Viết blog')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r3k11124`, "li", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-r3k111241`, "a", parentElement,
                                        __sc12,
                                        (parentElement: any) => [
                                        this.text('Mạng lưới blog')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r3k11125`, "li", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-r3k111251`, "a", parentElement,
                                        __sc56,
                                        (parentElement: any) => [
                                        this.text('Kết nối')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                ')
                            ]),
                            this.text('\n'),
                            this.text('            ')
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r3k112`, "div", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r3k1121`, "strong", parentElement, {}, (parentElement: any) => [
                                this.text('Khám phá')
                            ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r3k1122`, "ul", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r3k11221`, "li", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-r3k112211`, "a", parentElement,
                                        __sc51,
                                        (parentElement: any) => [
                                        this.text('Nhóm sở thích')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r3k11222`, "li", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-r3k112221`, "a", parentElement,
                                        __sc57,
                                        (parentElement: any) => [
                                        this.text('Đánh giá')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-r3k11223`, "li", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-r3k112231`, "a", parentElement,
                                        __sc53,
                                        (parentElement: any) => [
                                        this.text('Kho giao diện')
                                        ])
                                ]),
                                this.text('\n'),
                                this.text('                ')
                            ]),
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r3k1123`, "a", parentElement,
                                __sc58,
                                (parentElement: any) => [
                                this.text('Tất cả blog trên 360plus')
                                ]),
                            this.text('\n'),
                            this.text('            ')
                        ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-r3k113`, "div", parentElement, {}, (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-r3k1131`, "strong", parentElement, {}, (parentElement: any) => [
                                this.text('Dịch vụ nổi bật')
                            ]),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-r3k113r1`, "if", parentReactive, parentElement, ["authUser"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (App.Helper.count(authUser) > 0) {
                                    reactiveContents.push(
                                    this.html(`scontent-r3k113r1k11`, "ul", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r3k113r1k111`, "li", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-r3k113r1k1111`, "a", parentElement,
                                                __sc59,
                                                (parentElement: any) => [
                                                this.text('Cài đặt trang')
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r3k113r1k112`, "li", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-r3k113r1k1121`, "a", parentElement,
                                                __sc60,
                                                (parentElement: any) => [
                                                this.text('Tin nhắn')
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r3k113r1k113`, "li", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-r3k113r1k1131`, "a", parentElement,
                                                __sc61,
                                                (parentElement: any) => [
                                                this.text('Đổi mật khẩu')
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.text('                ')
                                    ]),
                                    this.text('\n'),
                                    this.text('                ')
                                    );
                                }
                                else {
                                    reactiveContents.push(
                                    this.html(`scontent-r3k113r1k21`, "ul", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r3k113r1k211`, "li", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-r3k113r1k2111`, "a", parentElement,
                                                __sc62,
                                                (parentElement: any) => [
                                                this.text('Đăng ký')
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r3k113r1k212`, "li", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-r3k113r1k2121`, "a", parentElement,
                                                __sc44,
                                                (parentElement: any) => [
                                                this.text('Đăng nhập')
                                                ])
                                        ]),
                                        this.text('\n'),
                                        this.text('                    '),
                                        this.html(`scontent-r3k113r1k213`, "li", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-r3k113r1k2131`, "a", parentElement,
                                                __sc63,
                                                (parentElement: any) => [
                                                this.text('Quên mật khẩu')
                                                ])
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
                        this.text('\n'),
                        this.text('        ')
                        ]),
                    this.text('\n')
                    );
                }
                return reactiveContents;
            }),
            this.text('    ')
            ]);
            this.superViewPath = `${__layout__+"y360"}`;
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice, "searchQuery": searchQuery, "searchType": searchType});
            }
        });

    }
}

// Export factory function
export function ViewFactory(__data__ = {}, systemData = {}): ViewView {
    return new ViewView(__data__, systemData);
}
export default ViewFactory;