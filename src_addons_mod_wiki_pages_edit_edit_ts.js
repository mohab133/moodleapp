"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_wiki_pages_edit_edit_ts"],{

/***/ 53966
/*!************************************************!*\
  !*** ./src/addons/mod/wiki/pages/edit/edit.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModWikiEditPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_wiki__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/wiki */ 67981);
/* harmony import */ var _services_wiki_offline__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/wiki-offline */ 59379);
/* harmony import */ var _services_wiki_sync__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../services/wiki-sync */ 22357);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../constants */ 51069);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;
// (C) Copyright 2015 Moodle Pty Ltd.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.






























const _c0 = ["editPageForm"];
function AddonModWikiEditPage_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](1, "ion-input", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](2, 2, "addon.mod_wiki.newpagetitle"))("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](3, 4, "addon.mod_wiki.newpagetitle"));
  }
}
function AddonModWikiEditPage_Conditional_14_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-item", 11)(1, "ion-label")(2, "ion-badge", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 1, "addon.mod_wiki.wrongversionlock"));
  }
}
function AddonModWikiEditPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "form", 7, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](2, AddonModWikiEditPage_Conditional_14_Conditional_2_Template, 4, 6, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](3, "ion-item")(4, "ion-label", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](7, "core-rich-text-editor", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](9, AddonModWikiEditPage_Conditional_14_Conditional_9_Template, 5, 3, "ion-item", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("formGroup", ctx_r0.pageForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx_r0.canEditTitle ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](6, 11, "core.content"));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("control", ctx_r0.contentControl)("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](8, 13, "core.content"))("component", ctx_r0.component)("componentId", ctx_r0.cmId)("autoSave", true)("contextInstanceId", ctx_r0.cmId)("draftExtraParams", ctx_r0.editorExtraParams);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx_r0.wrongVersionLock ? 9 : -1);
  }
}
/**
 * Page that allows adding or editing a wiki page.
 */
