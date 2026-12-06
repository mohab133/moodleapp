"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_competency_pages_competencysummary_competencysummary_ts"],{

/***/ 7980
/*!****************************************************************************!*\
  !*** ./src/addons/competency/pages/competencysummary/competencysummary.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCompetencyCompetencySummaryPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/competency/services/competency */ 41140);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _addons_competency_constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @addons/competency/constants */ 49697);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;















function AddonCompetencyCompetencySummaryPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", ctx_r0.competency.competency.shortname)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r0.competency.competency.idnumber);
  }
}
function AddonCompetencyCompetencySummaryPage_Conditional_12_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", ctx_r0.competency.competency.description)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
  }
}
function AddonCompetencyCompetencySummaryPage_Conditional_12_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1, " \u00A0/\u00A0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "button", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function AddonCompetencyCompetencySummaryPage_Conditional_12_ng_container_9_Template_button_click_2_listener() {
      const ancestor_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r0.openCompetencySummary(ancestor_r3.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ancestor_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", ancestor_r3.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
  }
}
function AddonCompetencyCompetencySummaryPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](1, AddonCompetencyCompetencySummaryPage_Conditional_12_Conditional_1_Template, 3, 3, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "ion-item", 7)(3, "ion-label")(4, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](8, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](9, AddonCompetencyCompetencySummaryPage_Conditional_12_ng_container_9_Template, 4, 3, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r0.competency.competency.description ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](6, 6, "addon.competency.path"));
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", ctx_r0.competency.comppath.framework.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngForOf", ctx_r0.competency.comppath.ancestors);
  }
}
/**
 * Page that displays the competency summary.
 */
class AddonCompetencyCompetencySummaryPage {
  constructor() {
    var _this = this;
    this.competencyLoaded = false;
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_5__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.competency) {
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__.CorePromiseUtils.ignoreErrors(_addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_1__.AddonCompetency.logCompetencyView(_this.competencyId, _this.competency.competency.shortname));
      _services_analytics__WEBPACK_IMPORTED_MODULE_6__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_6__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_competency_competency_viewed',
        name: _this.competency.competency.shortname,
        data: {
          competencyId: _this.competencyId,
          category: 'competency'
        },
        url: `/admin/tool/lp/user_competency.php?id=${_this.competencyId}`
      });
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this2.competencyId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRequiredRouteNumberParam('competencyId');
        _this2.contextLevel = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('contextLevel');
        _this2.contextInstanceId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteNumberParam('contextInstanceId');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.back();
        return;
      }
      try {
        yield _this2.fetchCompetency();
      } finally {
        _this2.competencyLoaded = true;
      }
    })();
  }
  /**
   * Fetches the competency summary and updates the view.
   *
   * @returns Promise resolved when done.
   */
  fetchCompetency() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const result = yield _addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_1__.AddonCompetency.getCompetencySummary(_this3.competencyId);
        if (!_this3.contextLevel || _this3.contextInstanceId === undefined) {
          // Context not specified, use user context.
          _this3.contextLevel = "user" /* ContextLevel.USER */;
          _this3.contextInstanceId = result.usercompetency?.userid;
        }
        _this3.competency = result.competency;
        _this3.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__.CoreAlerts.showError(error, {
          default: 'Error getting competency summary data.'
        });
      }
    })();
  }
  /**
   * Refreshes the competency summary.
   *
   * @param refresher Refresher.
   */
  refreshCompetency(refresher) {
    _addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_1__.AddonCompetency.invalidateCompetencySummary(this.competencyId).finally(() => {
      this.fetchCompetency().finally(() => {
        refresher?.complete();
      });
    });
  }
  /**
   * Opens the summary of a competency.
   *
   * @param competencyId Competency Id.
   */
  openCompetencySummary(competencyId) {
    _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.navigate(`../../${competencyId}/${_addons_competency_constants__WEBPACK_IMPORTED_MODULE_4__.ADDON_COMPETENCY_SUMMARY_PAGE}`, {
      params: {
        contextLevel: this.contextLevel,
        contextInstanceId: this.contextInstanceId
      }
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCompetencyCompetencySummaryPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCompetencyCompetencySummaryPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: AddonCompetencyCompetencySummaryPage,
    selectors: [["page-addon-competency-competency-summary"]],
    decls: 13,
    vars: 11,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [3, "text", "contextLevel", "contextInstanceId"], [1, "ion-text-wrap"], [1, "item-heading"], [4, "ngFor", "ngForOf"], [1, "as-link", 3, "click"]],
    template: function AddonCompetencyCompetencySummaryPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](6, AddonCompetencyCompetencySummaryPage_Conditional_6_Template, 4, 4, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "ion-content", 2)(8, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ionRefresh", function AddonCompetencyCompetencySummaryPage_Template_ion_refresher_ionRefresh_8_listener($event) {
          return ctx.refreshCompetency($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](9, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](10, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](12, AddonCompetencyCompetencySummaryPage_Conditional_12_Template, 10, 8, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.competency ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", !ctx.competencyLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](10, 9, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("hideUntil", ctx.competencyLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.competency ? 12 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonBackButton, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_13__.CoreLoadingComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_14__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_15__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_competency_pages_competencysummary_competencysummary_ts.js.map