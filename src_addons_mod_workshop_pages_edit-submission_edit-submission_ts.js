"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_pages_edit-submission_edit-submission_ts"],{

/***/ 61781
/*!**************************************************************************!*\
  !*** ./src/addons/mod/workshop/pages/edit-submission/edit-submission.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModWorkshopEditSubmissionPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader */ 16082);
/* harmony import */ var _services_file__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/file */ 45507);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_workshop__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../services/workshop */ 67193);
/* harmony import */ var _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../services/workshop-helper */ 80178);
/* harmony import */ var _services_workshop_offline__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../services/workshop-offline */ 26327);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @addons/mod/workshop/constants */ 81552);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/attachments/attachments */ 95638);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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


































const _c0 = ["editFormEl"];
function AddonModWorkshopEditSubmissionPage_Conditional_16_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-item")(1, "ion-label", 11)(2, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](5, "core-rich-text-editor", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("core-mark-required", ctx_r0.textRequired);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](4, 9, "addon.mod_workshop.submissioncontent"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("control", ctx_r0.editForm.controls["content"])("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](6, 11, "addon.mod_workshop.submissioncontent"))("component", ctx_r0.component)("componentId", ctx_r0.componentId)("autoSave", true)("contextInstanceId", ctx_r0.module.id)("draftExtraParams", ctx_r0.editorExtraParams);
  }
}
function AddonModWorkshopEditSubmissionPage_Conditional_16_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](0, "core-attachments", 10);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("files", ctx_r0.attachments)("maxSize", ctx_r0.workshop.maxbytes)("maxSubmissions", ctx_r0.workshop.nattachments)("component", ctx_r0.component)("componentId", ctx_r0.workshop.coursemodule)("allowOffline", true)("acceptedTypes", ctx_r0.workshop.submissionfiletypes)("required", ctx_r0.fileRequired)("courseId", ctx_r0.workshop.course);
  }
}
function AddonModWorkshopEditSubmissionPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "form", 6, 0)(2, "ion-item", 7)(3, "ion-input", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](5, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](8, AddonModWorkshopEditSubmissionPage_Conditional_16_Conditional_8_Template, 7, 13, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](9, AddonModWorkshopEditSubmissionPage_Conditional_16_Conditional_9_Template, 1, 9, "core-attachments", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("formGroup", ctx_r0.editForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](4, 6, "addon.mod_workshop.submissiontitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](7, 8, "addon.mod_workshop.submissiontitle"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx_r0.textAvailable ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx_r0.fileAvailable ? 9 : -1);
  }
}
/**
 * Page that displays the workshop edit submission.
 */
