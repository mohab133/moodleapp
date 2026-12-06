"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_survey_services_handlers_prefetch-lazy_ts"],{

/***/ 7369
/*!******************************************************************!*\
  !*** ./src/addons/mod/survey/services/handlers/prefetch-lazy.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModSurveyPrefetchHandler: () => (/* binding */ AddonModSurveyPrefetchHandler),
/* harmony export */   AddonModSurveyPrefetchHandlerLazyService: () => (/* binding */ AddonModSurveyPrefetchHandlerLazyService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _survey__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../survey */ 72829);
/* harmony import */ var _survey_sync__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../survey-sync */ 51877);
/* harmony import */ var _addons_mod_survey_services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/mod/survey/services/handlers/prefetch */ 97810);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../constants */ 67039);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);

var _staticBlock;








/**
 * Handler to prefetch surveys.
 */
class AddonModSurveyPrefetchHandlerLazyService extends _addons_mod_survey_services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_6__.AddonModSurveyPrefetchHandlerService {
  /**
   * @inheritdoc
   */
  getIntroFiles(module, courseId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const survey = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_2__.CorePromiseUtils.ignoreErrors(_survey__WEBPACK_IMPORTED_MODULE_4__.AddonModSurvey.getSurvey(courseId, module.id));
      return _this.getIntroFilesFromInstance(module, survey);
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateContent(moduleId, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return _survey__WEBPACK_IMPORTED_MODULE_4__.AddonModSurvey.invalidateContent(moduleId, courseId);
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateModule(module, courseId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _survey__WEBPACK_IMPORTED_MODULE_4__.AddonModSurvey.invalidateSurveyData(courseId);
    })();
  }
  /**
   * @inheritdoc
   */
  isEnabled() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return true;
    })();
  }
  /**
   * @inheritdoc
   */
  prefetch(module, courseId) {
    return this.prefetchPackage(module, courseId, siteId => this.prefetchSurvey(module, courseId, siteId));
  }
  /**
   * Prefetch a survey.
   *
   * @param module Module.
   * @param courseId Course ID the module belongs to.
   * @param siteId SiteId or current site.
   * @returns Promise resolved when done.
   */
  prefetchSurvey(module, courseId, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const survey = yield _survey__WEBPACK_IMPORTED_MODULE_4__.AddonModSurvey.getSurvey(courseId, module.id, {
        readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
        siteId
      });
      const promises = [];
      const files = _this2.getIntroFilesFromInstance(module, survey);
      // Prefetch files.
      promises.push(_services_filepool__WEBPACK_IMPORTED_MODULE_1__.CoreFilepool.addFilesToQueue(siteId, files, _constants__WEBPACK_IMPORTED_MODULE_7__.ADDON_MOD_SURVEY_COMPONENT_LEGACY, module.id));
      // If survey isn't answered, prefetch the questions.
      if (!survey.surveydone) {
        promises.push(_survey__WEBPACK_IMPORTED_MODULE_4__.AddonModSurvey.getQuestions(survey.id, {
          cmId: module.id,
          readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
          siteId
        }));
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  sync(module, courseId, siteId) {
    return _survey_sync__WEBPACK_IMPORTED_MODULE_5__.AddonModSurveySync.syncSurvey(module.instance, undefined, siteId);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModSurveyPrefetchHandlerLazyService_BaseFactory;
    return function AddonModSurveyPrefetchHandlerLazyService_Factory(__ngFactoryType__) {
      return (ɵAddonModSurveyPrefetchHandlerLazyService_BaseFactory || (ɵAddonModSurveyPrefetchHandlerLazyService_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetInheritedFactory"](AddonModSurveyPrefetchHandlerLazyService)))(__ngFactoryType__ || AddonModSurveyPrefetchHandlerLazyService);
    };
  })(), this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineInjectable"]({
    token: AddonModSurveyPrefetchHandlerLazyService,
    factory: AddonModSurveyPrefetchHandlerLazyService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModSurveyPrefetchHandler = (0,_singletons__WEBPACK_IMPORTED_MODULE_3__.makeSingleton)(AddonModSurveyPrefetchHandlerLazyService);

/***/ },

/***/ 51877
/*!*******************************************************!*\
  !*** ./src/addons/mod/survey/services/survey-sync.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModSurveySync: () => (/* binding */ AddonModSurveySync),
/* harmony export */   AddonModSurveySyncProvider: () => (/* binding */ AddonModSurveySyncProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/network-error */ 49446);
/* harmony import */ var _features_course_classes_activity_sync__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/classes/activity-sync */ 37690);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/log-helper */ 97254);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _survey__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./survey */ 72829);
/* harmony import */ var _survey_offline__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./survey-offline */ 74339);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../constants */ 67039);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;














/**
 * Service to sync surveys.
 */
