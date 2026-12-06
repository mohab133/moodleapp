"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_competency_pages_competency_competency_ts-src_core_classes_items-management_routed-1dde3d"],{

/***/ 63427
/*!**************************************************************!*\
  !*** ./src/addons/competency/pages/competency/competency.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCompetencyCompetencyPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _addons_competency_services_competency_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @addons/competency/services/competency-helper */ 8657);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @addons/competency/services/competency */ 41140);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _addons_competency_constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @addons/competency/constants */ 49697);
/* harmony import */ var _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @classes/items-management/swipe-navigation-items-manager */ 52266);
/* harmony import */ var _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @classes/items-management/routed-items-manager-sources-tracker */ 83696);
/* harmony import */ var _addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @addons/competency/classes/competency-plan-competencies-source */ 71852);
/* harmony import */ var _addons_competency_classes_competency_course_competencies_source__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @addons/competency/classes/competency-course-competencies-source */ 74094);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../core/components/mod-icon/mod-icon */ 32572);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_link__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../core/directives/link */ 23007);
/* harmony import */ var _core_directives_user_link__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../core/directives/user-link */ 37557);
/* harmony import */ var _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../core/directives/swipe-navigation */ 28988);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../core/pipes/format-date */ 59528);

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
function AddonCompetencyCompetencyPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](1, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](2, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", ctx_r0.competency.competency.competency.shortname)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](ctx_r0.competency.competency.competency.idnumber);
  }
}
function AddonCompetencyCompetencyPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](2, "core-user-avatar", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](3, "ion-label")(4, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("user", ctx_r0.user);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](ctx_r0.user.fullname);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](2, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", ctx_r0.competency.competency.competency.description)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "a", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](1, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("href", ctx_r0.competencyFrameworkUrl, _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", ctx_r0.competency.competency.comppath.framework.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "core-format-text", 6);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", ctx_r0.competency.competency.comppath.framework.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_ng_container_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("click", function AddonCompetencyCompetencyPage_Conditional_13_ng_container_11_Conditional_1_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r2);
      const ancestor_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx_r0.openCompetencySummary(ancestor_r3.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](1, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ancestor_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", ancestor_r3.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_ng_container_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "core-format-text", 6);
  }
  if (rf & 2) {
    const ancestor_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", ancestor_r3.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_ng_container_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](0, " \u00A0/\u00A0 ");
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonCompetencyCompetencyPage_Conditional_13_ng_container_11_Conditional_1_Template, 2, 3, "button", 13)(2, AddonCompetencyCompetencyPage_Conditional_13_ng_container_11_Conditional_2_Template, 1, 3, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](3, AddonCompetencyCompetencyPage_Conditional_13_ng_container_11_Conditional_3_Template, 1, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ancestor_r3 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r0.competency.competency.comppath.showlinks ? 1 : 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](!ancestor_r3.last ? 3 : -1);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 1, "addon.competency.nocrossreferencedcompetencies"), " ");
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_18_p_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "p")(1, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("click", function AddonCompetencyCompetencyPage_Conditional_13_Conditional_18_p_0_Template_button_click_1_listener() {
      const relatedcomp_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_17__["ɵɵresetView"](ctx_r0.openCompetencySummary(relatedcomp_r5.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](2, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const relatedcomp_r5 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", relatedcomp_r5.shortname)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" - ", relatedcomp_r5.idnumber, " ");
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtemplate"](0, AddonCompetencyCompetencyPage_Conditional_13_Conditional_18_p_0_Template, 4, 4, "p", 12);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("ngForOf", ctx_r0.competency.competency.relatedcompetencies);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_19_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 1, "addon.competency.noactivities"), " ");
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_19_ion_item_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](0, "core-mod-icon", 17);
  }
  if (rf & 2) {
    const activity_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("modicon", activity_r6.iconurl)("showAlt", false)("colorize", false);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_19_ion_item_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonCompetencyCompetencyPage_Conditional_13_Conditional_19_ion_item_6_Conditional_1_Template, 1, 3, "core-mod-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](3, "core-format-text", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const activity_r6 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("href", activity_r6.url)("capture", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵattribute"]("aria-label", activity_r6.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](activity_r6.iconurl ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", activity_r6.name)("contextInstanceId", activity_r6.id)("courseId", ctx_r0.courseId);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](5, AddonCompetencyCompetencyPage_Conditional_13_Conditional_19_Conditional_5_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtemplate"](6, AddonCompetencyCompetencyPage_Conditional_13_Conditional_19_ion_item_6_Template, 4, 7, "ion-item", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](4, 3, "addon.competency.activities"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r0.coursemodules.length === 0 ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("ngForOf", ctx_r0.coursemodules);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_20_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](4, 2, "addon.competency.reviewstatus"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](ctx_r0.competency.usercompetency.statusname);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_20_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-badge", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 1, "core.yes"), " ");
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_20_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-badge", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 1, "core.no"), " ");
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](0, AddonCompetencyCompetencyPage_Conditional_13_Conditional_20_Conditional_0_Template, 7, 4, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](1, "ion-item", 7)(2, "ion-label")(3, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](6, AddonCompetencyCompetencyPage_Conditional_13_Conditional_20_Conditional_6_Template, 3, 3, "ion-badge", 19)(7, AddonCompetencyCompetencyPage_Conditional_13_Conditional_20_Conditional_7_Template, 3, 3, "ion-badge", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](8, "ion-item", 7)(9, "ion-label")(10, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](13, "ion-badge", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r0.competency.usercompetency && ctx_r0.competency.usercompetency.status ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](5, 5, "addon.competency.proficient"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r0.userCompetency.proficiency ? 6 : 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](12, 7, "addon.competency.rating"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](ctx_r0.userCompetency.gradename);
  }
}
function AddonCompetencyCompetencyPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonCompetencyCompetencyPage_Conditional_13_Conditional_1_Template, 3, 3, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](2, "ion-item", 10)(3, "ion-label")(4, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](8, AddonCompetencyCompetencyPage_Conditional_13_Conditional_8_Template, 2, 4, "a", 11)(9, AddonCompetencyCompetencyPage_Conditional_13_Conditional_9_Template, 1, 3, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](10, " \u00A0/\u00A0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtemplate"](11, AddonCompetencyCompetencyPage_Conditional_13_ng_container_11_Template, 4, 2, "ng-container", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](12, "ion-item", 7)(13, "ion-label")(14, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](16, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](17, AddonCompetencyCompetencyPage_Conditional_13_Conditional_17_Template, 3, 3, "p")(18, AddonCompetencyCompetencyPage_Conditional_13_Conditional_18_Template, 1, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](19, AddonCompetencyCompetencyPage_Conditional_13_Conditional_19_Template, 7, 5, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](20, AddonCompetencyCompetencyPage_Conditional_13_Conditional_20_Template, 15, 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r0.competency.competency.competency.description ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](6, 8, "addon.competency.path"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r0.competency.competency.comppath.showlinks ? 8 : 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("ngForOf", ctx_r0.competency.competency.comppath.ancestors);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](16, 10, "addon.competency.crossreferencedcompetencies"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](!ctx_r0.competency.competency.hasrelatedcompetencies ? 17 : 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r0.coursemodules ? 19 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r0.userCompetency ? 20 : -1);
  }
}
function AddonCompetencyCompetencyPage_Conditional_14_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "p", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](2, 1, "addon.competency.noevidence"), " ");
  }
}
function AddonCompetencyCompetencyPage_Conditional_14_For_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-item", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](1, "core-user-avatar", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](2, "ion-label")(3, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](7, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const evidence_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"](2);
    const user_r8 = evidence_r7.actionuser;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("userId", user_r8.id)("courseId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("user", evidence_r7.actionuser)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](evidence_r7.actionuser.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](7, 6, evidence_r7.timemodified * 1000));
  }
}
function AddonCompetencyCompetencyPage_Conditional_14_For_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const evidence_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](evidence_r7.description);
  }
}
function AddonCompetencyCompetencyPage_Conditional_14_For_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "blockquote");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const evidence_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](evidence_r7.note);
  }
}
function AddonCompetencyCompetencyPage_Conditional_14_For_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](1, AddonCompetencyCompetencyPage_Conditional_14_For_6_Conditional_1_Template, 8, 8, "ion-item", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](2, "ion-item", 7)(3, "ion-label")(4, "p")(5, "ion-badge", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](7, AddonCompetencyCompetencyPage_Conditional_14_For_6_Conditional_7_Template, 2, 1, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](8, AddonCompetencyCompetencyPage_Conditional_14_For_6_Conditional_8_Template, 2, 1, "blockquote");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const evidence_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](evidence_r7.actionuser ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](evidence_r7.gradename);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](evidence_r7.description ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](evidence_r7.note ? 8 : -1);
  }
}
function AddonCompetencyCompetencyPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "div")(1, "h2", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](4, AddonCompetencyCompetencyPage_Conditional_14_Conditional_4_Template, 3, 3, "p", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeaterCreate"](5, AddonCompetencyCompetencyPage_Conditional_14_For_6_Template, 9, 4, "ion-card", null, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](3, 2, "addon.competency.evidence"));
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx_r0.competency.evidence.length === 0 ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrepeater"](ctx_r0.competency.evidence);
  }
}
/**
 * Page that displays the competency information.
 */
