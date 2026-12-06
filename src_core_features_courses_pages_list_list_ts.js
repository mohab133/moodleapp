"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_courses_pages_list_list_ts"],{

/***/ 25773
/*!******************************************************!*\
  !*** ./src/core/features/courses/pages/list/list.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreCoursesListPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_courses_services_courses_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/courses/services/courses-helper */ 83219);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_courses__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/courses */ 66110);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_courses_constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/courses/constants */ 9538);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _components_course_list_item_course_list_item__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/course-list-item/course-list-item */ 16449);
/* harmony import */ var _search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../search/components/search-box/search-box */ 75357);
/* harmony import */ var _mainmenu_components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../mainmenu/components/user-menu-button/user-menu-button */ 19547);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../components/context-menu/context-menu */ 94822);
/* harmony import */ var _components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;
























const _c0 = a0 => ({
  $a: a0
});
const _forTrack0 = ($index, $item) => $item.id;
function CoreCoursesListPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "core-context-menu-item", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("action", function CoreCoursesListPage_Conditional_11_Template_core_context_menu_item_action_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵresetView"](ctx_r1.toggleDownload());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayListener"]("toggleChange", function CoreCoursesListPage_Conditional_11_Template_core_context_menu_item_toggleChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayBindingSet"](ctx_r1.downloadEnabled, $event) || (ctx_r1.downloadEnabled = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("priority", 1000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 3, "core.settings.showdownloadoptions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayProperty"]("toggle", ctx_r1.downloadEnabled);
  }
}
function CoreCoursesListPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "core-search-box", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("searchTextChange", function CoreCoursesListPage_Conditional_17_Template_core_search_box_searchTextChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵresetView"](ctx_r1.search($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 4, "core.courses.search"))("searchLabel", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](2, 6, "core.courses.search"))("autoFocus", ctx_r1.searchMode && !ctx_r1.searchText)("searchText", ctx_r1.searchText);
  }
}
function CoreCoursesListPage_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-item-divider")(1, "ion-label")(2, "h2", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind2"](4, 1, "core.courses.totalcoursesearchresults", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpureFunction1"](4, _c0, ctx_r1.searchTotal)));
  }
}
function CoreCoursesListPage_For_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](0, "core-courses-course-list-item", 11);
  }
  if (rf & 2) {
    const course_r4 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("course", course_r4)("showDownload", ctx_r1.downloadEnabled);
  }
}
function CoreCoursesListPage_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](0, "core-empty-box", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 1, "core.courses.nosearchresults"));
  }
}
function CoreCoursesListPage_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](0, "core-empty-box", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 1, "core.courses.nocourses"));
  }
}
/**
 * Page that shows a list of courses.
 */