class AddonModWorkshopEditSubmissionPage {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('editFormEl', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.loaded = false;
    this.component = _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_WORKSHOP_COMPONENT;
    this.editorExtraParams = {}; // Extra params to identify the draft.
    this.textAvailable = false;
    this.textRequired = false;
    this.fileAvailable = false;
    this.fileRequired = false;
    this.attachments = [];
    this.submissionId = 0;
    this.originalData = {
      title: '',
      content: '',
      attachmentfiles: []
    };
    this.hasOffline = false;
    this.editing = false;
    this.forceLeave = false;
    this.isDestroyed = false;
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder);
    this.userId = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteUserId();
    this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSiteId();
    this.editForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({});
    this.editForm.addControl('title', this.fb.control('', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required));
    this.editForm.addControl('content', this.fb.control(''));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.module = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteParam('module');
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      this.access = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRequiredRouteParam('access');
      this.submissionId = _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.getRouteNumberParam('submissionId') || 0;
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.back();
      return;
    }
    if (this.submissionId > 0) {
      this.editorExtraParams.id = this.submissionId;
    }
    this.workshopId = this.module.instance;
    this.componentId = this.module.id;
    if (!this.isDestroyed) {
      // Block the workshop.
      _services_sync__WEBPACK_IMPORTED_MODULE_10__.CoreSync.blockOperation(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_WORKSHOP_COMPONENT, this.workshopId);
    }
    this.fetchSubmissionData();
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved if we can leave it, rejected if not.
   */
  canLeave() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.forceLeave) {
        return true;
      }
      // Check if data has changed.
      if (_this.hasDataChanged()) {
        // Show confirmation if some data has been modified.
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.confirmLeaveWithChanges();
      }
      if (_this.submission?.attachmentfiles) {
        // Delete the local files from the tmp folder.
        _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_5__.CoreFileUploader.clearTmpFiles(_this.submission.attachmentfiles);
      }
      _static_form__WEBPACK_IMPORTED_MODULE_15__.CoreForms.triggerFormCancelledEvent(_this.formElement(), _this.siteId);
      return true;
    })();
  }
  /**
   * Fetch the submission data.
   *
   * @returns Resolved when done.
   */
  fetchSubmissionData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this2.workshop = yield _services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.getWorkshop(_this2.courseId, _this2.module.id);
        _this2.textAvailable = _this2.workshop.submissiontypetext !== 0 /* AddonModWorkshopSubmissionType.SUBMISSION_TYPE_DISABLED */;
        _this2.textRequired = _this2.workshop.submissiontypetext === 2 /* AddonModWorkshopSubmissionType.SUBMISSION_TYPE_REQUIRED */;
        _this2.fileAvailable = _this2.workshop.submissiontypefile !== 0 /* AddonModWorkshopSubmissionType.SUBMISSION_TYPE_DISABLED */;
        _this2.fileRequired = _this2.workshop.submissiontypefile === 2 /* AddonModWorkshopSubmissionType.SUBMISSION_TYPE_REQUIRED */;
        _this2.editForm.controls.content.setValidators(_this2.textRequired ? _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required : null);
        if (_this2.submissionId > 0) {
          _this2.editing = true;
          _this2.submission = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.getSubmissionById(_this2.workshopId, _this2.submissionId, {
            cmId: _this2.module.id,
            filter: false,
            readingStrategy: 3 /* CoreSitesReadingStrategy.PREFER_NETWORK */
          });
          const canEdit = _this2.userId == _this2.submission.authorid && _this2.access.cansubmit && _this2.access.modifyingsubmissionallowed;
          if (!canEdit) {
            // Should not happen, but go back if does.
            _this2.forceLeavePage();
            return;
          }
        } else if (!_this2.access.cansubmit || !_this2.access.creatingsubmissionallowed) {
          // Should not happen, but go back if does.
          _this2.forceLeavePage();
          return;
        }
        const submissionsActions = yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_18__.AddonModWorkshopOffline.getSubmissions(_this2.workshopId);
        if (submissionsActions && submissionsActions.length) {
          _this2.hasOffline = true;
          _this2.submission = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.applyOfflineData(_this2.submission, submissionsActions);
        } else {
          _this2.hasOffline = false;
        }
        if (_this2.submission) {
          _this2.editForm.controls['title'].setValue(_this2.submission.title);
          _this2.editForm.controls['content'].setValue(_services_file_helper__WEBPACK_IMPORTED_MODULE_7__.CoreFileHelper.replacePluginfileUrls(_this2.submission.content, _this2.submission.contentfiles || []));
          _this2.attachments = _this2.submission.attachmentfiles || [];
          _this2.originalData.title = _this2.editForm.controls['title'].value;
          _this2.originalData.content = _this2.editForm.controls['content'].value;
          _this2.originalData.attachmentfiles = [];
          (_this2.submission.attachmentfiles || []).forEach(file => {
            let filename = _services_file__WEBPACK_IMPORTED_MODULE_6__.CoreFile.getFileName(file);
            if (!filename) {
              // We don't have filename, extract it from the path.
              filename = _services_file_helper__WEBPACK_IMPORTED_MODULE_7__.CoreFileHelper.getFilenameFromPath(file) || '';
            }
            _this2.originalData.attachmentfiles.push({
              filename,
              fileurl: 'fileurl' in file ? file.fileurl : ''
            });
          });
        }
        _this2.loaded = true;
        _this2.logView();
      } catch (error) {
        _this2.loaded = false;
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('core.course.errorgetmodule')
        });
        _this2.forceLeavePage();
      }
    })();
  }
  /**
   * Log view.
   */
  logView() {
    if (!this.workshop) {
      return;
    }
    _services_analytics__WEBPACK_IMPORTED_MODULE_19__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_19__.CoreAnalyticsEventType.VIEW_ITEM,
      ws: this.editing ? 'mod_workshop_update_submission' : 'mod_workshop_add_submission',
      name: this.workshop.name,
      data: {
        id: this.workshop.id,
        submissionid: this.submissionId,
        category: 'workshop'
      },
      url: `/mod/workshop/submission.php?cmid=${this.module.id}&id=${this.submissionId}&edit=on`
    });
  }
  /**
   * Force leaving the page, without checking for changes.
   */
  forceLeavePage() {
    this.forceLeave = true;
    _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.back();
  }
  /**
   * Get the form input data.
   *
   * @returns Object with all the info.
   */
  getInputData() {
    const values = {
      title: this.editForm.value.title,
      content: '',
      attachmentfiles: []
    };
    if (this.textAvailable) {
      values.content = this.editForm.value.content || '';
    }
    if (this.fileAvailable) {
      values.attachmentfiles = this.attachments;
    }
    return values;
  }
  /**
   * Check if data has changed.
   *
   * @returns True if changed or false if not.
   */
  hasDataChanged() {
    if (!this.loaded) {
      return false;
    }
    const inputData = this.getInputData();
    if (this.originalData.title != inputData.title || this.textAvailable && this.originalData.content != inputData.content) {
      return true;
    }
    if (this.fileAvailable) {
      return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_5__.CoreFileUploader.areFileListDifferent(inputData.attachmentfiles, this.originalData.attachmentfiles);
    }
    return false;
  }
  /**
   * Save the submission.
   */
  save() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Check if data has changed.
      if (_this3.hasDataChanged()) {
        try {
          yield _this3.saveSubmission();
          // Go back to entry list.
          _this3.forceLeavePage();
        } catch {
          // Nothing to do.
        }
      } else {
        // Nothing to save, just go back.
        _this3.forceLeavePage();
      }
    })();
  }
  /**
   * Send submission and save.
   *
   * @returns Resolved when done.
   */
  saveSubmission() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const inputData = _this4.getInputData();
      if (!inputData.title) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.show({
          header: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('core.notice'),
          message: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.mod_workshop.submissionrequiredtitle')
        });
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_4__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.mod_workshop.submissionrequiredtitle'));
      }
      const noText = _static_dom__WEBPACK_IMPORTED_MODULE_22__.CoreDom.htmlIsBlank(inputData.content);
      const noFiles = !inputData.attachmentfiles.length;
      if (_this4.textRequired && noText || _this4.fileRequired && noFiles || noText && noFiles) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.show({
          header: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('core.notice'),
          message: _singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.mod_workshop.submissionrequiredcontent')
        });
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_4__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_13__.Translate.instant('addon.mod_workshop.submissionrequiredcontent'));
      }
      let saveOffline = false;
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_21__.CoreLoadings.show('core.sending', true);
      const submissionId = _this4.submission?.id;
      inputData.content = _services_file_helper__WEBPACK_IMPORTED_MODULE_7__.CoreFileHelper.restorePluginfileUrls(inputData.content, _this4.submission?.contentfiles || []);
      // Add some HTML to the message if needed.
      if (_this4.textAvailable) {
        inputData.content = _static_text__WEBPACK_IMPORTED_MODULE_11__.CoreText.formatHtmlLines(inputData.content);
      }
      // Upload attachments first if any.
      let allowOffline = !inputData.attachmentfiles.length;
      try {
        let attachmentsId;
        let storeFilesResult;
        try {
          attachmentsId = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.uploadOrStoreSubmissionFiles(_this4.workshopId, inputData.attachmentfiles, false);
        } catch (error) {
          if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_12__.CoreWSError.isWebServiceError(error)) {
            throw error;
          }
          // Cannot upload them in online, save them in offline.
          saveOffline = true;
          allowOffline = true;
          storeFilesResult = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.uploadOrStoreSubmissionFiles(_this4.workshopId, inputData.attachmentfiles, true);
        }
        if (!saveOffline && !_this4.fileAvailable) {
          attachmentsId = undefined;
        }
        let newSubmissionId;
        if (_this4.editing) {
          if (saveOffline) {
            // Save submission in offline.
            yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_18__.AddonModWorkshopOffline.saveSubmission(_this4.workshopId, _this4.courseId, inputData.title, inputData.content, storeFilesResult, submissionId, "update" /* AddonModWorkshopAction.UPDATE */);
            newSubmissionId = false;
          } else {
            if (!submissionId) {
              throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_4__.CoreError('Submission cannot be updated without a submissionId');
            }
            // Try to send it to server.
            // Don't allow offline if there are attachments since they were uploaded fine.
            newSubmissionId = yield _services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.updateSubmission(_this4.workshopId, submissionId, _this4.courseId, inputData.title, inputData.content, attachmentsId, undefined, allowOffline);
          }
        } else {
          if (saveOffline) {
            // Save submission in offline.
            yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_18__.AddonModWorkshopOffline.saveSubmission(_this4.workshopId, _this4.courseId, inputData.title, inputData.content, storeFilesResult, undefined, "add" /* AddonModWorkshopAction.ADD */);
            newSubmissionId = false;
          } else {
            // Try to send it to server.
            // Don't allow offline if there are attachments since they were uploaded fine.
            newSubmissionId = yield _services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.addSubmission(_this4.workshopId, _this4.courseId, inputData.title, inputData.content, attachmentsId, undefined, allowOffline);
          }
        }
        _static_form__WEBPACK_IMPORTED_MODULE_15__.CoreForms.triggerFormSubmittedEvent(_this4.formElement(), !!newSubmissionId, _this4.siteId);
        const data = {
          workshopId: _this4.workshopId
        };
        if (newSubmissionId) {
          // Data sent to server, delete stored files (if any).
          _services_workshop_offline__WEBPACK_IMPORTED_MODULE_18__.AddonModWorkshopOffline.deleteSubmissionAction(_this4.workshopId, _this4.editing ? "update" /* AddonModWorkshopAction.UPDATE */ : "add" /* AddonModWorkshopAction.ADD */);
          _services_workshop_helper__WEBPACK_IMPORTED_MODULE_17__.AddonModWorkshopHelper.deleteSubmissionStoredFiles(_this4.workshopId, _this4.siteId);
          data.submissionId = newSubmissionId;
        }
        _static_events__WEBPACK_IMPORTED_MODULE_14__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_14__.CoreEvents.ACTIVITY_DATA_SENT, {
          module: 'workshop'
        });
        if (newSubmissionId) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_26__.CorePromiseUtils.ignoreErrors(_services_workshop__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshop.invalidateSubmissionData(_this4.workshopId, newSubmissionId));
        }
        _static_events__WEBPACK_IMPORTED_MODULE_14__.CoreEvents.trigger(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_WORKSHOP_SUBMISSION_CHANGED, data, _this4.siteId);
        // Delete the local files from the tmp folder.
        _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_5__.CoreFileUploader.clearTmpFiles(inputData.attachmentfiles);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_23__.CoreAlerts.showError(error, {
          default: 'Cannot save submission'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  getFilesComponentId() {
    const id = this.submissionId > 0 ? this.submissionId : 'newsub';
    return `${this.workshopId}_${id}`;
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    _services_sync__WEBPACK_IMPORTED_MODULE_10__.CoreSync.unblockOperation(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_WORKSHOP_COMPONENT, this.workshopId);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopEditSubmissionPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopEditSubmissionPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdefineComponent"]({
    type: AddonModWorkshopEditSubmissionPage,
    selectors: [["page-addon-mod-workshop-edit-submission"]],
    viewQuery: function AddonModWorkshopEditSubmissionPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵqueryAdvance"]();
      }
    },
    decls: 17,
    vars: 14,
    consts: [["editFormEl", ""], ["slot", "start"], [3, "text"], ["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], [3, "hideUntil"], [3, "formGroup"], [1, "ion-text-wrap"], ["labelPlacement", "stacked", "name", "title", "type", "text", "formControlName", "title", 3, "placeholder"], ["slot", "label", 3, "core-mark-required"], [3, "files", "maxSize", "maxSubmissions", "component", "componentId", "allowOffline", "acceptedTypes", "required", "courseId"], ["position", "stacked"], [3, "core-mark-required"], ["name", "content", "contextLevel", "module", "elementId", "content_editor", 3, "control", "placeholder", "component", "componentId", "autoSave", "contextInstanceId", "draftExtraParams"]],
    template: function AddonModWorkshopEditSubmissionPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](9, "ion-buttons", 3)(10, "ion-button", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AddonModWorkshopEditSubmissionPage_Template_ion_button_click_10_listener() {
          return ctx.save();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](12);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](14, "ion-content")(15, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](16, AddonModWorkshopEditSubmissionPage_Conditional_16_Template, 10, 10, "form", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](4, 6, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](8, 8, "addon.mod_workshop.editsubmission"));
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](11, 10, "core.save"));
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](13, 12, "core.save"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.workshop ? 16 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_25__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonBackButton, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _core_components_attachments_attachments__WEBPACK_IMPORTED_MODULE_29__.CoreAttachmentsComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_30__.CoreLoadingComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_31__.CoreMarkRequiredComponent, _core_directives_content__WEBPACK_IMPORTED_MODULE_32__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_33__.CoreUpdateNonReactiveAttributesDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_24__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_34__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_pages_edit-submission_edit-submission_ts.js.map