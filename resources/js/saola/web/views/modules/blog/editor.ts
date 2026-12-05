import { View, ViewController, app, Application } from '@saolabs/client';
import type { ViewConfigThis } from '@saolabs/client';


const __VIEW_PATH__ = 'web.modules.blog.editor';
const __VIEW_NAMESPACE__ = 'web.modules.blog.';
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
    isEdit?: boolean;
    actionUrl?: string;
    folders?: Record<string, any>[];
    postData?: Record<string, any>;
    moods?: Record<string, any>[];
    quoteSource?: Record<string, any>;
    albumPhotos?: Record<string, any>[];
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
        let {pageTheme = 'classic', authUser = {}, csrfToken = '', flashNotice = '', formErrors = [], isEdit = false, actionUrl = '/blog', folders = [], postData = {}, moods = [], quoteSource = {}, albumPhotos = []}: { pageTheme?: string; authUser?: Record<string, any>; csrfToken?: string; flashNotice?: string; formErrors?: string[]; isEdit?: boolean; actionUrl?: string; folders?: Record<string, any>[]; postData?: Record<string, any>; moods?: Record<string, any>[]; quoteSource?: Record<string, any>; albumPhotos?: Record<string, any>[] } = __data__;
        __STATE__.__.register('pageTheme', pageTheme);
        __STATE__.__.register('authUser', authUser);
        __STATE__.__.register('csrfToken', csrfToken);
        __STATE__.__.register('flashNotice', flashNotice);
        __STATE__.__.register('formErrors', formErrors);
        __STATE__.__.register('isEdit', isEdit);
        __STATE__.__.register('actionUrl', actionUrl);
        __STATE__.__.register('folders', folders);
        __STATE__.__.register('postData', postData);
        __STATE__.__.register('moods', moods);
        __STATE__.__.register('quoteSource', quoteSource);
        __STATE__.__.register('albumPhotos', albumPhotos);
        __UPDATE_DATA_TRAIT__.pageTheme = (__next: any) => { pageTheme = __next; updateStateByKey('pageTheme', __next); };
        __UPDATE_DATA_TRAIT__.authUser = (__next: any) => { authUser = __next; updateStateByKey('authUser', __next); };
        __UPDATE_DATA_TRAIT__.csrfToken = (__next: any) => { csrfToken = __next; updateStateByKey('csrfToken', __next); };
        __UPDATE_DATA_TRAIT__.flashNotice = (__next: any) => { flashNotice = __next; updateStateByKey('flashNotice', __next); };
        __UPDATE_DATA_TRAIT__.formErrors = (__next: any) => { formErrors = __next; updateStateByKey('formErrors', __next); };
        __UPDATE_DATA_TRAIT__.isEdit = (__next: any) => { isEdit = __next; updateStateByKey('isEdit', __next); };
        __UPDATE_DATA_TRAIT__.actionUrl = (__next: any) => { actionUrl = __next; updateStateByKey('actionUrl', __next); };
        __UPDATE_DATA_TRAIT__.folders = (__next: any) => { folders = __next; updateStateByKey('folders', __next); };
        __UPDATE_DATA_TRAIT__.postData = (__next: any) => { postData = __next; updateStateByKey('postData', __next); };
        __UPDATE_DATA_TRAIT__.moods = (__next: any) => { moods = __next; updateStateByKey('moods', __next); };
        __UPDATE_DATA_TRAIT__.quoteSource = (__next: any) => { quoteSource = __next; updateStateByKey('quoteSource', __next); };
        __UPDATE_DATA_TRAIT__.albumPhotos = (__next: any) => { albumPhotos = __next; updateStateByKey('albumPhotos', __next); };
        const __VARIABLE_LIST__: any = ["pageTheme", "authUser", "csrfToken", "flashNotice", "formErrors", "isEdit", "actionUrl", "folders", "postData", "moods", "quoteSource", "albumPhotos"];


        function getEditor(): HTMLElement | null {
            return document.getElementById('y360-editor-area');
        }

        function getHiddenInput(): HTMLInputElement | null {
            const el = document.getElementById('y360-content-input');
            return el instanceof HTMLInputElement ? el : null;
        }

        function syncContent() {
            const editor = getEditor();
            const hidden = getHiddenInput();
            if (editor && hidden) {
                hidden.value = editor.innerHTML;
            }
        }

        function execCmd(cmd: string, value: string = '') {
            const editor = getEditor();
            if (!editor) return;
            editor.focus();
            document.execCommand(cmd, false, value);
            syncContent();
        }

        function insertLink() {
            const url = window.prompt('Nhập URL liên kết (https://...):', 'https://');
            if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
                execCmd('createLink', url);
            }
        }

        function insertImage() {
            const url = window.prompt('Nhập URL hình ảnh (https://...):', 'https://');
            if (url && (url.startsWith('http://') || url.startsWith('https://'))) {
                execCmd('insertImage', url);
            }
        }

        function setColor(event: Event) {
            if (event.target instanceof HTMLInputElement) {
                execCmd('foreColor', event.target.value);
            }
        }

        function toggleSlug(event: Event) {
            const slug = document.getElementById('post-slug') as HTMLInputElement | null;
            if (slug && event.target instanceof HTMLInputElement) {
                slug.disabled = !event.target.checked;
                if (!slug.disabled) slug.focus();
            }
        }

        function handleSubmit() {
            const modeEl = document.getElementById('y360-editor-mode-input') as HTMLInputElement | null;
            if (modeEl?.value === 'html') {
                syncContent();
            }
        }

        function initEditor() {
            const editor = getEditor();
            const hidden = getHiddenInput();
            if (editor && hidden && editor.textContent?.trim() === '' && hidden.value) {
                editor.textContent = hidden.value.replace(/<[^>]+>/g, ' ').trim();
            }
        }

        function started() { initEditor(); }
        function resumed() { initEditor(); }



        this.__ctrl__.setUserDefinedConfig({
            syncContent,
            execCmd,
            insertLink,
            insertImage,
            setColor,
            toggleSlug,
            handleSubmit,
            started,
            resumed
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
            return this.extendView(this.superViewPath, {"pageTheme": pageTheme, "authUser": authUser, "csrfToken": csrfToken, "flashNotice": flashNotice});
            },
            render: function () {
            let parentElement = this.parentElement;
            let parentReactive = null;
            const __sc1 = { classes: [{ type: 'static', value: "y360-box" }, { type: 'static', value: "y360-classic" }, { type: 'static', value: "y360-classic-write" }] };
            const __sc2 = { classes: [{ type: 'static', value: "y360-box-head" }] };
            const __sc3 = { classes: [{ type: 'static', value: "y360-box-body" }] };
            const __sc4 = { classes: [{ type: 'static', value: "y360-alert" }, { type: 'static', value: "y360-alert-error" }], attrs: { "role": { type: 'static', value: "alert" } } };
            const __sc5 = { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_method" }, "value": { type: 'static', value: "PUT" } } };
            const __sc6 = { classes: [{ type: 'static', value: "y360-quote-source" }] };
            const __sc7 = { attrs: { "id": { type: 'static', value: "y360-editor-mode-input" }, "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "editor_mode" }, "value": { type: 'static', value: "blocks" } } };
            const __sc8 = { classes: [{ type: 'static', value: "y360-field" }] };
            const __sc9 = { attrs: { "for": { type: 'static', value: "post-title" } } };
            const __sc10 = { classes: [{ type: 'static', value: "y360-hint" }] };
            const __sc11 = { attrs: { "for": { type: 'static', value: "post-folder" } } };
            const __sc12 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "post-folder" }, "name": { type: 'static', value: "folder_id" } } };
            const __sc13 = { attrs: { "value": { type: 'static', value: "" } } };
            const __sc14 = { attrs: { "for": { type: 'static', value: "post-published" } } };
            const __sc15 = { classes: [{ type: 'static', value: "y360-field" }], attrs: { "id": { type: 'static', value: "y360-block-editor-root" } } };
            const __sc16 = { attrs: { "style": { type: 'static', value: "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px;" } } };
            const __sc17 = { classes: [{ type: 'static', value: "y360-tab-link" }, { type: 'static', value: "is-active" }], attrs: { "type": { type: 'static', value: "button" }, "id": { type: 'static', value: "y360-mode-blocks-btn" } } };
            const __sc18 = { classes: [{ type: 'static', value: "y360-tab-link" }], attrs: { "type": { type: 'static', value: "button" }, "id": { type: 'static', value: "y360-mode-html-btn" } } };
            const __sc19 = { attrs: { "id": { type: 'static', value: "y360-blocks-mode-pane" } } };
            const __sc20 = { classes: [{ type: 'static', value: "y360-editor-toolbar" }] };
            const __sc21 = { attrs: { "type": { type: 'static', value: "button" }, "data-add-block": { type: 'static', value: "paragraph" } } };
            const __sc22 = { attrs: { "type": { type: 'static', value: "button" }, "data-add-block": { type: 'static', value: "heading" } } };
            const __sc23 = { attrs: { "type": { type: 'static', value: "button" }, "data-add-block": { type: 'static', value: "quote" } } };
            const __sc24 = { attrs: { "type": { type: 'static', value: "button" }, "data-add-block": { type: 'static', value: "list" } } };
            const __sc25 = { attrs: { "type": { type: 'static', value: "button" }, "data-add-block": { type: 'static', value: "image" } } };
            const __sc26 = { classes: [{ type: 'static', value: "y360-mini-btn" }], attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:4px;margin:0;cursor:pointer;" } } };
            const __sc27 = { attrs: { "id": { type: 'static', value: "y360-block-image-upload" }, "type": { type: 'static', value: "file" }, "accept": { type: 'static', value: "image/png,image/jpeg,image/gif,image/webp" }, "style": { type: 'static', value: "display:none;" } } };
            const __sc28 = { attrs: { "type": { type: 'static', value: "button" }, "data-add-block": { type: 'static', value: "divider" } } };
            const __sc29 = { classes: [{ type: 'static', value: "y360-album-picker" }] };
            const __sc30 = { classes: [{ type: 'static', value: "y360-album-picker-grid" }] };
            const __sc31 = { classes: [{ type: 'static', value: "y360-block-list" }], attrs: { "id": { type: 'static', value: "y360-block-list" } } };
            const __sc32 = { attrs: { "id": { type: 'static', value: "y360-html-mode-pane" }, "style": { type: 'static', value: "display:none;" } } };
            const __sc33 = { attrs: { "style": { type: 'static', value: "display:inline-flex;align-items:center;gap:4px;margin:0;font-weight:400;" } } };
            const __sc34 = { classes: [{ type: 'static', value: "y360-moods" }], attrs: { "role": { type: 'static', value: "radiogroup" } } };
            const __sc35 = { attrs: { "for": { type: 'static', value: "post-tags" } } };
            const __sc36 = { classes: [{ type: 'static', value: "y360-moods" }] };
            const __sc37 = { attrs: { "for": { type: 'static', value: "post-visibility" } } };
            const __sc38 = { classes: [{ type: 'static', value: "y360-select" }], attrs: { "id": { type: 'static', value: "post-visibility" }, "name": { type: 'static', value: "visibility" } } };
            const __sc39 = { classes: [{ type: 'static', value: "y360-write-actions" }] };
            const __sc40 = { classes: [{ type: 'static', value: "y360-btn" }], attrs: { "type": { type: 'static', value: "submit" } } };
            this.section('meta:title', { type: 'reactive', contentType: 'text', stateKeys: ["isEdit"] }, () => App.Helper.trans(isEdit ? 'y360.blog.edit_title' : 'y360.blog.write_title') + ' — ' + __site['general']['website_name']);
            this.block('block-content', 'content', (parentElement: any) => [
            this.text('        '),
            this.html(`scontent-1`, "section", parentElement,
                __sc1,
                (parentElement: any) => [
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-11`, "div", parentElement,
                    __sc2,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.html(`scontent-111`, "span", parentElement, {}, (parentElement: any) => [
                        this.output(`scontent-111o1`, parentElement, true, ["isEdit"], (parentElement: any) => isEdit ? App.Helper.trans('y360.blog.edit_title') : App.Helper.trans('y360.blog.write_title'))
                    ]),
                    this.text('\n'),
                    this.text('            ')
                    ]),
                this.text('\n'),
                this.text('            '),
                this.html(`scontent-12`, "div", parentElement,
                    __sc3,
                    (parentElement: any) => [
                    this.text('\n'),
                    this.text('                '),
                    this.reactive(`scontent-12r1`, "if", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                        const reactiveContents = [];
                        if (App.Helper.count(formErrors) > 0) {
                            reactiveContents.push(
                            this.html(`scontent-12r1k11`, "div", parentElement,
                                __sc4,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                    '),
                                this.reactive(`scontent-12r1k11l1`, "foreach", parentReactive, parentElement, ["formErrors"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(formErrors, (err: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`scontent-12r1k11l11-${__loopIdentity}`, "div", parentElement, {}, (parentElement: any) => [
                                            this.output(`scontent-12r1k11l11o1-${__loopIdentity}`, parentElement, true, [], (parentElement: any) => err)
                                        ]),
                                        this.text('\n')
                                    ], undefined, true, "block-content-section-1-div-2-rc-if-1-case_1-div-1-foreach-1", 1, [])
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
                    this.html(`scontent-121`, "form", parentElement,
                        { attrs: { "method": { type: 'static', value: "post" }, "action": { type: 'binding', value: actionUrl, factory: () => actionUrl, stateKeys: ["actionUrl"] } }, events: { submit: [{"handler":"handleSubmit","params":[]}] } },
                        (parentElement: any) => [
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "_token" }, "value": { type: 'binding', value: csrfToken, factory: () => csrfToken, stateKeys: ["csrfToken"] } } }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-121r1`, "if", parentReactive, parentElement, ["isEdit"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (isEdit) {
                                reactiveContents.push(
                                this.html(`scontent-121r1k11`, "input", parentElement, __sc5),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.html(`scontent-1212`, "input", parentElement, { attrs: { "id": { type: 'static', value: "y360-content-input" }, "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "content_html" }, "value": { type: 'binding', value: postData['content_html'], factory: () => postData['content_html'], stateKeys: ["postData"] } } }),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-121r2`, "if", parentReactive, parentElement, ["quoteSource"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(quoteSource) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-121r2k11`, "p", parentElement,
                                    __sc6,
                                    (parentElement: any) => [
                                    this.text('❝ Đang trích bài “'),
                                    this.output(`scontent-121r2k11o1`, parentElement, true, ["quoteSource"], (parentElement: any) => quoteSource['title']),
                                    this.text('” của '),
                                    this.output(`scontent-121r2k11o2`, parentElement, true, ["quoteSource"], (parentElement: any) => quoteSource['author']),
                                    this.text('. Viết thêm cảm nghĩ của bạn bên dưới.')
                                    ]),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.reactive(`scontent-121r3`, "if", parentReactive, parentElement, ["quoteSource"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (App.Helper.count(quoteSource) > 0) {
                                reactiveContents.push(
                                this.html(`scontent-121r3k11`, "input", parentElement, { attrs: { "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "quoted_post_id" }, "value": { type: 'binding', value: quoteSource['id'], factory: () => quoteSource['id'], stateKeys: ["quoteSource"] } } }),
                                this.text('\n')
                                );
                            }
                            return reactiveContents;
                        }),
                        this.text('                    '),
                        this.html(`scontent-1213`, "input", parentElement, { attrs: { "id": { type: 'static', value: "y360-blocks-input" }, "type": { type: 'static', value: "hidden" }, "name": { type: 'static', value: "content_blocks" }, "value": { type: 'binding', value: postData['content_blocks_json'], factory: () => postData['content_blocks_json'], stateKeys: ["postData"] } } }),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1214`, "input", parentElement, __sc7),
                        this.text('\n'),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1215`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12151`, "label", parentElement,
                                __sc9,
                                (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.blog.title_label') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12152`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "post-title" }, "name": { type: 'static', value: "title" }, "type": { type: 'static', value: "text" }, "required": { type: 'static', value: true }, "maxlength": { type: 'static', value: "200" }, "value": { type: 'binding', value: postData['title'], factory: () => postData['title'], stateKeys: ["postData"] } } }),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('\n'),
                        this.text('                    '),
                        this.reactive(`scontent-121r4`, "if", parentReactive, parentElement, ["isEdit"], (parentReactive: any, parentElement: any) => {
                            const reactiveContents = [];
                            if (isEdit) {
                                reactiveContents.push(
                                this.html(`scontent-121r4k11`, "div", parentElement,
                                    __sc8,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-121r4k111`, "label", parentElement, {}, (parentElement: any) => [
                                        this.html(`scontent-121r4k1111`, "input", parentElement, { attrs: { "type": { type: 'static', value: "checkbox" } }, props: { "checked": { type: 'binding', factory: () => postData['slug_editing'], stateKeys: ["postData"] } }, events: { change: [{"handler":"toggleSlug","params":[(event: any) => event]}] } }),
                                        this.text(' Sửa đường dẫn bài viết')
                                    ]),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-121r4k112`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "post-slug" }, "name": { type: 'static', value: "slug" }, "type": { type: 'static', value: "text" }, "maxlength": { type: 'static', value: "200" }, "value": { type: 'binding', value: postData['slug'], factory: () => postData['slug'], stateKeys: ["postData"] } }, props: { "disabled": { type: 'binding', factory: () => !postData['slug_editing'], stateKeys: ["postData"] } } }),
                                    this.text('\n'),
                                    this.text('                        '),
                                    this.html(`scontent-121r4k113`, "p", parentElement,
                                        __sc10,
                                        (parentElement: any) => [
                                        this.text('Đường dẫn hiện tại: '),
                                        this.html(`scontent-121r4k1131`, "a", parentElement,
                                            { attrs: { "target": { type: 'static', value: "_blank" }, "rel": { type: 'static', value: "noopener" }, "href": { type: 'binding', value: postData['public_url'], factory: () => postData['public_url'], stateKeys: ["postData"] } } },
                                            (parentElement: any) => [
                                            this.output(`scontent-121r4k1131o1`, parentElement, true, ["postData"], (parentElement: any) => postData['public_url'])
                                            ]),
                                        this.text('. Đổi đường dẫn ảnh hưởng SEO: liên kết cũ chuyển hướng 301 sang đường dẫn mới nhưng công cụ tìm kiếm cần thời gian cập nhật, nên chỉ sửa khi thật cần. Đổi tiêu đề không làm đổi đường dẫn.')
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
                        this.html(`scontent-1216`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12161`, "label", parentElement,
                                __sc11,
                                (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.portal.folder_label') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12162`, "select", parentElement,
                                __sc12,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121621`, "option", parentElement,
                                    __sc13,
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.portal.no_folder') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.reactive(`scontent-12162l1`, "foreach", parentReactive, parentElement, ["folders"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(folders, (f: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`scontent-12162l11-${f['id']}`, "option", parentElement,
                                            { attrs: { "value": { type: 'binding', value: f['id'], factory: () => f['id'], stateKeys: [] } }, props: { "selected": { type: 'binding', factory: () => postData['folder_id'] === f['id'], stateKeys: ["postData"] } } },
                                            (parentElement: any) => [
                                            this.output(`scontent-12162l11o1-${f['id']}`, parentElement, true, [], (parentElement: any) => f['name'])
                                            ]),
                                        this.text('\n')
                                    ], (f: any) => f['id'], true, "block-content-section-1-div-2-form-1-div-6-select-2-foreach-1", 1, [])
                                }),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1217`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12171`, "label", parentElement,
                                __sc14,
                                (parentElement: any) => [
                                this.text('Hẹn giờ đăng (để trống: đăng ngay)')
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12172`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "post-published" }, "name": { type: 'static', value: "published_at" }, "type": { type: 'static', value: "datetime-local" }, "value": { type: 'binding', value: postData['published_at'], factory: () => postData['published_at'], stateKeys: ["postData"] } } }),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-1218`, "div", parentElement,
                            __sc15,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12181`, "label", parentElement, {}, (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.blog.content_label') ?? ''))
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12182`, "div", parentElement, {}, (parentElement: any) => [
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`scontent-121821`, "div", parentElement,
                                    __sc16,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`scontent-1218211`, "button", parentElement,
                                        __sc17,
                                        (parentElement: any) => [
                                        this.text('Soạn theo khối')
                                        ]),
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`scontent-1218212`, "button", parentElement,
                                        __sc18,
                                        (parentElement: any) => [
                                        this.text('Trình HTML nâng cao')
                                        ]),
                                    this.text('\n'),
                                    this.text('                        ')
                                    ]),
                                this.text('\n'),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`scontent-121822`, "div", parentElement,
                                    __sc19,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`scontent-1218221`, "div", parentElement,
                                        __sc20,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182211`, "button", parentElement,
                                            __sc21,
                                            (parentElement: any) => [
                                            this.text('+ Đoạn văn')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182212`, "button", parentElement,
                                            __sc22,
                                            (parentElement: any) => [
                                            this.text('+ Tiêu đề mục')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182213`, "button", parentElement,
                                            __sc23,
                                            (parentElement: any) => [
                                            this.text('+ Trích dẫn')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182214`, "button", parentElement,
                                            __sc24,
                                            (parentElement: any) => [
                                            this.text('+ Danh sách')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182215`, "button", parentElement,
                                            __sc25,
                                            (parentElement: any) => [
                                            this.text('+ URL Ảnh')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182216`, "label", parentElement,
                                            __sc26,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                    📷 Tải ảnh lên'),
                                            this.text('\n'),
                                            this.text('                                    '),
                                            this.html(`scontent-121822161`, "input", parentElement, __sc27),
                                            this.text('\n'),
                                            this.text('                                ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182217`, "button", parentElement,
                                            __sc28,
                                            (parentElement: any) => [
                                            this.text('— Ngăn cách')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.reactive(`scontent-121822r1`, "if", parentReactive, parentElement, ["albumPhotos"], (parentReactive: any, parentElement: any) => {
                                        const reactiveContents = [];
                                        if (App.Helper.count(albumPhotos) > 0) {
                                            reactiveContents.push(
                                            this.html(`scontent-121822r1k11`, "details", parentElement,
                                                __sc29,
                                                (parentElement: any) => [
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`scontent-121822r1k111`, "summary", parentElement, {}, (parentElement: any) => [
                                                    this.text('🖼 Chọn ảnh từ album')
                                                ]),
                                                this.text('\n'),
                                                this.text('                                '),
                                                this.html(`scontent-121822r1k112`, "div", parentElement,
                                                    __sc30,
                                                    (parentElement: any) => [
                                                    this.text('\n'),
                                                    this.text('                                    '),
                                                    this.reactive(`scontent-121822r1k112l1`, "foreach", parentReactive, parentElement, ["albumPhotos"], (parentReactive: any, parentElement: any) => {
                                                        return this.__foreach(albumPhotos, (photo: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                                            this.html(`scontent-121822r1k112l11-${photo['id']}`, "button", parentElement,
                                                                { attrs: { "type": { type: 'static', value: "button" }, "data-album-photo": { type: 'binding', value: photo['url'], factory: () => photo['url'], stateKeys: [] }, "data-caption": { type: 'binding', value: photo['caption'], factory: () => photo['caption'], stateKeys: [] }, "title": { type: 'binding', value: `Chèn vào bài: ${photo['caption']}`, factory: () => `Chèn vào bài: ${photo['caption']}`, stateKeys: [] }, "aria-label": { type: 'binding', value: `Chèn ảnh ${photo['caption']}`, factory: () => `Chèn ảnh ${photo['caption']}`, stateKeys: [] } } },
                                                                (parentElement: any) => [
                                                                this.text('\n'),
                                                                this.text('                                        '),
                                                                this.html(`scontent-121822r1k112l111-${photo['id']}`, "img", parentElement, { attrs: { "alt": { type: 'static', value: "" }, "loading": { type: 'static', value: "lazy" }, "src": { type: 'binding', value: photo['url'], factory: () => photo['url'], stateKeys: [] } } }),
                                                                this.text('\n'),
                                                                this.text('                                    ')
                                                                ]),
                                                            this.text('\n')
                                                        ], (photo: any) => photo['id'], true, "block-content-section-1-div-2-form-1-div-8-div-2-div-2-rc-if-1-case_1-details-1-div-2-foreach-1", 1, [])
                                                    }),
                                                    this.text('                                ')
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
                                    this.html(`scontent-1218222`, "div", parentElement, __sc31),
                                    this.text('\n'),
                                    this.text('                        ')
                                    ]),
                                this.text('\n'),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`scontent-121823`, "div", parentElement,
                                    __sc32,
                                    (parentElement: any) => [
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`scontent-1218231`, "div", parentElement,
                                        __sc20,
                                        (parentElement: any) => [
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182311`, "button", parentElement,
                                            { attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"execCmd","params":['bold']}] } },
                                            (parentElement: any) => [
                                            this.html(`scontent-121823111`, "strong", parentElement, {}, (parentElement: any) => [
                                                this.text('B')
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182312`, "button", parentElement,
                                            { attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"execCmd","params":['italic']}] } },
                                            (parentElement: any) => [
                                            this.html(`scontent-121823121`, "em", parentElement, {}, (parentElement: any) => [
                                                this.text('I')
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182313`, "button", parentElement,
                                            { attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"execCmd","params":['underline']}] } },
                                            (parentElement: any) => [
                                            this.html(`scontent-121823131`, "u", parentElement, {}, (parentElement: any) => [
                                                this.text('U')
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182314`, "button", parentElement,
                                            { attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"execCmd","params":['strikeThrough']}] } },
                                            (parentElement: any) => [
                                            this.html(`scontent-121823141`, "s", parentElement, {}, (parentElement: any) => [
                                                this.text('S')
                                            ])
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182315`, "button", parentElement,
                                            { attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"execCmd","params":['formatBlock','h2']}] } },
                                            (parentElement: any) => [
                                            this.text('H2')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182316`, "button", parentElement,
                                            { attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"execCmd","params":['formatBlock','blockquote']}] } },
                                            (parentElement: any) => [
                                            this.text('Trích dẫn')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182317`, "button", parentElement,
                                            { attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"execCmd","params":['insertUnorderedList']}] } },
                                            (parentElement: any) => [
                                            this.text('Danh sách')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182318`, "button", parentElement,
                                            { attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"insertLink","params":[]}] } },
                                            (parentElement: any) => [
                                            this.text('Liên kết')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-12182319`, "button", parentElement,
                                            { attrs: { "type": { type: 'static', value: "button" } }, events: { click: [{"handler":"insertImage","params":[]}] } },
                                            (parentElement: any) => [
                                            this.text('Chèn ảnh')
                                            ]),
                                        this.text('\n'),
                                        this.text('                                '),
                                        this.html(`scontent-1218231e10_`, "label", parentElement,
                                            __sc33,
                                            (parentElement: any) => [
                                            this.text('\n'),
                                            this.text('                                    Màu: '),
                                            this.html(`scontent-1218231e10_1`, "input", parentElement, { attrs: { "type": { type: 'static', value: "color" }, "value": { type: 'static', value: "#5b21b6" } }, events: { change: [{"handler":"setColor","params":[(event: any) => event]}] } }),
                                            this.text('\n'),
                                            this.text('                                ')
                                            ]),
                                        this.text('\n'),
                                        this.text('                            ')
                                        ]),
                                    this.text('\n'),
                                    this.text('                            '),
                                    this.html(`scontent-1218232`, "div", parentElement, { classes: [{ type: 'static', value: "y360-editor-area" }], attrs: { "id": { type: 'static', value: "y360-editor-area" }, "contenteditable": { type: 'static', value: "true" } }, events: { input: [{"handler":"syncContent","params":[]}] } }),
                                    this.text('\n'),
                                    this.text('                        ')
                                    ]),
                                this.text('\n'),
                                this.text('                        '),
                                this.html(`scontent-121824`, "p", parentElement,
                                    __sc10,
                                    (parentElement: any) => [
                                    this.text('Chèn video: dán link YouTube vào một đoạn văn riêng.')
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
                        this.html(`scontent-1219`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12191`, "label", parentElement, {}, (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.blog.mood_label') ?? ''))
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-12192`, "div", parentElement,
                                __sc34,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121921`, "label", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-1219211`, "input", parentElement, { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "mood" }, "value": { type: 'static', value: "" } }, props: { "checked": { type: 'binding', factory: () => postData['mood'] === '', stateKeys: ["postData"] } } }),
                                    this.text(' Không')
                                ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.reactive(`scontent-12192l1`, "foreach", parentReactive, parentElement, ["moods"], (parentReactive: any, parentElement: any) => {
                                    return this.__foreach(moods, (m: any, __loopKey: any, __loopIndex: any, __loop: any, __loopIdentity: any) => [
                                        this.html(`scontent-12192l11-${m['key']}`, "label", parentElement, {}, (parentElement: any) => [
                                            this.html(`scontent-12192l111-${m['key']}`, "input", parentElement, { attrs: { "type": { type: 'static', value: "radio" }, "name": { type: 'static', value: "mood" }, "value": { type: 'binding', value: m['key'], factory: () => m['key'], stateKeys: [] } }, props: { "checked": { type: 'binding', factory: () => postData['mood'] === m['key'], stateKeys: ["postData"] } } }),
                                            this.text(' '),
                                            this.output(`scontent-12192l11o1-${m['key']}`, parentElement, true, [], (parentElement: any) => m['label'])
                                        ]),
                                        this.text('\n')
                                    ], (m: any) => m['key'], true, "block-content-section-1-div-2-form-1-div-9-div-2-foreach-1", 1, [])
                                }),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-121e10_`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-121e10_1`, "label", parentElement,
                                __sc35,
                                (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.blog.tags_label') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-121e10_2`, "input", parentElement, { classes: [{ type: 'static', value: "y360-input" }], attrs: { "id": { type: 'static', value: "post-tags" }, "name": { type: 'static', value: "tags" }, "type": { type: 'static', value: "text" }, "placeholder": { type: 'static', value: "nhat-ky, saigon, am-nhac" }, "value": { type: 'binding', value: postData['tags'], factory: () => postData['tags'], stateKeys: ["postData"] } } }),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-121e11_`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-121e11_1`, "label", parentElement, {}, (parentElement: any) => [
                                this.text('Tùy chọn')
                            ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-121e11_2`, "div", parentElement,
                                __sc36,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121e11_21`, "label", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-121e11_211`, "input", parentElement, { attrs: { "id": { type: 'static', value: "post-allow-comments" }, "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "allow_comments" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => postData['allow_comments'], stateKeys: ["postData"] } } }),
                                    this.text(' '),
                                    this.text(String(App.Helper.trans('y360.blog.allow_comments') ?? ''))
                                ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121e11_22`, "label", parentElement, {}, (parentElement: any) => [
                                    this.html(`scontent-121e11_221`, "input", parentElement, { attrs: { "id": { type: 'static', value: "post-highlighted" }, "type": { type: 'static', value: "checkbox" }, "name": { type: 'static', value: "is_highlighted" }, "value": { type: 'static', value: "1" } }, props: { "checked": { type: 'binding', factory: () => postData['is_highlighted'], stateKeys: ["postData"] } } }),
                                    this.text(' ★ '),
                                    this.text(String(App.Helper.trans('y360.portal.highlight_checkbox') ?? ''))
                                ]),
                                this.text('\n'),
                                this.text('                        ')
                                ]),
                            this.text('\n'),
                            this.text('                    ')
                            ]),
                        this.text('\n'),
                        this.text('                    '),
                        this.html(`scontent-121e12_`, "div", parentElement,
                            __sc8,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-121e12_1`, "label", parentElement,
                                __sc37,
                                (parentElement: any) => [
                                this.text(String(App.Helper.trans('y360.blog.visibility_label') ?? ''))
                                ]),
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-121e12_2`, "select", parentElement,
                                __sc38,
                                (parentElement: any) => [
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121e12_21`, "option", parentElement,
                                    { attrs: { "value": { type: 'static', value: "public" } }, props: { "selected": { type: 'binding', factory: () => postData['visibility'] === 'public', stateKeys: ["postData"] } } },
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.blog.visibility_public') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121e12_22`, "option", parentElement,
                                    { attrs: { "value": { type: 'static', value: "friends" } }, props: { "selected": { type: 'binding', factory: () => postData['visibility'] === 'friends', stateKeys: ["postData"] } } },
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.blog.visibility_friends') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121e12_23`, "option", parentElement,
                                    { attrs: { "value": { type: 'static', value: "family" } }, props: { "selected": { type: 'binding', factory: () => postData['visibility'] === 'family', stateKeys: ["postData"] } } },
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.blog.visibility_family') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121e12_24`, "option", parentElement,
                                    { attrs: { "value": { type: 'static', value: "close" } }, props: { "selected": { type: 'binding', factory: () => postData['visibility'] === 'close', stateKeys: ["postData"] } } },
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.blog.visibility_close') ?? ''))
                                    ]),
                                this.text('\n'),
                                this.text('                            '),
                                this.html(`scontent-121e12_25`, "option", parentElement,
                                    { attrs: { "value": { type: 'static', value: "private" } }, props: { "selected": { type: 'binding', factory: () => postData['visibility'] === 'private', stateKeys: ["postData"] } } },
                                    (parentElement: any) => [
                                    this.text(String(App.Helper.trans('y360.blog.visibility_private') ?? ''))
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
                        this.html(`scontent-121e13_`, "div", parentElement,
                            __sc39,
                            (parentElement: any) => [
                            this.text('\n'),
                            this.text('                        '),
                            this.html(`scontent-121e13_1`, "button", parentElement,
                                __sc40,
                                (parentElement: any) => [
                                this.output(`scontent-121e13_1o1`, parentElement, true, ["isEdit"], (parentElement: any) => isEdit ? App.Helper.trans('y360.blog.update') : App.Helper.trans('y360.blog.publish'))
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