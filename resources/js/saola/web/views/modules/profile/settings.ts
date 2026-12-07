import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.profile.settings';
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
    profile?: Record<string, any>;
    themes?: Record<string, any>[];
    lists?: Record<string, any>[];
    googleLogin?: boolean;
    googleLinked?: boolean;
    interests?: Record<string, any>[];
    mailTopics?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], profile = {}, themes = [], lists = [], googleLogin = false, googleLinked = false, interests = [], mailTopics = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; profile?: Record<string, any>; themes?: Record<string, any>[]; lists?: Record<string, any>[]; googleLogin?: boolean; googleLinked?: boolean; interests?: Record<string, any>[]; mailTopics?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('profile', profile);
        __STATE__.__.register('themes', themes);
        __STATE__.__.register('lists', lists);
        __STATE__.__.register('googleLogin', googleLogin);
        __STATE__.__.register('googleLinked', googleLinked);
        __STATE__.__.register('interests', interests);
        __STATE__.__.register('mailTopics', mailTopics);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.profile = (__next: any) => { profile = __next; updateStateByKey('profile', __next); };
        __UPDATE_DATA_TRAIT__.themes = (__next: any) => { themes = __next; updateStateByKey('themes', __next); };
        __UPDATE_DATA_TRAIT__.lists = (__next: any) => { lists = __next; updateStateByKey('lists', __next); };
        __UPDATE_DATA_TRAIT__.googleLogin = (__next: any) => { googleLogin = __next; updateStateByKey('googleLogin', __next); };
        __UPDATE_DATA_TRAIT__.googleLinked = (__next: any) => { googleLinked = __next; updateStateByKey('googleLinked', __next); };
        __UPDATE_DATA_TRAIT__.interests = (__next: any) => { interests = __next; updateStateByKey('interests', __next); };
        __UPDATE_DATA_TRAIT__.mailTopics = (__next: any) => { mailTopics = __next; updateStateByKey('mailTopics', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "profile", "themes", "lists", "googleLogin", "googleLinked", "interests", "mailTopics"];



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
            this.section('meta:title', { type: 'static', contentType: 'text', stateKeys: [] }, () => App.Helper.trans('y360.profile.settings_title'));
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
            const __sc8 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat" }, "enctype": { type: 'static', value: "multipart/form-data" } } };
            const __sc9 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-grid" }] };
            const __sc11 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc12 = { attrs: { "for": { type: 'static', value: "settings-avatar" } } };
            const __sc13 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "settings-avatar" }, "type": { type: 'static', value: "file" }, "name": { type: 'static', value: "avatar" }, "accept": { type: 'static', value: "image/png,image/jpeg,image/gif,image/webp" } } };
            const __sc14 = { classes: [{ type: 'static', value: "y360-field" }], attrs: { "role": { type: 'static', value: "group" }, "aria-labelledby": { type: 'static', value: "settings-group-1" } } };
            const __sc15 = { attrs: { "id": { type: 'static', value: "settings-group-1" } } };
            const __sc16 = { classes: [{ type: 'static', value: "y360-set-body" }] };
            const __sc17 = { classes: [{ type: 'static', value: "y360-avatar-slot" }] };
            const __sc18 = { attrs: { "for": { type: 'static', value: "settings-theme" } } };
            const __sc19 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "settings-theme" }, "name": { type: 'static', value: "theme" } } };
            const __sc20 = { attrs: { "for": { type: 'static', value: "settings-header" } } };
            const __sc21 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "settings-header" }, "type": { type: 'static', value: "file" }, "name": { type: 'static', value: "header_image" }, "accept": { type: 'static', value: "image/png,image/jpeg,image/gif,image/webp" } } };
            const __sc22 = { attrs: { "for": { type: 'static', value: "settings-display-name" } } };
            const __sc23 = { attrs: { "for": { type: 'static', value: "settings-tagline" } } };
            const __sc24 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "show_online" }, "value": { type: 'static', value: "0" } } };
            const __sc25 = { attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:6px;font-weight:400;" } } };
            const __sc26 = { attrs: { "for": { type: 'static', value: "settings-video" } } };
            const __sc27 = { attrs: { "for": { type: 'static', value: "settings-about" } } };
            const __sc28 = { attrs: { "for": { type: 'static', value: "settings-location" } } };
            const __sc29 = { attrs: { "for": { type: 'static', value: "settings-birthday" } } };
            const __sc30 = { attrs: { "for": { type: 'static', value: "settings-gender" } } };
            const __sc31 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "settings-gender" }, "name": { type: 'static', value: "gender" } } };
            const __sc32 = { classes: [{ type: 'static', value: "y360-field" }], attrs: { "role": { type: 'static', value: "group" }, "aria-labelledby": { type: 'static', value: "settings-group-2" } } };
            const __sc33 = { attrs: { "id": { type: 'static', value: "settings-group-2" } } };
            const __sc34 = { classes: [{ type: 'static', value: "y360-set-body" }, { type: 'static', value: "y360-interest-picker" }] };
            const __sc35 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "has_interests" }, "value": { type: 'static', value: "1" } } };
            const __sc36 = { attrs: { "style": { type: 'static', value: "margin:14px 0 8px;" } } };
            const __sc37 = { classes: [{ type: 'static', value: "y360-list-editors" }] };
            const __sc38 = { classes: [{ type: 'static', value: "y360-form-actions" }] };
            const __sc39 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            const __sc40 = { classes: [{ type: 'static', value: "y360-btn" }, { type: 'static', value: "y360-btn-secondary" }], attrs: { "type": { type: 'static', value: "reset" } } };
            const __sc41 = { classes: [{ type: 'static', value: "y360-box" }], attrs: { "id": { type: 'static', value: "thong-bao" } } };
            const __sc42 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat/thong-bao" } } };
            const __sc43 = { attrs: { "style": { type: 'static', value: "margin:0 0 8px;" } } };
            const __sc44 = { classes: [{ type: 'static', value: "y360-box" }], attrs: { "id": { type: 'static', value: "doi-mat-khau" } } };
            const __sc45 = { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'static', value: "/cai-dat/mat-khau" } } };
            const __sc46 = { attrs: { "for": { type: 'static', value: "pw-current" } } };
            const __sc47 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "pw-current" }, "type": { type: 'static', value: "password" }, "name": { type: 'static', value: "current_password" }, "required": { type: 'static', value: true }, "autocomplete": { type: 'static', value: "current-password" } } };
            const __sc48 = { attrs: { "for": { type: 'static', value: "pw-new" } } };
            const __sc49 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "pw-new" }, "type": { type: 'static', value: "password" }, "name": { type: 'static', value: "password" }, "required": { type: 'static', value: true }, "minlength": { type: 'static', value: "8" }, "autocomplete": { type: 'static', value: "new-password" } } };
            const __sc50 = { attrs: { "for": { type: 'static', value: "pw-new2" } } };
            const __sc51 = { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "pw-new2" }, "type": { type: 'static', value: "password" }, "name": { type: 'static', value: "password_confirmation" }, "required": { type: 'static', value: true }, "minlength": { type: 'static', value: "8" }, "autocomplete": { type: 'static', value: "new-password" } } };
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "div", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('        '),
                this.include(`scontent-1c1`, __base__+'components.settings-nav', parentElement, ["authUser"], (parentElement: any) => ({"username": authUser['username'] ?? '', "home": authUser['username'] ?? '', "current": 'profile'})),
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
                                this.text(String(App.Helper.trans('y360.profile.settings_title') ?? ''))
                            ]),
                            this.text('\n'),
                            this.text('                '),
                            this.reactive(`scontent-1111r1`, "if", parentReactive, parentElement, ["profile"], (parentReactive: any, parentElement: any) => {
                                const reactiveContents = [];
                                if (profile['is_plus']) {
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
                            this.html(`scontent-11121`, "form", parentElement,
                                __sc8,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111212`, "input", parentElement, __sc9),
                                this.text('\n'),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-111213`, "div", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112131`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121311`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213111`, "label", parentElement, {}, (parentElement: any) => [
                                                this.text('Ảnh đại diện hiện tại')
                                            ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213112`, "img", parentElement, { classes: [{ type: 'static', value: "y360-avatar" }], attrs: { "alt": { type: 'static', value: "" }, "src": { type: 'binding', value: profile['avatar_url'], factory: () => profile['avatar_url'], stateKeys: ["profile"] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121312`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213121`, "label", parentElement,
                                                __sc12,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.avatar_label') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213122`, "input", parentElement, __sc13),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121313`, "div", parentElement,
                                            __sc14,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213131`, "label", parentElement,
                                                __sc15,
                                                (parentElement: any) => [
                                                this.text('Ảnh hiển thị khác (tối đa 3, mỗi ảnh 5 MB, GIF 2 MB)')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213132`, "div", parentElement,
                                                __sc16,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-111213132l1`, "foreach", parentReactive, parentElement, ["profile"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(profile['extra_avatars'] ?? [], (slot: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-111213132l11-${slot['slot']}`, "div", parentElement,
                                                            __sc17,
                                                            (parentElement: any) => [
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.reactive(`scontent-111213132l11r1-${slot['slot']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (slot['url'] !== '') {
                                                                    reactiveContents.push(
                                                                    this.html(`scontent-111213132l11r1k11-${slot['slot']}`, "img", parentElement, { attrs: { "src": { type: 'binding', value: slot['url'], factory: () => slot['url'], stateKeys: [] }, "alt": { type: 'binding', value: `Ảnh hiển thị ${slot['slot'] + 2}`, factory: () => `Ảnh hiển thị ${slot['slot'] + 2}`, stateKeys: [] } } }),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                        '),
                                                            this.html(`scontent-111213132l111-${slot['slot']}`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "file" }, "accept": { type: 'static', value: "image/png,image/jpeg,image/gif,image/webp" }, "name": { type: 'binding', value: `extra_avatars[${slot['slot']}]`, factory: () => `extra_avatars[${slot['slot']}]`, stateKeys: [] }, "aria-label": { type: 'binding', value: `Ảnh hiển thị ${slot['slot'] + 2}`, factory: () => `Ảnh hiển thị ${slot['slot'] + 2}`, stateKeys: [] } } }),
                                                            this.text('\n'),
                                                            this.text('                                        '),
                                                            this.reactive(`scontent-111213132l11r2-${slot['slot']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (slot['url'] !== '') {
                                                                    reactiveContents.push(
                                                                    this.html(`scontent-111213132l11r2k11-${slot['slot']}`, "label", parentElement, {}, (parentElement: any) => [
                                                                        this.html(`scontent-111213132l11r2k111-${slot['slot']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "main_avatar" }, "value": { type: 'binding', value: slot['slot'], factory: () => slot['slot'], stateKeys: [] } } }),
                                                                        this.text(' Đặt làm ảnh chính')
                                                                    ]),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                        '),
                                                            this.reactive(`scontent-111213132l11r3-${slot['slot']}`, "if", parentReactive, parentElement, [], (parentReactive: any, parentElement: any) => {
                                                                const reactiveContents = [];
                                                                if (slot['url'] !== '') {
                                                                    reactiveContents.push(
                                                                    this.html(`scontent-111213132l11r3k11-${slot['slot']}`, "label", parentElement, {}, (parentElement: any) => [
                                                                        this.html(`scontent-111213132l11r3k111-${slot['slot']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "value": { type: 'static', value: "1" }, "name": { type: 'binding', value: `remove_avatars[${slot['slot']}]`, factory: () => `remove_avatars[${slot['slot']}]`, stateKeys: [] } } }),
                                                                        this.text(' Gỡ ảnh')
                                                                    ]),
                                                                    this.text('\n')
                                                                    );
                                                                }
                                                                return reactiveContents;
                                                            }),
                                                            this.text('                                    ')
                                                            ]),
                                                        this.text('\n')
                                                    ], (slot: any) => slot['slot'], true, "block-content-div-1-div-1-section-1-div-2-form-1-div-3-div-1-div-3-div-2-foreach-1", 1, [])
                                                }),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121314`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213141`, "label", parentElement,
                                                __sc18,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.theme_label') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213142`, "select", parentElement,
                                                __sc19,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-111213142l1`, "foreach", parentReactive, parentElement, ["themes"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(themes, (item: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-111213142l11-${item['key']}`, "option", parentElement,
                                                            { attrs: { "value": { type: 'binding', value: item['key'], factory: () => item['key'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => profile['theme'] === item['key'], stateKeys: ["profile"] }, "disabled": { type: 'binding', factory: () => item['locked'], stateKeys: [] } } },
                                                            (parentElement: any) => [
                                                            this.output(`scontent-111213142l11o1-${item['key']}`, parentElement, true, [], (parentElement: any) => item['label'])
                                                            ]),
                                                        this.text('\n')
                                                    ], (item: any) => item['key'], true, "block-content-div-1-div-1-section-1-div-2-form-1-div-3-div-1-div-4-select-2-foreach-1", 1, [])
                                                }),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121315`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213151`, "label", parentElement,
                                                __sc20,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.header_image_label') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213152`, "input", parentElement, __sc21),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                        ')
                                    ]),
                                    this.text('\n'),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1112132`, "div", parentElement, {}, (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121321`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213211`, "label", parentElement,
                                                __sc22,
                                                (parentElement: any) => [
                                                this.text('Tên hiển thị')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213212`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "settings-display-name" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "display_name" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "80" }, "value": { type: 'binding', value: profile['display_name'], factory: () => profile['display_name'], stateKeys: ["profile"] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121322`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213221`, "label", parentElement,
                                                __sc23,
                                                (parentElement: any) => [
                                                this.text('Khẩu hiệu (Tagline)')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213222`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "settings-tagline" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "tagline" }, "maxlength": { type: 'static', value: "160" }, "value": { type: 'binding', value: profile['tagline'], factory: () => profile['tagline'], stateKeys: ["profile"] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121323`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213231`, "input", parentElement, __sc24),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213232`, "label", parentElement,
                                                __sc25,
                                                (parentElement: any) => [
                                                this.html(`scontent-1112132321`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "show_online" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => profile['show_online'], stateKeys: ["profile"] } } }),
                                                this.text(' Cho bạn bè thấy khi tôi đang trực tuyến')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121324`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213241`, "label", parentElement,
                                                __sc26,
                                                (parentElement: any) => [
                                                this.text('Video giới thiệu (link YouTube, hiện ở trang hồ sơ)')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213242`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "settings-video" }, "type": { type: 'static', value: "url" }, "name": { type: 'static', value: "intro_video" }, "maxlength": { type: 'static', value: "200" }, "placeholder": { type: 'static', value: "https://www.youtube.com/watch?v=…" }, "value": { type: 'binding', value: profile['intro_video'], factory: () => profile['intro_video'], stateKeys: ["profile"] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121325`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213251`, "label", parentElement,
                                                __sc27,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.about_me') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213252`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "id": { type: 'static', value: "settings-about" }, "name": { type: 'static', value: "about" }, "rows": { type: 'static', value: "4" }, "maxlength": { type: 'static', value: "3000" } }, content: { factory: () => String(profile['about'] ?? ''), stateKeys: ["profile"] } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121326`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213261`, "label", parentElement,
                                                __sc28,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.location') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213262`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "settings-location" }, "type": { type: 'static', value: "text" }, "name": { type: 'static', value: "location" }, "maxlength": { type: 'static', value: "100" }, "value": { type: 'binding', value: profile['location'], factory: () => profile['location'], stateKeys: ["profile"] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121327`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213271`, "label", parentElement,
                                                __sc29,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.birthday') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213272`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "settings-birthday" }, "type": { type: 'static', value: "date" }, "name": { type: 'static', value: "birthday" }, "value": { type: 'binding', value: profile['birthday'], factory: () => profile['birthday'], stateKeys: ["profile"] } } }),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-11121328`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213281`, "label", parentElement,
                                                __sc30,
                                                (parentElement: any) => [
                                                this.text(String(App.Helper.trans('y360.profile.gender') ?? ''))
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213282`, "select", parentElement,
                                                __sc31,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112132821`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "" } }, props: { "selected": { type: 'binding', factory: () => profile['gender'] === '', stateKeys: ["profile"] } } },
                                                    (parentElement: any) => [
                                                    this.text('-- Chọn --')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112132822`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "nam" } }, props: { "selected": { type: 'binding', factory: () => profile['gender'] === 'nam', stateKeys: ["profile"] } } },
                                                    (parentElement: any) => [
                                                    this.text('Nam')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112132823`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "nu" } }, props: { "selected": { type: 'binding', factory: () => profile['gender'] === 'nu', stateKeys: ["profile"] } } },
                                                    (parentElement: any) => [
                                                    this.text('Nữ')
                                                    ]),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112132824`, "option", parentElement,
                                                    { attrs: { "value": { type: 'static', value: "khac" } }, props: { "selected": { type: 'binding', factory: () => profile['gender'] === 'khac', stateKeys: ["profile"] } } },
                                                    (parentElement: any) => [
                                                    this.text('Khác')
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
                                        this.html(`scontent-11121329`, "div", parentElement,
                                            __sc32,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213291`, "label", parentElement,
                                                __sc33,
                                                (parentElement: any) => [
                                                this.text('Sở thích (chọn tối đa 10)')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-111213292`, "div", parentElement,
                                                __sc34,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.html(`scontent-1112132921`, "input", parentElement, __sc35),
                                                this.text('\n'),
                                                this.text('                                    '),
                                                this.reactive(`scontent-111213292l1`, "foreach", parentReactive, parentElement, ["interests"], (parentReactive: any, parentElement: any) => {
                                                    return this.__foreach(interests, (interest: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                        this.html(`scontent-111213292l11-${interest['id']}`, "label", parentElement, {}, (parentElement: any) => [
                                                            this.html(`scontent-111213292l111-${interest['id']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "interests[]" }, "value": { type: 'binding', value: interest['name'], factory: () => interest['name'], stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => interest['checked'], stateKeys: [] } } }),
                                                            this.text(' '),
                                                            this.output(`scontent-111213292l11o1-${interest['id']}`, parentElement, true, [], (parentElement: any) => interest['name'])
                                                        ]),
                                                        this.text('\n')
                                                    ], (interest: any) => interest['id'], true, "block-content-div-1-div-1-section-1-div-2-form-1-div-3-div-2-div-9-div-2-foreach-1", 1, [])
                                                }),
                                                this.text('                                ')
                                                ]),
                                            this.text('\n'),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112132e10_`, "h3", parentElement,
                                            __sc36,
                                            (parentElement: any) => [
                                            this.text(String(App.Helper.trans('y360.profile.lists') ?? '')),
                                            this.text(' (mỗi dòng 1 mục)')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112132e11_`, "div", parentElement,
                                            __sc37,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.reactive(`scontent-1112132e11_l1`, "foreach", parentReactive, parentElement, ["lists"], (parentReactive: any, parentElement: any) => {
                                                return this.__foreach(lists, (list: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                    this.html(`scontent-1112132e11_l11-${list['type']}`, "div", parentElement, {}, (parentElement: any) => [
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-1112132e11_l111-${list['type']}`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "100" }, "name": { type: 'binding', value: `lists[${list['type']}][title]`, factory: () => `lists[${list['type']}][title]`, stateKeys: [] }, "aria-label": { type: 'binding', value: `Tiêu đề danh sách ${list['type']}`, factory: () => `Tiêu đề danh sách ${list['type']}`, stateKeys: [] }, "value": { type: 'binding', value: list['title'], factory: () => list['title'], stateKeys: [] } } }),
                                                        this.text('\n'),
                                                        this.text('                                    '),
                                                        this.html(`scontent-1112132e11_l112-${list['type']}`, "textarea", parentElement, { classes: [{ type: 'static', value: "y360-textarea" }], attrs: { "rows": { type: 'static', value: "3" }, "maxlength": { type: 'static', value: "2000" }, "name": { type: 'binding', value: `lists[${list['type']}][items_text]`, factory: () => `lists[${list['type']}][items_text]`, stateKeys: [] }, "aria-label": { type: 'binding', value: `Các mục trong danh sách ${list['type']}, mỗi dòng một mục`, factory: () => `Các mục trong danh sách ${list['type']}, mỗi dòng một mục`, stateKeys: [] } }, content: { factory: () => String(list['items_text'] ?? ''), stateKeys: [] } }),
                                                        this.text('\n'),
                                                        this.text('                                ')
                                                    ]),
                                                    this.text('\n')
                                                ], (list: any) => list['type'], true, "block-content-div-1-div-1-section-1-div-2-form-1-div-3-div-2-div-11-foreach-1", 1, [])
                                            }),
                                            this.text('                            ')
                                            ]),
                                        this.text('\n'),
                                        this.text('\n'),
                                        this.text('                            '),
                                        this.html(`scontent-1112132e12_`, "div", parentElement,
                                            __sc38,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1112132e12_1`, "button", parentElement,
                                                __sc39,
                                                (parentElement: any) => [
                                                this.text('OK')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1112132e12_2`, "button", parentElement,
                                                __sc40,
                                                (parentElement: any) => [
                                                this.text('Hủy')
                                                ]),
                                            this.text('\n'),
                                            this.text('                                '),
                                            this.html(`scontent-1112132e12_3`, "a", parentElement,
                                                { attrs: { "href": { type: 'binding', value: `/${authUser['username'] ?? ''}`, factory: () => `/${authUser['username'] ?? ''}`, stateKeys: ["authUser"] } } },
                                                (parentElement: any) => [
                                                this.text('Trở lại trang chủ')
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
                            this.text('            ')
                            ]),
                        this.text('\n'),
                        this.text('        ')
                        ]),
                    this.text('\n'),
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-112`, "section", parentElement,
                        __sc41,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-1121`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.html(`scontent-11211`, "span", parentElement, {}, (parentElement: any) => [
                                this.text('Thư thông báo')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-1122`, "div", parentElement,
                            __sc6,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11221`, "form", parentElement,
                                __sc42,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-112211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-112212`, "input", parentElement, __sc9),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-112213`, "p", parentElement,
                                    __sc43,
                                    (parentElement: any) => [
                                    this.text('Gửi thư tới email của bạn khi:')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-11221l1`, "foreach", parentReactive, parentElement, ["mailTopics"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(mailTopics, (t: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`scontent-11221l11-${t['key']}`, "div", parentElement,
                                            __sc11,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-11221l111-${t['key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "value": { type: 'static', value: "0" }, "name": { type: 'binding', value: t['key'], factory: () => t['key'], stateKeys: [] } } }),
                                            this.text('\n'),
                                            this.text('                        '),
                                            this.html(`scontent-11221l112-${t['key']}`, "label", parentElement,
                                                __sc25,
                                                (parentElement: any) => [
                                                this.html(`scontent-11221l1121-${t['key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" }, "value": { type: 'static', value: "1" }, "name": { type: 'binding', value: t['key'], factory: () => t['key'], stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => t['on'], stateKeys: [] } } }),
                                                this.text(' '),
                                                this.output(`scontent-11221l112o1-${t['key']}`, parentElement, true, [], (parentElement: any) => t['label'])
                                                ]),
                                            this.text('\n'),
                                            this.text('                    ')
                                            ]),
                                        this.text('\n')
                                    ], (t: any) => t['key'], true, "block-content-div-1-div-1-section-2-div-2-form-1-foreach-1", 1, [])
                                }),
                                this.text('                    '),
                                this.html(`scontent-112214`, "button", parentElement,
                                    __sc39,
                                    (parentElement: any) => [
                                    this.text('Lưu')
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
                    this.text('\n'),
                    this.text('        '),
                    this.reactive(`scontent-11r1`, "if", parentReactive, parentElement, ["googleLogin"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (googleLogin) {
                            reactiveContents.push(
                            this.html(`scontent-11r1k11`, "section", parentElement,
                                __sc3,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('            '),
                                this.html(`scontent-11r1k111`, "div", parentElement,
                                    __sc4,
                                    (parentElement: any) => [
                                    this.html(`scontent-11r1k1111`, "span", parentElement, {}, (parentElement: any) => [
                                        this.text('Đăng nhập bằng Google')
                                    ])
                                    ]),
                                this.text('\n'),
                                this.text('            '),
                                this.html(`scontent-11r1k112`, "div", parentElement,
                                    __sc6,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                '),
                                    this.reactive(`scontent-11r1k112r1`, "if", parentReactive, parentElement, ["googleLinked"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (googleLinked) {
                                            reactiveContents.push(
                                            this.html(`scontent-11r1k112r1k11`, "p", parentElement, {}, (parentElement: any) => [
                                                this.text('Tài khoản đã liên kết với Google.')
                                            ]),
                                            this.text('\n'),
                                            this.text('                ')
                                            );
                                        }
                                        else {
                                            reactiveContents.push(
                                            this.html(`scontent-11r1k112r1k21`, "div", parentElement, {}, (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                    '),
                                                this.include(`scontent-11r1k112r1k21c1`, __base__+'components.google-button', parentElement, [], (parentElement: any) => ({"label": 'Liên kết tài khoản Google'})),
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
                    this.text('\n'),
                    this.text('        '),
                    this.html(`scontent-113`, "section", parentElement,
                        __sc44,
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-1131`, "div", parentElement,
                            __sc4,
                            (parentElement: any) => [
                            this.html(`scontent-11311`, "span", parentElement, {}, (parentElement: any) => [
                                this.text('Đổi mật khẩu')
                            ])
                            ]),
                        this.text('\n'),
                        this.text('            '),
                        this.html(`scontent-1132`, "div", parentElement,
                            __sc6,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                '),
                            this.html(`scontent-11321`, "form", parentElement,
                                __sc45,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-113211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-113212`, "input", parentElement, __sc9),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-113213`, "div", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1132131`, "label", parentElement,
                                        __sc46,
                                        (parentElement: any) => [
                                        this.text('Mật khẩu hiện tại')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1132132`, "input", parentElement, __sc47),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-113214`, "div", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1132141`, "label", parentElement,
                                        __sc48,
                                        (parentElement: any) => [
                                        this.text('Mật khẩu mới (ít nhất 8 ký tự)')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1132142`, "input", parentElement, __sc49),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-113215`, "div", parentElement,
                                    __sc11,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1132151`, "label", parentElement,
                                        __sc50,
                                        (parentElement: any) => [
                                        this.text('Nhập lại mật khẩu mới')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-1132152`, "input", parentElement, __sc51),
                                    this.text('\n'),
                                    this.text('                    ')
                                    ]),
                                this.text('\n'),
                                this.text('                    '),
                                this.html(`scontent-113216`, "button", parentElement,
                                    __sc39,
                                    (parentElement: any) => [
                                    this.text('Đổi mật khẩu')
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