class AddonCompetencyCompetencyPage {
  constructor() {
    this.competencyLoaded = false;
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_12__.CoreTime.once(() => this.performLogView());
    try {
      const planId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteNumberParam('planId');
      if (!planId) {
        const courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        const userId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteNumberParam('userId');
        const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_9__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_addons_competency_classes_competency_course_competencies_source__WEBPACK_IMPORTED_MODULE_11__.AddonCompetencyCourseCompetenciesSource, [courseId, userId]);
        this.competencies = new AddonCompetencyCompetenciesSwipeManager(source);
        return;
      }
      const source = _classes_items_management_routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_9__.CoreRoutedItemsManagerSourcesTracker.getOrCreateSource(_addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_10__.AddonCompetencyPlanCompetenciesSource, [planId]);
      this.competencies = new AddonCompetencyCompetenciesSwipeManager(source);
    } catch (error) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error);
      _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.back();
      return;
    }
  }
  get competencyFrameworkUrl() {
    if (!this.competency) {
      return;
    }
    const {
      pluginbaseurl,
      framework,
      pagecontextid
    } = this.competency.competency.comppath;
    return `${pluginbaseurl}/competencies.php?competencyframeworkid=${framework.id}&pagecontextid=${pagecontextid}`;
  }
  get courseId() {
    const source = this.competencies.getSource();
    if (!(source instanceof _addons_competency_classes_competency_course_competencies_source__WEBPACK_IMPORTED_MODULE_11__.AddonCompetencyCourseCompetenciesSource)) {
      return;
    }
    return source.courseId;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const source = _this.competencies.getSource();
        yield source.reload();
        yield _this.competencies.start();
        yield _this.fetchCompetency();
      } finally {
        _this.competencyLoaded = true;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.competencies.destroy();
  }
  /**
   * Fetches the competency and updates the view.
   *
   * @returns Promise resolved when done.
   */
  fetchCompetency() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const source = _this2.competencies.getSource();
        _this2.competency = source instanceof _addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_10__.AddonCompetencyPlanCompetenciesSource ? yield _this2.fetchCompetencySummaryFromPlan(source) : yield _this2.fetchCompetencySummaryFromCourse(source);
        if (_this2.competency.user.id != _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteUserId()) {
          // Get the user profile from the returned object.
          _this2.user = _this2.competency.user;
        }
        _this2.competency.evidence.forEach(evidence => {
          if (evidence.descidentifier) {
            const key = `addon.competency.${evidence.descidentifier}`;
            evidence.description = _singletons__WEBPACK_IMPORTED_MODULE_3__.Translate.instant(key, {
              $a: evidence.desca
            });
          }
        });
        _this2.logView();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_15__.CoreAlerts.showError(error, {
          default: 'Error getting competency data.'
        });
      }
    })();
  }
  /**
   * Refreshes the competency.
   *
   * @param refresher Refresher.
   */
  refreshCompetency(refresher) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const source = _this3.competencies.getSource();
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(source instanceof _addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_10__.AddonCompetencyPlanCompetenciesSource ? _addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_4__.AddonCompetency.invalidateCompetencyInPlan(source.planId, _this3.requireCompetencyId()) : _addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_4__.AddonCompetency.invalidateCompetencyInCourse(source.courseId, _this3.requireCompetencyId(), source.userId));
      _this3.fetchCompetency().finally(() => {
        refresher?.complete();
      });
    })();
  }
  /**
   * Opens the summary of a competency.
   *
   * @param competencyId Competency Id.
   */
  openCompetencySummary(competencyId) {
    _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.navigate(`../${competencyId}/${_addons_competency_constants__WEBPACK_IMPORTED_MODULE_7__.ADDON_COMPETENCY_SUMMARY_PAGE}`, {
      params: {
        contextLevel: this.contextLevel,
        contextInstanceId: this.contextInstanceId
      }
    });
  }
  /**
   * Get competency id or fail.
   *
   * @returns Competency id.
   */
  requireCompetencyId() {
    const selectedItem = this.competencies.getSelectedItem();
    if (!selectedItem) {
      throw new Error('Failed to get competency id from selected item');
    }
    return selectedItem.competency.id;
  }
  /**
   * Fetch competency summary from a plan source.
   *
   * @param source Plan competencies source.
   * @returns Competency summary.
   */
  fetchCompetencySummaryFromPlan(source) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const competency = yield _addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_4__.AddonCompetency.getCompetencyInPlan(source.planId, _this4.requireCompetencyId());
      _this4.planStatus = competency.plan.status;
      if (competency.usercompetencysummary.usercompetency) {
        competency.usercompetencysummary.usercompetency.statusname = _addons_competency_services_competency_helper__WEBPACK_IMPORTED_MODULE_1__.AddonCompetencyHelper.getCompetencyStatusName(competency.usercompetencysummary.usercompetency.status);
      }
      _this4.contextLevel = "user" /* ContextLevel.USER */;
      _this4.contextInstanceId = source.user?.id || competency.usercompetencysummary.user.id;
      _this4.userCompetency = competency.usercompetencysummary.usercompetencyplan || competency.usercompetencysummary.usercompetency;
      return competency.usercompetencysummary;
    })();
  }
  /**
   * Fetch competency summary from a course source.
   *
   * @param source Course competencies source.
   * @returns Competency summary.
   */
  fetchCompetencySummaryFromCourse(source) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const competency = yield _addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_4__.AddonCompetency.getCompetencyInCourse(source.courseId, _this5.requireCompetencyId(), source.userId);
      _this5.coursemodules = competency.coursemodules;
      _this5.contextLevel = "course" /* ContextLevel.COURSE */;
      _this5.contextInstanceId = source.courseId;
      _this5.userCompetency = competency.usercompetencysummary.usercompetencycourse || competency.usercompetencysummary.usercompetency;
      return competency.usercompetencysummary;
    })();
  }
  /**
   * Log view.
   */
  performLogView() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.competency) {
        return;
      }
      const source = _this6.competencies.getSource();
      const compId = _this6.requireCompetencyId();
      const name = _this6.competency.competency.competency.shortname;
      const userId = source.user?.id;
      if (source instanceof _addons_competency_classes_competency_plan_competencies_source__WEBPACK_IMPORTED_MODULE_10__.AddonCompetencyPlanCompetenciesSource) {
        if (!_this6.planStatus) {
          return;
        }
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_4__.AddonCompetency.logCompetencyInPlanView(source.planId, compId, _this6.planStatus, name, userId));
        const wsName = _this6.planStatus === _addons_competency_constants__WEBPACK_IMPORTED_MODULE_7__.AddonCompetencyLearningPlanStatus.COMPLETE ? 'core_competency_user_competency_plan_viewed' : 'core_competency_user_competency_viewed_in_plan';
        _services_analytics__WEBPACK_IMPORTED_MODULE_13__.CoreAnalytics.logEvent({
          type: _services_analytics__WEBPACK_IMPORTED_MODULE_13__.CoreAnalyticsEventType.VIEW_ITEM,
          ws: wsName,
          name,
          data: {
            id: compId,
            category: 'competency',
            planid: source.planId,
            planstatus: _this6.planStatus,
            userid: userId
          },
          url: _static_url__WEBPACK_IMPORTED_MODULE_14__.CoreUrl.addParamsToUrl('/admin/tool/lp/user_competency_in_plan.php', {
            planid: source.planId,
            userid: userId,
            competencyid: compId
          })
        });
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_addons_competency_services_competency__WEBPACK_IMPORTED_MODULE_4__.AddonCompetency.logCompetencyInCourseView(source.courseId, compId, name, source.userId));
      _services_analytics__WEBPACK_IMPORTED_MODULE_13__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_13__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'core_competency_user_competency_viewed_in_course',
        name,
        data: {
          id: compId,
          category: 'competency',
          courseid: source.courseId,
          userid: userId
        },
        url: _static_url__WEBPACK_IMPORTED_MODULE_14__.CoreUrl.addParamsToUrl('/admin/tool/lp/user_competency_in_course.php', {
          courseid: source.courseId,
          competencyid: compId,
          userid: userId
        })
      });
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCompetencyCompetencyPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCompetencyCompetencyPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵdefineComponent"]({
    type: AddonCompetencyCompetencyPage,
    selectors: [["page-addon-competency-competency"]],
    decls: 15,
    vars: 14,
    consts: [["slot", "start"], [3, "text"], [1, "limited-width", 3, "core-swipe-navigation"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [3, "text", "contextLevel", "contextInstanceId"], [1, "ion-text-wrap"], ["slot", "start", 3, "user"], [1, "item-heading"], [1, "ion-text-wrap", "only-links"], ["core-link", "", 3, "href"], [4, "ngFor", "ngForOf"], [1, "as-link"], [1, "as-link", 3, "click"], ["class", "ion-text-wrap", "core-link", "", 3, "href", "capture", 4, "ngFor", "ngForOf"], ["core-link", "", 1, "ion-text-wrap", 3, "href", "capture"], ["slot", "start", 3, "modicon", "showAlt", "colorize"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end", "color", "success"], ["slot", "end", "color", "danger"], ["color", "dark", "slot", "end"], [1, "ion-margin-horizontal"], ["core-user-link", "", 1, "ion-text-wrap", 3, "userId", "courseId"], ["color", "dark"], [1, "ion-margin-top"], ["slot", "start", 3, "user", "linkProfile"]],
    template: function AddonCompetencyCompetencyPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](6, AddonCompetencyCompetencyPage_Conditional_6_Template, 4, 4, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](7, "ion-content", 2)(8, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵlistener"]("ionRefresh", function AddonCompetencyCompetencyPage_Template_ion_refresher_ionRefresh_8_listener($event) {
          return ctx.refreshCompetency($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelement"](9, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipe"](10, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementStart"](11, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](12, AddonCompetencyCompetencyPage_Conditional_12_Template, 6, 2, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](13, AddonCompetencyCompetencyPage_Conditional_13_Template, 21, 12, "ion-card");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditionalCreate"](14, AddonCompetencyCompetencyPage_Conditional_14_Template, 7, 4, "div");
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx.competency ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("core-swipe-navigation", ctx.competencies);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("disabled", !ctx.competencyLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵpipeBind1"](10, 12, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵproperty"]("hideUntil", ctx.competencyLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx.user ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx.competency ? 13 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵconditional"](ctx.competency ? 14 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_16__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_19__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_20__.IonBackButton, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_21__.CoreLoadingComponent, _core_components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_22__.CoreModIconComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_23__.CoreUserAvatarComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_24__.CoreFormatTextDirective, _core_directives_link__WEBPACK_IMPORTED_MODULE_25__.CoreLinkDirective, _core_directives_user_link__WEBPACK_IMPORTED_MODULE_26__.CoreUserLinkDirective, _core_directives_swipe_navigation__WEBPACK_IMPORTED_MODULE_27__.CoreSwipeNavigationDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_28__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_29__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_30__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
/**
 * Helper to manage swiping within a collection of competencies.
 */
_staticBlock();
class AddonCompetencyCompetenciesSwipeManager extends _classes_items_management_swipe_navigation_items_manager__WEBPACK_IMPORTED_MODULE_8__.CoreSwipeNavigationItemsManager {
  /**
   * @inheritdoc
   */
  getSelectedItemPathFromRoute(route) {
    return _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteParams(route).competencyId;
  }
}

/***/ },

/***/ 95990
/*!*******************************************************************!*\
  !*** ./src/core/classes/items-management/routed-items-manager.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreRoutedItemsManager: () => (/* binding */ CoreRoutedItemsManager)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _items_manager__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./items-manager */ 42022);
/* harmony import */ var _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./routed-items-manager-sources-tracker */ 83696);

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



