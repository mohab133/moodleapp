"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_pages_assessment_assessment_ts"],{

/***/ 81191
/*!****************************************************************!*\
  !*** ./src/addons/mod/workshop/pages/assessment/assessment.ts ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModWorkshopAssessmentPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/grades/services/grades-helper */ 97383);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_workshop__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/workshop */ 67193);
/* harmony import */ var _services_workshop_helper__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/workshop-helper */ 80178);
/* harmony import */ var _services_workshop_offline__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../services/workshop-offline */ 26327);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @addons/mod/workshop/constants */ 81552);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _components_assessment_strategy_assessment_strategy__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../components/assessment-strategy/assessment-strategy */ 45157);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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





































const _c0 = ["evaluateFormEl"];
const _c1 = a0 => ({
  $a: a0
});
const _c2 = a0 => ({
  header: a0
});
const _c3 = a0 => ({
  asid: a0
});
function AddonModWorkshopAssessmentPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AddonModWorkshopAssessmentPage_Conditional_9_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.saveEvaluation());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](2, 1, "core.save"), " ");
  }
}
function AddonModWorkshopAssessmentPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-refresher", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("ionRefresh", function AddonModWorkshopAssessmentPage_Conditional_11_Template_ion_refresher_ionRefresh_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.refreshAssessment($event.target));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](1, "ion-refresher-content", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", !ctx_r1.loaded);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](2, 3, "core.pulltorefresh")));
  }
}
function AddonModWorkshopAssessmentPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](0, "core-user-avatar", 9);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("user", ctx_r1.profile)("courseId", ctx_r1.courseId);
  }
}
function AddonModWorkshopAssessmentPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](ctx_r1.profile.fullname);
  }
}
function AddonModWorkshopAssessmentPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind2"](2, 2, "addon.mod_workshop.submissiongradeof", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](5, _c1, ctx_r1.workshop.grade)), ": ", ctx_r1.assessment.grade, " ");
  }
}
function AddonModWorkshopAssessmentPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵclassProp"]("core-has-overridden-grade", ctx_r1.showGrade(ctx_r1.assessment.gradinggrade));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind2"](2, 4, "addon.mod_workshop.gradinggradeof", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](7, _c1, ctx_r1.workshop.gradinggrade)), ": ", ctx_r1.assessment.gradinggrade, " ");
  }
}
function AddonModWorkshopAssessmentPage_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](2, 2, "addon.mod_workshop.gradinggradeover"), ": ", ctx_r1.assessment.gradinggradeover, " ");
  }
}
function AddonModWorkshopAssessmentPage_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind2"](2, 1, "addon.mod_workshop.weightinfo", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](4, _c1, ctx_r1.assessment.weight)), " ");
  }
}
function AddonModWorkshopAssessmentPage_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-badge", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](2, 1, "addon.mod_workshop.notassessed"), " ");
  }
}
function AddonModWorkshopAssessmentPage_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](0, "addon-mod-workshop-assessment-strategy", 13);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("workshop", ctx_r1.workshop)("access", ctx_r1.access)("assessmentId", ctx_r1.assessmentId)("userId", ctx_r1.profile && ctx_r1.profile.id)("strategy", ctx_r1.strategy);
  }
}
function AddonModWorkshopAssessmentPage_Conditional_23_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label")(2, "h3", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](5, "core-alert-card", 19);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](4, 2, "addon.mod_workshop.assessmentsettings"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("message", ctx_r1.loadFeedbackToEditErrorMessage);
  }
}
function AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Conditional_7_ion_select_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-select-option", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const w_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("value", w_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](w_r4);
  }
}
function AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-select", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](7, AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Conditional_7_ion_select_option_7_Template, 2, 2, "ion-select-option", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](2, 5, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](11, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](3, 7, "addon.mod_workshop.assessmentweight")));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](6, 9, "addon.mod_workshop.assessmentweight"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngForOf", ctx_r1.weights);
  }
}
function AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Conditional_15_ion_select_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-select-option", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const grade_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("value", grade_r5.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", grade_r5.label, " ");
  }
}
function AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-select", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](5, AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Conditional_15_ion_select_option_5_Template, 2, 2, "ion-select-option", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](6, "ion-item")(7, "ion-label", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](10, "core-rich-text-editor", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](2, 9, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](17, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](3, 11, "addon.mod_workshop.gradinggradeover")))("label", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](4, 13, "addon.mod_workshop.gradinggradeover"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngForOf", ctx_r1.evaluationGrades);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](9, 15, "addon.mod_workshop.feedbackreviewer"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("control", ctx_r1.evaluateForm.controls["text"])("autoSave", true)("contextInstanceId", ctx_r1.workshop == null ? null : ctx_r1.workshop.coursemodule)("draftExtraParams", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](19, _c3, ctx_r1.assessmentId));
  }
}
function AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "form", 17, 0)(2, "ion-item", 8)(3, "ion-label")(4, "h3", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](7, AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Conditional_7_Template, 8, 13, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](8, "ion-item", 8)(9, "ion-label")(10, "h3", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](13, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](15, AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Conditional_15_Template, 11, 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("formGroup", ctx_r1.evaluateForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](6, 6, "addon.mod_workshop.assessmentsettings"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"]((ctx_r1.access == null ? null : ctx_r1.access.canallocate) ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](12, 8, "addon.mod_workshop.gradinggradecalculated"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](ctx_r1.gradingGrade);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"]((ctx_r1.access == null ? null : ctx_r1.access.canoverridegrades) ? 15 : -1);
  }
}
function AddonModWorkshopAssessmentPage_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](0, AddonModWorkshopAssessmentPage_Conditional_23_Conditional_0_Template, 6, 4)(1, AddonModWorkshopAssessmentPage_Conditional_23_Conditional_1_Template, 16, 10, "form", 17);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx_r1.loadFeedbackToEditErrorMessage ? 0 : 1);
  }
}
function AddonModWorkshopAssessmentPage_Conditional_24_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](0, "core-user-avatar", 9);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("user", ctx_r1.evaluateByProfile)("courseId", ctx_r1.courseId);
  }
}
function AddonModWorkshopAssessmentPage_Conditional_24_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "h3", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind2"](2, 1, "addon.mod_workshop.feedbackby", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](4, _c1, ctx_r1.evaluateByProfile.fullname)), " ");
  }
}
function AddonModWorkshopAssessmentPage_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-list")(1, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](2, AddonModWorkshopAssessmentPage_Conditional_24_Conditional_2_Template, 1, 2, "core-user-avatar", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](3, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](4, AddonModWorkshopAssessmentPage_Conditional_24_Conditional_4_Template, 3, 6, "h3", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](5, "core-format-text", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx_r1.evaluateByProfile ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx_r1.evaluateByProfile && ctx_r1.evaluateByProfile.fullname ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("text", ctx_r1.evaluate.text)("contextInstanceId", ctx_r1.workshop == null ? null : ctx_r1.workshop.coursemodule)("courseId", ctx_r1.courseId);
  }
}
/**
 * Page that displays a workshop assessment.
 */
