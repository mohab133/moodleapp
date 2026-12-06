"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_search_components_global-search-filters_global-search-filters_component_ts"],{

/***/ 54378
/*!******************************************************************************************************!*\
  !*** ./src/core/features/search/components/global-search-filters/global-search-filters.component.ts ***!
  \******************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSearchGlobalSearchFiltersComponent: () => (/* binding */ CoreSearchGlobalSearchFiltersComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/courses/services/courses */ 66110);
/* harmony import */ var _features_search_services_global_search__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/search/services/global-search */ 89014);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_spacer_spacer__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../components/spacer/spacer */ 4060);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;

















function CoreSearchGlobalSearchFiltersComponent_Conditional_15_ion_item_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-checkbox", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayListener"]("ngModelChange", function CoreSearchGlobalSearchFiltersComponent_Conditional_15_ion_item_10_Template_ion_checkbox_ngModelChange_1_listener($event) {
      const searchAreaCategory_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r3).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayBindingSet"](searchAreaCategory_r4.checked, $event) || (searchAreaCategory_r4.checked = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ionChange", function CoreSearchGlobalSearchFiltersComponent_Conditional_15_ion_item_10_Template_ion_checkbox_ionChange_1_listener() {
      const searchAreaCategory_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r1.onSearchAreaCategoryInputChanged(searchAreaCategory_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const searchAreaCategory_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayProperty"]("ngModel", searchAreaCategory_r4.checked);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", searchAreaCategory_r4.name);
  }
}
function CoreSearchGlobalSearchFiltersComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "core-spacer");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "ion-item", 6)(2, "ion-label")(3, "p", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "ion-item", 8)(7, "ion-checkbox", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayListener"]("ngModelChange", function CoreSearchGlobalSearchFiltersComponent_Conditional_15_Template_ion_checkbox_ngModelChange_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayBindingSet"](ctx_r1.allSearchAreaCategories, $event) || (ctx_r1.allSearchAreaCategories = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ionChange", function CoreSearchGlobalSearchFiltersComponent_Conditional_15_Template_ion_checkbox_ionChange_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r1.allSearchAreaCategoriesUpdated());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](10, CoreSearchGlobalSearchFiltersComponent_Conditional_15_ion_item_10_Template, 3, 2, "ion-item", 10);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](5, 5, "core.search.filtercategories"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.allSearchAreaCategories);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("indeterminate", ctx_r1.allSearchAreaCategories === null);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](9, 7, "core.search.allcategories"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r1.searchAreaCategories);
  }
}
function CoreSearchGlobalSearchFiltersComponent_Conditional_16_ion_item_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-checkbox", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayListener"]("ngModelChange", function CoreSearchGlobalSearchFiltersComponent_Conditional_16_ion_item_10_Template_ion_checkbox_ngModelChange_1_listener($event) {
      const course_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r6).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayBindingSet"](course_r7.checked, $event) || (course_r7.checked = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ionChange", function CoreSearchGlobalSearchFiltersComponent_Conditional_16_ion_item_10_Template_ion_checkbox_ionChange_1_listener() {
      const course_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r6).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r1.onCourseInputChanged(course_r7));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const course_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayProperty"]("ngModel", course_r7.checked);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", course_r7.shortname);
  }
}
function CoreSearchGlobalSearchFiltersComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "core-spacer");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "ion-item", 6)(2, "ion-label")(3, "p", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "ion-item", 8)(7, "ion-checkbox", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayListener"]("ngModelChange", function CoreSearchGlobalSearchFiltersComponent_Conditional_16_Template_ion_checkbox_ngModelChange_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayBindingSet"](ctx_r1.allCourses, $event) || (ctx_r1.allCourses = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ionChange", function CoreSearchGlobalSearchFiltersComponent_Conditional_16_Template_ion_checkbox_ionChange_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r1.allCoursesUpdated());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](10, CoreSearchGlobalSearchFiltersComponent_Conditional_16_ion_item_10_Template, 3, 2, "ion-item", 10);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](5, 5, "core.search.filtercourses"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.allCourses);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("indeterminate", ctx_r1.allCourses === null);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](9, 7, "core.search.allcourses"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r1.courses);
  }
}
class CoreSearchGlobalSearchFiltersComponent {
  constructor() {
    this.allSearchAreaCategories = true;
    this.searchAreaCategories = [];
    this.allCourses = true;
    this.courses = [];
    this.hideCourses = false;
    this.newFilters = {};
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.newFilters = _this.filters ?? {};
      yield _this.updateSearchAreaCategories();
      yield _this.updateCourses();
    })();
  }
  /**
   * Close popover.
   */
  close() {
    _singletons__WEBPACK_IMPORTED_MODULE_4__.ModalController.dismiss();
  }
  /**
   * Checkbox for all search area categories has been updated.
   */
  allSearchAreaCategoriesUpdated() {
    if (this.allSearchAreaCategories === null) {
      return;
    }
    const checked = this.allSearchAreaCategories;
    this.searchAreaCategories.forEach(searchAreaCategory => {
      if (searchAreaCategory.checked === checked) {
        return;
      }
      searchAreaCategory.checked = checked;
    });
  }
  /**
   * Checkbox for one search area category has been updated.
   *
   * @param searchAreaCategory Filter status.
   */
  onSearchAreaCategoryInputChanged(searchAreaCategory) {
    if (!searchAreaCategory.checked && this.newFilters.searchAreaCategoryIds && !this.newFilters.searchAreaCategoryIds.includes(searchAreaCategory.id)) {
      return;
    }
    if (searchAreaCategory.checked && (!this.newFilters.searchAreaCategoryIds || this.newFilters.searchAreaCategoryIds.includes(searchAreaCategory.id))) {
      return;
    }
    this.searchAreaCategoryUpdated();
  }
  /**
   * Checkbox for all courses has been updated.
   */
  allCoursesUpdated() {
    if (this.allCourses === null) {
      return;
    }
    const checked = this.allCourses;
    this.courses.forEach(course => {
      if (course.checked === checked) {
        return;
      }
      course.checked = checked;
    });
  }
  /**
   * Checkbox for one course has been updated.
   *
   * @param course Filter status.
   */
  onCourseInputChanged(course) {
    if (!course.checked && this.newFilters.courseIds && !this.newFilters.courseIds.includes(course.id)) {
      return;
    }
    if (course.checked && (!this.newFilters.courseIds || this.newFilters.courseIds.includes(course.id))) {
      return;
    }
    this.courseUpdated();
  }
  /**
   * Refresh filters.
   *
   * @param refresher Refresher.
   */
  refreshFilters(refresher) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(Promise.all([_features_search_services_global_search__WEBPACK_IMPORTED_MODULE_2__.CoreSearchGlobalSearch.invalidateSearchAreas(), _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_1__.CoreCourses.invalidateUserCourses()]));
      yield _this2.updateSearchAreaCategories();
      yield _this2.updateCourses();
      refresher?.complete();
    })();
  }
  /**
   * Update search area categories.
   */
  updateSearchAreaCategories() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const searchAreas = yield _features_search_services_global_search__WEBPACK_IMPORTED_MODULE_2__.CoreSearchGlobalSearch.getSearchAreas();
      const searchAreaCategoryIds = new Set();
      _this3.searchAreaCategories = [];
      for (const searchArea of searchAreas) {
        if (searchAreaCategoryIds.has(searchArea.category.id)) {
          continue;
        }
        searchAreaCategoryIds.add(searchArea.category.id);
        _this3.searchAreaCategories.push({
          ...searchArea.category,
          checked: _this3.filters?.searchAreaCategoryIds?.includes(searchArea.category.id) ?? true
        });
      }
      _this3.allSearchAreaCategories = _this3.getGroupFilterStatus(_this3.searchAreaCategories);
    })();
  }
  /**
   * Update courses.
   */
  updateCourses() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const courses = yield _features_courses_services_courses__WEBPACK_IMPORTED_MODULE_1__.CoreCourses.getUserCourses();
      _this4.courses = courses.sort((a, b) => (a.shortname?.toLowerCase() ?? '').localeCompare(b.shortname?.toLowerCase() ?? '')).map(course => ({
        ...course,
        checked: _this4.filters?.courseIds?.includes(course.id) ?? true
      }));
      _this4.allCourses = _this4.getGroupFilterStatus(_this4.courses);
    })();
  }
  /**
   * Checkbox for one search area category has been updated.
   */
  searchAreaCategoryUpdated() {
    const filterStatus = this.getGroupFilterStatus(this.searchAreaCategories);
    if (filterStatus !== this.allSearchAreaCategories) {
      this.allSearchAreaCategories = filterStatus;
    }
    this.emitFiltersUpdated();
  }
  /**
   * Course filter status has been updated.
   */
  courseUpdated() {
    const filterStatus = this.getGroupFilterStatus(this.courses);
    if (filterStatus !== this.allCourses) {
      this.allCourses = filterStatus;
    }
    this.emitFiltersUpdated();
  }
  /**
   * Get the status for a filter representing a group of filters.
   *
   * @param filters Filters in the group.
   * @returns Group filter status. This will be true if all filters are checked, false if all filters are unchecked,
   *          or null if filters have mixed states.
   */
  getGroupFilterStatus(filters) {
    if (filters.length === 0) {
      return null;
    }
    const firstChecked = filters[0].checked;
    for (const filter of filters) {
      if (filter.checked === firstChecked) {
        continue;
      }
      return null;
    }
    return firstChecked;
  }
  /**
   * Emit filters updated event.
   */
  emitFiltersUpdated() {
    this.newFilters = {};
    if (!this.allSearchAreaCategories) {
      this.newFilters.searchAreaCategoryIds = this.searchAreaCategories.filter(({
        checked
      }) => checked).map(({
        id
      }) => id);
    }
    if (!this.allCourses) {
      this.newFilters.courseIds = this.courses.filter(({
        checked
      }) => checked).map(({
        id
      }) => id);
    }
    _static_events__WEBPACK_IMPORTED_MODULE_3__.CoreEvents.trigger(_features_search_services_global_search__WEBPACK_IMPORTED_MODULE_2__.CORE_SEARCH_GLOBAL_SEARCH_FILTERS_UPDATED, this.newFilters);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSearchGlobalSearchFiltersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSearchGlobalSearchFiltersComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: CoreSearchGlobalSearchFiltersComponent,
    selectors: [["core-search-global-search-filters"]],
    inputs: {
      hideCourses: [2, "hideCourses", "hideCourses", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean],
      filters: "filters"
    },
    decls: 17,
    vars: 13,
    consts: [["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-xmark", "slot", "icon-only", "aria-hidden", "true"], [3, "fullscreen"], ["slot", "fixed", 3, "ionRefresh"], [3, "pullingText"], [1, "ion-text-wrap", "heading"], [1, "item-heading"], [1, "ion-text-wrap"], ["labelPlacement", "start", 3, "ngModelChange", "ionChange", "ngModel", "indeterminate"], ["class", "ion-text-wrap", 4, "ngFor", "ngForOf"], ["labelPlacement", "start", 3, "ngModelChange", "ionChange", "ngModel"], [3, "text"]],
    template: function CoreSearchGlobalSearchFiltersComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "ion-buttons", 0)(7, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreSearchGlobalSearchFiltersComponent_Template_ion_button_click_7_listener() {
          return ctx.close();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](9, "ion-icon", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "ion-content", 3)(11, "ion-refresher", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ionRefresh", function CoreSearchGlobalSearchFiltersComponent_Template_ion_refresher_ionRefresh_11_listener($event) {
          return ctx.refreshFilters($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](12, "ion-refresher-content", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](15, CoreSearchGlobalSearchFiltersComponent_Conditional_15_Template, 11, 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](16, CoreSearchGlobalSearchFiltersComponent_Conditional_16_Template, 11, 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](5, 7, "core.search.filterheader"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](8, 9, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("fullscreen", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](13, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.searchAreaCategories.length > 0 ? 15 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](!ctx.hideCourses && ctx.courses.length > 0 ? 16 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.BooleanValueAccessor, _components_spacer_spacer__WEBPACK_IMPORTED_MODULE_13__.CoreSpacerComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__.CoreFaIconDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_15__.CoreFormatTextDirective, _directives_content__WEBPACK_IMPORTED_MODULE_16__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_17__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  --heading-text-color: var(--gray-700);\n}\n[_nghost-%COMP%]   ion-item.heading[_ngcontent-%COMP%] {\n  color: var(--heading-text-color);\n}\n[_nghost-%COMP%]   ion-item.heading[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  margin-bottom: 0;\n}\n\n:root.dark[_nghost-%COMP%], :root.dark   [_nghost-%COMP%] {\n  --heading-text-color: var(--gray-400);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NlYXJjaC9jb21wb25lbnRzL2dsb2JhbC1zZWFyY2gtZmlsdGVycy9nbG9iYWwtc2VhcmNoLWZpbHRlcnMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHFDQUFBO0FBQ0o7QUFDSTtFQUNJLGdDQUFBO0FBQ1I7QUFDUTtFQUNJLGdCQUFBO0FBQ1o7O0FBS0E7RUFDSSxxQ0FBQTtBQUZKIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAgIC0taGVhZGluZy10ZXh0LWNvbG9yOiB2YXIoLS1ncmF5LTcwMCk7XG5cbiAgICBpb24taXRlbS5oZWFkaW5nIHtcbiAgICAgICAgY29sb3I6IHZhcigtLWhlYWRpbmctdGV4dC1jb2xvcik7XG5cbiAgICAgICAgaW9uLWxhYmVsIHtcbiAgICAgICAgICAgIG1hcmdpbi1ib3R0b206IDA7XG4gICAgICAgIH1cblxuICAgIH1cbn1cblxuOmhvc3QtY29udGV4dCg6cm9vdC5kYXJrKSB7XG4gICAgLS1oZWFkaW5nLXRleHQtY29sb3I6IHZhcigtLWdyYXktNDAwKTtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_search_components_global-search-filters_global-search-filters_component_ts.js.map