/**
 * Helper to manage a collection of items in a page.
 */
class CoreRoutedItemsManager extends _items_manager__WEBPACK_IMPORTED_MODULE_2__.CoreItemsManager {
  /**
   * @inheritdoc
   */
  setSource(newSource) {
    if (this.source) {
      _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.removeReference(this.source.instance, this);
    }
    if (newSource) {
      _routed_items_manager_sources_tracker__WEBPACK_IMPORTED_MODULE_3__.CoreRoutedItemsManagerSourcesTracker.addReference(newSource, this);
    }
    super.setSource(newSource);
  }
  /**
   * Get the path of the selected item.
   *
   * @param route Page route, if any.
   * @returns Path of the selected item.
   */
  getSelectedItemPath(route) {
    if (!route) {
      return null;
    }
    return this.getSelectedItemPathFromRoute(route);
  }
  /**
   * Update the selected item given the current route.
   *
   * @param route Current route.
   */
  updateSelectedItem(route = null) {
    route = route ?? this.getCurrentPageRoute() ?? null;
    const selectedItemPath = this.getSelectedItemPath(route);
    const selectedItem = selectedItemPath ? this.itemsMap?.[selectedItemPath] ?? null : null;
    this.setSelectedItem(selectedItem);
  }
  /**
   * Navigate to an item in the collection.
   *
   * @param item Item.
   * @param options Navigation options.
   */
  navigateToItem(_x) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (item, options = {}) {
      // Get current route in the page.
      const route = _this.getCurrentPageRoute();
      if (route === null) {
        return;
      }
      // If this item is already selected, do nothing.
      const itemPath = _this.getSource().getItemPath(item);
      const selectedItemPath = _this.getSelectedItemPath(route);
      if (selectedItemPath === itemPath) {
        return;
      }
      // Navigate to item.
      const params = _this.getSource().getItemQueryParams(item);
      const pathPrefix = selectedItemPath ? selectedItemPath.split('/').fill('../').join('') : '';
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigate(pathPrefix + itemPath, {
        params,
        ...options
      });
    }).apply(this, arguments);
  }
  /**
   * Navigate to the index page.
   *
   * @param options Navigation options.
   */
  navigateToIndex() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (options = {}) {
      // Get current route in the page.
      const route = _this2.getCurrentPageRoute();
      if (route === null) {
        return;
      }
      // If the current page is already the index, do nothing.
      const selectedItemPath = _this2.getSelectedItemPath(route);
      if (selectedItemPath === null) {
        return;
      }
      // Navigate to index.
      const indexPath = selectedItemPath ? selectedItemPath.split('/').fill('../').join('') : '';
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_1__.CoreNavigator.navigate(indexPath, options);
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  onSourceItemsUpdated(items) {
    super.onSourceItemsUpdated(items);
    const selectedItem = this.selectedItem;
    if (selectedItem !== null && items.some(item => item === selectedItem)) {
      return;
    }
    this.updateSelectedItem();
  }
  /**
   * @inheritdoc
   */
  getItemId(item) {
    return this.getSource().getItemPath(item);
  }
}

/***/ }

}]);
//# sourceMappingURL=src_addons_competency_pages_competency_competency_ts-src_core_classes_items-management_routed-1dde3d.js.map