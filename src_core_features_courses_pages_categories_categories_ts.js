"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_courses_pages_categories_categories_ts"],{

/***/ 76837
/*!******************************************************************!*\
  !*** ./src/core/features/courses/pages/categories/categories.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreCoursesCategoriesPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _services_courses__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/courses */ 66110);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _features_courses_constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/courses/constants */ 9538);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _components_course_list_item_course_list_item__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/course-list-item/course-list-item */ 16449);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../components/context-menu/context-menu */ 94822);
/* harmony import */ var _components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_collapsible_item__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../directives/collapsible-item */ 35407);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;
























const _c0 = a0 => ({
  $a: a0
});
function CoreCoursesCategoriesPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "core-context-menu-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("action", function CoreCoursesCategoriesPage_Conditional_10_Template_core_context_menu_item_action_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.toggleDownload());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayListener"]("toggleChange", function CoreCoursesCategoriesPage_Conditional_10_Template_core_context_menu_item_toggleChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayBindingSet"](ctx_r1.downloadEnabled, $event) || (ctx_r1.downloadEnabled = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("priority", 1000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 3, "core.settings.showdownloadoptions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayProperty"]("toggle", ctx_r1.downloadEnabled);
  }
}
function CoreCoursesCategoriesPage_Conditional_19_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "core-format-text", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", ctx_r1.currentCategory.description)("contextInstanceId", ctx_r1.currentCategory.id);
  }
}
function CoreCoursesCategoriesPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "ion-label")(4, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](5, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](6, CoreCoursesCategoriesPage_Conditional_19_Conditional_6_Template, 2, 2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 4, "core.category"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", ctx_r1.currentCategory.name)("contextInstanceId", ctx_r1.currentCategory.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r1.currentCategory.description ? 6 : -1);
  }
}
function CoreCoursesCategoriesPage_Conditional_20_ion_card_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-badge", 20)(1, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "span", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const category_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](category_r4.coursecount);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](5, 2, "core.courses.therearecourses", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpureFunction1"](5, _c0, category_r4.coursecount)));
  }
}
function CoreCoursesCategoriesPage_Conditional_20_ion_card_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function CoreCoursesCategoriesPage_Conditional_20_ion_card_6_Template_ion_item_click_1_listener() {
      const category_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.openCategory(category_r4.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "ion-label")(5, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](6, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](7, CoreCoursesCategoriesPage_Conditional_20_ion_card_6_Conditional_7_Template, 6, 7, "ion-badge", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const category_r4 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵattribute"]("data-category-id", category_r4.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵattribute"]("aria-label", category_r4.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 7, "core.category"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", category_r4.name)("contextInstanceId", category_r4.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!ctx_r1.showOnlyEnrolled && category_r4.coursecount > 0 ? 7 : -1);
  }
}
function CoreCoursesCategoriesPage_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 11)(1, "ion-item-divider")(2, "ion-label")(3, "h2", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, CoreCoursesCategoriesPage_Conditional_20_ion_card_6_Template, 8, 9, "ion-card", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 2, "core.courses.categories"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r1.categories);
  }
}
function CoreCoursesCategoriesPage_Conditional_21_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "h2", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "core.courses.courses"));
  }
}
function CoreCoursesCategoriesPage_Conditional_21_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "h2", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "core.courses.mycourses"));
  }
}
function CoreCoursesCategoriesPage_Conditional_21_core_courses_course_list_item_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-courses-course-list-item", 24);
  }
  if (rf & 2) {
    const course_r5 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("course", course_r5)("showDownload", ctx_r1.downloadEnabled);
  }
}
function CoreCoursesCategoriesPage_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 12)(1, "ion-item-divider")(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](3, CoreCoursesCategoriesPage_Conditional_21_Conditional_3_Template, 3, 3, "h2", 17)(4, CoreCoursesCategoriesPage_Conditional_21_Conditional_4_Template, 3, 3, "h2", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](5, CoreCoursesCategoriesPage_Conditional_21_core_courses_course_list_item_5_Template, 1, 2, "core-courses-course-list-item", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!ctx_r1.showOnlyEnrolled ? 3 : 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r1.courses);
  }
}
function CoreCoursesCategoriesPage_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-empty-box", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.courses.nocoursesyet"));
  }
}
/**
 * Page that displays a list of categories and the courses in the current category if any.
 */
