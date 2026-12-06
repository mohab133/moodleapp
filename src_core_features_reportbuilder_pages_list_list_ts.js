"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_reportbuilder_pages_list_list_ts"],{

/***/ 18478
/*!************************************************************!*\
  !*** ./src/core/features/reportbuilder/pages/list/list.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreReportBuilderListPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _features_reportbuilder_services_reportbuilder__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/reportbuilder/services/reportbuilder */ 42176);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../components/infinite-loading/infinite-loading */ 66198);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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

















const _forTrack0 = ($index, $item) => $item.id;
function CoreReportBuilderListPage_Conditional_15_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreReportBuilderListPage_Conditional_15_For_2_Template_ion_item_click_0_listener() {
      const report_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r3).$implicit;
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r4.openReport(report_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "core-format-text", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const report_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("detail", true)("button", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("clean", true)("text", report_r4.name)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](report_r4.sourcename);
  }
}
function CoreReportBuilderListPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterCreate"](1, CoreReportBuilderListPage_Conditional_15_For_2_Template, 6, 6, "ion-item", 6, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "core-infinite-loading", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("action", function CoreReportBuilderListPage_Conditional_15_Template_core_infinite_loading_action_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r4.fetchMoreReports($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    const items_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵreadContextLet"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeater"](items_r6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("enabled", ctx_r4.loaded() && ctx_r4.hasMoreItems())("error", ctx_r4.loadMoreError());
  }
}
function CoreReportBuilderListPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "core-empty-box", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "core.course.nocontentavailable"));
  }
}
class CoreReportBuilderListPage {
  constructor() {
    this.reports = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)([], ...(ngDevMode ? [{
      debugName: "reports"
    }] : []));
    this.loaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "loaded"
    }] : []));
    this.loadMoreError = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(false, ...(ngDevMode ? [{
      debugName: "loadMoreError"
    }] : []));
    this.hasMoreItems = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(true, ...(ngDevMode ? [{
      debugName: "hasMoreItems"
    }] : []));
    this.page = 0;
    this.perPage = _features_reportbuilder_services_reportbuilder__WEBPACK_IMPORTED_MODULE_2__.REPORTS_LIST_LIMIT;
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_6__.CoreTime.once(() => this.performLogView());
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this.fetchReports();
        _this.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__.CoreAlerts.showError(error, {
          default: 'Error loading reports'
        });
        _this.hasMoreItems.set(false);
        _this.reports.set([]);
      }
    })();
  }
  /**
   * Update reports list or loads it.
   *
   * @param reload is reoading or not.
   */
  fetchReports() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (reload = false) {
      if (reload) {
        _this2.loaded.set(false);
        _this2.page = 0;
        _this2.hasMoreItems.set(true);
        _this2.loadMoreError.set(false);
      }
      try {
        const pageToLoad = reload ? 0 : Math.ceil(_this2.reports().length / _this2.perPage);
        const reports = yield _features_reportbuilder_services_reportbuilder__WEBPACK_IMPORTED_MODULE_2__.CoreReportBuilder.getReports(pageToLoad, _this2.perPage);
        if (!reload) {
          reports.unshift(..._this2.reports());
        }
        _this2.page += 1;
        reports.sort((a, b) => a.timemodified < b.timemodified ? 1 : -1);
        _this2.reports.set(reports);
        _this2.hasMoreItems.set(reports.length >= _this2.perPage * _this2.page);
      } finally {
        _this2.loaded.set(true);
      }
    }).apply(this, arguments);
  }
  /**
   * Load a new batch of Reports.
   *
   * @param complete Completion callback.
   */
  fetchMoreReports(complete) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this3.fetchReports();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__.CoreAlerts.showError(error, {
          default: 'Error loading more reports'
        });
        _this3.loadMoreError.set(true);
      }
      complete();
    })();
  }
  /**
   * Open a report.
   *
   * @param report Report to open.
   */
  openReport(report) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.navigate(`${report.id}`);
    })();
  }
  /**
   * Refresh reports list.
   *
   * @param ionRefresher ionRefresher.
   */
  refreshReports(ionRefresher) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__.CorePromiseUtils.ignoreErrors(_features_reportbuilder_services_reportbuilder__WEBPACK_IMPORTED_MODULE_2__.CoreReportBuilder.invalidateReportsList());
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_4__.CorePromiseUtils.ignoreErrors(_this4.fetchReports(true));
      yield ionRefresher?.complete();
    })();
  }
  /**
   * Log view.
   */
  performLogView() {
    _services_analytics__WEBPACK_IMPORTED_MODULE_3__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_3__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
      ws: 'core_reportbuilder_list_reports',
      name: _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.reportbuilder.reports'),
      data: {
        category: 'reportbuilder'
      },
      url: '/reportbuilder/index.php'
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreReportBuilderListPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreReportBuilderListPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: CoreReportBuilderListPage,
    selectors: [["core-report-builder-list"]],
    decls: 17,
    vars: 14,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], ["icon", "fas-rectangle-list", 3, "message"], [1, "ion-text-wrap", 3, "detail", "button"], [3, "action", "enabled", "error"], [1, "ion-text-wrap", 3, "click", "detail", "button"], [1, "item-heading"], [3, "clean", "text", "filter"]],
    template: function CoreReportBuilderListPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "ion-content")(10, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ionRefresh", function CoreReportBuilderListPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx.refreshReports($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](11, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](13, "core-loading", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdeclareLet"](14);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](15, CoreReportBuilderListPage_Conditional_15_Template, 4, 2)(16, CoreReportBuilderListPage_Conditional_16_Template, 2, 3, "core-empty-box", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](8, 9, "core.reportbuilder.reports"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", !ctx.loaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](12, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("hideUntil", ctx.loaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        const items_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstoreLet"](ctx.reports());
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"]((items_r7 == null ? null : items_r7.length) ? 15 : 16);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_12__.CoreEmptyBoxComponent, _components_infinite_loading_infinite_loading__WEBPACK_IMPORTED_MODULE_13__.CoreInfiniteLoadingComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_14__.CoreLoadingComponent, _directives_format_text__WEBPACK_IMPORTED_MODULE_15__.CoreFormatTextDirective, _directives_content__WEBPACK_IMPORTED_MODULE_16__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__.TranslatePipe],
    encapsulation: 2,
    changeDetection: 0
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_reportbuilder_pages_list_list_ts.js.map