"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_coursecompletion_pages_report_report_ts"],{

/***/ 58508
/*!************************************************************!*\
  !*** ./src/addons/coursecompletion/pages/report/report.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCourseCompletionReportPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_coursecompletion_services_coursecompletion__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/coursecompletion/services/coursecompletion */ 12808);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _addons_coursecompletion_constants__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @addons/coursecompletion/constants */ 85927);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../core/pipes/format-date */ 59528);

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






















function AddonCourseCompletionReportPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "core-user-avatar", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "ion-label")(3, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const userDisplay_r2 = ctx;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("user", userDisplay_r2)("courseId", ctx_r2.courseId())("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](userDisplay_r2.fullname);
  }
}
function AddonCourseCompletionReportPage_Conditional_16_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "addon.coursecompletion.criteriarequiredall"));
  }
}
function AddonCourseCompletionReportPage_Conditional_16_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "addon.coursecompletion.criteriarequiredany"));
  }
}
function AddonCourseCompletionReportPage_Conditional_16_For_23_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.yes"), " ");
  }
}
function AddonCourseCompletionReportPage_Conditional_16_For_23_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.no"), " ");
  }
}
function AddonCourseCompletionReportPage_Conditional_16_For_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-label")(2, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](5, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "strong", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](7, AddonCourseCompletionReportPage_Conditional_16_For_23_Conditional_7_Template, 2, 3)(8, AddonCourseCompletionReportPage_Conditional_16_For_23_Conditional_8_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const criteria_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("clean", true)("text", criteria_r4.details.criteria)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("clean", true)("text", criteria_r4.details.requirement)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](criteria_r4.complete ? 7 : 8);
  }
}
function AddonCourseCompletionReportPage_Conditional_16_For_52_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.yes"), " ");
  }
}
function AddonCourseCompletionReportPage_Conditional_16_For_52_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.no"), " ");
  }
}
function AddonCourseCompletionReportPage_Conditional_16_For_52_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "coreFormatDate");
  }
  if (rf & 2) {
    const criteria_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](1, 1, criteria_r5.timecompleted * 1000, "strftimedatetimeshort"), " ");
  }
}
function AddonCourseCompletionReportPage_Conditional_16_For_52_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-row")(1, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](4, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](6, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](8, "core-format-text", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](10, AddonCourseCompletionReportPage_Conditional_16_For_52_Conditional_10_Template, 2, 3)(11, AddonCourseCompletionReportPage_Conditional_16_For_52_Conditional_11_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](13, AddonCourseCompletionReportPage_Conditional_16_For_52_Conditional_13_Template, 2, 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const criteria_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("clean", true)("text", criteria_r5.details.type)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("clean", true)("text", criteria_r5.details.criteria)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("clean", true)("text", criteria_r5.details.requirement)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", criteria_r5.details.status)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](criteria_r5.complete ? 10 : 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](criteria_r5.timecompleted ? 13 : -1);
  }
}
function AddonCourseCompletionReportPage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 5)(2, "ion-label")(3, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "ion-item", 5)(10, "ion-label")(11, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](13, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](14, AddonCourseCompletionReportPage_Conditional_16_Conditional_14_Template, 3, 3, "p")(15, AddonCourseCompletionReportPage_Conditional_16_Conditional_15_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](16, "ion-card")(17, "ion-item-divider")(18, "ion-label")(19, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](21, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeaterCreate"](22, AddonCourseCompletionReportPage_Conditional_16_For_23_Template, 9, 7, "ion-item", 9, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](24, "ion-item", 10)(25, "ion-label")(26, "ion-row")(27, "ion-col")(28, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](29);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](30, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](31, "ion-col")(32, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](34, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](35, "ion-col")(36, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](37);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](38, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](39, "ion-col")(40, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](41);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](42, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](43, "ion-col")(44, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](45);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](46, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](47, "ion-col")(48, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](49);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](50, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeaterCreate"](51, AddonCourseCompletionReportPage_Conditional_16_For_52_Template, 14, 13, "ion-row", null, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    const completionDisplay_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreadContextLet"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 11, "addon.coursecompletion.status"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](8, 13, ctx_r2.statusText()));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](13, 15, "addon.coursecompletion.required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](completionDisplay_r6.aggregation === ctx_r2.aggregationType.ALL ? 14 : completionDisplay_r6.aggregation === ctx_r2.aggregationType.ANY ? 15 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](21, 17, "addon.coursecompletion.requiredcriteria"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeater"](completionDisplay_r6.completions);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](30, 19, "addon.coursecompletion.criteriagroup"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](34, 21, "addon.coursecompletion.criteria"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](38, 23, "addon.coursecompletion.requirement"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](42, 25, "addon.coursecompletion.status"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](46, 27, "addon.coursecompletion.complete"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](50, 29, "addon.coursecompletion.completiondate"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵrepeater"](completionDisplay_r6.completions);
  }
}
function AddonCourseCompletionReportPage_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-card")(1, "ion-item-divider")(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "ion-item")(7, "ion-label")(8, "ion-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonCourseCompletionReportPage_Conditional_17_Template_ion_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.completeCourse());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 2, "addon.coursecompletion.manualselfcompletion"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](10, 4, "addon.coursecompletion.completecourse"), " ");
  }
}
function AddonCourseCompletionReportPage_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-alert-card", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "addon.coursecompletion.nottracked"));
  }
}
/**
 * Page that displays the course completion report.
 */