class CoreCoursesCategoriesPage {
  constructor() {
    this.categories = [];
    this.courses = [];
    this.categoriesLoaded = false;
    this.showOnlyEnrolled = false;
    this.downloadEnabled = false;
    this.downloadCourseEnabled = false;
    this.downloadCoursesEnabled = false;
    this.categoryCourses = [];
    this.categoryId = 0;
    this.isDestroyed = false;
    this.title = _singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('core.courses.categories');
    this.currentSiteId = _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getRequiredCurrentSite().getId();
    // Update list if user enrols in a course.
    this.myCoursesObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_features_courses_constants__WEBPACK_IMPORTED_MODULE_9__.CORE_COURSES_MY_COURSES_UPDATED_EVENT, data => {
      if (data.action === _features_courses_constants__WEBPACK_IMPORTED_MODULE_9__.CoreCoursesMyCoursesUpdatedEventAction.ENROL) {
        this.fetchCategories();
      }
    }, this.currentSiteId);
    // Refresh the enabled flags if site is updated.
    this.siteUpdatedObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.SITE_UPDATED, () => {
      this.downloadCourseEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isDownloadCourseDisabledInSite();
      this.downloadCoursesEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isDownloadCoursesDisabledInSite();
      this.downloadEnabled = (this.downloadCourseEnabled || this.downloadCoursesEnabled) && this.downloadEnabled;
    }, this.currentSiteId);
    this.downloadEnabledObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_features_courses_constants__WEBPACK_IMPORTED_MODULE_9__.CORE_COURSES_DASHBOARD_DOWNLOAD_ENABLED_CHANGED_EVENT, data => {
      this.downloadEnabled = (this.downloadCourseEnabled || this.downloadCoursesEnabled) && data.enabled;
    });
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.once(() => {
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_course_get_categories',
        name: this.title,
        data: {
          categoryid: this.categoryId,
          category: 'course'
        },
        url: `/course/index.php${this.categoryId > 0 ? `?categoryid=${this.categoryId}` : ''}`
      });
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.categoryId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteNumberParam('id') || 0;
    this.showOnlyEnrolled = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteBooleanParam('enrolled') || this.showOnlyEnrolled;
    this.downloadCourseEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isDownloadCourseDisabledInSite();
    this.downloadCoursesEnabled = !_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.isDownloadCoursesDisabledInSite();
    this.downloadEnabled = (this.downloadCourseEnabled || this.downloadCoursesEnabled) && _services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.getCourseDownloadOptionsEnabled();
    this.fetchCategories().finally(() => {
      this.categoriesLoaded = true;
    });
  }
  /**
   * Fetch the categories.
   *
   * @returns Promise resolved when done.
   */
  fetchCategories() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const categories = yield _services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.getCategories(_this.categoryId, true);
        _this.currentCategory = undefined;
        const index = categories.findIndex(category => category.id == _this.categoryId);
        if (index >= 0) {
          _this.currentCategory = categories[index];
          // Delete current Category to avoid problems with the formatTree.
          delete categories[index];
        }
        // Sort by depth and sortorder to avoid problems formatting Tree.
        categories.sort((a, b) => {
          if (a.depth == b.depth) {
            return a.sortorder > b.sortorder ? 1 : b.sortorder > a.sortorder ? -1 : 0;
          }
          return a.depth > b.depth ? 1 : -1;
        });
        _this.categories = _static_utils__WEBPACK_IMPORTED_MODULE_2__.CoreUtils.formatTree(categories, 'parent', 'id', _this.categoryId);
        if (_this.currentCategory) {
          _this.title = _this.currentCategory.name;
          try {
            _this.categoryCourses = yield _services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.getCoursesByField('category', _this.categoryId);
            yield _this.filterEnrolled();
          } catch (error) {
            !_this.isDestroyed && _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error, {
              default: _singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('core.courses.errorloadcourses')
            });
          }
        }
        _this.logView();
      } catch (error) {
        !_this.isDestroyed && _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_4__.Translate.instant('core.courses.errorloadcategories')
        });
      }
    })();
  }
  /**
   * Refresh the categories.
   *
   * @param refresher Refresher.
   */
  refreshCategories(refresher) {
    const promises = [];
    promises.push(_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.invalidateUserCourses());
    promises.push(_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.invalidateCategories(this.categoryId, true));
    promises.push(_services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.invalidateCoursesByField('category', this.categoryId));
    promises.push(_services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getRequiredCurrentSite().invalidateConfig());
    Promise.all(promises).finally(() => {
      this.fetchCategories().finally(() => {
        refresher?.complete();
      });
    });
  }
  /**
   * Open a category.
   *
   * @param categoryId Category Id.
   */
  openCategory(categoryId) {
    _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.navigateToSitePath(`courses/categories/${categoryId}`, {
      params: {
        enrolled: this.showOnlyEnrolled
      }
    });
  }
  /**
   * Filter my courses or not.
   */
  filterEnrolled() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.showOnlyEnrolled) {
        _this2.courses = _this2.categoryCourses;
      } else {
        yield Promise.all(_this2.categoryCourses.map(/*#__PURE__*/function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (course) {
            const isEnrolled = course.progress !== undefined;
            if (!isEnrolled) {
              try {
                const userCourse = yield _services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.getUserCourse(course.id);
                course.progress = userCourse.progress;
                course.completionusertracked = userCourse.completionusertracked;
              } catch {
                // Ignore errors.
              }
            }
          });
          return function (_x) {
            return _ref.apply(this, arguments);
          };
        }()));
        _this2.courses = _this2.categoryCourses.filter(course => 'progress' in course);
      }
    })();
  }
  /**
   * Toggle download enabled.
   */
  toggleDownload() {
    _services_courses__WEBPACK_IMPORTED_MODULE_3__.CoreCourses.setCourseDownloadOptionsEnabled(this.downloadEnabled);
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
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCoursesCategoriesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCoursesCategoriesPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: CoreCoursesCategoriesPage,
    selectors: [["page-core-courses-categories"]],
    decls: 23,
    vars: 21,
    consts: [["slot", "start"], [3, "text"], ["contextLevel", "coursecat", 3, "text", "contextInstanceId"], ["slot", "end"], ["iconAction", "toggle", 3, "priority", "content", "toggle"], ["iconAction", "toggle", 3, "action", "toggleChange", "priority", "content", "toggle"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "column", "placeholderHeight", "108px", 3, "hideUntil"], [1, "list-item-limited-width"], [1, "ion-text-wrap"], [1, "core-category-list"], [1, "core-course-list"], ["icon", "fas-graduation-cap", 3, "message"], ["name", "fas-folder", "slot", "start"], [1, "item-heading"], ["collapsible-item", "", "contextLevel", "coursecat", 3, "text", "contextInstanceId"], [1, "big"], [4, "ngFor", "ngForOf"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "end", "color", "light"], ["aria-hidden", "true"], [1, "sr-only"], [3, "course", "showDownload", 4, "ngFor", "ngForOf"], [3, "course", "showDownload"]],
    template: function CoreCoursesCategoriesPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](7, "core-format-text", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "ion-buttons", 3)(9, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](10, CoreCoursesCategoriesPage_Conditional_10_Template, 2, 5, "core-context-menu-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "core-context-menu-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("action", function CoreCoursesCategoriesPage_Template_core_context_menu_item_action_11_listener() {
          return ctx.filterEnrolled();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayListener"]("toggleChange", function CoreCoursesCategoriesPage_Template_core_context_menu_item_toggleChange_11_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayBindingSet"](ctx.showOnlyEnrolled, $event) || (ctx.showOnlyEnrolled = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "ion-content")(14, "ion-refresher", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ionRefresh", function CoreCoursesCategoriesPage_Template_ion_refresher_ionRefresh_14_listener($event) {
          return ctx.refreshCategories($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](15, "ion-refresher-content", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "core-loading", 8)(18, "ion-list", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](19, CoreCoursesCategoriesPage_Conditional_19_Template, 7, 6, "ion-item", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](20, CoreCoursesCategoriesPage_Conditional_20_Template, 7, 4, "div", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](21, CoreCoursesCategoriesPage_Conditional_21_Template, 6, 2, "div", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](22, CoreCoursesCategoriesPage_Conditional_22_Template, 2, 3, "core-empty-box", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 15, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.currentCategory && ctx.currentCategory.id);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.downloadCourseEnabled || ctx.downloadCoursesEnabled ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("priority", 900)("content", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](12, 17, "core.courses.showonlyenrolled"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayProperty"]("toggle", ctx.showOnlyEnrolled);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", !ctx.categoriesLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](16, 19, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", ctx.categoriesLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.currentCategory ? 19 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.categories.length > 0 ? 20 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.courses.length > 0 ? 21 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!ctx.categories.length && !ctx.courses.length ? 22 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonBackButton, _components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_17__.CoreContextMenuComponent, _components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_18__.CoreContextMenuItemComponent, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_19__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_20__.CoreLoadingComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_21__.CoreFaIconDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_22__.CoreFormatTextDirective, _directives_collapsible_item__WEBPACK_IMPORTED_MODULE_23__.CoreCollapsibleItemDirective, _directives_content__WEBPACK_IMPORTED_MODULE_24__.CoreContentDirective, _components_course_list_item_course_list_item__WEBPACK_IMPORTED_MODULE_11__.CoreCoursesCourseListItemComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_courses_pages_categories_categories_ts.js.map