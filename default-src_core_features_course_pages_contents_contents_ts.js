"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_course_pages_contents_contents_ts"],{

/***/ 28643
/*!*************************************************************!*\
  !*** ./src/core/features/course/pages/contents/contents.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreCourseContentsPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/course/services/format-delegate */ 15806);
/* harmony import */ var _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/course/services/module-prefetch-delegate */ 8979);
/* harmony import */ var _features_course_services_sync__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/course/services/sync */ 25044);
/* harmony import */ var _components_course_format_course_format__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/course-format/course-format */ 4480);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _core_utils_refresh_context__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @/core/utils/refresh-context */ 32867);
/* harmony import */ var _features_course_services_course_completion__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @features/course/services/course-completion */ 70145);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _features_course_constants__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @features/course/constants */ 86123);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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



























function CoreCourseContentsPage_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](0, "core-course-format", 4);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinterpolate1"]("core-course-format-", ctx_r0.course.format));
    _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("course", ctx_r0.course)("sections", ctx_r0.sections)("initialSectionId", ctx_r0.sectionId)("initialSectionNumber", ctx_r0.sectionNumber)("initialBlockInstanceId", ctx_r0.blockInstanceId)("moduleId", ctx_r0.moduleId)("isGuest", ctx_r0.isGuest);
  }
}
/**
 * Page that displays the contents of a course.
 */
