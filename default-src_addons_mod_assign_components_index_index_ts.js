"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_assign_components_index_index_ts"],{

/***/ 78497
/*!*********************************************************!*\
  !*** ./src/addons/mod/assign/components/index/index.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignIndexComponent: () => (/* binding */ AddonModAssignIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_assign__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../services/assign */ 5505);
/* harmony import */ var _services_assign_offline__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/assign-offline */ 4175);
/* harmony import */ var _services_assign_sync__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../services/assign-sync */ 75217);
/* harmony import */ var _submission_submission__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../submission/submission */ 81679);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../constants */ 66016);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_file_file__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/components/file/file */ 6128);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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

































const _c0 = a0 => ({
  count: a0
});
function AddonModAssignIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModAssignIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](2, "ion-icon", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModAssignIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("action", function AddonModAssignIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModAssignIndexComponent_Conditional_5_core_file_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "core-file", 10);
  }
  if (rf & 2) {
    const file_r4 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("file", file_r4)("component", ctx_r1.component)("componentId", ctx_r1.componentId);
  }
}
function AddonModAssignIndexComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](1, AddonModAssignIndexComponent_Conditional_5_core_file_1_Template, 1, 3, "core-file", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx_r1.assign.introattachments);
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.no"));
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.yes"));
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.timeremaining"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.timeRemaining);
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.latesubmissions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.lateSubmissions);
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.numberofteams"));
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "addon.mod_assign.numberofparticipants"));
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](2, 1, "addon.mod_assign.numberofparticipantscountdescription", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](4, _c0, ctx_r1.summary.participantcount)), " ");
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](2, 1, "addon.mod_assign.numberofteamscountdescription", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](4, _c0, ctx_r1.summary.participantcount)), " ");
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.goToSubmissionList());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](2, AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Conditional_2_Template, 3, 3, "p", 14)(3, AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Conditional_3_Template, 3, 3, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](4, "ion-badge", 19)(5, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](7, AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Conditional_7_Template, 3, 6, "span", 21)(8, AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Conditional_8_Template, 3, 6, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.assign.teamsubmission ? 2 : 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.summary.participantcount);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx_r1.assign.teamsubmission ? 7 : 8);
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_1_Conditional_0_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r8);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.goToSubmissionList(ctx_r1.submissionStatusDraft, !!ctx_r1.summary.submissiondraftscount));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "ion-badge", 19)(6, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](8, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵclassProp"]("hide-detail", !ctx_r1.summary.submissiondraftscount);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("detail", true)("button", ctx_r1.summary.submissiondraftscount);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 7, "addon.mod_assign.numberofdraftsubmissions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.summary.submissiondraftscount);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](10, 9, "addon.mod_assign.numberofdraftsubmissionscountdescription", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](12, _c0, ctx_r1.summary.submissiondraftscount)), " ");
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_1_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_1_Conditional_12_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r9);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.goToSubmissionList(ctx_r1.needGrading, ctx_r1.needsGradingAvailable));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-label")(2, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "ion-badge", 19)(6, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](8, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵclassProp"]("hide-detail", !ctx_r1.needsGradingAvailable);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("detail", true)("button", ctx_r1.needsGradingAvailable);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 7, "addon.mod_assign.numberofsubmissionsneedgrading"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.summary.submissionsneedgradingcount);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](10, 9, "addon.mod_assign.numberofsubmissionsneedgradingcountdescription", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](12, _c0, ctx_r1.summary.submissionsneedgradingcount)), " ");
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](0, AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_1_Conditional_0_Template, 11, 14, "ion-item", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-item", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("click", function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_1_Template_ion_item_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.goToSubmissionList(ctx_r1.submissionStatusSubmitted, !!ctx_r1.summary.submissionssubmittedcount));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](2, "ion-label")(3, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](6, "ion-badge", 19)(7, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](9, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](12, AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_1_Conditional_12_Template, 11, 14, "ion-item", 22);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.assign.submissiondrafts ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵclassProp"]("hide-detail", !ctx_r1.summary.submissionssubmittedcount);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("detail", true)("button", ctx_r1.summary.submissionssubmittedcount);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](5, 9, "addon.mod_assign.numberofsubmittedassignments"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](ctx_r1.summary.submissionssubmittedcount);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind2"](11, 11, "addon.mod_assign.numberofsubmittedassignmentscountdescription", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](14, _c0, ctx_r1.summary.submissionssubmittedcount)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx_r1.assign.teamsubmission ? 12 : -1);
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](0, AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_0_Template, 9, 4, "ion-item", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModAssignIndexComponent_Conditional_6_Conditional_11_Conditional_1_Template, 13, 16);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.summary.participantcount ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.summary.submissionsenabled ? 1 : -1);
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "core-alert-card", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 1, "addon.mod_assign." + ctx_r1.summary.warnofungroupedusers));
  }
}
function AddonModAssignIndexComponent_Conditional_6_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](1, "core-course-module-navigation", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("courseId", ctx_r1.courseId)("currentModuleId", ctx_r1.module.id);
  }
}
function AddonModAssignIndexComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-list", 11)(1, "core-group-selector", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayListener"]("selectedChange", function AddonModAssignIndexComponent_Conditional_6_Template_core_group_selector_selectedChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayBindingSet"](ctx_r1.group, $event) || (ctx_r1.group = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("selectedChange", function AddonModAssignIndexComponent_Conditional_6_Template_core_group_selector_selectedChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵresetView"](ctx_r1.setGroup(ctx_r1.group));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](2, "ion-item", 13)(3, "ion-label")(4, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](7, AddonModAssignIndexComponent_Conditional_6_Conditional_7_Template, 3, 3, "p")(8, AddonModAssignIndexComponent_Conditional_6_Conditional_8_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](9, AddonModAssignIndexComponent_Conditional_6_Conditional_9_Template, 7, 4, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](10, AddonModAssignIndexComponent_Conditional_6_Conditional_10_Template, 7, 4, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](11, AddonModAssignIndexComponent_Conditional_6_Conditional_11_Template, 2, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](12, AddonModAssignIndexComponent_Conditional_6_Conditional_12_Template, 2, 3, "core-alert-card", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](13, AddonModAssignIndexComponent_Conditional_6_Conditional_13_Template, 2, 2, "div", 16);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("groupInfo", ctx_r1.groupInfo);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayProperty"]("selected", ctx_r1.group);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("courseId", ctx_r1.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](6, 10, "core.course.hiddenfromstudents"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.module.visible ? 7 : 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.timeRemaining ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.lateSubmissions ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.summary ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r1.assign.teamsubmission && ctx_r1.summary && ctx_r1.summary.warnofungroupedusers ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx_r1.showLoading ? 13 : -1);
  }
}
function AddonModAssignIndexComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "addon-mod-assign-submission", 5);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("courseId", ctx_r1.courseId)("moduleId", ctx_r1.module.id);
  }
}
/**
 * Component that displays an assignment.
 */
class AddonModAssignIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_3__.CoreCourseModuleMainActivityComponent {
  constructor() {
    super();
    this.submissionComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_submission_submission__WEBPACK_IMPORTED_MODULE_14__.AddonModAssignSubmissionComponent, ...(ngDevMode ? [{
      debugName: "submissionComponent"
    }] : []));
    this.component = _constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_COMPONENT_LEGACY;
    this.pluginName = _constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_MODNAME;
    this.canViewAllSubmissions = false; // Whether the user can view all submissions.
    this.canViewOwnSubmission = false; // Whether the user can view their own submission.
    this.needsGradingAvailable = false; // Whether we can see the submissions that need grading.
    this.groupInfo = {
      groups: [],
      separateGroups: false,
      visibleGroups: false,
      defaultGroupId: 0,
      canAccessAllGroups: false
    };
    // Status.
    this.submissionStatusSubmitted = "submitted" /* AddonModAssignListFilterName.SUBMITTED */;
    this.submissionStatusDraft = "draft" /* AddonModAssignListFilterName.DRAFT */;
    this.needGrading = "needgrading" /* AddonModAssignListFilterName.NEED_GRADING */;
    this.syncEventName = _constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_AUTO_SYNCED;
    this.currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getRequiredCurrentSite();
    this.currentUserId = this.currentSite.getUserId();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this);
      // Listen to events.
      _this.savedObserver = _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_SUBMISSION_SAVED_EVENT, data => {
        if (_this.assign && data.assignmentId == _this.assign.id && data.userId == _this.currentUserId) {
          // Assignment submission saved, refresh data.
          _this.showLoadingAndRefresh(true, false);
        }
      }, _this.siteId);
      _this.savedObserver = _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_SUBMISSION_REMOVED_EVENT, data => {
        if (_this.assign && data.assignmentId == _this.assign.id && data.userId == _this.currentUserId) {
          // Assignment submission removed, refresh data.
          _this.showLoadingAndRefresh(true, false);
        }
      }, _this.siteId);
      _this.submittedObserver = _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_SUBMITTED_FOR_GRADING_EVENT, data => {
        if (_this.assign && data.assignmentId == _this.assign.id && data.userId == _this.currentUserId) {
          // Assignment submitted, check completion.
          _this.checkCompletion();
          // Reload data since it can have offline data now.
          _this.showLoadingAndRefresh(true, false);
        }
      }, _this.siteId);
      _this.gradedObserver = _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_GRADED_EVENT, data => {
        if (_this.assign && data.assignmentId == _this.assign.id && data.userId == _this.currentUserId) {
          // Assignment graded, refresh data.
          _this.showLoadingAndRefresh(true, false);
        }
      }, _this.siteId);
      _this.startedObserver = _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_STARTED_EVENT, data => {
        if (_this.assign && data.assignmentId == _this.assign.id) {
          // Assignment submission started, refresh data.
          _this.showLoadingAndRefresh(false, false);
        }
      }, _this.siteId);
      yield _this.loadContent(false, true);
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent(_x) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      // Get assignment data.
      _this2.assign = yield _services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.getAssignment(_this2.courseId, _this2.module.id);
      _this2.dataRetrieved.emit(_this2.assign);
      _this2.description = _this2.assign.intro;
      if (sync) {
        // Try to synchronize the assign.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(_this2.syncActivity(showErrors));
      }
      // Check if there's any offline data for this assign.
      _this2.hasOffline = yield _services_assign_offline__WEBPACK_IMPORTED_MODULE_12__.AddonModAssignOffline.hasAssignOfflineData(_this2.assign.id);
      // Get assignment submissions.
      const submissions = yield _services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.getSubmissions(_this2.assign.id, {
        cmId: _this2.module.id
      });
      const time = _static_time__WEBPACK_IMPORTED_MODULE_7__.CoreTime.timestamp();
      _this2.canViewAllSubmissions = submissions.canviewsubmissions;
      if (submissions.canviewsubmissions) {
        // Calculate the messages to display about time remaining and late submissions.
        _this2.timeRemaining = '';
        _this2.lateSubmissions = '';
        if (_this2.assign.duedate > 0) {
          if (_this2.assign.duedate - time <= 0) {
            _this2.timeRemaining = _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_assign.assignmentisdue');
          } else {
            _this2.timeRemaining = _static_time__WEBPACK_IMPORTED_MODULE_7__.CoreTime.formatTime(_this2.assign.duedate - time);
          }
          if (_this2.assign.duedate < time) {
            if (_this2.assign.cutoffdate) {
              if (_this2.assign.cutoffdate > time) {
                _this2.lateSubmissions = _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_assign.latesubmissionsaccepted', {
                  $a: _static_time__WEBPACK_IMPORTED_MODULE_7__.CoreTime.userDate(_this2.assign.cutoffdate * 1000)
                });
              } else {
                _this2.lateSubmissions = _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('addon.mod_assign.nomoresubmissionsaccepted');
              }
            }
          }
        }
        // Check if groupmode is enabled to avoid showing wrong numbers.
        _this2.groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_4__.CoreGroups.getActivityGroupInfo(_this2.assign.cmid, false);
        yield _this2.setGroup(_services_groups__WEBPACK_IMPORTED_MODULE_4__.CoreGroups.validateGroupId(_this2.group, _this2.groupInfo));
        return;
      }
      try {
        // Check if the user can view their own submission.
        yield _services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.getSubmissionStatus(_this2.assign, {
          cmId: _this2.module.id
        });
        _this2.canViewOwnSubmission = true;
      } catch (error) {
        _this2.canViewOwnSubmission = false;
        if (error.errorcode !== 'nopermission') {
          throw error;
        }
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.assign) {
        return; // Shouldn't happen.
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(_services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.logView(_this3.assign.id));
      _this3.analyticsLogEvent('mod_assign_view_assign');
      if (_this3.canViewAllSubmissions) {
        // User can see all submissions, log grading view.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(_services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.logGradingView(_this3.assign.id));
        _this3.analyticsLogEvent('mod_assign_view_grading_table', {
          sendUrl: false
        });
      } else if (_this3.canViewOwnSubmission) {
        // User can only see their own submission, log view the user submission.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(_services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.logSubmissionView(_this3.assign.id));
        _this3.analyticsLogEvent('mod_assign_view_submission_status', {
          sendUrl: false
        });
      }
    })();
  }
  /**
   * Set group to see the summary.
   *
   * @param groupId Group ID.
   * @returns Resolved when done.
   */
  setGroup() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (groupId = 0) {
      _this4.group = groupId;
      if (!_this4.assign) {
        return;
      }
      const submissionStatus = yield _services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.getSubmissionStatus(_this4.assign, {
        groupId: _this4.group,
        cmId: _this4.module.id
      });
      _this4.summary = submissionStatus.gradingsummary;
      if (!_this4.summary) {
        _this4.needsGradingAvailable = false;
        return;
      }
      if (_this4.summary.warnofungroupedusers === true) {
        _this4.summary.warnofungroupedusers = 'ungroupedusers';
      } else {
        switch (_this4.summary.warnofungroupedusers) {
          case _constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_WARN_GROUPS_REQUIRED:
            _this4.summary.warnofungroupedusers = 'ungroupedusers';
            break;
          case _constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_WARN_GROUPS_OPTIONAL:
            _this4.summary.warnofungroupedusers = 'ungroupedusersoptional';
            break;
          default:
            _this4.summary.warnofungroupedusers = '';
            break;
        }
      }
      _this4.needsGradingAvailable = _this4.summary.submissionsneedgradingcount > 0;
    }).apply(this, arguments);
  }
  /**
   * Go to view a list of submissions.
   *
   * @param status Status to see.
   * @param hasSubmissions If the status has any submission.
   */
  goToSubmissionList(status, hasSubmissions = false) {
    if (status !== undefined && !hasSubmissions) {
      return;
    }
    const params = {
      groupId: this.group || 0,
      moduleName: this.moduleName
    };
    if (status !== undefined) {
      params.status = status;
    }
    _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_ASSIGN_PAGE_NAME}/${this.courseId}/${this.module.id}/submission`, {
      params
    });
  }
  /**
   * @inheritdoc
   */
  hasSyncSucceed(result) {
    if (result.updated) {
      this.submissionComponent()?.invalidateAndRefresh(false);
    }
    return result.updated;
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.invalidateAssignmentData(_this5.courseId));
      // Invalidate before component becomes null.
      promises.push(_this5.submissionComponent()?.invalidateAndRefresh(true) || Promise.resolve());
      if (_this5.assign) {
        promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.invalidateAllSubmissionData(_this5.assign.id));
        if (_this5.canViewAllSubmissions) {
          promises.push(_services_assign__WEBPACK_IMPORTED_MODULE_11__.AddonModAssign.invalidateSubmissionStatusData(_this5.assign.id, undefined, _this5.group));
        }
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  isRefreshSyncNeeded(syncEventData) {
    if (!this.assign || syncEventData.assignId != this.assign.id) {
      return false;
    }
    if (syncEventData.warnings && syncEventData.warnings.length) {
      _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_16__.CoreAlerts.show({
        message: syncEventData.warnings[0]
      });
    }
    return true;
  }
  /**
   * @inheritdoc
   */
  sync() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.assign) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_2__.CoreError('Cannot sync without a assign.');
      }
      return _services_assign_sync__WEBPACK_IMPORTED_MODULE_13__.AddonModAssignSync.syncAssign(_this6.assign.id);
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.savedObserver?.off();
    this.submittedObserver?.off();
    this.gradedObserver?.off();
    this.startedObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignIndexComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignIndexComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵdefineComponent"]({
    type: AddonModAssignIndexComponent,
    selectors: [["addon-mod-assign-index"]],
    viewQuery: function AddonModAssignIndexComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵviewQuerySignal"](ctx.submissionComponent, _submission_submission__WEBPACK_IMPORTED_MODULE_14__.AddonModAssignSubmissionComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵqueryAdvance"]();
      }
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵInheritDefinitionFeature"]],
    decls: 8,
    vars: 11,
    consts: [["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId", "hasDataToSync"], ["description", ""], [3, "courseId", "moduleId"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], [3, "file", "component", "componentId", 4, "ngFor", "ngForOf"], [3, "file", "component", "componentId"], [1, "core-list-align-detail-right"], [3, "selectedChange", "groupInfo", "selected", "courseId"], [1, "ion-text-wrap"], [1, "item-heading"], ["type", "info", 3, "message"], ["collapsible-footer", "", "slot", "fixed"], ["button", "", 1, "ion-text-wrap", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "end", "color", "primary"], ["aria-hidden", "true"], [1, "sr-only"], [1, "ion-text-wrap", 3, "hide-detail", "detail", "button"], [1, "ion-text-wrap", 3, "click", "detail", "button"], [3, "courseId", "currentModuleId"]],
    template: function AddonModAssignIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonModAssignIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 1)(2, AddonModAssignIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](3, "core-loading", 2)(4, "core-course-module-info", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("completionChanged", function AddonModAssignIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          return ctx.onCompletionChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, AddonModAssignIndexComponent_Conditional_5_Template, 2, 1, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, AddonModAssignIndexComponent_Conditional_6_Template, 14, 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](7, AddonModAssignIndexComponent_Conditional_7_Template, 1, 2, "addon-mod-assign-submission", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("module", ctx.module)("description", ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId)("hasDataToSync", ctx.hasOffline);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.assign && (ctx.assign.introattachments == null ? null : ctx.assign.introattachments.length) && !ctx.assign.submissionattachments ? 5 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.assign && ctx.canViewAllSubmissions ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!ctx.showLoading && !ctx.canViewAllSubmissions && ctx.canViewOwnSubmission ? 7 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_17__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonList, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_24__.CoreAlertCardComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_25__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_26__.CoreContextMenuItemComponent, _core_components_file_file__WEBPACK_IMPORTED_MODULE_27__.CoreFileComponent, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_28__.CoreGroupSelectorComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_29__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_30__.CoreNavBarButtonsComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_31__.CoreFaIconDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_32__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_33__.CoreUpdateNonReactiveAttributesDirective, _submission_submission__WEBPACK_IMPORTED_MODULE_14__.AddonModAssignSubmissionComponent, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_18__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_19__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_34__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 69006
/*!*********************************************************************!*\
  !*** ./src/core/features/course/classes/main-activity-component.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleMainActivityComponent: () => (/* binding */ CoreCourseModuleMainActivityComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _main_resource_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./main-resource-component */ 23063);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_course__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/course */ 44682);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../services/course-module-helper */ 95384);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);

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











/**
 * Template class to easily create CoreCourseModuleMainComponent of activities.
 */
class CoreCourseModuleMainActivityComponent extends _main_resource_component__WEBPACK_IMPORTED_MODULE_3__.CoreCourseModuleMainResourceComponent {
  constructor() {
    super(...arguments);
    this.moduleName = ''; // Translated module name. Calculated from pluginName.
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_ionic_angular__WEBPACK_IMPORTED_MODULE_2__.IonContent);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _superprop_getNgOnInit().call(_this);
      _this.hasOffline = false;
      _this.moduleName = _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.translateModuleName(_this.pluginName || _this.moduleName || '');
      if (_this.syncEventName) {
        // Refresh data if this discussion is synchronized automatically.
        _this.syncObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_this.syncEventName, data => {
          _this.autoSyncEventReceived(data);
        }, _this.siteId);
      }
    })();
  }
  /**
   * Compares sync event data with current data to check if refresh content is needed.
   *
   * @param syncEventData Data received on sync observer.
   * @returns True if refresh is needed, false otherwise.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  isRefreshSyncNeeded(syncEventData) {
    return false;
  }
  /**
   * An autosync event has been received, check if refresh is needed and update the view.
   *
   * @param syncEventData Data receiven on sync observer.
   */
  autoSyncEventReceived(syncEventData) {
    if (this.isRefreshSyncNeeded(syncEventData)) {
      // Refresh the data.
      this.showLoadingAndRefresh(false);
    }
  }
  /**
   * Perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  refreshContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      if (!_this2.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(Promise.all([_this2.invalidateContent(), _this2.showCompletion ? _services_course__WEBPACK_IMPORTED_MODULE_5__.CoreCourse.invalidateModule(_this2.module.id) : undefined]));
      yield _this2.loadContent(true, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the load content function.
   *
   * @param sync If the fetch needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndFetch() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (sync = false, showErrors = false) {
      _this3.showLoading = true;
      _this3.content?.scrollToTop();
      yield _this3.loadContent(false, sync, showErrors);
    }).apply(this, arguments);
  }
  /**
   * Show loading and perform the refresh content function.
   *
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Resolved when done.
   */
  showLoadingAndRefresh(sync = false, showErrors = false) {
    this.showLoading = true;
    this.content?.scrollToTop();
    return this.refreshContent(sync, showErrors);
  }
  /**
   * Download the component contents.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  fetchContent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false, sync = false, showErrors = false) {
      return;
    }).apply(this, arguments);
  }
  /**
   * Loads the component contents and shows the corresponding error.
   *
   * @param refresh Whether we're refreshing data.
   * @param sync If the refresh needs syncing.
   * @param showErrors Whether to show errors to the user or hide them.
   * @returns Promise resolved when done.
   */
  loadContent(_x) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      if (!_this4.module) {
        // This can happen if course format changes from single activity to weekly/topics.
        return;
      }
      try {
        if (refresh && _this4.showCompletion) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_6__.CorePromiseUtils.ignoreErrors(_this4.fetchModule());
        }
        yield _this4.fetchContent(refresh, sync, showErrors);
        _this4.finishSuccessfulFetch();
      } catch (error) {
        if (!refresh && !_services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getCurrentSite()?.isOfflineDisabled() && _services_course_module_helper__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleHelper.isNotFoundError(error)) {
          // Module not found, retry without using cache.
          return yield _this4.refreshContent(sync);
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant(_this4.fetchContentDefaultError)
        });
      } finally {
        _this4.showLoading = false;
      }
    }).apply(this, arguments);
  }
  /**
   * Performs the sync of the activity.
   *
   * @returns Promise resolved when done.
   */
  sync() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return {
        updated: false,
        warnings: []
      };
    })();
  }
  /**
   * Checks if sync has updated data on the server.
   *
   * @param result Data returned on the sync function.
   * @returns If data has been updated or not.
   */
  hasSyncSucceed(result) {
    return result.updated;
  }
  /**
   * Tries to synchronize the activity.
   *
   * @param showErrors If show errors to the user of hide them.
   * @returns Promise resolved with true if sync hast updated data to the server, false otherwise.
   */
  syncActivity() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (showErrors = false) {
      try {
        const result = yield _this5.sync();
        if (result.warnings.length) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.show({
            message: result.warnings[0]
          });
        }
        return _this5.hasSyncSucceed(result);
      } catch (error) {
        if (showErrors) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.errorsync')
          });
        }
        return false;
      }
    }).apply(this, arguments);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.syncObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreCourseModuleMainActivityComponent_BaseFactory;
    return function CoreCourseModuleMainActivityComponent_Factory(__ngFactoryType__) {
      return (ɵCoreCourseModuleMainActivityComponent_BaseFactory || (ɵCoreCourseModuleMainActivityComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetInheritedFactory"](CoreCourseModuleMainActivityComponent)))(__ngFactoryType__ || CoreCourseModuleMainActivityComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: CoreCourseModuleMainActivityComponent,
    selectors: [["ng-component"]],
    inputs: {
      group: "group"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵInheritDefinitionFeature"]],
    decls: 0,
    vars: 0,
    template: function CoreCourseModuleMainActivityComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_assign_components_index_index_ts.js.map