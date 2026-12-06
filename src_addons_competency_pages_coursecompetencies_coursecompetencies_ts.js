"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_competency_pages_coursecompetencies_coursecompetencies_ts"],{

/***/ 15189
/*!******************************************************************************!*\
  !*** ./src/addons/competency/pages/coursecompetencies/coursecompetencies.ts ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCompetencyCourseCompetenciesPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _addons_competency_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/competency/constants */ 49697);
/* harmony import */ var _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @classes/items-management/list-items-manager */ 2401);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _addons_competency_classes_competency_course_competencies_source__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @addons/competency/classes/competency-course-competencies-source */ 74094);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../core/components/mod-icon/mod-icon */ 32572);
/* harmony import */ var _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../core/components/progress-bar/progress-bar */ 49234);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_link__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../core/directives/link */ 23007);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;























const _c0 = (a0, a1) => ({
  x: a0,
  y: a1
});
const _c1 = a0 => ({
  $a: a0
});
function AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 1, "addon.competency.coursecompetencyratingsarepushedtouserplans"));
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 1, "addon.competency.coursecompetencyratingsarenotpushedtouserplans"));
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](0, AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_1_Conditional_0_Template, 4, 3, "ion-item", 8)(1, AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_1_Conditional_1_Template, 4, 3, "ion-item", 9);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx_r0.courseCompetencies.settings.pushratingstouserplans ? 0 : 1);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label")(2, "span", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](5, "core-progress-bar", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinterpolate1"]("addon-competency-course-", ctx_r0.courseId, "-progress"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](4, 6, "addon.competency.xcompetenciesproficientoutofyincourse", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](12, _c1, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction2"](9, _c0, ctx_r0.courseCompetencies.statistics.proficientcompetencycount, ctx_r0.courseCompetencies.statistics.competencycount))), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ariaDescribedBy", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinterpolate1"]("addon-competency-course-", ctx_r0.courseId, "-progress"))("progress", ctx_r0.courseCompetencies.statistics.proficientcompetencypercentage);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_3_p_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p")(1, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_3_p_5_Template_button_click_1_listener() {
      const comp_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.openCompetencySummary(comp_r3.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const comp_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", comp_r3.shortname)("contextInstanceId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" - ", comp_r3.idnumber, " ");
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label")(2, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_3_p_5_Template, 4, 3, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 2, "addon.competency.competenciesmostoftennotproficientincourse"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r0.courseCompetencies.statistics.leastproficient);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](1, AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_1_Template, 2, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](2, AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_2_Template, 6, 14, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](3, AddonCompetencyCourseCompetenciesPage_Conditional_14_Conditional_3_Template, 6, 4, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx_r0.courseCompetencies.cangradecompetencies ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx_r0.courseCompetencies.statistics.canbegradedincourse ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx_r0.courseCompetencies.statistics.canmanagecoursecompetencies && ctx_r0.courseCompetencies.statistics.leastproficientcount > 0 ? 3 : -1);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "h2", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 1, "addon.competency.coursecompetencies"), " ");
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "core-user-avatar", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "ion-label")(4, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("user", ctx_r0.user);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r0.user.fullname);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "core-empty-box", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 2, "addon.competency.nocompetenciesincourse")));
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-badge", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("color", competency_r5.usercompetencycourse.proficiency ? "success" : "danger");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", competency_r5.usercompetencycourse.gradename, " ");
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", competency_r5.competency.description)("contextInstanceId", ctx_r0.courseId);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "a", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("href", ctx_r0.getCompetencyFrameworkUrl(competency_r5), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"])("title", competency_r5.comppath.framework.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", competency_r5.comppath.framework.name)("contextInstanceId", ctx_r0.courseId);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "core-format-text", 15);
  }
  if (rf & 2) {
    const competency_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", competency_r5.comppath.framework.name)("contextInstanceId", ctx_r0.courseId);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ng_container_19_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ng_container_19_Conditional_1_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r6);
      const ancestor_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.openCompetencySummary(ancestor_r7.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ancestor_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", ancestor_r7.name)("contextInstanceId", ctx_r0.courseId);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ng_container_19_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "core-format-text", 15);
  }
  if (rf & 2) {
    const ancestor_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", ancestor_r7.name)("contextInstanceId", ctx_r0.courseId);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ng_container_19_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](0, " \u00A0/\u00A0 ");
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ng_container_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](1, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ng_container_19_Conditional_1_Template, 2, 2, "button", 21)(2, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ng_container_19_Conditional_2_Template, 1, 2, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](3, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ng_container_19_Conditional_3_Template, 1, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ancestor_r7 = ctx.$implicit;
    const competency_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](competency_r5.comppath.showlinks ? 1 : 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](!ancestor_r7.last ? 3 : -1);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_20_ng_container_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ruleoutcome_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ruleoutcome_r8.text);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_20_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](1, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_20_ng_container_4_Conditional_1_Template, 2, 1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ruleoutcome_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ruleoutcome_r8.selected ? 1 : -1);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div")(1, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_20_ng_container_4_Template, 2, 1, "ng-container", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 2, "addon.competency.uponcoursecompletion"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", competency_r5.ruleoutcomeoptions);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 1, "addon.competency.noactivities"), " ");
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ion_item_26_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "core-mod-icon", 23);
  }
  if (rf & 2) {
    const activity_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("modicon", activity_r9.iconurl)("showAlt", false)("colorize", false);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ion_item_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-item", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](1, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ion_item_26_Conditional_1_Template, 1, 3, "core-mod-icon", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "core-format-text", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const activity_r9 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("href", activity_r9.url)("capture", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", activity_r9.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](activity_r9.iconurl ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", activity_r9.name)("contextInstanceId", activity_r9.id)("courseId", ctx_r0.courseId);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_27_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 1, "addon.competency.nouserplanswithcompetency"), " ");
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_27_ion_item_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-item", 26)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "core-format-text", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const plan_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("href", plan_r10.url)("capture", true)("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", plan_r10.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", plan_r10.name)("contextInstanceId", plan_r10.userid);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div")(1, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](4, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_27_Conditional_4_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_27_ion_item_5_Template, 3, 6, "ion-item", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const competency_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 3, "addon.competency.userplans"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](competency_r5.plans.length === 0 ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", competency_r5.plans);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Template_ion_item_click_1_listener() {
      const competency_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r0.competencies.select(competency_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "ion-label")(3, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "em");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](7, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_7_Template, 2, 2, "ion-badge", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "ion-item", 8)(9, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](10, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_10_Template, 2, 2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "div")(12, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](14, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](16, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_16_Template, 2, 4, "a", 19)(17, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_17_Template, 1, 2, "core-format-text", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](18, " \u00A0/\u00A0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](19, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ng_container_19_Template, 4, 2, "ng-container", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](20, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_20_Template, 5, 4, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](21, "div")(22, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](24, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](25, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_25_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](26, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_ion_item_26_Template, 4, 7, "ion-item", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](27, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Conditional_27_Template, 6, 5, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const competency_r5 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", competency_r5.competency.shortname);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", competency_r5.competency.shortname)("contextInstanceId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](competency_r5.competency.idnumber);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](competency_r5.usercompetencycourse && competency_r5.usercompetencycourse.gradename ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](competency_r5.competency.description ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](14, 15, "addon.competency.path"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](competency_r5.comppath.showlinks ? 16 : 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", competency_r5.comppath.ancestors);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"]((ctx_r0.courseCompetencies == null ? null : ctx_r0.courseCompetencies.statistics.canmanagecoursecompetencies) ? 20 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](24, 17, "addon.competency.activities"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](competency_r5.coursemodules.length === 0 ? 25 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", competency_r5.coursemodules);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](competency_r5.plans ? 27 : -1);
  }
}
function AddonCompetencyCourseCompetenciesPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AddonCompetencyCourseCompetenciesPage_Conditional_18_ion_card_1_Template, 28, 19, "ion-card", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r0.competencies.items);
  }
}
/**
 * Page that displays the list of competencies of a course.
 */