class CoreCourseContentsPage {
  constructor() {
    this.content = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent);
    this.formatComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_course_format_course_format__WEBPACK_IMPORTED_MODULE_11__.CoreCourseFormatComponent, ...(ngDevMode ? [{
      debugName: "formatComponent"
    }] : []));
    this.dataLoaded = false;
    this.updatingData = false;
    this.downloadCourseEnabled = false;
    this.displayEnableDownload = false;
    this.displayRefresher = false;
    this.isDestroyed = false;
    this.modulesHaveCompletion = false;
    this.changeDetectorRef = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef);
  }
  get courseId() {
    return this.course?.id ?? null;
  }
  get courseCategoryId() {
    return this.course?.categoryid ?? null;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.course = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRequiredRouteParam('course');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.back();
        return;
      }
      _this.sectionId = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteNumberParam('sectionId');
      _this.sectionNumber = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteNumberParam('sectionNumber');
      _this.blockInstanceId = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteNumberParam('blockInstanceId');
      _this.moduleId = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteNumberParam('moduleId');
      _this.isGuest = _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.getRouteBooleanParam('isGuest');
      _this.debouncedUpdateCachedCompletion = _static_utils__WEBPACK_IMPORTED_MODULE_4__.CoreUtils.debounce(() => {
        if (_this.modulesHaveCompletion) {
          _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getSections(_this.course.id, false, true));
        } else {
          _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getActivitiesCompletionStatus(_this.course.id, undefined, undefined, false, false, false));
        }
      }, 30000);
      _this.initListeners();
      yield _this.loadData(false, true);
      _this.dataLoaded = true;
    })();
  }
  /**
   * Init listeners.
   *
   * @returns Promise resolved when done.
   */
  initListeners() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.completionObserver) {
        return; // Already initialized.
      }
      // Check if the course format requires the view to be refreshed when completion changes.
      const shouldRefresh = yield _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_8__.CoreCourseFormatDelegate.shouldRefreshWhenCompletionChanges(_this2.course);
      if (!shouldRefresh) {
        return;
      }
      _this2.completionObserver = _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.COMPLETION_MODULE_VIEWED, data => {
        if (data && data.courseId == _this2.course.id) {
          _this2.showLoadingAndRefresh(true, false);
        }
      });
      _this2.manualCompletionObserver = _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.MANUAL_COMPLETION_CHANGED, data => {
        _this2.onCompletionChange(data.completion);
      });
      _this2.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.on(_features_course_constants__WEBPACK_IMPORTED_MODULE_18__.CORE_COURSE_AUTO_SYNCED, data => {
        if (!data || data.courseId != _this2.course.id) {
          return;
        }
        _this2.showLoadingAndRefresh(false, false);
        if (data.warnings && data.warnings[0]) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.show({
            message: data.warnings[0].message
          });
        }
      });
    })();
  }
  /**
   * Fetch and load all the data required for the view.
   *
   * @param refresh If it's refreshing content.
   * @param sync If it should try to sync.
   * @returns Promise resolved when done.
   */
  loadData(refresh, sync) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // First of all, get the course because the data might have changed.
      const result = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_7__.CoreCourseHelper.getCourse(_this3.course.id));
      if (result) {
        if (_this3.course.id === result.course.id && 'displayname' in _this3.course && !('displayname' in result.course)) {
          result.course.displayname = _this3.course.displayname;
        }
        _this3.course = result.course;
      }
      if (sync) {
        // Try to synchronize the course data.
        // For now we don't allow manual syncing, so ignore errors.
        const result = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_features_course_services_sync__WEBPACK_IMPORTED_MODULE_10__.CoreCourseSync.syncCourse(_this3.course.id, _this3.course.displayname || _this3.course.fullname));
        if (result?.warnings?.length) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.show({
            message: result.warnings[0].message
          });
        }
      }
      try {
        yield Promise.all([_this3.loadSections(refresh), _this3.loadCourseFormatOptions()]);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_22__.Translate.instant('core.course.couldnotloadsectioncontent')
        });
      }
    })();
  }
  /**
   * Load course sections.
   *
   * @param refresh If it's refreshing content.
   * @returns Promise resolved when done.
   */
  loadSections(refresh) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get all the sections.
      const sections = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getSections(_this4.course.id, false, true);
      let modules;
      if (refresh) {
        // Invalidate the recently downloaded module list. To ensure info can be prefetched.
        modules = _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getSectionsModules(sections);
        yield _features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreCourseModulePrefetchDelegate.invalidateModules(modules, _this4.course.id);
      }
      let completionStatus = {};
      // Get the completion status.
      if (_features_course_services_course_completion__WEBPACK_IMPORTED_MODULE_15__.CoreCourseCompletion.isCompletionEnabledInCourse(_this4.course)) {
        if (!modules) {
          modules = _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getSectionsModules(sections);
        }
        if (modules[0]?.completion !== undefined) {
          // The module already has completion (3.6 onwards). Load the offline completion.
          _this4.modulesHaveCompletion = true;
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_7__.CoreCourseHelper.loadOfflineCompletion(_this4.course.id, sections));
        } else {
          const fetchedData = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getActivitiesCompletionStatus(_this4.course.id));
          completionStatus = fetchedData || completionStatus;
        }
      }
      // Add handlers
      const result = yield _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_7__.CoreCourseHelper.addHandlerDataForModules(sections, _this4.course.id, completionStatus, _this4.course.fullname, true);
      _this4.sections = result.sections;
      if (_features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_8__.CoreCourseFormatDelegate.canViewAllSections(_this4.course)) {
        // Add a fake first section (all sections).
        _this4.sections.unshift(_features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_7__.CoreCourseHelper.createAllSectionsSection());
      }
      // Get whether to show the refresher now that we have sections.
      _this4.displayRefresher = _features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_8__.CoreCourseFormatDelegate.displayRefresher(_this4.course, _this4.sections);
    })();
  }
  /**
   * Load course format options if needed.
   *
   * @returns Promise resolved when done.
   */
  loadCourseFormatOptions() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Load the course format options when course completion is enabled to show completion progress on sections.
      if (!_features_course_services_course_completion__WEBPACK_IMPORTED_MODULE_15__.CoreCourseCompletion.isCompletionEnabledInCourse(_this5.course)) {
        return;
      }
      if ('courseformatoptions' in _this5.course && _this5.course.courseformatoptions) {
        // Already loaded.
        _this5.formatOptions = _static_object__WEBPACK_IMPORTED_MODULE_20__.CoreObject.toKeyValueMap(_this5.course.courseformatoptions, 'name', 'value');
        return;
      }
      const course = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_features_courses_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.getCourseByField('id', _this5.course.id));
      course && Object.assign(_this5.course, course);
      if (course?.courseformatoptions) {
        _this5.formatOptions = _static_object__WEBPACK_IMPORTED_MODULE_20__.CoreObject.toKeyValueMap(course.courseformatoptions, 'name', 'value');
      }
    })();
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   * @returns Promise resolved when done.
   */
  doRefresh(refresher) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_this6.invalidateData());
      try {
        yield _this6.loadData(true, true);
      } finally {
        // Do not call doRefresh on the format component if the refresher is defined in the format component
        // to prevent an infinite loop.
        const formatComponent = _this6.formatComponent();
        if (_this6.displayRefresher && formatComponent) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(formatComponent.doRefresh(refresher));
        }
        refresher?.complete();
      }
    })();
  }
  /**
   * The completion of any of the modules has changed.
   *
   * @param completionData Completion data.
   * @returns Promise resolved when done.
   */
  onCompletionChange(completionData) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (completionData.courseId != _this7.course?.id) {
        return;
      }
      const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_16__.CoreSites.getCurrentSiteId();
      const shouldReload = completionData.valueused === true;
      if (!shouldReload) {
        if (!_this7.course || !('progress' in _this7.course) || typeof _this7.course.progress !== 'number') {
          return;
        }
        if (_this7.sections) {
          // If the completion value is not used, the page won't be reloaded, so update the progress bar.
          const completionModules = _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getSectionsModules(_this7.sections).map(module => module.completion && module.completion > 0 ? 1 : module.completion).reduce((accumulator, currentValue) => (accumulator || 0) + (currentValue || 0), 0);
          const moduleProgressPercent = 100 / (completionModules || 1);
          // Use min/max here to avoid floating point rounding errors over/under-flowing the progress bar.
          if (completionData.state === 1 /* CoreCourseModuleCompletionStatus.COMPLETION_COMPLETE */) {
            _this7.course.progress = Math.min(100, _this7.course.progress + moduleProgressPercent);
          } else {
            _this7.course.progress = Math.max(0, _this7.course.progress - moduleProgressPercent);
          }
        }
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_this7.invalidateData());
        _this7.debouncedUpdateCachedCompletion?.();
      } else {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_this7.invalidateData());
        yield _this7.showLoadingAndRefresh(true, false);
      }
      if (!('progress' in _this7.course) || _this7.course.progress === undefined || _this7.course.progress === null) {
        return;
      }
      _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.trigger(_features_course_constants__WEBPACK_IMPORTED_MODULE_18__.CORE_COURSE_PROGRESS_UPDATED_EVENT, {
        courseId: _this7.course.id,
        progress: _this7.course.progress
      }, siteId);
    })();
  }
  /**
   * Invalidate the data.
   *
   * @returns Promise resolved when done.
   */
  invalidateData() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.invalidateSections(_this8.course.id));
      promises.push(_features_courses_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.invalidateUserCourses());
      promises.push(_features_course_services_format_delegate__WEBPACK_IMPORTED_MODULE_8__.CoreCourseFormatDelegate.invalidateData(_this8.course, _this8.sections || []));
      if (_this8.sections) {
        promises.push(_features_course_services_module_prefetch_delegate__WEBPACK_IMPORTED_MODULE_9__.CoreCourseModulePrefetchDelegate.invalidateCourseUpdates(_this8.course.id));
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * Refresh list after a completion change since there could be new activities.
   *
   * @param sync If it should try to sync.
   * @param invalidateData Whether to invalidate data. Set it to false if data has already been invalidated.
   * @returns Promise resolved when done.
   */
  showLoadingAndRefresh() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, invalidateData = true) {
      // Try to keep current scroll position.
      const content = _this9.content();
      const scrollElement = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(content?.getScrollElement());
      const scrollTop = scrollElement?.scrollTop ?? -1;
      _this9.updatingData = true;
      _this9.changeDetectorRef.detectChanges();
      try {
        if (invalidateData) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_this9.invalidateData());
        }
        yield _this9.loadData(true, sync);
        yield _this9.formatComponent()?.doRefresh(undefined, undefined, true);
      } finally {
        _this9.updatingData = false;
        _this9.changeDetectorRef.detectChanges();
        if (scrollTop > 0) {
          yield _static_wait__WEBPACK_IMPORTED_MODULE_17__.CoreWait.nextTick();
          content?.scrollToPoint(0, scrollTop, 0);
        }
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  refreshContext() {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this0.showLoadingAndRefresh(true, true);
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    this.completionObserver?.off();
    this.manualCompletionObserver?.off();
    this.syncObserver?.off();
  }
  /**
   * User entered the page.
   */
  ionViewDidEnter() {
    this.formatComponent()?.ionViewDidEnter();
  }
  /**
   * User left the page.
   */
  ionViewDidLeave() {
    this.formatComponent()?.ionViewDidLeave();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseContentsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseContentsPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdefineComponent"]({
    type: CoreCourseContentsPage,
    selectors: [["page-core-course-contents"]],
    viewQuery: function CoreCourseContentsPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵviewQuerySignal"](ctx.content, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵviewQuerySignal"](ctx.formatComponent, _components_course_format_course_format__WEBPACK_IMPORTED_MODULE_11__.CoreCourseFormatComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵqueryAdvance"](2);
      }
    },
    hostVars: 2,
    hostBindings: function CoreCourseContentsPage_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵattribute"]("data-course-id", ctx.courseId)("data-category-id", ctx.courseCategoryId);
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵProvidersFeature"]([{
      provide: _core_utils_refresh_context__WEBPACK_IMPORTED_MODULE_14__.CORE_REFRESH_CONTEXT,
      useExisting: (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.forwardRef)(() => CoreCourseContentsPage)
    }])],
    decls: 6,
    vars: 7,
    consts: [["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "column", "placeholderHeight", "128px", 3, "hideUntil"], [3, "course", "sections", "initialSectionId", "initialSectionNumber", "initialBlockInstanceId", "moduleId", "class", "isGuest"], [3, "course", "sections", "initialSectionId", "initialSectionNumber", "initialBlockInstanceId", "moduleId", "isGuest"]],
    template: function CoreCourseContentsPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](0, "ion-content")(1, "ion-refresher", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵlistener"]("ionRefresh", function CoreCourseContentsPage_Template_ion_refresher_ionRefresh_1_listener($event) {
          return ctx.doRefresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelement"](2, "ion-refresher-content", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipe"](3, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementStart"](4, "core-loading", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditionalCreate"](5, CoreCourseContentsPage_Conditional_5_Template, 1, 10, "core-course-format", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("disabled", !ctx.dataLoaded || ctx.updatingData || !ctx.displayRefresher);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵpipeBind1"](3, 5, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵproperty"]("hideUntil", ctx.dataLoaded && !ctx.updatingData);
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵconditional"](ctx.dataLoaded && ctx.sections ? 5 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_23__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonRefresherContent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_25__.CoreLoadingComponent, _directives_content__WEBPACK_IMPORTED_MODULE_26__.CoreContentDirective, _components_course_format_course_format__WEBPACK_IMPORTED_MODULE_11__.CoreCourseFormatComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_27__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_course_pages_contents_contents_ts.js.map