class CoreCoursesListPage {
  constructor() {
    var _this = this;
    this.downloadAllCoursesEnabled = false;
    this.searchEnabled = false;
    this.searchMode = false;
    this.searchTotal = 0;
    this.downloadEnabled = false;
    this.downloadCourseEnabled = false;
    this.downloadCoursesEnabled = false;
    this.courses = [];
    this.loaded = false;
    this.coursesLoaded = 0;
    this.canLoadMore = false;
    this.loadMoreError = false;
    this.loadingMessage = _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.loading');
    this.showOnlyEnrolled = false;
    this.loadedCourses = [];
    this.loadCoursesPerPage = 20;
    this.searchPage = 0;
    this.searchText = '';
    this.courseIds = '';
    this.isDestroyed = false;
    this.currentSiteId = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getRequiredCurrentSite().getId();
    this.frontpageCourseId = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getRequiredCurrentSite().getSiteHomeId();
    // Update list if user enrols in a course.
    this.myCoursesObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_features_courses_constants__WEBPACK_IMPORTED_MODULE_9__.CORE_COURSES_MY_COURSES_UPDATED_EVENT, data => {
      if (data.action == _features_courses_constants__WEBPACK_IMPORTED_MODULE_9__.CoreCoursesMyCoursesUpdatedEventAction.ENROL) {
        this.fetchCourses();
      }
    }, this.currentSiteId);
    // Refresh the enabled flags if site is updated.
    this.siteUpdatedObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.SITE_UPDATED, () => {
      this.searchEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.isSearchCoursesDisabledInSite();
      this.downloadCourseEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.isDownloadCourseDisabledInSite();
      this.downloadCoursesEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.isDownloadCoursesDisabledInSite();
      this.downloadEnabled = (this.downloadCourseEnabled || this.downloadCoursesEnabled) && this.downloadEnabled;
      if (!this.searchEnabled && this.searchMode) {
        this.searchMode = false;
        this.fetchCourses();
      }
    }, this.currentSiteId);
    this.downloadEnabledObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_features_courses_constants__WEBPACK_IMPORTED_MODULE_9__.CORE_COURSES_DASHBOARD_DOWNLOAD_ENABLED_CHANGED_EVENT, data => {
      this.downloadEnabled = (this.downloadCourseEnabled || this.downloadCoursesEnabled) && data.enabled;
    });
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_6__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.showOnlyEnrolled) {
        _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
          ws: 'core_enrol_get_users_courses',
          name: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.courses.mycourses'),
          data: {
            category: 'course'
          },
          url: '/my/courses.php'
        });
      } else {
        _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
          ws: 'core_course_get_courses_by_field',
          name: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.courses.availablecourses'),
          data: {
            category: 'course'
          },
          url: '/course/index.php'
        });
      }
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.downloadCourseEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.isDownloadCourseDisabledInSite();
    this.downloadCoursesEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.isDownloadCoursesDisabledInSite();
    this.downloadEnabled = (this.downloadCourseEnabled || this.downloadCoursesEnabled) && _services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.getCourseDownloadOptionsEnabled();
    const mode = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('mode') || 'my';
    if (mode === 'search') {
      this.searchMode = true;
      this.searchText = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('searchText') || '';
    }
    if (mode === 'my') {
      this.showOnlyEnrolled = true;
    }
    this.searchEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.isSearchCoursesDisabledInSite();
    if (!this.searchEnabled) {
      this.searchMode = false;
    }
    this.fetchCourses();
  }
  /**
   * Load the course list.
   *
   * @returns Promise resolved when done.
   */
  fetchCourses() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        if (_this2.searchMode) {
          if (_this2.searchText) {
            yield _this2.searchCourses();
          } else {
            _this2.courses = [];
            _this2.canLoadMore = false;
          }
        } else {
          yield _this2.loadCourses(true);
        }
      } finally {
        _this2.loaded = true;
      }
    })();
  }
  /**
   * Fetch the courses.
   *
   * @param clearTheList If list needs to be reloaded.
   * @returns Promise resolved when done.
   */
  loadCourses() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (clearTheList = false) {
      _this3.loadingMessage = _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.loading');
      _this3.loadMoreError = false;
      try {
        if (clearTheList) {
          if (_this3.showOnlyEnrolled) {
            _this3.loadedCourses = yield _services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.getUserCourses();
          } else {
            const courses = yield _services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.getCoursesByField();
            _this3.loadedCourses = courses.filter(course => course.id !== _this3.frontpageCourseId);
          }
          _this3.coursesLoaded = 0;
          _this3.courses = [];
        }
        const addCourses = _this3.loadedCourses.slice(_this3.coursesLoaded, _this3.coursesLoaded + _this3.loadCoursesPerPage);
        yield _features_courses_services_courses_helper__WEBPACK_IMPORTED_MODULE_1__.CoreCoursesHelper.loadCoursesExtraInfo(addCourses, true);
        _this3.courses = _this3.courses.concat(addCourses);
        _this3.courseIds = _this3.courses.map(course => course.id).join(',');
        _this3.coursesLoaded = _this3.courses.length;
        _this3.canLoadMore = _this3.loadedCourses.length > _this3.courses.length;
        _this3.logView();
      } catch (error) {
        _this3.loadMoreError = true; // Set to prevent infinite calls with infinite-loading.
        !_this3.isDestroyed && _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.courses.errorloadcourses')
        });
      }
    }).apply(this, arguments);
  }
  /**
   * Refresh the courses.
   *
   * @param refresher Refresher.
   */
  refreshCourses(refresher) {
    const promises = [];
    if (!this.searchMode) {
      if (this.showOnlyEnrolled) {
        promises.push(_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.invalidateUserCourses());
      } else {
        promises.push(_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.invalidateCoursesByField());
      }
      if (this.courseIds) {
        promises.push(_services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.invalidateCoursesByField('ids', this.courseIds));
      }
    }
    Promise.all(promises).finally(() => {
      this.fetchCourses().finally(() => {
        refresher?.complete();
      });
    });
  }
  /**
   * Search a new text.
   *
   * @param text The text to search.
   */
  search(text) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (text.trim() === '') {
        _this4.clearSearch();
        return;
      }
      _this4.searchMode = true;
      _this4.searchText = text;
      _this4.courses = [];
      _this4.searchPage = 0;
      _this4.searchTotal = 0;
      _this4.logSearch = _static_time__WEBPACK_IMPORTED_MODULE_6__.CoreTime.once(() => _this4.performLogSearch());
      _this4.loaded = false;
      yield _this4.searchCourses().finally(() => {
        _this4.loaded = true;
      });
    })();
  }
  /**
   * Clear search box.
   */
  clearSearch() {
    this.searchText = '';
    this.courses = [];
    this.searchPage = 0;
    this.searchTotal = 0;
    this.loaded = false;
    this.fetchCourses();
  }
  /**
   * Log search.
   */
  performLogSearch() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.searchMode) {
        return;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_course_search_courses',
        name: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.courses.availablecourses'),
        data: {
          search: _this5.searchText,
          category: 'course'
        },
        url: `/course/search.php?search=${_this5.searchText}`
      });
    })();
  }
  /**
   * Load more courses.
   *
   * @param infiniteComplete Infinite scroll complete function. Only used from core-infinite-loading.
   */
  loadMoreCourses(infiniteComplete) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        if (_this6.searchMode) {
          yield _this6.searchCourses();
        } else {
          yield _this6.loadCourses();
        }
      } finally {
        infiniteComplete && infiniteComplete();
      }
    })();
  }
  /**
   * Search courses or load the next page of current search.
   *
   * @returns Promise resolved when done.
   */
  searchCourses() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this7.loadMoreError = false;
      _this7.loadingMessage = _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.searching');
      try {
        const response = yield _services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.search(_this7.searchText, _this7.searchPage, undefined, _this7.showOnlyEnrolled);
        if (_this7.searchPage === 0) {
          _this7.courses = response.courses;
        } else {
          _this7.courses = _this7.courses.concat(response.courses);
        }
        _this7.searchTotal = response.total;
        _this7.searchPage++;
        _this7.canLoadMore = _this7.courses.length < _this7.searchTotal;
        _this7.logSearch?.();
      } catch (error) {
        _this7.loadMoreError = true; // Set to prevent infinite calls with infinite-loading.
        !_this7.isDestroyed && _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.courses.errorsearching')
        });
      }
    })();
  }
  /**
   * Toggle show only my courses.
   */
  toggleEnrolled() {
    this.loaded = false;
    this.searchPage = 0;
    this.fetchCourses();
  }
  /**
   * Toggle download enabled.
   */
  toggleDownload() {
    _services_courses__WEBPACK_IMPORTED_MODULE_5__.CoreCourses.setCourseDownloadOptionsEnabled(this.downloadEnabled);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.myCoursesObserver.off();
    this.siteUpdatedObserver.off();
    this.downloadEnabledObserver.off();
    this.isDestroyed = true;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCoursesListPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCoursesListPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineComponent"]({
    type: CoreCoursesListPage,
    selectors: [["page-core-courses-list"]],
    decls: 30,
    vars: 24,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["iconAction", "toggle", 3, "priority", "content", "toggle"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["searchArea", "CoreCoursesSearch", 3, "placeholder", "searchLabel", "autoFocus", "searchText"], ["lines", "none", 1, "ion-text-wrap"], [3, "ngModelChange", "ionChange", "ngModel"], ["placeholderType", "column", "placeholderHeight", "108px", 3, "hideUntil", "message"], [1, "list-item-limited-width", "core-course-list"], [3, "course", "showDownload"], [3, "action", "enabled", "error"], ["icon", "fas-magnifying-glass", "role", "alert", 3, "message"], ["icon", "fas-graduation-cap", 3, "message"], ["iconAction", "toggle", 3, "action", "toggleChange", "priority", "content", "toggle"], ["searchArea", "CoreCoursesSearch", 3, "searchTextChange", "placeholder", "searchLabel", "autoFocus", "searchText"], ["role", "status"]],
    template: function CoreCoursesListPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](9, "ion-buttons", 2)(10, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](11, CoreCoursesListPage_Conditional_11_Template, 2, 5, "core-context-menu-item", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](12, "core-user-menu-button");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](13, "ion-content")(14, "ion-refresher", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("ionRefresh", function CoreCoursesListPage_Template_ion_refresher_ionRefresh_14_listener($event) {
          return ctx.refreshCourses($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](15, "ion-refresher-content", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](17, CoreCoursesListPage_Conditional_17_Template, 3, 8, "core-search-box", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](18, "ion-item", 7)(19, "ion-toggle", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayListener"]("ngModelChange", function CoreCoursesListPage_Template_ion_toggle_ngModelChange_19_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayBindingSet"](ctx.showOnlyEnrolled, $event) || (ctx.showOnlyEnrolled = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("ionChange", function CoreCoursesListPage_Template_ion_toggle_ionChange_19_listener() {
          return ctx.toggleEnrolled();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](20);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](21, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](22, "core-loading", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](23, CoreCoursesListPage_Conditional_23_Template, 5, 6, "ion-item-divider");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](24, "ion-list", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrepeaterCreate"](25, CoreCoursesListPage_For_26_Template, 1, 2, "core-courses-course-list-item", 11, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](27, "core-infinite-loading", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("action", function CoreCoursesListPage_Template_core_infinite_loading_action_27_listener($event) {
          return ctx.loadMoreCourses($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](28, CoreCoursesListPage_Conditional_28_Template, 2, 3, "core-empty-box", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](29, CoreCoursesListPage_Conditional_29_Template, 2, 3, "core-empty-box", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](4, 16, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](8, 18, "core.courses.availablecourses"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.downloadCourseEnabled || ctx.downloadCoursesEnabled ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](16, 20, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.searchEnabled ? 17 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtwoWayProperty"]("ngModel", ctx.showOnlyEnrolled);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](21, 22, "core.courses.showonlyenrolled"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("hideUntil", ctx.loaded)("message", ctx.loadingMessage);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.searchMode && ctx.searchTotal > 0 ? 23 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵrepeater"](ctx.courses);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("enabled", ctx.canLoadMore)("error", ctx.loadMoreError);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.searchMode && !ctx.courses.length ? 28 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](!ctx.searchMode && !ctx.courses.length ? 29 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_14__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonBackButton, _components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_19__.CoreContextMenuComponent, _components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_20__.CoreContextMenuItemComponent, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_21__.CoreEmptyBoxComponent, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_22__.CoreInfiniteLoadingComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_23__.CoreLoadingComponent, _directives_content__WEBPACK_IMPORTED_MODULE_24__.CoreContentDirective, _mainmenu_components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_13__.CoreMainMenuUserButtonComponent, _search_components_search_box_search_box__WEBPACK_IMPORTED_MODULE_12__.CoreSearchBoxComponent, _components_course_list_item_course_list_item__WEBPACK_IMPORTED_MODULE_11__.CoreCoursesCourseListItemComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_courses_pages_list_list_ts.js.map