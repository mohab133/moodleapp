"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_grades_pages_courses_courses_ts"],{

/***/ 73407
/*!***********************************************************!*\
  !*** ./src/core/features/grades/pages/courses/courses.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreGradesCoursesPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../components/split-view/split-view */ 29492);
/* harmony import */ var _features_grades_classes_grades_courses_source__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/grades/classes/grades-courses-source */ 99891);
/* harmony import */ var _features_grades_services_grades__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/grades/services/grades */ 27338);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_page_title__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../directives/page-title */ 49111);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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





















const _forTrack0 = ($index, $item) => $item.courseid;
function CoreGradesCoursesPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-empty-box", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.grades.nogradesreturned"));
  }
}
function CoreGradesCoursesPage_Conditional_16_For_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "core.gradenoun"), " ");
  }
}
function CoreGradesCoursesPage_Conditional_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function CoreGradesCoursesPage_Conditional_16_For_2_Template_ion_item_click_0_listener() {
      const course_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r2.courses.select(course_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "core-format-text", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "ion-badge", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](5, CoreGradesCoursesPage_Conditional_16_For_2_Conditional_5_Template, 3, 3, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const course_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵattribute"]("aria-label", course_r2.courseFullName)("aria-current", ctx_r2.courses.getItemAriaCurrent(course_r2))("data-course-id", course_r2.courseid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", course_r2.courseFullName)("contextInstanceId", course_r2.courseid);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](course_r2.grade && course_r2.grade !== "-" ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", course_r2.grade, " ");
  }
}
function CoreGradesCoursesPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeaterCreate"](1, CoreGradesCoursesPage_Conditional_16_For_2_Template, 7, 8, "ion-item", 7, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeater"](ctx_r2.courses.items);
  }
}
/**
 * Page that displays courses grades (main menu option).
 */