class AddonModWikiEditPage {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('editPageForm', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.canEditTitle = false; // Whether title can be edited.
    this.loaded = false; // Whether the data has been loaded.
    this.component = _constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WIKI_COMPONENT_LEGACY; // Component to link the files to.
    this.wrongVersionLock = false; // Whether the page lock doesn't match the initial one.
    this.editorExtraParams = {};
    this.editing = false; // Whether the user is editing a page (true) or creating a new one (false).
    this.editOffline = false; // Whether the user is editing an offline page.
    this.subwikiFiles = []; // List of files of the subwiki.
    this.forceLeave = false; // To allow leaving the page without checking for changes.
    this.isDestroyed = false; // Whether the page has been destroyed.
    this.formBuilder = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder);
    this.contentControl = this.formBuilder.control('', {
      nonNullable: true
    });
    this.pageForm = this.formBuilder.group({});
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('cmId') || undefined;
      _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('courseId') || undefined;
      _this.subwikiId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('subwikiId');
      _this.wikiId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('wikiId');
      _this.pageId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('pageId');
      _this.section = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('section');
      _this.groupId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('groupId');
      _this.userId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('userId');
      const pageTitle = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('pageTitle');
      _this.originalTitle = pageTitle ? _static_text__WEBPACK_IMPORTED_MODULE_9__.CoreText.cleanTags(pageTitle.replace(/\+/g, ' '), {
        singleLine: true
      }) : '';
      _this.canEditTitle = !_this.originalTitle;
      _this.title = _this.originalTitle ? _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_wiki.editingpage', {
        $a: _this.originalTitle
      }) : _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_wiki.newpagehdr');
      _this.blockId = _services_wiki_sync__WEBPACK_IMPORTED_MODULE_16__.AddonModWikiSync.getSubwikiBlockId(_this.subwikiId, _this.wikiId, _this.userId, _this.groupId);
      // Create the form group and its controls.
      _this.pageForm.addControl('title', _this.formBuilder.control(_this.originalTitle));
      _this.pageForm.addControl('text', _this.contentControl);
      // Block the wiki so it cannot be synced.
      _services_sync__WEBPACK_IMPORTED_MODULE_8__.CoreSync.blockOperation(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WIKI_COMPONENT, _this.blockId);
      if (_this.pageId) {
        _this.editorExtraParams.pageid = _this.pageId;
        if (_this.section) {
          _this.editorExtraParams.section = _this.section;
        }
      } else if (_this.originalTitle) {
        _this.editorExtraParams.pagetitle = _this.originalTitle;
      }
      try {
        const success = yield _this.fetchWikiPageData();
        if (success && !_this.isDestroyed) {
          // Block the subwiki now that we have blockId for sure.
          const newBlockId = _services_wiki_sync__WEBPACK_IMPORTED_MODULE_16__.AddonModWikiSync.getSubwikiBlockId(_this.subwikiId, _this.wikiId, _this.userId, _this.groupId);
          if (newBlockId !== _this.blockId) {
            _services_sync__WEBPACK_IMPORTED_MODULE_8__.CoreSync.unblockOperation(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WIKI_COMPONENT, _this.blockId);
            _this.blockId = newBlockId;
            _services_sync__WEBPACK_IMPORTED_MODULE_8__.CoreSync.blockOperation(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WIKI_COMPONENT, _this.blockId);
          }
          _this.logView();
        }
      } finally {
        _this.loaded = true;
      }
    })();
  }
  /**
   * Convenience function to get wiki page data.
   *
   * @returns Promise resolved with boolean: whether it was successful.
   */
  fetchWikiPageData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let canEdit = false;
      let fetchFailed = false;
      try {
        // Wait for sync to be over (if any).
        const syncResult = _this2.blockId ? yield _services_wiki_sync__WEBPACK_IMPORTED_MODULE_16__.AddonModWikiSync.waitForSync(_this2.blockId) : undefined;
        if (_this2.pageId) {
          // Editing a page that already exists.
          _this2.canEditTitle = false;
          _this2.editing = true;
          _this2.editOffline = false; // Cannot edit pages in offline.
          // Get page contents to obtain title and editing permission
          const pageContents = yield _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.getPageContents(_this2.pageId, {
            cmId: _this2.cmId
          });
          _this2.pageForm.controls.title.setValue(pageContents.title); // Set the title in the form group.
          _this2.wikiId = pageContents.wikiid;
          _this2.subwikiId = pageContents.subwikiid;
          _this2.title = _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_wiki.editingpage', {
            $a: pageContents.title
          });
          _this2.originalTitle = pageContents.title;
          _this2.groupId = pageContents.groupid;
          _this2.userId = pageContents.userid;
          canEdit = pageContents.caneditpage;
          yield _this2.fetchModuleAndCourseId();
          // Get subwiki files, needed to replace URLs for rich text editor.
          _this2.subwikiFiles = yield _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.getSubwikiFiles(_this2.wikiId, {
            groupId: _this2.groupId,
            userId: _this2.userId,
            cmId: _this2.cmId
          });
          // Get editable text of the page/section.
          const editContents = yield _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.getPageForEditing(_this2.pageId, _this2.section);
          // Get the original page contents, treating file URLs if needed.
          const content = _services_file_helper__WEBPACK_IMPORTED_MODULE_20__.CoreFileHelper.replacePluginfileUrls(editContents.content || '', _this2.subwikiFiles);
          _this2.contentControl.setValue(content);
          _this2.originalContent = content;
          _this2.version = editContents.version;
          if (canEdit) {
            // Renew the lock every certain time.
            _this2.renewLockInterval = window.setInterval(() => {
              _this2.renewLock();
            }, _constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WIKI_RENEW_LOCK_TIME);
          }
        } else {
          const pageTitle = _this2.pageForm.controls.title.value;
          _this2.editing = false;
          canEdit = !!_this2.blockId; // If no blockId, the user cannot edit the page.
          yield _this2.fetchModuleAndCourseId();
          if (_this2.courseId && _this2.cmId) {
            const wiki = yield _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.getWiki(_this2.courseId, _this2.cmId, {
              readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
            });
            canEdit = canEdit && wiki.cancreatepages;
          }
          // Try to get wikiId.
          if (!_this2.wikiId && _this2.cmId && _this2.courseId) {
            const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.getModule(_this2.cmId, _this2.courseId, undefined, true);
            _this2.wikiId = module.instance;
          }
          if (pageTitle) {
            // Title is set, it could be editing an offline page or creating a new page using an edit link.
            // First of all, verify if this page was created in the current sync.
            if (syncResult) {
              const page = syncResult.created.find(page => page.title === pageTitle);
              if (page && page.pageId > 0) {
                // Page was created, now it exists in the site.
                _this2.pageId = page.pageId;
                return _this2.fetchWikiPageData();
              }
            }
            // Check if there's already some offline data for this page.
            const page = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_services_wiki_offline__WEBPACK_IMPORTED_MODULE_15__.AddonModWikiOffline.getNewPage(pageTitle, _this2.subwikiId, _this2.wikiId, _this2.userId, _this2.groupId));
            if (page) {
              // Load offline content.
              _this2.contentControl.setValue(page.cachedcontent);
              _this2.originalContent = page.cachedcontent;
              _this2.editOffline = true;
            } else {
              // No offline data found.
              _this2.editOffline = false;
            }
          } else {
            _this2.editOffline = false;
          }
        }
        return true;
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(error, {
          default: 'Error getting wiki data.'
        });
        fetchFailed = true;
        // Go back.
        _this2.forceLeavePage();
        return false;
      } finally {
        if (!canEdit && !fetchFailed) {
          // Cannot edit, show alert and go back.
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.show({
            header: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.notice'),
            message: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_wiki.cannoteditpage')
          });
          _this2.forceLeavePage();
        }
      }
    })();
  }
  /**
   * Load cmId and courseId if they aren't set.
   *
   * @returns Promise.
   */
  fetchModuleAndCourseId() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.wikiId || _this3.cmId && _this3.courseId) {
        return;
      }
      const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.getModuleBasicInfoByInstance(_this3.wikiId, _constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WIKI_MODNAME, {
        readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
      });
      _this3.cmId = module.id;
      _this3.courseId = module.course;
    })();
  }
  /**
   * Force leaving the page, without checking for changes.
   */
  forceLeavePage() {
    this.forceLeave = true;
    _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
  }
  /**
   * Navigate to a page.
   *
   * @param title Page title.
   */
  goToPage(title) {
    // Not the firstpage.
    _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.setEditedPageData({
      cmId: this.cmId,
      courseId: this.courseId,
      pageId: this.pageId,
      pageTitle: title,
      wikiId: this.wikiId,
      subwikiId: this.subwikiId,
      userId: this.userId,
      groupId: this.groupId
    });
    this.forceLeavePage();
  }
  /**
   * Check if data has changed.
   *
   * @returns Whether data has changed.
   */
  hasDataChanged() {
    const values = this.pageForm.value;
    return !(this.originalContent === values.text || !this.editing && !values.text && !values.title);
  }
  /**
   * @inheritdoc
   */
  canLeave() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this4.forceLeave) {
        return true;
      }
      // Check if data has changed.
      if (_this4.hasDataChanged()) {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.confirmLeaveWithChanges();
      }
      _static_form__WEBPACK_IMPORTED_MODULE_13__.CoreForms.triggerFormCancelledEvent(_this4.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
      return true;
    })();
  }
  /**
   * @inheritdoc
   */
  ionViewDidLeave() {
    // When going back, the ionViewDidEnter of the previous page should be called before this ionViewDidLeave.
    // But just in case, use a timeout to make sure it does.
    setTimeout(() => {
      // Remove the edited page data (if any) if the previous page isn't a wiki page.
      _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.consumeEditedPageData();
    }, 200);
  }
  /**
   * Save the data.
   *
   * @returns Promise resolved when done.
   */
  save() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const values = _this5.pageForm.value;
      const title = values.title;
      let text = values.text ?? '';
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_19__.CoreLoadings.show('core.sending', true);
      text = _services_file_helper__WEBPACK_IMPORTED_MODULE_20__.CoreFileHelper.restorePluginfileUrls(text, _this5.subwikiFiles);
      text = _static_text__WEBPACK_IMPORTED_MODULE_9__.CoreText.formatHtmlLines(text);
      try {
        if (_this5.editing && _this5.pageId) {
          // Edit existing page.
          yield _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.editPage(_this5.pageId, text, _this5.section);
          _static_form__WEBPACK_IMPORTED_MODULE_13__.CoreForms.triggerFormSubmittedEvent(_this5.formElement(), true, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
          // Invalidate page since it changed.
          yield _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.invalidatePage(_this5.pageId);
          return _this5.goToPage(title);
        }
        // Creating a new page.
        if (!title) {
          // Title is mandatory, stop.
          modal.dismiss();
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.show({
            header: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.notice'),
            message: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_wiki.titleshouldnotbeempty')
          });
          return;
        }
        if (!_this5.editOffline) {
          // Check if the user has an offline page with the same title.
          const page = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_services_wiki_offline__WEBPACK_IMPORTED_MODULE_15__.AddonModWikiOffline.getNewPage(title, _this5.subwikiId, _this5.wikiId, _this5.userId, _this5.groupId));
          if (page) {
            // There's a page with same title, reject with error message.
            throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_4__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_wiki.pageexists'));
          }
        }
        // Try to send the page.
        const id = yield _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.newPage(title, text, {
          subwikiId: _this5.subwikiId,
          wikiId: _this5.wikiId,
          userId: _this5.userId,
          groupId: _this5.groupId,
          cmId: _this5.cmId
        });
        _static_form__WEBPACK_IMPORTED_MODULE_13__.CoreForms.triggerFormSubmittedEvent(_this5.formElement(), id > 0, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
        if (id <= 0) {
          // Page stored in offline. Go to see the offline page.
          _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WIKI_PAGE_CREATED_OFFLINE_EVENT, {
            wikiId: _this5.wikiId,
            subwikiId: _this5.subwikiId,
            userId: _this5.userId,
            groupId: _this5.groupId,
            pageTitle: title
          }, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
          return _this5.goToPage(title);
        }
        // Page was created, get its data and go to the page.
        _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.ACTIVITY_DATA_SENT, {
          module: 'wiki'
        });
        _this5.pageId = id;
        const pageContents = yield _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.getPageContents(_this5.pageId, {
          cmId: _this5.cmId
        });
        const promises = [];
        _this5.wikiId = pageContents.wikiid;
        // Invalidate subwiki pages since there are new.
        promises.push(_services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.invalidateSubwikiPages(_this5.wikiId));
        if (!_this5.subwikiId) {
          // Subwiki was not created, invalidate subwikis as well.
          promises.push(_services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.invalidateSubwikis(_this5.wikiId));
        }
        _this5.subwikiId = pageContents.subwikiid;
        _this5.userId = pageContents.userid;
        _this5.groupId = pageContents.groupid;
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(Promise.all(promises));
        // Notify page created.
        _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WIKI_PAGE_CREATED_EVENT, {
          pageId: _this5.pageId,
          subwikiId: _this5.subwikiId,
          pageTitle: title
        }, _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSiteId());
        _this5.goToPage(title);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(error, {
          default: 'Error saving wiki data.'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Renew lock and control versions.
   */
  renewLock() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.pageId) {
        return;
      }
      const response = yield _services_wiki__WEBPACK_IMPORTED_MODULE_14__.AddonModWiki.getPageForEditing(_this6.pageId, _this6.section, true);
      if (response.version && _this6.version !== response.version) {
        _this6.wrongVersionLock = true;
      }
    })();
  }
  /**
   * Log view.
   */
  logView() {
    let url;
    if (this.pageId) {
      url = `/mod/wiki/edit.php?pageid=${this.pageId}` + (this.section ? `&section=${this.section.replace(/ /g, '+')}` : '');
    } else if (this.originalTitle) {
      const title = this.originalTitle.replace(/ /g, '+');
      if (this.subwikiId) {
        url = `/mod/wiki/create.php?swid=${this.subwikiId}&title=${title}&action=new`;
      } else {
        url = `/mod/wiki/create.php?wid=${this.wikiId}&group=${this.groupId ?? 0}&uid=${this.userId ?? 0}&title=${title}`;
      }
    } else {
      url = `/mod/wiki/create.php?action=new&wid=${this.wikiId}&swid=${this.subwikiId}`;
    }
    _services_analytics__WEBPACK_IMPORTED_MODULE_17__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_17__.CoreAnalyticsEventType.VIEW_ITEM,
      ws: this.pageId ? 'mod_wiki_edit_page' : 'mod_wiki_new_page',
      name: this.originalTitle ?? _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_wiki.newpagehdr'),
      data: {
        id: this.wikiId,
        subwiki: this.subwikiId,
        category: 'wiki'
      },
      url
    });
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    clearInterval(this.renewLockInterval);
    // Unblock the subwiki.
    if (this.blockId) {
      _services_sync__WEBPACK_IMPORTED_MODULE_8__.CoreSync.unblockOperation(_constants__WEBPACK_IMPORTED_MODULE_18__.ADDON_MOD_WIKI_COMPONENT, this.blockId);
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWikiEditPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWikiEditPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdefineComponent"]({
    type: AddonModWikiEditPage,
    selectors: [["page-addon-mod-wiki-edit"]],
    viewQuery: function AddonModWikiEditPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵqueryAdvance"]();
      }
    },
    decls: 15,
    vars: 11,
    consts: [["editPageForm", ""], ["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], ["fill", "clear", 3, "click"], [3, "hideUntil"], [3, "formGroup"], [1, "ion-text-wrap"], ["position", "stacked", "for", "wiki_page_content"], ["name", "wiki_page_content", "contextLevel", "module", "elementId", "newcontent_editor", 3, "control", "placeholder", "component", "componentId", "autoSave", "contextInstanceId", "draftExtraParams"], [1, "ion-text-center", "addon-mod_wiki-wrongversionlock"], ["labelPlacement", "stacked", "name", "title", "type", "text", "formControlName", "title", 3, "label", "placeholder"], ["color", "danger", 1, "ion-padding"]],
    template: function AddonModWikiEditPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](7, "core-format-text", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](8, "ion-buttons", 4)(9, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("click", function AddonModWikiEditPage_Template_ion_button_click_9_listener() {
          return ctx.save();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtext"](10);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](12, "ion-content")(13, "core-loading", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](14, AddonModWikiEditPage_Conditional_14_Template, 10, 15, "form", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.cmId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](11, 9, "core.save"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx.loaded ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_23__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonBackButton, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_26__.CoreLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_27__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_28__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_29__.CoreUpdateNonReactiveAttributesDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_22__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_30__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_wiki_pages_edit_edit_ts.js.map