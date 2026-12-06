"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_competency_pages_plan_plan_ts"],{

/***/ 52900
/*!**************************************************!*\
  !*** ./src/addons/competency/pages/plan/plan.ts ***!
  \**************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCompetencyPlanPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/items-management/swipe-navigation-items-manager */ 52266);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _addons_competency_classes_competency_plans_source__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @addons/competency/classes/competency-plans-source */ 19193);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @addons/competency/classes/competency-plan-competencies-source */ 71852);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../core/components/progress-bar/progress-bar */ 49234);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../core/directives/swipe-navigation */ 28988);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../core/pipes/format-date */ 59528);

var _staticBlock;





















const _c0 = (a0, a1) => ({
  x: a0,
  y: a1
});
const _c1 = a0 => ({
  $a: a0
});
function AddonCompetencyPlanPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](1, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("text", ctx_r0.plan.plan.name)("contextInstanceId", ctx_r0.plan.plan.userid);
  }
}
function AddonCompetencyPlanPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 7)(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "core-user-avatar", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("user", ctx_r0.user);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](ctx_r0.user.fullname);
  }
}
function AddonCompetencyPlanPage_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("text", ctx_r0.plan.plan.description)("contextInstanceId", ctx_r0.plan.plan.userid);
  }
}
function AddonCompetencyPlanPage_Conditional_13_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](7, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 2, "addon.competency.duedate"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](7, 4, ctx_r0.plan.plan.duedate * 1000));
  }
}
function AddonCompetencyPlanPage_Conditional_13_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](6, "core-format-text", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 3, "addon.competency.template"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("text", ctx_r0.plan.plan.template.shortname)("contextInstanceId", 0);
  }
}
function AddonCompetencyPlanPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-card")(1, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](2, AddonCompetencyPlanPage_Conditional_13_Conditional_2_Template, 4, 2, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "ion-item", 7)(4, "ion-label")(5, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](8, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](10, AddonCompetencyPlanPage_Conditional_13_Conditional_10_Template, 8, 6, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](11, AddonCompetencyPlanPage_Conditional_13_Conditional_11_Template, 7, 5, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](12, "ion-item", 7)(13, "ion-label", 10)(14, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](16, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](17, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](19, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](20, "core-progress-bar", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx_r0.plan.plan.description ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](7, 13, "addon.competency.status"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](ctx_r0.plan.plan.statusname);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx_r0.plan.plan.duedate > 0 ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx_r0.plan.plan.template ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinterpolate1"]("addon-competency-plan-", ctx_r0.plan.plan.id, "-progress"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](16, 15, "addon.competency.progress"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind2"](19, 17, "addon.competency.xcompetenciesproficientoutofy", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction1"](23, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpureFunction2"](20, _c0, ctx_r0.plan.proficientcompetencycount, ctx_r0.plan.competencycount))), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ariaDescribedBy", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinterpolate1"]("addon-competency-plan-", ctx_r0.plan.plan.id, "-progress"))("progress", ctx_r0.plan.proficientcompetencypercentage)("text", ctx_r0.plan.proficientcompetencypercentageformatted);
  }
}
function AddonCompetencyPlanPage_Conditional_14_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 1, "addon.competency.nocompetencies"));
  }
}
function AddonCompetencyPlanPage_Conditional_14_ion_item_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-badge", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("color", competency_r3.usercompetencyplan.proficiency ? "success" : "danger");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", competency_r3.usercompetencyplan.gradename, " ");
  }
}
function AddonCompetencyPlanPage_Conditional_14_ion_item_7_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-badge", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("color", competency_r3.usercompetency.proficiency ? "success" : "danger");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate1"](" ", competency_r3.usercompetency.gradename, " ");
  }
}
function AddonCompetencyPlanPage_Conditional_14_ion_item_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-item", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function AddonCompetencyPlanPage_Conditional_14_ion_item_7_Template_ion_item_click_0_listener() {
      const competency_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r0.competencies.select(competency_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](4, "em");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](6, AddonCompetencyPlanPage_Conditional_14_ion_item_7_Conditional_6_Template, 2, 2, "ion-badge", 15)(7, AddonCompetencyPlanPage_Conditional_14_ion_item_7_Conditional_7_Template, 2, 2, "ion-badge", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵattribute"]("aria-label", competency_r3.competency.shortname);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("text", competency_r3.competency.shortname)("contextInstanceId", ctx_r0.plan.plan.userid);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](competency_r3.competency.idnumber);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](competency_r3.usercompetencyplan ? 6 : 7);
  }
}
function AddonCompetencyPlanPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-card")(1, "ion-card-header", 7)(2, "ion-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](6, AddonCompetencyPlanPage_Conditional_14_Conditional_6_Template, 5, 3, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtemplate"](7, AddonCompetencyPlanPage_Conditional_14_ion_item_7_Template, 8, 6, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 3, "addon.competency.learningplancompetencies"));
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx_r0.plan.competencycount === 0 ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ngForOf", ctx_r0.competencies.items);
  }
}
/**
 * Page that displays a learning plan.
 */