class AddonModWorkshopAssessmentPage {
  constructor() {
    var _this = this;
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('evaluateFormEl', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.evaluating = false;
    this.loaded = false;
    this.title = '';
    this.evaluate = {
      text: '',
      grade: -1,
      weight: 1
    };
    this.weights = [];
    this.evaluationGrades = [];
    this.originalEvaluation = {
      text: '',
      grade: -1,
      weight: 1
    };
    this.hasOffline = false;
    this.isDestroyed = false;
    this.forceLeave = false;
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder);
    this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteId();
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteUserId();
    this.showGrade = _services_workshop_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshopHelper.showGrade;
    this.evaluateForm = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({});
    this.evaluateForm.addControl('weight', this.fb.control('', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required));
    this.evaluateForm.addControl('grade', this.fb.control(''));
    this.evaluateForm.addControl('text', this.fb.control(''));
    // Refresh workshop on sync.
    this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.on(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_WORKSHOP_AUTO_SYNCED, data => {
      // Update just when all database is synced.
      if (this.workshopId === data.workshopId) {
        this.loaded = false;
        this.refreshAllData();
      }
    }, this.siteId);
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_17__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.workshop) {
        return;
      }
      _services_analytics__WEBPACK_IMPORTED_MODULE_18__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_18__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'mod_workshop_get_assessment',
        name: _this.workshop.name,
        data: {
          id: _this.workshop.id,
          assessmentid: _this.assessment.id,
          category: 'workshop'
        },
        url: `/mod/workshop/assessment.php?asid=${_this.assessment.id}`
      });
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.assessment = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteParam('assessment');
      this.submission = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteParam('submission');
      this.profile = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteParam('profile');
      this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteNumberParam('courseId');
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.back();
      return;
    }
    this.assessmentId = this.assessment.id;
    this.workshopId = this.submission.workshopid;
    this.fetchAssessmentData();
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved if we can leave it, rejected if not.
   */
  canLeave() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.forceLeave || !_this2.evaluating) {
        return true;
      }
      if (!_this2.hasEvaluationChanged()) {
        return true;
      }
      // Show confirmation if some data has been modified.
      yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.confirmLeaveWithChanges();
      _static_form__WEBPACK_IMPORTED_MODULE_13__.CoreForms.triggerFormCancelledEvent(_this2.formElement(), _this2.siteId);
      return true;
    })();
  }
  /**
   * Fetch the assessment data.
   *
   * @returns Resolved when done.
   */
  fetchAssessmentData() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this3.workshop = yield _services_workshop__WEBPACK_IMPORTED_MODULE_14__.AddonModWorkshop.getWorkshopById(_this3.courseId, _this3.workshopId);
        _this3.title = _this3.workshop.name;
        _this3.strategy = _this3.workshop.strategy;
        const gradeInfo = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_4__.CoreCourse.getModuleBasicGradeInfo(_this3.workshop.coursemodule);
        _this3.maxGrade = gradeInfo?.grade;
        _this3.access = yield _services_workshop__WEBPACK_IMPORTED_MODULE_14__.AddonModWorkshop.getWorkshopAccessInformation(_this3.workshopId, {
          cmId: _this3.workshop.coursemodule
        });
        // Load Weights selector.
        if (_this3.assessmentId && (_this3.access.canallocate || _this3.access.canoverridegrades)) {
          if (!_this3.isDestroyed) {
            // Block the workshop.
            _services_sync__WEBPACK_IMPORTED_MODULE_9__.CoreSync.blockOperation(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_WORKSHOP_COMPONENT, _this3.workshopId);
          }
          _this3.evaluating = true;
        } else {
          _this3.evaluating = false;
        }
        if (!_this3.evaluating && _this3.workshop.phase != 50 /* AddonModWorkshopPhase.PHASE_CLOSED */) {
          return;
        }
        // Get all info of the assessment.
        const assessment = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshopHelper.getReviewerAssessmentById(_this3.workshopId, _this3.assessmentId, {
          userId: _this3.profile?.id,
          cmId: _this3.workshop.coursemodule,
          canAssess: _services_workshop_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshopHelper.canEditAssessments(_this3.workshop, _this3.access)
        });
        _this3.assessment = _services_workshop_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshopHelper.realGradeValue(_this3.workshop, assessment);
        _this3.evaluate.text = _this3.assessment.feedbackreviewer || '';
        _this3.evaluate.weight = _this3.assessment.weight;
        _this3.gradingGrade = _this3.assessment.gradinggrade ?? '-';
        if (_this3.evaluating) {
          if (_this3.access.canallocate) {
            _this3.weights = [];
            for (let i = 16; i >= 0; i--) {
              _this3.weights[i] = i;
            }
          }
          if (_this3.access.canoverridegrades) {
            const defaultGrade = _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('addon.mod_workshop.notoverridden');
            _this3.evaluationGrades = yield _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_5__.CoreGradesHelper.makeGradesMenu(_this3.workshop.gradinggrade, undefined, defaultGrade, -1);
          }
          try {
            const offlineAssess = yield _services_workshop_offline__WEBPACK_IMPORTED_MODULE_16__.AddonModWorkshopOffline.getEvaluateAssessment(_this3.workshopId, _this3.assessmentId);
            _this3.hasOffline = true;
            _this3.evaluate.weight = offlineAssess.weight;
            if (_this3.access.canoverridegrades) {
              _this3.evaluate.text = offlineAssess.feedbacktext || '';
              _this3.evaluate.grade = parseInt(offlineAssess.gradinggradeover, 10) || -1;
            }
          } catch {
            _this3.hasOffline = false;
            // No offline, load online.
            if (_this3.access.canoverridegrades) {
              _this3.evaluate.text = _this3.assessment.feedbackreviewer || '';
              _this3.evaluate.grade = parseInt(String(_this3.assessment.gradinggradeover), 10) || -1;
              yield _this3.loadFeedbackToEdit();
            }
          } finally {
            _this3.originalEvaluation.weight = _this3.evaluate.weight;
            if (_this3.access.canoverridegrades) {
              _this3.originalEvaluation.text = _this3.evaluate.text;
              _this3.originalEvaluation.grade = _this3.evaluate.grade;
            }
            _this3.evaluateForm.controls['weight'].setValue(_this3.evaluate.weight);
            if (_this3.access.canoverridegrades) {
              _this3.evaluateForm.controls['grade'].setValue(_this3.evaluate.grade);
              _this3.evaluateForm.controls['text'].setValue(_this3.evaluate.text);
            }
          }
        } else if (_this3.workshop.phase == 50 /* AddonModWorkshopPhase.PHASE_CLOSED */ && _this3.assessment.gradinggradeoverby) {
          _this3.evaluateByProfile = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_6__.CoreUser.getProfile(_this3.assessment.gradinggradeoverby, _this3.courseId, true);
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.course.errorgetmodule')
        });
      } finally {
        _this3.loaded = true;
      }
    })();
  }
  /**
   * Load assessment feedback to edit it (for teachers).
   */
  loadFeedbackToEdit() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.workshop) {
        return;
      }
      try {
        // Retrieve the unfiltered feedback text to edit it.
        const assessment = yield _services_workshop_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModWorkshopHelper.getReviewerAssessmentById(_this4.workshopId, _this4.assessmentId, {
          userId: _this4.profile?.id,
          cmId: _this4.workshop.coursemodule,
          filter: false,
          readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
        });
        _this4.evaluate.text = assessment.feedbackreviewer || '';
        _this4.loadFeedbackToEditErrorMessage = undefined;
      } catch (error) {
        _this4.loadFeedbackToEditErrorMessage = !_services_network__WEBPACK_IMPORTED_MODULE_25__.CoreNetwork.isOnline() ? _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.notavailableoffline') : _services_error_helper__WEBPACK_IMPORTED_MODULE_26__.CoreErrorHelper.getErrorMessageFromError(error) || _singletons__WEBPACK_IMPORTED_MODULE_11__.Translate.instant('core.networkerrormsg');
      }
    })();
  }
  /**
   * Force leaving the page, without checking for changes.
   */
  forceLeavePage() {
    this.forceLeave = true;
    _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.back();
  }
  /**
   * Check if data has changed.
   *
   * @returns True if changed, false otherwise.
   */
  hasEvaluationChanged() {
    if (!this.loaded || !this.evaluating) {
      return false;
    }
    const inputData = this.evaluateForm.value;
    if (this.originalEvaluation.weight !== inputData.weight) {
      return true;
    }
    if (this.access && this.access.canoverridegrades) {
      if ((this.originalEvaluation.text ?? '') !== (inputData.text ?? '')) {
        return true;
      }
      if (this.originalEvaluation.grade !== inputData.grade) {
        return true;
      }
    }
    return false;
  }
  /**
   * Convenience function to refresh all the data.
   *
   * @returns Resolved when done.
   */
  refreshAllData() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_14__.AddonModWorkshop.invalidateWorkshopData(_this5.courseId));
      promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_14__.AddonModWorkshop.invalidateWorkshopAccessInformationData(_this5.workshopId));
      promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_14__.AddonModWorkshop.invalidateReviewerAssesmentsData(_this5.workshopId));
      if (_this5.assessmentId) {
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_14__.AddonModWorkshop.invalidateAssessmentFormData(_this5.workshopId, _this5.assessmentId));
        promises.push(_services_workshop__WEBPACK_IMPORTED_MODULE_14__.AddonModWorkshop.invalidateAssessmentData(_this5.workshopId, _this5.assessmentId));
      }
      try {
        yield Promise.all(promises);
      } finally {
        _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.trigger(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_WORKSHOP_ASSESSMENT_INVALIDATED, null, _this5.siteId);
        yield _this5.fetchAssessmentData();
      }
    })();
  }
  /**
   * Pull to refresh.
   *
   * @param refresher Refresher.
   */
  refreshAssessment(refresher) {
    if (this.loaded) {
      this.refreshAllData().finally(() => {
        refresher?.complete();
      });
    }
  }
  /**
   * Save the assessment evaluation.
   */
  saveEvaluation() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Check if data has changed.
      if (_this6.hasEvaluationChanged()) {
        yield _this6.sendEvaluation();
      }
      // Go back.
      _this6.forceLeavePage();
    })();
  }
  /**
   * Sends the evaluation to be saved on the server.
   *
   * @returns Resolved when done.
   */
  sendEvaluation() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_20__.CoreLoadings.show('core.sending', true);
      const inputData = _this7.evaluateForm.value;
      const grade = inputData.grade >= 0 ? String(inputData.grade) : '';
      // Add some HTML to the message if needed.
      const text = _static_text__WEBPACK_IMPORTED_MODULE_10__.CoreText.formatHtmlLines(inputData.text);
      try {
        // Try to send it to server.
        const result = yield _services_workshop__WEBPACK_IMPORTED_MODULE_14__.AddonModWorkshop.evaluateAssessment(_this7.workshopId, _this7.assessmentId, _this7.courseId, text, inputData.weight, grade);
        _static_form__WEBPACK_IMPORTED_MODULE_13__.CoreForms.triggerFormSubmittedEvent(_this7.formElement(), !!result, _this7.siteId);
        const data = {
          workshopId: _this7.workshopId,
          assessmentId: _this7.assessmentId,
          userId: _this7.currentUserId
        };
        return _services_workshop__WEBPACK_IMPORTED_MODULE_14__.AddonModWorkshop.invalidateAssessmentData(_this7.workshopId, _this7.assessmentId).finally(() => {
          _static_events__WEBPACK_IMPORTED_MODULE_12__.CoreEvents.trigger(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_WORKSHOP_ASSESSMENT_SAVED, data, _this7.siteId);
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(error, {
          default: 'Cannot save assessment evaluation'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    this.syncObserver?.off();
    // Restore original back functions.
    _services_sync__WEBPACK_IMPORTED_MODULE_9__.CoreSync.unblockOperation(_addons_mod_workshop_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_WORKSHOP_COMPONENT, this.workshopId);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModWorkshopAssessmentPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModWorkshopAssessmentPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdefineComponent"]({
    type: AddonModWorkshopAssessmentPage,
    selectors: [["page-addon-mod-workshop-assessment-page"]],
    viewQuery: function AddonModWorkshopAssessmentPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵqueryAdvance"]();
      }
    },
    decls: 25,
    vars: 19,
    consts: [["evaluateFormEl", ""], ["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], ["fill", "clear"], ["slot", "fixed", 3, "disabled"], [3, "hideUntil"], [1, "ion-text-wrap"], ["slot", "start", 3, "user", "courseId"], [3, "core-has-overridden-grade"], [1, "core-overridden-grade"], ["color", "danger"], [3, "workshop", "access", "assessmentId", "userId", "strategy"], ["fill", "clear", 3, "click"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "formGroup"], [1, "item-heading"], ["type", "warning", 3, "message"], ["labelPlacement", "stacked", "formControlName", "weight", "required", "true", "interface", "action-sheet", 3, "cancelText", "interfaceOptions"], ["slot", "label", 3, "core-mark-required"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], ["labelPlacement", "stacked", "formControlName", "grade", "interface", "action-sheet", 3, "cancelText", "interfaceOptions", "label"], ["position", "stacked"], ["name", "text", "contextLevel", "module", "elementId", "feedbackreviewer_editor", 3, "control", "autoSave", "contextInstanceId", "draftExtraParams"]],
    template: function AddonModWorkshopAssessmentPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](7, "core-format-text", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](8, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](9, AddonModWorkshopAssessmentPage_Conditional_9_Template, 3, 3, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](10, "ion-content");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](11, AddonModWorkshopAssessmentPage_Conditional_11_Template, 3, 5, "ion-refresher", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](12, "core-loading", 7)(13, "ion-item", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](14, AddonModWorkshopAssessmentPage_Conditional_14_Template, 1, 2, "core-user-avatar", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](15, "ion-label");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](16, AddonModWorkshopAssessmentPage_Conditional_16_Template, 2, 1, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](17, AddonModWorkshopAssessmentPage_Conditional_17_Template, 3, 7, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](18, AddonModWorkshopAssessmentPage_Conditional_18_Template, 3, 9, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](19, AddonModWorkshopAssessmentPage_Conditional_19_Template, 3, 4, "p", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](20, AddonModWorkshopAssessmentPage_Conditional_20_Template, 3, 6, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](21, AddonModWorkshopAssessmentPage_Conditional_21_Template, 3, 3, "ion-badge", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](22, AddonModWorkshopAssessmentPage_Conditional_22_Template, 1, 5, "addon-mod-workshop-assessment-strategy", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](23, AddonModWorkshopAssessmentPage_Conditional_23_Template, 2, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditionalCreate"](24, AddonModWorkshopAssessmentPage_Conditional_24_Template, 6, 5, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](4, 17, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.workshop && ctx.workshop.coursemodule)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.evaluating && !ctx.loadFeedbackToEditErrorMessage ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](!ctx.evaluating ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.profile ? 14 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.profile && ctx.profile.fullname ? 16 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.workshop && ctx.assessment && ctx.showGrade(ctx.assessment.grade) ? 17 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.workshop && ctx.access && ctx.access.canviewallsubmissions && ctx.assessment && ctx.showGrade(ctx.assessment.gradinggrade) ? 18 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.access && ctx.access.canviewallsubmissions && ctx.assessment && ctx.showGrade(ctx.assessment.gradinggradeover) ? 19 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.assessment && ctx.assessment.weight && ctx.assessment.weight !== 1 ? 20 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](!ctx.assessment || !ctx.showGrade(ctx.assessment.grade) ? 21 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.assessment && ctx.assessmentId && ctx.showGrade(ctx.assessment.grade) && ctx.workshop && ctx.access ? 22 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](ctx.evaluating ? 23 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵconditional"](!ctx.evaluating && ctx.evaluate && ctx.evaluate.text ? 24 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_24__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_28__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.RequiredValidator, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_29__.IonBackButton, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_30__.CoreAlertCardComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_31__.CoreLoadingComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_32__.CoreMarkRequiredComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_33__.CoreUserAvatarComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_34__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_35__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_36__.CoreUpdateNonReactiveAttributesDirective, _components_assessment_strategy_assessment_strategy__WEBPACK_IMPORTED_MODULE_23__.AddonModWorkshopAssessmentStrategyComponent, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_22__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_37__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_pages_assessment_assessment_ts.js.map