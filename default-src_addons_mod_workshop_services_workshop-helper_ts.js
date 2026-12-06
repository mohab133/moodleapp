"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_workshop_services_workshop-helper_ts"],{

/***/ 80178
/*!*************************************************************!*\
  !*** ./src/addons/mod/workshop/services/workshop-helper.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopHelper: () => (/* binding */ AddonModWorkshopHelper),
/* harmony export */   AddonModWorkshopHelperProvider: () => (/* binding */ AddonModWorkshopHelperProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/fileuploader/services/fileuploader */ 16082);
/* harmony import */ var _services_file__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/file */ 45507);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./assessment-strategy-delegate */ 65964);
/* harmony import */ var _workshop__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./workshop */ 67193);
/* harmony import */ var _workshop_offline__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./workshop-offline */ 26327);
/* harmony import */ var _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @addons/mod/workshop/constants */ 81552);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;
















/**
 * Helper to gather some common functions for workshop.
 */
class AddonModWorkshopHelperProvider {
  /**
   * Get a task by code.
   *
   * @param tasks Array of tasks.
   * @param taskCode Unique task code.
   * @returns Task requested
   */
  getTask(tasks, taskCode) {
    return tasks.find(task => task.code == taskCode);
  }
  /**
   * Check is task code is done.
   *
   * @param tasks Array of tasks.
   * @param taskCode Unique task code.
   * @returns True if task is completed.
   */
  isTaskDone(tasks, taskCode) {
    const task = this.getTask(tasks, taskCode);
    if (task) {
      return !!task.completed;
    }
    // Task not found, assume true.
    return true;
  }
  /**
   * Return if a user can submit a workshop.
   *
   * @param workshop Workshop info.
   * @param access Access information.
   * @param tasks Array of tasks.
   * @returns True if the user can submit the workshop.
   */
  canSubmit(workshop, access, tasks) {
    const examplesMust = workshop.useexamples && workshop.examplesmode == 1 /* AddonModWorkshopExampleMode.EXAMPLES_BEFORE_SUBMISSION */;
    const examplesDone = access.canmanageexamples || workshop.examplesmode == 0 /* AddonModWorkshopExampleMode.EXAMPLES_VOLUNTARY */ || this.isTaskDone(tasks, 'examples');
    return workshop.phase > 10 /* AddonModWorkshopPhase.PHASE_SETUP */ && access.cansubmit && (!examplesMust || examplesDone);
  }
  /**
   * Return if a user can assess a workshop.
   *
   * @param workshop Workshop info.
   * @param access Access information.
   * @returns True if the user can assess the workshop.
   */
  canAssess(workshop, access) {
    const examplesMust = workshop.useexamples && workshop.examplesmode == 2 /* AddonModWorkshopExampleMode.EXAMPLES_BEFORE_ASSESSMENT */;
    const examplesDone = access.canmanageexamples;
    return !examplesMust || examplesDone;
  }
  /**
   * Check whether the current user can add feedback to submissions and assessments.
   * User must have permissions (usually a teacher) and the workshop needs to be in grading evaluation phase.
   *
   * @param workshop Workshop.
   * @param access Access info.
   * @returns Whether the current user can add feedback to submissions.
   */
  canAddFeedback(workshop, access) {
    return workshop.phase === 40 /* AddonModWorkshopPhase.PHASE_EVALUATION */ && access.canoverridegrades;
  }
  /**
   * Check whether the user can add/edit assessments.
   * For some reason, the canAssess function only checks the "examples" part but not the phases or 'assessingallowed'.
   * To avoid breaking existing logic, this new function was created which checks everything. The canAssess function should
   * probably be renamed to something which indicates better its purpose.
   *
   * @param workshop Workshop.
   * @param access Access info.
   * @returns Whether the user can edit assessments.
   */
  canEditAssessments(workshop, access) {
    return workshop.phase === 30 /* AddonModWorkshopPhase.PHASE_ASSESSMENT */ && this.canAssess(workshop, access) && access.assessingallowed && access.canpeerassess;
  }
  /**
   * Return a particular user submission from the submission list.
   *
   * @param workshopId Workshop ID.
   * @param options Other options.
   * @returns Resolved with the submission, resolved with false if not found.
   */
  getUserSubmission(_x) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (workshopId, options = {}) {
      const userId = options.userId || _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteUserId();
      const submissions = yield _workshop__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshop.getSubmissions(workshopId, options);
      return submissions.find(submission => submission.authorid == userId);
    }).apply(this, arguments);
  }
  /**
   * Return a particular submission. It will use prefetched data if fetch fails.
   *
   * @param workshopId Workshop ID.
   * @param submissionId Submission ID.
   * @param options Other options.
   * @returns Resolved with the submission, resolved with false if not found.
   */
  getSubmissionById(_x2, _x3) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (workshopId, submissionId, options = {}) {
      try {
        const submission = yield _workshop__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshop.getSubmission(workshopId, submissionId, options);
        if (options.filter !== false || _services_network__WEBPACK_IMPORTED_MODULE_15__.CoreNetwork.isOnline()) {
          return submission;
        }
        // Getting unfiltered data in offline. Check if there is newer data in getSubmissions.
        const submissions = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_workshop__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshop.getSubmissions(workshopId, {
          readingStrategy: 0 /* CoreSitesReadingStrategy.ONLY_CACHE */
        }));
        const submissionFromList = submissions?.find(submission => submission.id === submissionId);
        return submissionFromList && submissionFromList.timemodified > submission.timemodified ? submissionFromList : submission;
      } catch {
        const submissions = yield _workshop__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshop.getSubmissions(workshopId, options);
        const submission = submissions.find(submission => submission.id == submissionId);
        if (!submission) {
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('Submission not found');
        }
        return submission;
      }
    }).apply(this, arguments);
  }
  /**
   * Return a particular assesment. It will use prefetched data if fetch fails. It will add assessment form data.
   *
   * @param workshopId Workshop ID.
   * @param assessmentId Assessment ID.
   * @param options Other options.
   * @returns Resolved with the assessment.
   */
  getReviewerAssessmentById(_x4, _x5) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (workshopId, assessmentId, options = {}) {
      let assessment;
      try {
        assessment = yield _workshop__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshop.getAssessment(workshopId, assessmentId, options);
      } catch (error) {
        const assessments = yield _workshop__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshop.getReviewerAssessments(workshopId, options);
        assessment = assessments.find(ass => ass.id === assessmentId);
        if (!assessment) {
          throw error;
        }
      }
      assessment.form = yield _workshop__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshop.getAssessmentForm(workshopId, assessmentId, {
        cmId: options.cmId,
        siteId: options.siteId
      });
      return assessment;
    }).apply(this, arguments);
  }
  /**
   * Retrieves the assessment of the given user and all the related data.
   *
   * @param workshopId Workshop ID.
   * @param options Other options.
   * @returns Promise resolved when the workshop data is retrieved.
   */
  getReviewerAssessments(_x6) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (workshopId, options = {}) {
      options.siteId = options.siteId || _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
      const assessments = yield _workshop__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshop.getReviewerAssessments(workshopId, options);
      const promises = [];
      assessments.forEach(assessment => {
        const newOptions = _static_object__WEBPACK_IMPORTED_MODULE_14__.CoreObject.without(options, ['canAssess', 'filter']);
        promises.push(_this.getSubmissionById(workshopId, assessment.submissionid, newOptions).then(submission => {
          assessment.submission = submission;
          return;
        }));
        promises.push(_workshop__WEBPACK_IMPORTED_MODULE_10__.AddonModWorkshop.getAssessmentForm(workshopId, assessment.id, newOptions).then(assessmentForm => {
          assessment.form = assessmentForm;
          return;
        }));
      });
      yield Promise.all(promises);
      return assessments;
    }).apply(this, arguments);
  }
  /**
   * Delete stored attachment files for a submission.
   *
   * @param workshopId Workshop ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when deleted.
   */
  deleteSubmissionStoredFiles(workshopId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const folderPath = yield _workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getSubmissionFolder(workshopId, siteId);
      // Ignore any errors, CoreFile.removeDir fails if folder doesn't exists.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_services_file__WEBPACK_IMPORTED_MODULE_3__.CoreFile.removeDir(folderPath));
    })();
  }
  /**
   * Given a list of files (either online files or local files), store the local files in a local folder
   * to be submitted later.
   *
   * @param workshopId Workshop ID.
   * @param files List of files.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if success, rejected otherwise.
   */
  storeSubmissionFiles(workshopId, files, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get the folder where to store the files.
      const folderPath = yield _workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getSubmissionFolder(workshopId, siteId);
      return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.storeFilesToUpload(folderPath, files);
    })();
  }
  uploadOrStoreSubmissionFiles(workshopId, files, offline, siteId) {
    if (offline) {
      return this.storeSubmissionFiles(workshopId, files, siteId);
    }
    return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.uploadOrReuploadFiles(files, _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_WORKSHOP_COMPONENT, workshopId, siteId);
  }
  /**
   * Get a list of stored attachment files for a submission. See AddonModWorkshopHelperProvider#storeFiles.
   *
   * @param workshopId Workshop ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the files.
   */
  getStoredSubmissionFiles(workshopId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const folderPath = yield _workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getSubmissionFolder(workshopId, siteId);
      // Ignore not found files.
      return _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.getStoredFiles(folderPath), []);
    })();
  }
  /**
   * Get a list of stored attachment files for a submission and online files also. See AddonModWorkshopHelperProvider#storeFiles.
   *
   * @param filesObject Files object combining offline and online information.
   * @param workshopId Workshop ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the files.
   */
  getSubmissionFilesFromOfflineFilesObject(filesObject, workshopId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const folderPath = yield _workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getSubmissionFolder(workshopId, siteId);
      return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.getStoredFilesFromOfflineFilesObject(filesObject, folderPath);
    })();
  }
  /**
   * Delete stored attachment files for an assessment.
   *
   * @param workshopId Workshop ID.
   * @param assessmentId Assessment ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when deleted.
   */
  deleteAssessmentStoredFiles(workshopId, assessmentId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const folderPath = yield _workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getAssessmentFolder(workshopId, assessmentId, siteId);
      // Ignore any errors, CoreFile.removeDir fails if folder doesn't exists.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_services_file__WEBPACK_IMPORTED_MODULE_3__.CoreFile.removeDir(folderPath));
    })();
  }
  /**
   * Given a list of files (either online files or local files), store the local files in a local folder
   * to be submitted later.
   *
   * @param workshopId Workshop ID.
   * @param assessmentId Assessment ID.
   * @param files List of files.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if success, rejected otherwise.
   */
  storeAssessmentFiles(workshopId, assessmentId, files, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get the folder where to store the files.
      const folderPath = yield _workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getAssessmentFolder(workshopId, assessmentId, siteId);
      return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.storeFilesToUpload(folderPath, files);
    })();
  }
  uploadOrStoreAssessmentFiles(workshopId, assessmentId, files, offline, siteId) {
    if (offline) {
      return this.storeAssessmentFiles(workshopId, assessmentId, files, siteId);
    }
    return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.uploadOrReuploadFiles(files, _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_WORKSHOP_COMPONENT, workshopId, siteId);
  }
  /**
   * Get a list of stored attachment files for an assessment. See AddonModWorkshopHelperProvider#storeFiles.
   *
   * @param workshopId Workshop ID.
   * @param assessmentId Assessment ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the files.
   */
  getStoredAssessmentFiles(workshopId, assessmentId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const folderPath = yield _workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getAssessmentFolder(workshopId, assessmentId, siteId);
      // Ignore not found files.
      return _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.getStoredFiles(folderPath), []);
    })();
  }
  /**
   * Get a list of stored attachment files for an assessment and online files also. See AddonModWorkshopHelperProvider#storeFiles.
   *
   * @param filesObject Files object combining offline and online information.
   * @param workshopId Workshop ID.
   * @param assessmentId Assessment ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the files.
   */
  getAssessmentFilesFromOfflineFilesObject(filesObject, workshopId, assessmentId, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const folderPath = yield _workshop_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshopOffline.getAssessmentFolder(workshopId, assessmentId, siteId);
      return _features_fileuploader_services_fileuploader__WEBPACK_IMPORTED_MODULE_2__.CoreFileUploader.getStoredFilesFromOfflineFilesObject(filesObject, folderPath);
    })();
  }
  /**
   * Applies offline data to submission.
   *
   * @param submission Submission object to be modified.
   * @param actions Offline actions to be applied to the given submission.
   * @returns Promise resolved with the files.
   */
  applyOfflineData(_x7) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (submission, actions = []) {
      if (actions.length === 0) {
        return submission;
      }
      const baseSubmission = submission ?? {
        id: 0,
        workshopid: 0,
        title: '',
        content: '',
        timemodified: 0,
        example: false,
        authorid: 0,
        timecreated: 0,
        contenttrust: 0,
        attachment: 0,
        published: false,
        late: 0
      };
      let attachmentsId;
      const workshopId = actions[0].workshopid;
      actions.forEach(action => {
        if (action.action !== "add" /* AddonModWorkshopAction.ADD */ && action.submissionid !== baseSubmission.id) {
          // Editing or deleting a different submission, ignore.
          return;
        }
        switch (action.action) {
          case "add" /* AddonModWorkshopAction.ADD */:
          case "update" /* AddonModWorkshopAction.UPDATE */:
            baseSubmission.title = action.title;
            // Offline data can contain images with PLUGINFILE, replace them so they can be seen.
            baseSubmission.content = _services_file_helper__WEBPACK_IMPORTED_MODULE_4__.CoreFileHelper.replacePluginfileUrls(action.content, submission?.contentfiles || []);
            baseSubmission.courseid = action.courseid;
            baseSubmission.submissionmodified = action.timemodified / 1000;
            baseSubmission.offline = true;
            attachmentsId = action.attachmentsid;
            break;
          case "delete" /* AddonModWorkshopAction.DELETE */:
            baseSubmission.deleted = true;
            baseSubmission.submissionmodified = action.timemodified / 1000;
            break;
          default:
        }
      });
      // Check offline files for latest attachmentsid.
      if (attachmentsId) {
        baseSubmission.attachmentfiles = yield _this2.getSubmissionFilesFromOfflineFilesObject(attachmentsId, workshopId);
      } else {
        baseSubmission.attachmentfiles = [];
      }
      return baseSubmission;
    }).apply(this, arguments);
  }
  /**
   * Prepare assessment data to be sent to the server.
   *
   * @param workshop Workshop object.
   * @param selectedValues Assessment current values
   * @param feedbackText Feedback text.
   * @param form Assessment form original data.
   * @param attachmentsId The draft file area id for attachments.
   * @returns Promise resolved with the data to be sent. Or rejected with the input errors object.
   */
  prepareAssessmentData(_x8, _x9, _x0, _x1) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (workshop, selectedValues, feedbackText, form, attachmentsId = 0) {
      if (workshop.overallfeedbackmode == 2 /* AddonModWorkshopOverallFeedbackMode.ENABLED_REQUIRED */ && !feedbackText) {
        const errors = {
          feedbackauthor: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.err_required')
        };
        throw errors;
      }
      const data = (yield _assessment_strategy_delegate__WEBPACK_IMPORTED_MODULE_9__.AddonWorkshopAssessmentStrategyDelegate.prepareAssessmentData(workshop.strategy ?? '', selectedValues, form)) || {};
      data.feedbackauthor = feedbackText;
      data.feedbackauthorformat = _static_text__WEBPACK_IMPORTED_MODULE_6__.DEFAULT_TEXT_FORMAT;
      data.feedbackauthorattachmentsid = attachmentsId;
      data.nodims = form.dimenssionscount;
      return data;
    }).apply(this, arguments);
  }
  /**
   * Calculates the real value of a grade based on real_grade_value.
   *
   * @param value Percentual value from 0 to 100.
   * @param max The maximal grade.
   * @param decimals Decimals to show in the formatted grade.
   * @returns Real grade formatted.
   */
  realGradeValueHelper(value, max = 0, decimals = 0) {
    if (typeof value === 'string') {
      // Already treated.
      return value;
    }
    if (value === null || value === undefined) {
      return undefined;
    }
    if (max === 0) {
      return '0';
    }
    value = _static_text__WEBPACK_IMPORTED_MODULE_6__.CoreText.roundToDecimals(max * value / 100, decimals);
    return _static_utils__WEBPACK_IMPORTED_MODULE_7__.CoreUtils.formatFloat(value);
  }
  /**
   * Calculates the real value of a grades of an assessment.
   *
   * @param workshop Workshop object.
   * @param assessment Assessment data.
   * @returns Assessment with real grades.
   */
  realGradeValue(workshop, assessment) {
    assessment.grade = this.realGradeValueHelper(assessment.grade, workshop.grade, workshop.gradedecimals);
    assessment.gradinggrade = this.realGradeValueHelper(assessment.gradinggrade, workshop.gradinggrade, workshop.gradedecimals);
    assessment.gradinggradeover = this.realGradeValueHelper(assessment.gradinggradeover, workshop.gradinggrade, workshop.gradedecimals);
    return assessment;
  }
  /**
   * Check grade should be shown
   *
   * @param grade Grade to be shown
   * @returns If grade should be shown or not.
   */
  showGrade(grade) {
    return grade !== undefined && grade !== null;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopHelperProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopHelperProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineInjectable"]({
    token: AddonModWorkshopHelperProvider,
    factory: AddonModWorkshopHelperProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWorkshopHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_8__.makeSingleton)(AddonModWorkshopHelperProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_workshop_services_workshop-helper_ts.js.map