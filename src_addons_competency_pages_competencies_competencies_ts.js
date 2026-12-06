"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_competency_pages_competencies_competencies_ts"],{

/***/ 1140
/*!******************************************************************!*\
  !*** ./src/addons/competency/pages/competencies/competencies.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCompetencyCompetenciesPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../core/components/split-view/split-view */ 29492);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/competency/classes/competency-plan-competencies-source */ 71852);
/* harmony import */ var _addons_competency_classes_competency_course_competencies_source__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @addons/competency/classes/competency-course-competencies-source */ 74094);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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






















function AddonCompetencyCompetenciesPage_ion_item_15_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-badge", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("color", competency_r2.usercompetency.proficiency ? "success" : "danger");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", competency_r2.usercompetency.gradename, " ");
  }
}
function AddonCompetencyCompetenciesPage_ion_item_15_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-badge", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("color", competency_r2.usercompetencycourse.proficiency ? "success" : "danger");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", competency_r2.usercompetencycourse.gradename, " ");
  }
}
function AddonCompetencyCompetenciesPage_ion_item_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("click", function AddonCompetencyCompetenciesPage_ion_item_15_Template_ion_item_click_0_listener() {
      const competency_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_15__["ɵɵresetView"](ctx_r2.competencies.select(competency_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](1, "ion-label")(2, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](3, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](4, "em");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](6, AddonCompetencyCompetenciesPage_ion_item_15_Conditional_6_Template, 2, 2, "ion-badge", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](7, AddonCompetencyCompetenciesPage_ion_item_15_Conditional_7_Template, 2, 2, "ion-badge", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r2 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵattribute"]("aria-label", competency_r2.competency.shortname)("aria-current", ctx_r2.competencies.getItemAriaCurrent(competency_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("text", competency_r2.competency.shortname)("contextLevel", ctx_r2.contextLevel)("contextInstanceId", ctx_r2.contextInstanceId);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](competency_r2.competency.idnumber);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](competency_r2.usercompetency ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](competency_r2.usercompetencycourse ? 7 : -1);
  }
}
/**
 * Page that displays the list of competencies of a learning plan.
 */
class AddonCompetencyCompetenciesPage {
  constructor() {
    this.splitView = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_components_split_view_split_view__WEBPACK_IMPORTED_MODULE_2__.CoreSplitViewComponent);
    this.title = '';
    const planId = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteNumberParam('planId');
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_12__.CoreTime.once(() => this.performLogView());
    if (!planId) {
      const courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      const userId = _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.getRouteNumberParam('userId');
      const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_9__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_addons_competency_classes_competency_course_competencies_source__WEBPACK_IMPORTED_MODULE_7__.AddonCompetencyCourseCompetenciesSource, [courseId, userId]);
      this.competencies = new _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_8__.CoreListItemsManager(source, AddonCompetencyCompetenciesPage);
      return;
    }
    const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_9__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_6__.AddonCompetencyPlanCompetenciesSource, [planId]);
    this.competencies = new _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_8__.CoreListItemsManager(source, AddonCompetencyCompetenciesPage);
  }
  /**
   * @inheritdoc
   */
  ngAfterViewInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.fetchCompetencies();
      _this.competencies.start(_this.splitView());
    })();
  }
  /**
   * Fetches the competencies and updates the view.
   *
   * @returns Promise resolved when done.
   */
  fetchCompetencies() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const source = _this2.competencies.getSource();
        yield _this2.competencies.load();
        if (source instanceof _addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_6__.AddonCompetencyPlanCompetenciesSource) {
          if (!source.plan || source.plan && source.plan.competencycount <= 0) {
            throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant('addon.competency.errornocompetenciesfound'));
          }
          _this2.title = source.plan.plan.name;
          _this2.contextLevel = "user" /* ContextLevel.USER */;
          _this2.contextInstanceId = source.user?.id || source.plan.plan.userid;
        } else {
          _this2.title = _singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant('addon.competency.coursecompetencies');
          _this2.contextLevel = "course" /* ContextLevel.COURSE */;
          _this2.contextInstanceId = source.courseId;
        }
        _this2.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error, {
          default: 'Error getting competencies data.'
        });
      }
    })();
  }
  /**
   * Refreshes the competencies.
   *
   * @param refresher Refresher.
   */
  refreshCompetencies(refresher) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.competencies.getSource().invalidateCache();
      _this3.competencies.getSource().setDirty(true);
      _this3.fetchCompetencies().finally(() => {
        refresher?.complete();
      });
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.competencies.destroy();
  }
  /**
   * Log view.
   */
  performLogView() {
    const source = this.competencies.getSource();
    if (source instanceof _addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_6__.AddonCompetencyPlanCompetenciesSource) {
      _services_analytics__WEBPACK_IMPORTED_MODULE_10__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_10__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'tool_lp_data_for_plan_page',
        name: this.title,
        data: {
          category: 'competency',
          planid: source.planId
        },
        url: `/admin/tool/lp/plan.php?id=${source.planId}`
      });
      return;
    }
    if (source.userId && source.userId !== _services_sites__WEBPACK_IMPORTED_MODULE_11__.CoreSites.getCurrentSiteUserId()) {
      // Only log event when viewing own competencies. In LMS viewing students competencies uses a different view.
      return;
    }
    _services_analytics__WEBPACK_IMPORTED_MODULE_10__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_10__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
      ws: 'tool_lp_data_for_course_competencies_page',
      name: this.title,
      data: {
        category: 'competency',
        courseid: source.courseId
      },
      url: `/admin/tool/lp/coursecompetencies.php?courseid=${source.courseId}`
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCompetencyCompetenciesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCompetencyCompetenciesPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineComponent"]({
    type: AddonCompetencyCompetenciesPage,
    selectors: [["page-addon-competency-competencies"]],
    viewQuery: function AddonCompetencyCompetenciesPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵviewQuerySignal"](ctx.splitView, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_2__.CoreSplitViewComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵqueryAdvance"]();
      }
    },
    decls: 16,
    vars: 13,
    consts: [["slot", "start"], [3, "text"], [3, "text", "contextLevel", "contextInstanceId"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], ["class", "ion-text-wrap", "button", "", 3, "detail", "click", 4, "ngFor", "ngForOf"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], [1, "item-heading"], ["slot", "end", 3, "color"]],
    template: function AddonCompetencyCompetenciesPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](7, "core-format-text", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](8, "ion-content")(9, "core-split-view")(10, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("ionRefresh", function AddonCompetencyCompetenciesPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          return ctx.refreshCompetencies($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](11, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](13, "core-loading", 5)(14, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtemplate"](15, AddonCompetencyCompetenciesPage_ion_item_15_Template, 8, 9, "ion-item", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("text", ctx.title)("contextLevel", ctx.contextLevel)("contextInstanceId", ctx.contextInstanceId);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", !ctx.competencies.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](12, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("hideUntil", ctx.competencies.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("ngForOf", ctx.competencies.items);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_14__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_17__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_18__.IonBackButton, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__.CoreLoadingComponent, _components_split_view_split_view__WEBPACK_IMPORTED_MODULE_2__.CoreSplitViewComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_20__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_21__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_competency_pages_competencies_competencies_ts.js.map