class CoreGradesCoursesPage {
  constructor() {
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent);
    const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_features_grades_classes_grades_courses_source__WEBPACK_IMPORTED_MODULE_5__.CoreGradesCoursesSource, []);
    this.courses = new CoreGradesCoursesManager(source, CoreGradesCoursesPage);
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.fetchInitialCourses();
      _this.courses.start(_this.splitView());
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.courses.destroy();
  }
  /**
   * Refresh courses.
   *
   * @param refresher Refresher.
   */
  refreshCourses(refresher) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__.CorePromiseUtils.ignoreErrors(_features_grades_services_grades__WEBPACK_IMPORTED_MODULE_6__.CoreGrades.invalidateCoursesGradesData());
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_9__.CorePromiseUtils.ignoreErrors(_this2.courses.reload());
      refresher?.complete();
    })();
  }
  /**
   * Obtain the initial list of courses.
   */
  fetchInitialCourses() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this3.courses.load();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(error, {
          default: 'Error loading courses'
        });
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreGradesCoursesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreGradesCoursesPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: CoreGradesCoursesPage,
    selectors: [["page-core-grades-courses"]],
    viewQuery: function CoreGradesCoursesPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵqueryAdvance"]();
      }
    },
    decls: 17,
    vars: 13,
    consts: [["slot", "start"], [3, "text"], ["core-page-title", ""], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "column", "placeholderHeight", "48px", 3, "hideUntil"], ["icon", "fas-chart-bar", 3, "message"], ["button", "", 1, "ion-text-wrap", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], [1, "item-heading"], ["contextLevel", "course", 3, "text", "contextInstanceId"], ["slot", "end", "color", "light"], [1, "sr-only"]],
    template: function CoreGradesCoursesPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "ion-title")(6, "h1", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "ion-content")(10, "core-split-view")(11, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ionRefresh", function CoreGradesCoursesPage_Template_ion_refresher_ionRefresh_11_listener($event) {
          return ctx.refreshCourses($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](12, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](14, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](15, CoreGradesCoursesPage_Conditional_15_Template, 2, 3, "core-empty-box", 6)(16, CoreGradesCoursesPage_Conditional_16_Template, 3, 0, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](8, 9, "core.grades.grades"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", !ctx.courses.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](13, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", ctx.courses.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.courses.empty ? 15 : 16);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_16__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_17__.CoreLoadingComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_4__.CoreSplitViewComponent, _directives_format_text__WEBPACK_IMPORTED_MODULE_18__.CoreFormatTextDirective, _directives_content__WEBPACK_IMPORTED_MODULE_19__.CoreContentDirective, _directives_page_title__WEBPACK_IMPORTED_MODULE_20__.CorePageTitleDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  --background: #f7faf9;\n}\n\nion-list[_ngcontent-%COMP%] {\n  width: min(100% - 32px, 720px);\n  margin: 18px auto;\n  padding: 8px;\n  border: 1px solid #e5ecea;\n  border-radius: 22px;\n  background: #ffffff;\n  box-shadow: 0 6px 20px rgba(24, 49, 47, 0.05);\n}\n\nion-item[_ngcontent-%COMP%] {\n  --background: #ffffff;\n  --border-color: #edf2f1;\n  --min-height: 64px;\n  --padding-start: 14px;\n  --inner-padding-end: 10px;\n}\nion-item[_ngcontent-%COMP%]::part(native) {\n  border-radius: 15px;\n}\nion-item[_ngcontent-%COMP%]   .item-heading[_ngcontent-%COMP%] {\n  color: #18312f;\n  font-size: 14px;\n  font-weight: 700;\n}\nion-item[_ngcontent-%COMP%]   ion-badge[_ngcontent-%COMP%] {\n  --background: #e3f3ef;\n  --color: #087f6a;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 800;\n  padding: 7px 9px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2dyYWRlcy9wYWdlcy9jb3Vyc2VzL2NvdXJzZXMuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHFCQUFBO0FBQ0o7O0FBRUE7RUFDSSw4QkFBQTtFQUNBLGlCQUFBO0VBQ0EsWUFBQTtFQUNBLHlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxtQkFBQTtFQUNBLDZDQUFBO0FBQ0o7O0FBRUE7RUFDSSxxQkFBQTtFQUNBLHVCQUFBO0VBQ0Esa0JBQUE7RUFDQSxxQkFBQTtFQUNBLHlCQUFBO0FBQ0o7QUFDSTtFQUNJLG1CQUFBO0FBQ1I7QUFFSTtFQUNJLGNBQUE7RUFDQSxlQUFBO0VBQ0EsZ0JBQUE7QUFBUjtBQUdJO0VBQ0kscUJBQUE7RUFDQSxnQkFBQTtFQUNBLG1CQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsZ0JBQUE7QUFEUiIsInNvdXJjZXNDb250ZW50IjpbImlvbi1jb250ZW50IHtcbiAgICAtLWJhY2tncm91bmQ6ICNmN2ZhZjk7XG59XG5cbmlvbi1saXN0IHtcbiAgICB3aWR0aDogbWluKDEwMCUgLSAzMnB4LCA3MjBweCk7XG4gICAgbWFyZ2luOiAxOHB4IGF1dG87XG4gICAgcGFkZGluZzogOHB4O1xuICAgIGJvcmRlcjogMXB4IHNvbGlkICNlNWVjZWE7XG4gICAgYm9yZGVyLXJhZGl1czogMjJweDtcbiAgICBiYWNrZ3JvdW5kOiAjZmZmZmZmO1xuICAgIGJveC1zaGFkb3c6IDAgNnB4IDIwcHggcmdiYSgyNCwgNDksIDQ3LCAwLjA1KTtcbn1cblxuaW9uLWl0ZW0ge1xuICAgIC0tYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgICAtLWJvcmRlci1jb2xvcjogI2VkZjJmMTtcbiAgICAtLW1pbi1oZWlnaHQ6IDY0cHg7XG4gICAgLS1wYWRkaW5nLXN0YXJ0OiAxNHB4O1xuICAgIC0taW5uZXItcGFkZGluZy1lbmQ6IDEwcHg7XG5cbiAgICAmOjpwYXJ0KG5hdGl2ZSkge1xuICAgICAgICBib3JkZXItcmFkaXVzOiAxNXB4O1xuICAgIH1cblxuICAgIC5pdGVtLWhlYWRpbmcge1xuICAgICAgICBjb2xvcjogIzE4MzEyZjtcbiAgICAgICAgZm9udC1zaXplOiAxNHB4O1xuICAgICAgICBmb250LXdlaWdodDogNzAwO1xuICAgIH1cblxuICAgIGlvbi1iYWRnZSB7XG4gICAgICAgIC0tYmFja2dyb3VuZDogI2UzZjNlZjtcbiAgICAgICAgLS1jb2xvcjogIzA4N2Y2YTtcbiAgICAgICAgYm9yZGVyLXJhZGl1czogMTBweDtcbiAgICAgICAgZm9udC1zaXplOiAxMnB4O1xuICAgICAgICBmb250LXdlaWdodDogODAwO1xuICAgICAgICBwYWRkaW5nOiA3cHggOXB4O1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
/**
 * Helper class to manage courses.
 */
_staticBlock();
class CoreGradesCoursesManager extends _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreListItemsManager {
  /**
   * @inheritdoc
   */
  logActivity() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _features_grades_services_grades__WEBPACK_IMPORTED_MODULE_6__.CoreGrades.logCoursesGradesView();
      _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'gradereport_overview_view_grade_report',
        name: _singletons__WEBPACK_IMPORTED_MODULE_10__.Translate.instant('core.grades.grades'),
        data: {
          courseId: _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteHomeId(),
          category: 'grades'
        },
        url: '/grade/report/overview/index.php'
      });
    })();
  }
}

/***/ }

}]);
//# sourceMappingURL=src_core_features_grades_pages_courses_courses_ts.js.map