class AddonCourseCompletionReportPage {
  constructor() {
    this.aggregationType = _addons_coursecompletion_constants__WEBPACK_IMPORTED_MODULE_13__.AddonCourseCompletionAggregation;
    this.userId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(0, ...(ngDevMode ? [{
      debugName: "userId"
    }] : []));
    this.courseId = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(0, ...(ngDevMode ? [{
      debugName: "courseId"
    }] : []));
    this.loaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "loaded"
    }] : []));
    this.completion = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "completion"
    }] : []));
    this.showSelfComplete = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => {
      const completion = this.completion();
      const userId = this.userId();
      if (!completion) {
        return false;
      }
      return _addons_coursecompletion_services_coursecompletion__WEBPACK_IMPORTED_MODULE_1__.AddonCourseCompletion.canMarkSelfCompleted(userId, completion);
    }, ...(ngDevMode ? [{
      debugName: "showSelfComplete"
    }] : []));
    this.tracked = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(true, ...(ngDevMode ? [{
      debugName: "tracked"
    }] : [])); // Whether completion is tracked.
    this.statusText = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => {
      const completion = this.completion();
      if (!completion) {
        return '';
      }
      return _addons_coursecompletion_services_coursecompletion__WEBPACK_IMPORTED_MODULE_1__.AddonCourseCompletion.getCompletedStatusText(completion);
    }, ...(ngDevMode ? [{
      debugName: "statusText"
    }] : []));
    this.user = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "user"
    }] : []));
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_10__.CoreTime.once(() => {
      _services_analytics__WEBPACK_IMPORTED_MODULE_5__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_5__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'core_completion_get_course_completion_status',
        name: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.coursecompletion.coursecompletion'),
        data: {
          course: this.courseId(),
          user: this.userId()
        },
        url: `/blocks/completionstatus/details.php?course=${this.courseId}&user=${this.userId}`
      });
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    try {
      this.courseId.set(_services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteNumberParam('courseId'));
      this.userId.set(_services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteNumberParam('userId') || _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteUserId());
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.back();
      return;
    }
    this.fetchCompletion().finally(() => {
      this.loaded.set(true);
    });
  }
  /**
   * Fetch compleiton data.
   */
  fetchCompletion() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.user.set(yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_4__.CoreUser.getProfile(_this.userId(), _this.courseId(), true));
        _this.completion.set(yield _addons_coursecompletion_services_coursecompletion__WEBPACK_IMPORTED_MODULE_1__.AddonCourseCompletion.getCompletion(_this.courseId(), _this.userId()));
        _this.tracked.set(true);
        _this.logView();
      } catch (error) {
        if (error?.errorcode === 'notenroled') {
          // Not enrolled error, probably a teacher.
          _this.tracked.set(false);
        } else {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.coursecompletion.couldnotloadreport')
          });
        }
      }
    })();
  }
  /**
   * Refresh completion data on PTR.
   *
   * @param refresher Refresher instance.
   */
  refreshCompletion(refresher) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _addons_coursecompletion_services_coursecompletion__WEBPACK_IMPORTED_MODULE_1__.AddonCourseCompletion.invalidateCourseCompletion(_this2.courseId(), _this2.userId()).finally(() => {
        _this2.fetchCompletion().finally(() => {
          refresher?.complete();
        });
      });
    })();
  }
  /**
   * Mark course as completed.
   */
  completeCourse() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.coursecompletion.confirmselfcompletion'), {
          okText: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.yes'),
          cancelText: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.no')
        });
        const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_6__.CoreLoadings.show('core.sending', true);
        try {
          yield _addons_coursecompletion_services_coursecompletion__WEBPACK_IMPORTED_MODULE_1__.AddonCourseCompletion.markCourseAsSelfCompleted(_this3.courseId());
          yield _this3.refreshCompletion();
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(error);
        } finally {
          modal.dismiss();
        }
      } catch {
        // User cancelled.
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCourseCompletionReportPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCourseCompletionReportPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: AddonCourseCompletionReportPage,
    selectors: [["page-addon-course-completion-report"]],
    decls: 19,
    vars: 16,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "ion-text-wrap"], ["type", "warning", 3, "message"], ["slot", "start", 3, "user", "courseId", "linkProfile"], [1, "item-heading"], [1, "ion-hide-md-up", "ion-text-wrap"], [1, "ion-hide-md-down", "ion-text-wrap"], [3, "clean", "text", "filter"], ["slot", "end"], [3, "text", "filter"], ["expand", "block", 3, "click"]],
    template: function AddonCourseCompletionReportPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "ion-content")(10, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ionRefresh", function AddonCourseCompletionReportPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.refreshCompletion($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](11, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "core-loading", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](14, AddonCourseCompletionReportPage_Conditional_14_Template, 5, 4, "ion-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdeclareLet"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](16, AddonCourseCompletionReportPage_Conditional_16_Template, 53, 31);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](17, AddonCourseCompletionReportPage_Conditional_17_Template, 11, 6, "ion-card")(18, AddonCourseCompletionReportPage_Conditional_18_Template, 2, 3, "core-alert-card", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        let tmp_5_0;
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](8, 11, "addon.coursecompletion.coursecompletion"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", !ctx.loaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](12, 13, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", ctx.loaded());
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"]((tmp_5_0 = ctx.user()) ? 14 : -1, tmp_5_0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        const completionDisplay_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵstoreLet"](ctx.completion());
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](completionDisplay_r8 && ctx.tracked() ? 16 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.showSelfComplete() && ctx.tracked() ? 17 : !ctx.tracked() ? 18 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_16__.CoreAlertCardComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_17__.CoreLoadingComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_18__.CoreUserAvatarComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_19__.CoreFormatTextDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_20__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_21__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_23__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_coursecompletion_pages_report_report_ts.js.map