class AddonCompetencyCourseCompetenciesPage {
  constructor() {
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_6__.CoreTime.once(() => this.performLogView());
    try {
      const courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRequiredRouteNumberParam('courseId');
      const userId = _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.getRouteNumberParam('userId');
      const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_4__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_addons_competency_classes_competency_course_competencies_source__WEBPACK_IMPORTED_MODULE_5__.AddonCompetencyCourseCompetenciesSource, [courseId, userId]);
      this.competencies = new _classes_items_management_list_items_manager__WEBPACK_IMPORTED_MODULE_3__.CoreListItemsManager(source, AddonCompetencyCourseCompetenciesPage);
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.back();
      return;
    }
  }
  get courseCompetencies() {
    return this.competencies.getSource().courseCompetencies;
  }
  get courseId() {
    return this.competencies.getSource().courseId;
  }
  get user() {
    return this.competencies.getSource().user;
  }
  get showLeastProficientCompetencies() {
    return !!this.courseCompetencies?.statistics.canmanagecoursecompetencies && this.courseCompetencies?.statistics.leastproficientcount > 0;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.fetchCourseCompetencies();
      yield _this.competencies.start();
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.competencies.destroy();
  }
  /**
   * Get competency framework url.
   *
   * @param competency Competency.
   * @returns Competency framework url.
   */
  getCompetencyFrameworkUrl(competency) {
    const {
      pluginbaseurl,
      framework,
      pagecontextid
    } = competency.comppath;
    return `${pluginbaseurl}/competencies.php?competencyframeworkid=${framework.id}&pagecontextid=${pagecontextid}`;
  }
  /**
   * Fetches the competencies and updates the view.
   *
   * @returns Promise resolved when done.
   */
  fetchCourseCompetencies() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this2.competencies.getSource().reload();
        _this2.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_10__.CoreAlerts.showError(error, {
          default: 'Error getting course competencies data.'
        });
      }
    })();
  }
  /**
   * Opens the summary of a competency.
   *
   * @param competencyId Competency Id.
   */
  openCompetencySummary(competencyId) {
    _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigate(`./${competencyId}/${_addons_competency_constants__WEBPACK_IMPORTED_MODULE_2__.ADDON_COMPETENCY_SUMMARY_PAGE}`, {
      params: {
        contextLevel: "course" /* ContextLevel.COURSE */,
        contextInstanceId: this.courseId
      }
    });
  }
  /**
   * Refreshes the competencies.
   *
   * @param refresher Refresher.
   */
  refreshCourseCompetencies(refresher) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this3.competencies.getSource().invalidateCache();
      _this3.fetchCourseCompetencies().finally(() => {
        refresher?.complete();
      });
    })();
  }
  /**
   * Log view.
   */
  performLogView() {
    const source = this.competencies.getSource();
    if (source.userId && source.userId !== _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteUserId()) {
      // Only log event when viewing own competencies. In LMS viewing students competencies uses a different view.
      return;
    }
    _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_7__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
      ws: 'tool_lp_data_for_course_competencies_page',
      name: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.competency.coursecompetencies'),
      data: {
        category: 'competency',
        courseid: source.courseId
      },
      url: `/admin/tool/lp/coursecompetencies.php?courseid=${source.courseId}`
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCompetencyCourseCompetenciesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCompetencyCourseCompetenciesPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
    type: AddonCompetencyCourseCompetenciesPage,
    selectors: [["page-addon-competency-coursecompetencies"]],
    decls: 19,
    vars: 17,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "ion-margin-horizontal"], ["icon", "fas-award", 3, "message"], [1, "ion-text-wrap"], ["color", "danger", 1, "ion-text-wrap"], [3, "id"], [3, "progress", "ariaDescribedBy"], [1, "item-heading"], [4, "ngFor", "ngForOf"], [1, "as-link", 3, "click"], ["contextLevel", "course", 3, "text", "contextInstanceId"], ["slot", "start", 3, "user"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "end", 3, "color"], ["core-link", "", 3, "href", "title"], ["class", "ion-text-wrap core-course-module-handler", "core-link", "", 3, "href", "capture", 4, "ngFor", "ngForOf"], [1, "as-link"], ["core-link", "", 1, "ion-text-wrap", "core-course-module-handler", 3, "href", "capture"], ["slot", "start", 3, "modicon", "showAlt", "colorize"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["class", "ion-text-wrap", "core-link", "", 3, "href", "capture", "detail", 4, "ngFor", "ngForOf"], ["core-link", "", 1, "ion-text-wrap", 3, "href", "capture", "detail"], ["contextLevel", "user", 3, "text", "contextInstanceId"]],
    template: function AddonCompetencyCourseCompetenciesPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "ion-content", 2)(10, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ionRefresh", function AddonCompetencyCourseCompetenciesPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          return ctx.refreshCourseCompetencies($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](11, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](14, AddonCompetencyCourseCompetenciesPage_Conditional_14_Template, 4, 3, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](15, AddonCompetencyCourseCompetenciesPage_Conditional_15_Template, 3, 3, "h2", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](16, AddonCompetencyCourseCompetenciesPage_Conditional_16_Template, 6, 2, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](17, AddonCompetencyCourseCompetenciesPage_Conditional_17_Template, 2, 4, "core-empty-box", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](18, AddonCompetencyCourseCompetenciesPage_Conditional_18_Template, 2, 1, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 11, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](8, 13, "addon.competency.coursecompetencies"));
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx.competencies.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](12, 15, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("hideUntil", ctx.competencies.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](!ctx.user && ctx.courseCompetencies && ctx.courseCompetencies.statistics.competencycount > 0 ? 14 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.courseCompetencies && ctx.courseCompetencies.statistics.competencycount > 0 ? 15 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.user ? 16 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.courseCompetencies && ctx.courseCompetencies.statistics.competencycount === 0 ? 17 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.competencies.loaded ? 18 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_11__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_14__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonBackButton, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_16__.CoreEmptyBoxComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_17__.CoreLoadingComponent, _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_18__.CoreModIconComponent, _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_19__.CoreProgressBarComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_20__.CoreUserAvatarComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_21__.CoreFormatTextDirective, _core_directives_link__WEBPACK_IMPORTED_MODULE_22__.CoreLinkDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_23__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_competency_pages_coursecompetencies_coursecompetencies_ts.js.map