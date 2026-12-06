"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_workshop_services_workshop-sync_ts"],{

/***/ 36553
/*!***********************************************************!*\
  !*** ./src/addons/mod/workshop/services/workshop-sync.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopSync: () => (/* binding */ AddonModWorkshopSync),
/* harmony export */   AddonModWorkshopSyncProvider: () => (/* binding */ AddonModWorkshopSyncProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_base_sync__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/base-sync */ 42008);
/* harmony import */ var _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/errors/network-error */ 49446);
/* harmony import */ var _features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/log-helper */ 97254);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _workshop__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./workshop */ 67193);
/* harmony import */ var _workshop_helper__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./workshop-helper */ 80178);
/* harmony import */ var _workshop_offline__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./workshop-offline */ 26327);
/* harmony import */ var _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @addons/mod/workshop/constants */ 81552);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;
















/**
 * Service to sync workshops.
 */
class AddonModWorkshopSyncProvider extends _classes_base_sync__WEBPACK_IMPORTED_MODULE_1__.CoreSyncBaseProvider {
  constructor() {
    super('AddonModWorkshopSyncProvider');
    this.componentTranslatableString = 'workshop';
  }
  /**
   * Check if an workshop has data to synchronize.
   *
   * @param workshopId Workshop ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with boolean: true if has data to sync, false otherwise.
   */
  hasDataToSync(workshopId, siteId) {
    return _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.hasWorkshopOfflineData(workshopId, siteId);
  }
  /**
   * Try to synchronize all workshops that need it and haven't been synchronized in a while.
   *
   * @param siteId Site ID to sync. If not defined, sync all sites.
   * @param force Whether to force sync not depending on last execution.
   * @returns Promise resolved when the sync is done.
   */
  syncAllWorkshops(siteId, force) {
    return this.syncOnSites('all workshops', siteId => this.syncAllWorkshopsFunc(!!force, siteId), siteId);
  }
  /**
   * Sync all workshops on a site.
   *
   * @param force Whether to force sync not depending on last execution.
   * @param siteId Site ID to sync.
   * @returns Promise resolved if sync is successful, rejected if sync fails.
   */
  syncAllWorkshopsFunc(force, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const workshopIds = yield _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.getAllWorkshops(siteId);
      // Sync all workshops that haven't been synced for a while.
      const promises = workshopIds.map(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (workshopId) {
          const data = force ? yield _this.syncWorkshop(workshopId, siteId) : yield _this.syncWorkshopIfNeeded(workshopId, siteId);
          if (data && data.updated) {
            // Sync done. Send event.
            _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.trigger(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_14__.ADDON_MOD_WORKSHOP_AUTO_SYNCED, {
              workshopId: workshopId,
              warnings: data.warnings
            }, siteId);
          }
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
      yield Promise.all(promises);
    })();
  }
  /**
   * Sync a workshop only if a certain time has passed since the last time.
   *
   * @param workshopId Workshop ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when the workshop is synced or if it doesn't need to be synced.
   */
  syncWorkshopIfNeeded(workshopId, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const needed = yield _this2.isSyncNeeded(workshopId, siteId);
      if (needed) {
        return _this2.syncWorkshop(workshopId, siteId);
      }
    })();
  }
  /**
   * Try to synchronize a workshop.
   *
   * @param workshopId Workshop ID.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  syncWorkshop(workshopId, siteId) {
    siteId = siteId || _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
    const currentSyncPromise = this.getOngoingSync(workshopId, siteId);
    if (currentSyncPromise) {
      // There's already a sync ongoing for this discussion, return the promise.
      return currentSyncPromise;
    }
    // Verify that workshop isn't blocked.
    if (_services_sync__WEBPACK_IMPORTED_MODULE_6__.CoreSync.isBlocked(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_14__.ADDON_MOD_WORKSHOP_COMPONENT, workshopId, siteId)) {
      this.logger.debug(`Cannot sync workshop '${workshopId}' because it is blocked.`);
      throw new _classes_base_sync__WEBPACK_IMPORTED_MODULE_1__.CoreSyncBlockedError(_singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errorsyncblocked', {
        $a: this.componentTranslate
      }));
    }
    this.logger.debug(`Try to sync workshop '${workshopId}' in site ${siteId}'`);
    const syncPromise = this.performSyncWorkshop(workshopId, siteId);
    return this.addOngoingSync(workshopId, syncPromise, siteId);
  }
  /**
   * Perform the workshop sync.
   *
   * @param workshopId Workshop ID.
   * @param siteId Site ID.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  performSyncWorkshop(workshopId, siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const result = {
        warnings: [],
        updated: false
      };
      // Sync offline logs.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_15__.CorePromiseUtils.ignoreErrors(_features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_3__.CoreCourseLogHelper.syncActivity(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_14__.ADDON_MOD_WORKSHOP_COMPONENT, workshopId, siteId));
      // Get offline submissions to be sent.
      const syncs = yield Promise.all([
      // Get offline submissions to be sent.
      _static_promise_utils__WEBPACK_IMPORTED_MODULE_15__.CorePromiseUtils.ignoreErrors(_workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.getSubmissions(workshopId, siteId), []),
      // Get offline submission assessments to be sent.
      _static_promise_utils__WEBPACK_IMPORTED_MODULE_15__.CorePromiseUtils.ignoreErrors(_workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.getAssessments(workshopId, siteId), []),
      // Get offline submission evaluations to be sent.
      _static_promise_utils__WEBPACK_IMPORTED_MODULE_15__.CorePromiseUtils.ignoreErrors(_workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.getEvaluateSubmissions(workshopId, siteId), []),
      // Get offline assessment evaluations to be sent.
      _static_promise_utils__WEBPACK_IMPORTED_MODULE_15__.CorePromiseUtils.ignoreErrors(_workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.getEvaluateAssessments(workshopId, siteId), [])]);
      let courseId;
      // Get courseId from the first object
      for (const x in syncs) {
        if (syncs[x].length > 0 && syncs[x][0].courseid) {
          courseId = syncs[x][0].courseid;
          break;
        }
      }
      if (!courseId) {
        // Sync finished, set sync time.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_15__.CorePromiseUtils.ignoreErrors(_this3.setSyncTime(workshopId, siteId));
        // Nothing to sync.
        return result;
      }
      if (!_services_network__WEBPACK_IMPORTED_MODULE_4__.CoreNetwork.isOnline()) {
        // Cannot sync in offline.
        throw new _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_2__.CoreNetworkError();
      }
      const workshop = yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.getWorkshopById(courseId, workshopId, {
        siteId
      });
      const submissionsActions = syncs[0];
      const assessments = syncs[1];
      const submissionEvaluations = syncs[2];
      const assessmentEvaluations = syncs[3];
      const offlineSubmissions = {};
      const promises = [];
      submissionsActions.forEach(action => {
        offlineSubmissions[action.submissionid] = offlineSubmissions[action.submissionid] || [];
        offlineSubmissions[action.submissionid].push(action);
      });
      Object.keys(offlineSubmissions).forEach(submissionId => {
        const submissionActions = offlineSubmissions[submissionId];
        promises.push(_this3.syncSubmission(workshop, submissionActions, result, siteId).then(() => {
          result.updated = true;
          return;
        }));
      });
      assessments.forEach(assessment => {
        promises.push(_this3.syncAssessment(workshop, assessment, result, siteId).then(() => {
          result.updated = true;
          return;
        }));
      });
      submissionEvaluations.forEach(evaluation => {
        promises.push(_this3.syncEvaluateSubmission(workshop, evaluation, result, siteId).then(() => {
          result.updated = true;
          return;
        }));
      });
      assessmentEvaluations.forEach(evaluation => {
        promises.push(_this3.syncEvaluateAssessment(workshop, evaluation, result, siteId).then(() => {
          result.updated = true;
          return;
        }));
      });
      yield Promise.all(promises);
      if (result.updated) {
        // Data has been sent to server. Now invalidate the WS calls.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_15__.CorePromiseUtils.ignoreErrors(_workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.invalidateContentById(workshopId, courseId, siteId));
      }
      // Sync finished, set sync time.
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_15__.CorePromiseUtils.ignoreErrors(_this3.setSyncTime(workshopId, siteId));
      // All done, return the warnings.
      return result;
    })();
  }
  /**
   * Synchronize a submission.
   *
   * @param workshop Workshop.
   * @param submissionActions Submission actions offline data.
   * @param result Object with the result of the sync.
   * @param siteId Site ID.
   * @returns Promise resolved if success, rejected otherwise.
   */
  syncSubmission(workshop, submissionActions, result, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let discardError;
      // Sort entries by timemodified.
      submissionActions = submissionActions.sort((a, b) => a.timemodified - b.timemodified);
      let timemodified = 0;
      let submissionId = submissionActions[0].submissionid;
      if (submissionId > 0) {
        // Is editing.
        try {
          const submission = yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.getSubmission(workshop.id, submissionId, {
            cmId: workshop.coursemodule,
            siteId
          });
          timemodified = submission.timemodified;
        } catch {
          timemodified = -1;
        }
      }
      if (timemodified < 0 || timemodified >= submissionActions[0].timemodified) {
        // The entry was not found in Moodle or the entry has been modified, discard the action.
        result.updated = true;
        discardError = _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_workshop.warningsubmissionmodified');
        yield _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.deleteAllSubmissionActions(workshop.id, siteId);
        _this4.addOfflineDataDeletedWarning(result.warnings, workshop.name, discardError);
        return;
      }
      yield Promise.all(submissionActions.map(/*#__PURE__*/function () {
        var _ref2 = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (action) {
          submissionId = action.submissionid > 0 ? action.submissionid : submissionId;
          try {
            let attachmentsId;
            // Upload attachments first if any.
            if (action.attachmentsid) {
              const files = yield _workshop_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModWorkshopHelper.getSubmissionFilesFromOfflineFilesObject(action.attachmentsid, workshop.id, siteId);
              attachmentsId = yield _workshop_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModWorkshopHelper.uploadOrStoreSubmissionFiles(workshop.id, files, false, siteId);
            } else {
              // Remove all files.
              attachmentsId = yield _workshop_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModWorkshopHelper.uploadOrStoreSubmissionFiles(workshop.id, [], false, siteId);
            }
            if (workshop.submissiontypefile == 0 /* AddonModWorkshopSubmissionType.SUBMISSION_TYPE_DISABLED */) {
              attachmentsId = undefined;
            }
            // Perform the action.
            switch (action.action) {
              case "add" /* AddonModWorkshopAction.ADD */:
                submissionId = yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.addSubmissionOnline(workshop.id, action.title, action.content, attachmentsId, siteId);
                break;
              case "update" /* AddonModWorkshopAction.UPDATE */:
                yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.updateSubmissionOnline(submissionId, action.title, action.content, attachmentsId, siteId);
                break;
              case "delete" /* AddonModWorkshopAction.DELETE */:
                yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.deleteSubmissionOnline(submissionId, siteId);
            }
          } catch (error) {
            if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_8__.CoreWSError.isWebServiceError(error)) {
              // The WebService has thrown an error, this means it cannot be performed. Discard.
              discardError = _services_error_helper__WEBPACK_IMPORTED_MODULE_7__.CoreErrorHelper.getErrorMessageFromError(error);
            }
            // Couldn't connect to server, reject.
            throw error;
          }
          // Delete the offline data.
          result.updated = true;
          yield _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.deleteSubmissionAction(action.workshopid, action.action, siteId);
          // Delete stored files.
          if (action.action == "add" /* AddonModWorkshopAction.ADD */ || action.action == "update" /* AddonModWorkshopAction.UPDATE */) {
            return _workshop_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModWorkshopHelper.deleteSubmissionStoredFiles(action.workshopid, siteId);
          }
        });
        return function (_x2) {
          return _ref2.apply(this, arguments);
        };
      }()));
      if (discardError) {
        // Submission was discarded, add a warning.
        _this4.addOfflineDataDeletedWarning(result.warnings, workshop.name, discardError);
      }
    })();
  }
  /**
   * Synchronize an assessment.
   *
   * @param workshop Workshop.
   * @param assessmentData Assessment offline data.
   * @param result Object with the result of the sync.
   * @param siteId Site ID.
   * @returns Promise resolved if success, rejected otherwise.
   */
  syncAssessment(workshop, assessmentData, result, siteId) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let discardError;
      const assessmentId = assessmentData.assessmentid;
      let timemodified = 0;
      try {
        const assessment = yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.getAssessment(workshop.id, assessmentId, {
          cmId: workshop.coursemodule,
          siteId
        });
        timemodified = assessment.timemodified;
      } catch {
        timemodified = -1;
      }
      if (timemodified < 0 || timemodified >= assessmentData.timemodified) {
        // The entry was not found in Moodle or the entry has been modified, discard the action.
        result.updated = true;
        discardError = _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_workshop.warningassessmentmodified');
        yield _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.deleteAssessment(workshop.id, assessmentId, siteId);
        _this5.addOfflineDataDeletedWarning(result.warnings, workshop.name, discardError);
        return;
      }
      let attachmentsId = 0;
      const inputData = assessmentData.inputdata;
      try {
        let files = [];
        // Upload attachments first if any.
        if (inputData.feedbackauthorattachmentsid && typeof inputData.feedbackauthorattachmentsid !== 'number') {
          files = yield _workshop_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModWorkshopHelper.getAssessmentFilesFromOfflineFilesObject(inputData.feedbackauthorattachmentsid, workshop.id, assessmentId, siteId);
        }
        attachmentsId = yield _workshop_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModWorkshopHelper.uploadOrStoreAssessmentFiles(workshop.id, assessmentId, files, false, siteId);
        inputData.feedbackauthorattachmentsid = attachmentsId || 0;
        yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.updateAssessmentOnline(assessmentId, inputData, siteId);
      } catch (error) {
        if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_8__.CoreWSError.isWebServiceError(error)) {
          // The WebService has thrown an error, this means it cannot be performed. Discard.
          discardError = _services_error_helper__WEBPACK_IMPORTED_MODULE_7__.CoreErrorHelper.getErrorMessageFromError(error);
        } else {
          // Couldn't connect to server, reject.
          throw error;
        }
      }
      // Delete the offline data.
      result.updated = true;
      yield _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.deleteAssessment(workshop.id, assessmentId, siteId);
      yield _workshop_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModWorkshopHelper.deleteAssessmentStoredFiles(workshop.id, assessmentId, siteId);
      if (discardError) {
        // Assessment was discarded, add a warning.
        _this5.addOfflineDataDeletedWarning(result.warnings, workshop.name, discardError);
      }
    })();
  }
  /**
   * Synchronize a submission evaluation.
   *
   * @param workshop Workshop.
   * @param evaluate Submission evaluation offline data.
   * @param result Object with the result of the sync.
   * @param siteId Site ID.
   * @returns Promise resolved if success, rejected otherwise.
   */
  syncEvaluateSubmission(workshop, evaluate, result, siteId) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let discardError;
      const submissionId = evaluate.submissionid;
      let timemodified = 0;
      try {
        const submission = yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.getSubmission(workshop.id, submissionId, {
          cmId: workshop.coursemodule,
          siteId
        });
        timemodified = submission.timemodified;
      } catch {
        timemodified = -1;
      }
      if (timemodified < 0 || timemodified >= evaluate.timemodified) {
        // The entry was not found in Moodle or the entry has been modified, discard the action.
        result.updated = true;
        discardError = _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_workshop.warningsubmissionmodified');
        yield _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.deleteEvaluateSubmission(workshop.id, submissionId, siteId);
        _this6.addOfflineDataDeletedWarning(result.warnings, workshop.name, discardError);
        return;
      }
      try {
        yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.evaluateSubmissionOnline(submissionId, evaluate.feedbacktext, evaluate.published, evaluate.gradeover, siteId);
      } catch (error) {
        if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_8__.CoreWSError.isWebServiceError(error)) {
          // The WebService has thrown an error, this means it cannot be performed. Discard.
          discardError = _services_error_helper__WEBPACK_IMPORTED_MODULE_7__.CoreErrorHelper.getErrorMessageFromError(error);
        } else {
          // Couldn't connect to server, reject.
          throw error;
        }
      }
      // Delete the offline data.
      result.updated = true;
      yield _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.deleteEvaluateSubmission(workshop.id, submissionId, siteId);
      if (discardError) {
        // Assessment was discarded, add a warning.
        _this6.addOfflineDataDeletedWarning(result.warnings, workshop.name, discardError);
      }
    })();
  }
  /**
   * Synchronize a assessment evaluation.
   *
   * @param workshop Workshop.
   * @param evaluate Assessment evaluation offline data.
   * @param result Object with the result of the sync.
   * @param siteId Site ID.
   * @returns Promise resolved if success, rejected otherwise.
   */
  syncEvaluateAssessment(workshop, evaluate, result, siteId) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let discardError;
      const assessmentId = evaluate.assessmentid;
      let timemodified = 0;
      try {
        const assessment = yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.getAssessment(workshop.id, assessmentId, {
          cmId: workshop.coursemodule,
          siteId
        });
        timemodified = assessment.timemodified;
      } catch {
        timemodified = -1;
      }
      if (timemodified < 0 || timemodified >= evaluate.timemodified) {
        // The entry was not found in Moodle or the entry has been modified, discard the action.
        result.updated = true;
        discardError = _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_workshop.warningassessmentmodified');
        return _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.deleteEvaluateAssessment(workshop.id, assessmentId, siteId);
      }
      try {
        yield _workshop__WEBPACK_IMPORTED_MODULE_11__.AddonModWorkshop.evaluateAssessmentOnline(assessmentId, evaluate.feedbacktext, evaluate.weight, evaluate.gradinggradeover, siteId);
      } catch (error) {
        if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_8__.CoreWSError.isWebServiceError(error)) {
          // The WebService has thrown an error, this means it cannot be performed. Discard.
          discardError = _services_error_helper__WEBPACK_IMPORTED_MODULE_7__.CoreErrorHelper.getErrorMessageFromError(error);
        } else {
          // Couldn't connect to server, reject.
          throw error;
        }
      }
      // Delete the offline data.
      result.updated = true;
      yield _workshop_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModWorkshopOffline.deleteEvaluateAssessment(workshop.id, assessmentId, siteId);
      if (discardError) {
        // Assessment was discarded, add a warning.
        _this7.addOfflineDataDeletedWarning(result.warnings, workshop.name, discardError);
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopSyncProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopSyncProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineInjectable"]({
    token: AddonModWorkshopSyncProvider,
    factory: AddonModWorkshopSyncProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModWorkshopSync = (0,_singletons__WEBPACK_IMPORTED_MODULE_9__.makeSingleton)(AddonModWorkshopSyncProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_workshop_services_workshop-sync_ts.js.map