class AddonModSurveySyncProvider extends _features_course_classes_activity_sync__WEBPACK_IMPORTED_MODULE_2__.CoreCourseActivitySyncBaseProvider {
  constructor() {
    super('AddonModSurveySyncProvider');
    this.componentTranslatableString = 'survey';
  }
  /**
   * Get the ID of a survey sync.
   *
   * @param surveyId Survey ID.
   * @param userId User the answers belong to.
   * @returns Sync ID.
   * @protected
   */
  getSyncId(surveyId, userId) {
    return `${surveyId}#${userId}`;
  }
  /**
   * Try to synchronize all the surveys in a certain site or in all sites.
   *
   * @param siteId Site ID to sync. If not defined, sync all sites.
   * @param force Whether to force sync not depending on last execution.
   * @returns Promise resolved if sync is successful, rejected if sync fails.
   */
  syncAllSurveys(siteId, force) {
    return this.syncOnSites('all surveys', siteId => this.syncAllSurveysFunc(!!force, siteId), siteId);
  }
  /**
   * Sync all pending surveys on a site.
   *
   * @param force Whether to force sync not depending on last execution.
   * @param siteId Site ID to sync.
   * @returns Promise resolved if sync is successful, rejected if sync fails.
   */
  syncAllSurveysFunc(force, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get all survey answers pending to be sent in the site.
      const entries = yield _survey_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModSurveyOffline.getAllData(siteId);
      // Sync all surveys.
      const promises = entries.map(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (entry) {
          const result = yield force ? _this.syncSurvey(entry.surveyid, entry.userid, siteId) : _this.syncSurveyIfNeeded(entry.surveyid, entry.userid, siteId);
          if (result && result.updated) {
            // Sync successful, send event.
            _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SURVEY_AUTO_SYNCED, {
              surveyId: entry.surveyid,
              userId: entry.userid,
              warnings: result.warnings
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
   * Sync a survey only if a certain time has passed since the last time.
   *
   * @param surveyId Survey ID.
   * @param userId User the answers belong to.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when the survey is synced or if it doesn't need to be synced.
   */
  syncSurveyIfNeeded(surveyId, userId, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const syncId = _this2.getSyncId(surveyId, userId);
      const needed = yield _this2.isSyncNeeded(syncId, siteId);
      if (needed) {
        return _this2.syncSurvey(surveyId, userId, siteId);
      }
    })();
  }
  /**
   * Synchronize a survey.
   *
   * @param surveyId Survey ID.
   * @param userId User the answers belong to. If not defined, current user.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  syncSurvey(surveyId, userId, siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getSite(siteId);
      siteId = site.getId();
      userId = userId || site.getUserId();
      const syncId = _this3.getSyncId(surveyId, userId);
      const currentSyncPromise = _this3.getOngoingSync(syncId, siteId);
      if (currentSyncPromise) {
        // There's already a sync ongoing for this site, return the promise.
        return currentSyncPromise;
      }
      _this3.logger.debug(`Try to sync survey '${surveyId}' for user '${userId}'`);
      // Get offline events.
      const syncPromise = _this3.performSyncSurvey(surveyId, userId, siteId);
      return _this3.addOngoingSync(syncId, syncPromise, siteId);
    })();
  }
  /**
   * Perform the survey sync.
   *
   * @param surveyId Survey ID.
   * @param userId User the answers belong to. If not defined, current user.
   * @param siteId Site ID.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  performSyncSurvey(surveyId, userId, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const result = {
        warnings: [],
        updated: false
      };
      // Sync offline logs.
      _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_4__.CoreCourseLogHelper.syncActivity(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SURVEY_COMPONENT_LEGACY, surveyId, siteId));
      let answersNumber = 0;
      let data;
      try {
        // Get answers to be sent.
        data = yield _survey_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModSurveyOffline.getSurveyData(surveyId, siteId, userId);
        answersNumber = data.answers.length;
      } catch {
        // Ignore errors.
      }
      if (answersNumber > 0 && data) {
        if (!_services_network__WEBPACK_IMPORTED_MODULE_5__.CoreNetwork.isOnline()) {
          // Cannot sync in offline.
          throw new _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_1__.CoreNetworkError();
        }
        result.courseId = data.courseid;
        // Send the answers.
        try {
          yield _survey__WEBPACK_IMPORTED_MODULE_10__.AddonModSurvey.submitAnswersOnline(surveyId, data.answers, siteId);
          result.updated = true;
          // Answers sent, delete them.
          yield _survey_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModSurveyOffline.deleteSurveyAnswers(surveyId, siteId, userId);
        } catch (error) {
          if (!_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_7__.CoreWSError.isWebServiceError(error)) {
            // Local error, reject.
            throw error;
          }
          // The WebService has thrown an error, this means that answers cannot be submitted. Delete them.
          result.updated = true;
          yield _survey_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModSurveyOffline.deleteSurveyAnswers(surveyId, siteId, userId);
          // Answers deleted, add a warning.
          _this4.addOfflineDataDeletedWarning(result.warnings, data.name, error);
        }
        if (result.courseId) {
          yield _survey__WEBPACK_IMPORTED_MODULE_10__.AddonModSurvey.invalidateSurveyData(result.courseId, siteId);
          // Data has been sent to server, update survey data.
          const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getModuleBasicInfoByInstance(surveyId, _constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SURVEY_MODNAME, {
            siteId
          });
          _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_this4.prefetchModuleAfterUpdate(module, result.courseId, undefined, siteId));
        }
      }
      const syncId = _this4.getSyncId(surveyId, userId);
      // Sync finished, set sync time.
      _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_this4.setSyncTime(syncId, siteId));
      return result;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModSurveySyncProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModSurveySyncProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineInjectable"]({
    token: AddonModSurveySyncProvider,
    factory: AddonModSurveySyncProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModSurveySync = (0,_singletons__WEBPACK_IMPORTED_MODULE_8__.makeSingleton)(AddonModSurveySyncProvider);

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_survey_services_handlers_prefetch-lazy_ts.js.map