class AddonCompetencyPlanPage {
  constructor() {
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.once(() => this.performLogView());
    try {
      const planId = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRequiredRouteNumberParam('planId');
      const userId = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteNumberParam('userId');
      const plansSource = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_addons_competency_classes_competency_plans_source__WEBPACK_IMPORTED_MODULE_4__.AddonCompetencyPlansSource, [userId]);
      const competenciesSource = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_6__.AddonCompetencyPlanCompetenciesSource, [planId]);
      this.competencies = new _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_5__.CoreListItemsManager(competenciesSource, AddonCompetencyPlanPage);
      this.plans = new _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreSwipeNavigationItemsManager(plansSource);
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.back();
      return;
    }
  }
  get plan() {
    return this.competencies.getSource().plan;
  }
  get user() {
    return this.competencies.getSource().user;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.fetchLearningPlan();
      yield _this.plans.start();
      yield _this.competencies.start();
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.plans.destroy();
    this.competencies.destroy();
  }
  /**
   * Fetches the learning plan and updates the view.
   *
   * @returns Promise resolved when done.
   */
  fetchLearningPlan() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this2.competencies.getSource().reload();
        _this2.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_9__.CoreAlerts.showError(error, {
          default: 'Error getting learning plan data.'
        });
      }
    })();
  }
  /**
   * Refreshes the learning plan.
   *
   * @param refresher Refresher.
   */
  refreshLearningPlan(refresher) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.competencies.getSource().invalidateCache();
      _this3.fetchLearningPlan().finally(() => {
        refresher?.complete();
      });
    })();
  }
  /**
   * Log view.
   */
  performLogView() {
    if (!this.plan) {
      return;
    }
    const planId = this.competencies.getSource().planId;
    _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
      ws: 'tool_lp_data_for_plan_page',
      name: this.plan.plan.name,
      data: {
        category: 'competency',
        planid: planId
      },
      url: `/admin/tool/lp/coursecompetencies.php?id=${planId}`
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCompetencyPlanPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCompetencyPlanPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineComponent"]({
    type: AddonCompetencyPlanPage,
    selectors: [["page-addon-competency-plan"]],
    decls: 15,
    vars: 14,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width", 3, "core-swipe-navigation"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], ["contextLevel", "user", 3, "text", "contextInstanceId"], [1, "ion-text-wrap"], ["slot", "start", 3, "user"], [1, "item-heading"], [3, "id"], [3, "progress", "text", "ariaDescribedBy"], ["contextLevel", "system", 3, "text", "contextInstanceId"], ["class", "ion-text-wrap", "button", "", 3, "detail", "click", 4, "ngFor", "ngForOf"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "end", 3, "color"]],
    template: function AddonCompetencyPlanPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](6, AddonCompetencyPlanPage_Conditional_6_Template, 2, 2, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](7, "ion-content", 2)(8, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("ionRefresh", function AddonCompetencyPlanPage_Template_ion_refresher_ionRefresh_8_listener($event) {
          return ctx.refreshLearningPlan($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](9, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](10, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](11, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](12, AddonCompetencyPlanPage_Conditional_12_Template, 6, 2, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](13, AddonCompetencyPlanPage_Conditional_13_Template, 21, 25, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](14, AddonCompetencyPlanPage_Conditional_14_Template, 8, 5, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx.plan ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("core-swipe-navigation", ctx.plans);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("disabled", !ctx.competencies.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](10, 12, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("hideUntil", ctx.competencies.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx.user ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx.plan ? 13 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx.plan ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonCardTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonBackButton, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_15__.CoreLoadingComponent, _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_16__.CoreProgressBarComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_17__.CoreUserAvatarComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_18__.CoreFormatTextDirective, _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_19__.CoreSwipeNavigationDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_20__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_22__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_competency_pages_plan_plan_ts.js.map