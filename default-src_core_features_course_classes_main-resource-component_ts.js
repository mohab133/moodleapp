"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_course_classes_main-resource-component_ts"],{

/***/ 23063
/*!*********************************************************************!*\
  !*** ./src/core/features/course/classes/main-resource-component.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleMainResourceComponent: () => (/* binding */ CoreCourseModuleMainResourceComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_logger__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/logger */ 57955);
/* harmony import */ var _pages_contents_contents__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../pages/contents/contents */ 28643);
/* harmony import */ var _services_course__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../services/course */ 44682);
/* harmony import */ var _services_course_helper__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../services/course-helper */ 94247);
/* harmony import */ var _services_module_delegate__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../services/module-delegate */ 37315);
/* harmony import */ var _services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../services/module-prefetch-delegate */ 8979);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _services_course_module_helper__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../services/course-module-helper */ 95384);
/* harmony import */ var _services_course_prefetch__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../services/course-prefetch */ 90964);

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
























/**
 * Template class to easily create CoreCourseModuleMainComponent of resources (or activities without syncing).
 */
class CoreCourseModuleMainResourceComponent {
  constructor() {
    this.dataRetrieved = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Called to notify changes the index page from the main component.
    this.showLoading = true; // Whether to show loading.
    this.hasOffline = false; // Resources don't have any data to sync.
    this.fetchContentDefaultError = 'core.course.errorgetmodule'; // Default error to show when loading contents.
    this.isCurrentView = false; // Whether the component is in the current view.
    this.showCompletion = false; // Whether to show completion inside the activity.
    this.displayDescription = true; // Whether to show Module description on module page, and not on summary or the contrary.
    this.isDestroyed = false; // Whether the component is destroyed.
    this.checkCompletionAfterLog = true; // Whether to check if completion has changed after calling logActivity.
    this.courseContentsPage = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_pages_contents_contents__WEBPACK_IMPORTED_MODULE_10__["default"], {
      optional: true
    });
    this.logger = _static_logger__WEBPACK_IMPORTED_MODULE_9__.CoreLogger.getInstance(this.constructor.name);
    this.finishSuccessfulFetch = _static_time__WEBPACK_IMPORTED_MODULE_17__.CoreTime.once(() => this.performFinishSuccessfulFetch());
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
      _this.description = _this.module.description;
      _this.componentId = _this.module.id;
      _this.courseId = _this.courseId || _this.module.course;
      _this.showCompletion = !!_services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getRequiredCurrentSite().isVersionGreaterEqualThan('3.11');
      if (_this.showCompletion) {
        _this.module.completiondata = yield _services_course_helper__WEBPACK_IMPORTED_MODULE_12__.CoreCourseHelper.loadOfflineCompletionData(_this.module.id, _this.module.completiondata);
        _this.completionObserver = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.COMPLETION_MODULE_VIEWED, /*#__PURE__*/function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
            if (data && data.cmId == _this.module.id) {
              yield _services_course__WEBPACK_IMPORTED_MODULE_11__.CoreCourse.invalidateModule(_this.module.id);
              _this.fetchModule();
            }
          });
          return function (_x) {
            return _ref.apply(this, arguments);
          };
        }());
        _this.debouncedUpdateModule = _static_utils__WEBPACK_IMPORTED_MODULE_6__.CoreUtils.debounce(() => {
          _this.fetchModule();
        }, 10000);
      }
    })();
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   * @param showErrors If show errors to the user of hide them.
   * @returns Promise resolved when done.
   */
  doRefresh(_x2) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresher, showErrors = false) {
      if (!_this2.module) {
        // Module can be undefined if course format changes from single activity to weekly/topics.
        return;
      }
      // If it's a single activity course and the refresher is displayed within the component,
      // call doRefresh on the section page to refresh the course data.
      if (_this2.courseContentsPage && !_services_module_delegate__WEBPACK_IMPORTED_MODULE_13__.CoreCourseModuleDelegate.displayRefresherInSingleActivity(_this2.module.modname)) {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__.CorePromiseUtils.ignoreErrors(_this2.courseContentsPage.doRefresh());
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__.CorePromiseUtils.ignoreErrors(_this2.refreshContent(true, showErrors));
      refresher?.complete();
    }).apply(this, arguments);
  }
  /**
   * Perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  refreshContent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      if (!_this3.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__.CorePromiseUtils.ignoreErrors(Promise.all([_this3.invalidateContent(), _this3.showCompletion ? _services_course__WEBPACK_IMPORTED_MODULE_11__.CoreCourse.invalidateModule(_this3.module.id) : undefined]));
      if (_this3.showCompletion) {
        _this3.fetchModule();
      }
      yield _this3.loadContent(true);
    }).apply(this, arguments);
  }
  /**
   * Perform the invalidate content function.
   *
   * @returns Resolved when done.
   */
  invalidateContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return;
    })();
  }
  /**
   * Download the component contents.
   *
   * @param refresh Whether we're refreshing data.
   * @returns Promise resolved when done.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  fetchContent(refresh) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return;
    })();
  }
  /**
   * Loads the component contents and shows the corresponding error.
   *
   * @param refresh Whether we're refreshing data.
   * @returns Promise resolved when done.
   */
  loadContent(refresh) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      try {
        yield _this4.fetchContent(refresh);
        _this4.finishSuccessfulFetch();
      } catch (error) {
        if (!refresh && !_services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSite()?.isOfflineDisabled() && _services_course_module_helper__WEBPACK_IMPORTED_MODULE_23__.CoreCourseModuleHelper.isNotFoundError(error)) {
          // Module not found, retry without using cache.
          return yield _this4.refreshContent();
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_22__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant(_this4.fetchContentDefaultError)
        });
      } finally {
        _this4.showLoading = false;
      }
    })();
  }
  /**
   * Updage package last downloaded.
   */
  getPackageLastDownloaded() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.module) {
        return;
      }
      const lastDownloaded = yield _services_course_prefetch__WEBPACK_IMPORTED_MODULE_24__.CoreCoursePrefetch.getModulePackageLastDownloaded(_this5.module, _this5.component);
      _this5.downloadTimeReadable = _static_text__WEBPACK_IMPORTED_MODULE_18__.CoreText.capitalize(lastDownloaded.downloadTimeReadable);
    })();
  }
  /**
   * Check if the module is prefetched or being prefetched.
   * To make it faster, just use the data calculated by setStatusListener.
   *
   * @returns If module has been prefetched.
   */
  isPrefetched() {
    return this.currentStatus !== _core_constants__WEBPACK_IMPORTED_MODULE_1__.DownloadStatus.NOT_DOWNLOADABLE && this.currentStatus !== _core_constants__WEBPACK_IMPORTED_MODULE_1__.DownloadStatus.DOWNLOADABLE_NOT_DOWNLOADED;
  }
  /**
   * Get message about an error occurred while downloading files.
   *
   * @param error The specific error.
   * @param multiLine Whether to put each message in a different paragraph or in a single line.
   * @returns Error text message.
   */
  getErrorDownloadingSomeFilesMessage(error, multiLine) {
    if (multiLine) {
      return _services_error_helper__WEBPACK_IMPORTED_MODULE_20__.CoreErrorHelper.buildSeveralParagraphsMessage([_singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.errordownloadingsomefiles'), error]);
    } else {
      error = _services_error_helper__WEBPACK_IMPORTED_MODULE_20__.CoreErrorHelper.getErrorMessageFromError(error) || '';
      return _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.errordownloadingsomefiles') + (error ? ` ${error}` : '');
    }
  }
  /**
   * Show an error occurred while downloading files.
   *
   * @param error The specific error.
   */
  showErrorDownloadingSomeFiles(error) {
    _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_22__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant(this.getErrorDownloadingSomeFilesMessage(error)));
  }
  /**
   * Displays some data based on the current status.
   *
   * @param status The current status.
   * @param previousStatus The previous status. If not defined, there is no previous status.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  showStatus(status, previousStatus) {
    // To be overridden.
  }
  /**
   * Watch for changes on the status.
   *
   * @param refresh Whether we're refreshing data.
   * @returns Promise resolved when done.
   */
  setStatusListener(refresh) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this6.statusObserver === undefined) {
        // Listen for changes on this module status.
        _this6.statusObserver = _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.PACKAGE_STATUS_CHANGED, data => {
          if (data.componentId != _this6.module.id || data.component != _this6.component) {
            return;
          }
          // The status has changed, update it.
          const previousStatus = _this6.currentStatus;
          _this6.currentStatus = data.status;
          _this6.getPackageLastDownloaded();
          _this6.showStatus(_this6.currentStatus, previousStatus);
        }, _this6.siteId);
      } else if (!refresh) {
        return;
      }
      if (refresh) {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__.CorePromiseUtils.ignoreErrors(_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_14__.CoreCourseModulePrefetchDelegate.invalidateCourseUpdates(_this6.courseId));
      }
      // Also, get the current status.
      const status = yield _services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_14__.CoreCourseModulePrefetchDelegate.getModuleStatus(_this6.module, _this6.courseId, undefined, refresh);
      _this6.currentStatus = status;
      _this6.getPackageLastDownloaded();
      _this6.showStatus(status);
    })();
  }
  /**
   * Download a resource if needed.
   * If the download call fails the promise won't be rejected, but the error will be included in the returned object.
   * If module.contents cannot be loaded then the Promise will be rejected.
   *
   * @param refresh Whether we're refreshing data.
   * @param contentsAlreadyLoaded Whether the module contents have already been loaded.
   * @returns The result of the download.
   */
  downloadResourceIfNeeded(refresh, contentsAlreadyLoaded) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const result = {
        failed: false
      };
      // Get module status to determine if it needs to be downloaded.
      yield _this7.setStatusListener(refresh);
      if (_this7.currentStatus !== _core_constants__WEBPACK_IMPORTED_MODULE_1__.DownloadStatus.DOWNLOADED) {
        // Download content. This function also loads module contents if needed.
        try {
          yield _services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_14__.CoreCourseModulePrefetchDelegate.downloadModule(_this7.module, _this7.courseId);
          // If we reach here it means the download process already loaded the contents, no need to do it again.
          contentsAlreadyLoaded = true;
        } catch (error) {
          // Mark download as failed but go on since the main files could have been downloaded.
          result.failed = true;
          result.error = error;
        }
      }
      if (!_this7.module.contents?.length || refresh && !contentsAlreadyLoaded) {
        // Try to load the contents.
        yield _this7.getModuleContents(refresh);
      }
      return result;
    })();
  }
  /**
   * Get module contents.
   *
   * @param refresh Whether we're refreshing data.
   * @returns Module contents.
   */
  getModuleContents(refresh) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const ignoreCache = refresh && _services_network__WEBPACK_IMPORTED_MODULE_4__.CoreNetwork.isOnline();
      try {
        return yield _services_course__WEBPACK_IMPORTED_MODULE_11__.CoreCourse.getModuleContents(_this8.module, undefined, undefined, false, ignoreCache);
      } catch (error) {
        // Error loading contents. If we ignored cache, try to get the cached value.
        if (ignoreCache && !_this8.module.contents) {
          return yield _services_course__WEBPACK_IMPORTED_MODULE_11__.CoreCourse.getModuleContents(_this8.module);
        } else if (!_this8.module.contents) {
          // Not able to load contents, throw the error.
          throw error;
        }
        return _this8.module.contents;
      }
    })();
  }
  /**
   * The completion of the modules has changed.
   *
   * @returns Promise resolved when done.
   */
  onCompletionChange() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Update the module data after a while.
      _this9.debouncedUpdateModule?.();
    })();
  }
  /**
   * Fetch module.
   *
   * @returns Promise resolved when done.
   */
  fetchModule() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const previousCompletion = _this0.module.completiondata;
      const module = yield _services_course__WEBPACK_IMPORTED_MODULE_11__.CoreCourse.getModule(_this0.module.id, _this0.courseId);
      _this0.module.completiondata = yield _services_course_helper__WEBPACK_IMPORTED_MODULE_12__.CoreCourseHelper.loadOfflineCompletionData(_this0.module.id, _this0.module.completiondata);
      _this0.module = module;
      // @todo: Temporary fix to update course page completion. This should be refactored in MOBILE-4326.
      if (previousCompletion && module.completiondata && previousCompletion.state !== module.completiondata.state) {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_21__.CorePromiseUtils.ignoreErrors(_services_course__WEBPACK_IMPORTED_MODULE_11__.CoreCourse.invalidateSections(_this0.courseId));
        _static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_8__.CoreEvents.COMPLETION_MODULE_VIEWED, {
          courseId: _this0.courseId,
          cmId: module.completiondata.cmid
        });
      }
    })();
  }
  /**
   * Opens a module summary page.
   */
  openModuleSummary() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this1.module) {
        return;
      }
      const {
        CoreCourseModuleSummaryComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_course_components_module-summary_module-summary_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/course/components/module-summary/module-summary */ 68536));
      const data = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_19__.CoreModals.openSideModal({
        component: CoreCourseModuleSummaryComponent,
        componentProps: {
          moduleId: _this1.module.id,
          module: _this1.module,
          description: _this1.description,
          component: _this1.component,
          courseId: _this1.courseId,
          hasOffline: _this1.hasOffline,
          displayOptions: {
            // Show description on summary if not shown on the page.
            displayDescription: !_this1.displayDescription
          }
        }
      });
      if (data) {
        if (!_this1.showLoading && (data.action === 'refresh' || data.action === 'sync')) {
          _this1.showLoading = true;
          try {
            yield _this1.doRefresh(undefined, data.action === 'sync');
          } finally {
            _this1.showLoading = false;
          }
        }
      }
    })();
  }
  /**
   * Finish first successful fetch.
   *
   * @returns Promise resolved when done.
   */
  performFinishSuccessfulFetch() {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this10.storeModuleViewed();
      // Log activity now.
      try {
        yield _this10.logActivity();
        if (_this10.checkCompletionAfterLog) {
          _this10.checkCompletion();
        }
      } catch {
        // Ignore errors.
      }
    })();
  }
  /**
   * Store module as viewed.
   *
   * @returns Promise resolved when done.
   */
  storeModuleViewed() {
    var _this11 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _services_course_module_helper__WEBPACK_IMPORTED_MODULE_23__.CoreCourseModuleHelper.storeModuleViewed(_this11.courseId, _this11.module.id, {
        sectionId: _this11.module.section
      });
    })();
  }
  /**
   * Log activity.
   *
   * @returns Promise resolved when done.
   */
  logActivity() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {})();
  } // To be overridden.
  /**
   * Log activity view in analytics.
   *
   * @param wsName Name of the WS used.
   * @param options Other data to send.
   * @returns Promise resolved when done.
   */
  analyticsLogEvent(_x3) {
    var _this12 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (wsName, options = {}) {
      let url;
      if (options.sendUrl === true || options.sendUrl === undefined) {
        if (typeof options.url === 'string') {
          url = options.url;
        } else if (_this12.pluginName) {
          // Use default value.
          url = _static_url__WEBPACK_IMPORTED_MODULE_16__.CoreUrl.addParamsToUrl(`/mod/${_this12.pluginName}/view.php?id=${_this12.module.id}`, options.data);
        }
      }
      yield _services_analytics__WEBPACK_IMPORTED_MODULE_15__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_15__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: wsName,
        name: options.name || _this12.module.name,
        data: {
          id: _this12.module.instance,
          category: _this12.pluginName,
          ...options.data
        },
        url
      });
    }).apply(this, arguments);
  }
  /**
   * Check the module completion.
   */
  checkCompletion() {
    _services_course__WEBPACK_IMPORTED_MODULE_11__.CoreCourse.checkModuleCompletion(this.courseId, this.module.completiondata);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    this.statusObserver?.off();
    this.completionObserver?.off();
  }
  /**
   * User entered the page that contains the component. This function should be called by the page that contains this component.
   */
  ionViewDidEnter() {
    this.isCurrentView = true;
  }
  /**
   * User left the page that contains the component. This function should be called by the page that contains this component.
   */
  ionViewDidLeave() {
    this.isCurrentView = false;
  }
  /**
   * User will enter the page that contains the component. This function should be called by the page that contains the component.
   */
  ionViewWillEnter() {
    // To be overridden.
  }
  /**
   * User will leave the page that contains the component. This function should be called by the page that contains the component.
   */
  ionViewWillLeave() {
    // To be overridden.
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseModuleMainResourceComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseModuleMainResourceComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreCourseModuleMainResourceComponent,
    selectors: [["ng-component"]],
    inputs: {
      module: "module",
      courseId: "courseId"
    },
    outputs: {
      dataRetrieved: "dataRetrieved"
    },
    decls: 0,
    vars: 0,
    template: function CoreCourseModuleMainResourceComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_course_classes_main-resource-component_ts.js.map