"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_assign_components_edit-feedback-modal_edit-feedback-modal_ts"],{

/***/ 66469
/*!*************************************************************************************!*\
  !*** ./src/addons/mod/assign/components/edit-feedback-modal/edit-feedback-modal.ts ***!
  \*************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModAssignEditFeedbackModalComponent: () => (/* binding */ AddonModAssignEditFeedbackModalComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_assign__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/assign */ 5505);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _feedback_plugin_feedback_plugin__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../feedback-plugin/feedback-plugin */ 29905);
/* harmony import */ var _core_utils_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/utils/types */ 20523);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../constants */ 66016);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../services/assign-helper */ 20218);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_assign_sync__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/assign-sync */ 75217);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _services_assign_offline__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../services/assign-offline */ 4175);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @features/grades/services/grades-helper */ 97383);
/* harmony import */ var _services_lang__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/lang */ 72881);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
































const _c0 = ["editFeedbackForm"];
const _c1 = a0 => ({
  $a: a0
});
const _c2 = a0 => ({
  header: a0
});
const _c3 = (a0, a1) => ({
  "current": a0,
  "total": a1
});
const _c4 = a0 => ({
  "$a": a0
});
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-input", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Conditional_0_Template_ion_input_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](ctx_r2.grade.grade, $event) || (ctx_r2.grade.grade = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.grade.grade);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("max", ctx_r2.gradeInfo.grade)("lang", ctx_r2.grade.lang)("label", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind2"](2, 6, "addon.mod_assign.gradeoutof", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](11, _c1, ctx_r2.gradeInfo.grade)))("disabled", ctx_r2.grade.disabled)("helperText", ctx_r2.grade.disabled ? _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 9, "addon.mod_assign.gradelocked") : null);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Conditional_1_ion_select_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-select-option", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const grade_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("value", grade_r5.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", grade_r5.label, " ");
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-select", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Conditional_1_Template_ion_select_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](ctx_r2.grade.grade, $event) || (ctx_r2.grade.grade = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](4, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](7, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Conditional_1_ion_select_option_7_Template, 2, 2, "ion-select-option", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.grade.grade);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("disabled", ctx_r2.grade.disabled)("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 6, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](12, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 8, "core.gradenoun")));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](6, 10, "core.gradenoun"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", ctx_r2.grade.scale);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Conditional_0_Template, 4, 13, "ion-item", 7)(1, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Conditional_1_Template, 8, 14, "ion-item", 7);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r2.grade.scale ? 0 : 1);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_ion_item_3_Conditional_1_ion_select_option_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-select-option", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const grade_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("value", grade_r8.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", grade_r8.label, " ");
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_ion_item_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-select", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModAssignEditFeedbackModalComponent_Conditional_12_ion_item_3_Conditional_1_Template_ion_select_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r6);
      const outcome_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]().$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](outcome_r7.selectedId, $event) || (outcome_r7.selectedId = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](2, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](4, AddonModAssignEditFeedbackModalComponent_Conditional_12_ion_item_3_Conditional_1_ion_select_option_4_Template, 2, 2, "ion-select-option", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const outcome_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", outcome_r7.selectedId);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("disabled", !!outcome_r7.disabled)("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](1, 6, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](8, _c2, outcome_r7.name));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](outcome_r7.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", outcome_r7.options);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_ion_item_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const outcome_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](outcome_r7.selected);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_ion_item_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModAssignEditFeedbackModalComponent_Conditional_12_ion_item_3_Conditional_1_Template, 5, 10, "ion-select", 15)(2, AddonModAssignEditFeedbackModalComponent_Conditional_12_ion_item_3_Conditional_2_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const outcome_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](outcome_r7.itemNumber ? 1 : 2);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate2"]("", ctx_r2.grade.unreleasedGrade, " / ", ctx_r2.gradeInfo.grade);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](ctx_r2.grade.unreleasedGrade);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](5, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_4_Conditional_5_Template, 2, 2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](6, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_4_Conditional_6_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 3, "addon.mod_assign.currentassigngrade"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.grade.method !== "simple" || !ctx_r2.grade.scale ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.grade.method === "simple" && ctx_r2.grade.scale ? 6 : -1);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](0, "ion-icon", 20);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](0);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", ctx_r2.grade.scale[ctx_r2.grade.gradebookGrade].label, " ");
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](0);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", ctx_r2.grade.gradebookGrade, " ");
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_6_Conditional_0_Template, 1, 0, "ion-icon", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_6_Conditional_2_Template, 1, 1)(3, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_6_Conditional_3_Template, 1, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.grade.penalty ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.grade.scale ? 2 : 3);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](0, " - ");
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", ctx_r2.grade.penalty, " ");
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](5, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](6, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_6_Template, 4, 2)(7, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_7_Template, 1, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](8, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Conditional_8_Template, 2, 1, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 3, "addon.mod_assign.currentgrade"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.grade.gradebookGrade ? 6 : 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.grade.penalty ? 8 : -1);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_6_addon_mod_assign_feedback_plugin_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](0, "addon-mod-assign-feedback-plugin", 8);
  }
  if (rf & 2) {
    const plugin_r9 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("assign", ctx_r2.assign)("submission", ctx_r2.userSubmission)("userId", ctx_r2.submitId)("plugin", plugin_r9)("canEdit", true)("edit", true);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](0, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_6_addon_mod_assign_feedback_plugin_0_Template, 1, 6, "addon-mod-assign-feedback-plugin", 21);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", ctx_r2.feedback.plugins);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-toggle", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_7_Template_ion_toggle_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](ctx_r2.grade.applyToAll, $event) || (ctx_r2.grade.applyToAll = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](2, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.grade.applyToAll);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 3, "addon.mod_assign.groupsubmissionsettings"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](7, 5, "addon.mod_assign.applytoteam"));
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_8_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind2"](2, 1, "addon.mod_assign.outof", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](7, _c4, _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction2"](4, _c3, ctx_r2.currentAttemptNumber, ctx_r2.maxAttemptsText))), " ");
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind2"](2, 1, "addon.mod_assign.outof", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](7, _c4, _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction2"](4, _c3, ctx_r2.currentAttemptNumber, ctx_r2.assign.maxattempts))), " ");
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_8_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item")(1, "ion-toggle", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_8_Conditional_11_Template_ion_toggle_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r11);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](ctx_r2.grade.addAttempt, $event) || (ctx_r2.grade.addAttempt = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.grade.addAttempt);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 2, "addon.mod_assign.addattempt"));
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 7)(1, "ion-label")(2, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](5, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_8_Conditional_5_Template, 3, 9, "p")(6, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_8_Conditional_6_Template, 3, 9, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](11, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_8_Conditional_11_Template, 5, 4, "ion-item");
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 5, "addon.mod_assign.attemptsettings"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.assign.maxattempts === ctx_r2.unlimitedAttempts ? 5 : 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](9, 7, "addon.mod_assign.attemptreopenmethod"), ": ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](10, 9, "addon.mod_assign.attemptreopenmethod_" + ctx_r2.assign.attemptreopenmethod), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.allowAddAttempt ? 11 : -1);
  }
}
function AddonModAssignEditFeedbackModalComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "form", 5, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_2_Template, 2, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](3, AddonModAssignEditFeedbackModalComponent_Conditional_12_ion_item_3_Template, 3, 1, "ion-item", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](4, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_4_Template, 7, 5, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](5, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_5_Template, 9, 5, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](6, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_6_Template, 1, 1, "addon-mod-assign-feedback-plugin", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](7, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_7_Template, 8, 7, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](8, AddonModAssignEditFeedbackModalComponent_Conditional_12_Conditional_8_Template, 12, 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](9, "ion-button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModAssignEditFeedbackModalComponent_Conditional_12_Template_ion_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.submitGrade());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.grade.method === "simple" ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", ctx_r2.gradeInfo.outcomes);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.gradeInfo && ctx_r2.grade.unreleasedGrade !== undefined ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.grade.method === "simple" ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.feedback ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.assign.teamsubmission ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.assign.maxattempts !== 1 ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](11, 8, "core.gradeverb"), " ");
  }
}
/**
 * Modal that allows editing a submission feedback.
 */
class AddonModAssignEditFeedbackModalComponent {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('editFeedbackForm', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.grade = {
      method: '',
      modified: 0,
      addAttempt: false,
      applyToAll: false,
      lang: 'en',
      disabled: false
    }; // Data about the grade.
    this.loaded = false;
    this.allowAddAttempt = false; // Allow adding a new attempt when grading.
    this.unlimitedAttempts = _constants__WEBPACK_IMPORTED_MODULE_8__.ADDON_MOD_ASSIGN_UNLIMITED_ATTEMPTS;
    this.currentAttemptNumber = 0; // The current attempt number.
    this.maxAttemptsText = ''; // The text for maximum attempts.
    this.hasOfflineGrade = false;
    this.isDestroyed = false; // Whether the component has been destroyed.
    this.originalGrades = {
      addAttempt: false,
      applyToAll: false,
      outcomes: {}
    }; // Object with the original grade data, to check for changes.
    this.siteId = _services_sites__WEBPACK_IMPORTED_MODULE_14__.CoreSites.getCurrentSiteId();
    this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_14__.CoreSites.getCurrentSiteUserId();
    this.maxAttemptsText = _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('addon.mod_assign.unlimitedattempts');
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.setGradeSyncBlocked(true);
    this.fetchData();
  }
  /**
   * Fetch all the data required for the view.
   */
  fetchData() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        if (_this.userSubmission) {
          _this.currentAttemptNumber = _this.userSubmission.attemptnumber + 1;
        }
        _this.grade = {
          method: '',
          modified: 0,
          addAttempt: false,
          applyToAll: false,
          lang: '',
          disabled: false
        };
        _this.originalGrades = {
          addAttempt: false,
          applyToAll: false,
          outcomes: {}
        };
        // Do not override already loaded grade.
        if (_this.feedback?.grade?.grade && !_this.grade.grade) {
          const parsedGrade = parseFloat(_this.feedback.grade.grade);
          _this.grade.grade = parsedGrade >= 0 ? parsedGrade : undefined;
          _this.grade.gradebookGrade = _static_utils__WEBPACK_IMPORTED_MODULE_7__.CoreUtils.formatFloat(_this.grade.grade);
          _this.originalGrades.grade = _this.grade.grade;
        }
        // Get the grade for the assign.
        _this.gradeInfo = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_9__.CoreCourse.getModuleBasicGradeInfo(_this.moduleId);
        const assign = _this.assign;
        // Treat the grade info.
        yield _this.treatGradeInfo(assign);
        const isManual = assign.attemptreopenmethod === "manual" /* AddonModAssignAttemptReopenMethodValues.MANUAL */;
        const isUnlimited = assign.maxattempts === _constants__WEBPACK_IMPORTED_MODULE_8__.ADDON_MOD_ASSIGN_UNLIMITED_ATTEMPTS;
        const isLessThanMaxAttempts = !!_this.userSubmission && _this.userSubmission.attemptnumber < assign.maxattempts - 1;
        _this.allowAddAttempt = isManual && (!_this.userSubmission || isUnlimited || isLessThanMaxAttempts);
        if (assign.teamsubmission) {
          _this.grade.applyToAll = true;
          _this.originalGrades.applyToAll = true;
        }
        yield _this.loadFeedbackData();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_16__.CoreAlerts.showError(error);
        _this.closeModal(true);
      } finally {
        _this.loaded = true;
      }
    })();
  }
  /**
   * Load feedback data.
   */
  loadFeedbackData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Check if there is offline data first.
      _this2.hasOfflineGrade = false;
      // Submission grades aren't identified by attempt number so it can retrieve the feedback for a previous attempt.
      // The app will not treat that as an special case.
      const submissionGrade = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_services_assign_offline__WEBPACK_IMPORTED_MODULE_18__.AddonModAssignOffline.getSubmissionGrade(_this2.assign.id, _this2.submitId));
      if (!submissionGrade && _this2.feedback) {
        // No offline data, use the online feedback.
        const shouldFetchUnfiltered = yield _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.shouldFetchUnfilteredFeedbackToEdit(_this2.assign, _this2.submitId, _this2.feedback);
        if (shouldFetchUnfiltered) {
          const submissionStatus = yield _services_assign__WEBPACK_IMPORTED_MODULE_3__.AddonModAssign.getSubmissionStatus(_this2.assign, {
            userId: _this2.submitId,
            isBlind: !!_this2.blindId,
            cmId: _this2.assign.cmid,
            filter: false,
            readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
            checkFetchOriginal: false
          });
          _this2.feedback = submissionStatus.feedback;
        }
      }
      if (!_this2.feedback) {
        // Feedback plugins not present, we have to use assign configs to detect the plugins used.
        _this2.feedback = _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.createEmptyFeedback();
        _this2.feedback.plugins = _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.getPluginsEnabled(_this2.assign, 'assignfeedback');
      }
      // Load offline grades.
      if (submissionGrade && (!_this2.feedback.gradeddate || _this2.feedback.gradeddate < submissionGrade.timemodified)) {
        // If grade has been modified from gradebook, do not use offline.
        if ((_this2.grade.modified || 0) < submissionGrade.timemodified) {
          _this2.hasOfflineGrade = true;
          _this2.grade.grade = !_this2.grade.scale ? _static_utils__WEBPACK_IMPORTED_MODULE_7__.CoreUtils.formatFloat(submissionGrade.grade) : submissionGrade.grade;
          _this2.originalGrades.grade = _this2.grade.grade;
        }
        _this2.grade.applyToAll = !!submissionGrade.applytoall;
        _this2.grade.addAttempt = !!submissionGrade.addattempt;
        _this2.originalGrades.applyToAll = !!_this2.grade.applyToAll;
        _this2.originalGrades.addAttempt = !!_this2.grade.addAttempt;
        if (submissionGrade.outcomes && Object.keys(submissionGrade.outcomes).length && _this2.gradeInfo?.outcomes) {
          _this2.gradeInfo.outcomes.forEach(outcome => {
            if (outcome.itemNumber !== undefined && submissionGrade.outcomes[outcome.itemNumber] !== undefined) {
              // If outcome has been modified from gradebook, do not use offline.
              if ((outcome.modified || 0) < submissionGrade.timemodified) {
                outcome.selectedId = submissionGrade.outcomes[outcome.itemNumber];
                _this2.originalGrades.outcomes[outcome.id] = outcome.selectedId;
              }
            }
          });
        }
      }
    })();
  }
  /**
   * Treat the grade info.
   *
   * @param assign Assign info.
   */
  treatGradeInfo(assign) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.gradeInfo) {
        _this3.closeModal(true);
        return;
      }
      // Make sure outcomes is an array.
      const gradeInfo = _this3.gradeInfo;
      gradeInfo.outcomes = gradeInfo.outcomes || [];
      // Check if grading method is simple or not.
      if (gradeInfo.advancedgrading && gradeInfo.advancedgrading[0] && gradeInfo.advancedgrading[0].method !== undefined) {
        _this3.grade.method = gradeInfo.advancedgrading[0].method || 'simple';
      } else {
        _this3.grade.method = 'simple';
      }
      if (_this3.grade.method !== 'simple') {
        // Should not happen.
        _this3.closeModal(true);
        return;
      }
      const gradeNotReleased = assign.markingworkflow && _this3.gradingStatus !== "released" /* AddonModAssignGradingStates.MARKING_WORKFLOW_STATE_RELEASED */;
      const [gradebookGrades, assignGrades] = yield Promise.all([_features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_20__.CoreGradesHelper.getGradeModuleItems(_this3.courseId, _this3.moduleId, _this3.submitId), gradeNotReleased ? _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_services_assign__WEBPACK_IMPORTED_MODULE_3__.AddonModAssign.getAssignmentGrades(assign.id, {
        cmId: assign.cmid
      })) : undefined]);
      const unreleasedGrade = Number(assignGrades?.find(grade => grade.userid === _this3.submitId)?.grade);
      _this3.grade.unreleasedGrade = undefined;
      if (gradeInfo.scale) {
        _this3.grade.scale = _static_utils__WEBPACK_IMPORTED_MODULE_7__.CoreUtils.makeMenuFromList(gradeInfo.scale, _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.nograde'));
        if ((0,_core_utils_types__WEBPACK_IMPORTED_MODULE_6__.isSafeNumber)(unreleasedGrade)) {
          const scaleItem = _this3.grade.scale.find(scaleItem => scaleItem.value === unreleasedGrade);
          _this3.grade.unreleasedGrade = scaleItem?.label;
          _this3.grade.grade = (scaleItem ?? _this3.grade.scale[0])?.value;
          _this3.originalGrades.grade = _this3.grade.grade;
        }
      } else {
        _this3.grade.unreleasedGrade = (0,_core_utils_types__WEBPACK_IMPORTED_MODULE_6__.isSafeNumber)(unreleasedGrade) ? unreleasedGrade : undefined;
        // Format the grade.
        _this3.grade.grade = _static_utils__WEBPACK_IMPORTED_MODULE_7__.CoreUtils.formatFloat(_this3.grade.unreleasedGrade ?? _this3.grade.grade);
        _this3.originalGrades.grade = _this3.grade.grade;
        // Get current language to format grade input field.
        _this3.grade.lang = yield _services_lang__WEBPACK_IMPORTED_MODULE_21__.CoreLang.getCurrentLanguage();
      }
      // Treat outcomes.
      if (gradeInfo.outcomes) {
        gradeInfo.outcomes.forEach(outcome => {
          if (outcome.scale) {
            outcome.options = _static_utils__WEBPACK_IMPORTED_MODULE_7__.CoreUtils.makeMenuFromList(outcome.scale, _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.grades.nooutcome'));
          }
          outcome.selectedId = 0;
          _this3.originalGrades.outcomes[outcome.id] = outcome.selectedId;
        });
      }
      const outcomes = [];
      gradebookGrades.forEach(grade => {
        if (!grade.outcomeid && !grade.scaleid) {
          // Clean HTML tags, grade can contain an icon.
          const gradeFormatted = _static_text__WEBPACK_IMPORTED_MODULE_22__.CoreText.cleanTags(grade.gradeformatted || '');
          // Not using outcomes or scale, get the numeric grade.
          if (_this3.grade.scale) {
            _this3.grade.gradebookGrade = _static_utils__WEBPACK_IMPORTED_MODULE_7__.CoreUtils.formatFloat(_features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_20__.CoreGradesHelper.getGradeValueFromLabel(_this3.grade.scale, gradeFormatted));
          } else {
            const parsedGrade = parseFloat(gradeFormatted);
            _this3.grade.gradebookGrade = parsedGrade || parsedGrade == 0 ? _static_utils__WEBPACK_IMPORTED_MODULE_7__.CoreUtils.formatFloat(parsedGrade) : undefined;
          }
          _this3.grade.modified = grade.gradedategraded;
          _this3.grade.disabled = _this3.gradeIsDisabled(grade, assign);
        } else if (grade.outcomeid) {
          // Only show outcomes with info on it, outcomeid could be null if outcomes are disabled on site.
          gradeInfo.outcomes?.forEach(outcome => {
            if (outcome.id == String(grade.outcomeid)) {
              // Clean HTML tags, grade can contain an icon.
              outcome.selected = _static_text__WEBPACK_IMPORTED_MODULE_22__.CoreText.cleanTags(grade.gradeformatted || '');
              outcome.modified = grade.gradedategraded;
              if (outcome.options) {
                outcome.selectedId = _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_20__.CoreGradesHelper.getGradeValueFromLabel(outcome.options, outcome.selected);
                _this3.originalGrades.outcomes[outcome.id] = outcome.selectedId;
                outcome.itemNumber = grade.itemnumber;
                outcome.disabled = grade.gradeislocked || grade.gradeisoverridden;
              }
              outcomes.push(outcome);
            }
          });
        }
        _this3.grade.penalty = _features_grades_services_grades_helper__WEBPACK_IMPORTED_MODULE_20__.CoreGradesHelper.getPenaltyFromGrade(grade.gradeformatted);
      });
      gradeInfo.outcomes = outcomes;
    })();
  }
  /**
   * Check if the grade is disabled based on the assignment settings and grading status.
   *
   * @param grade The grade item to check.
   * @param assign The assignment object.
   * @returns Whether the grade is disabled.
   */
  gradeIsDisabled(grade, assign) {
    if (assign.markingworkflow && this.gradingStatus && ["readyforrelease" /* AddonModAssignGradingStates.MARKING_WORKFLOW_STATE_READYFORRELEASE */, "released" /* AddonModAssignGradingStates.MARKING_WORKFLOW_STATE_RELEASED */].includes(this.gradingStatus)) {
      return true;
    }
    return !!grade.gradeislocked || !!grade.gradeisoverridden;
  }
  /**
   * Close modal checking if there are changes first.
   *
   * @param force Whether to force closing the modal, without checking changes.
   */
  closeModal() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (force = false) {
      const canLeave = force || (yield _this4.canLeave());
      if (canLeave) {
        _this4.dismissModal(false);
      }
    }).apply(this, arguments);
  }
  /**
   * Check if there's data to save (grade).
   *
   * @param isSubmit Whether the user is about to submit the grade.
   * @returns Promise resolved with boolean: whether there's data to save.
   */
  hasDataToSave() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (isSubmit = false) {
      if (!_this5.assign) {
        return false;
      }
      if (isSubmit && _this5.hasOfflineGrade) {
        // Always allow sending if the grade is saved in offline.
        return true;
      }
      // Check if numeric grade and toggles changed.
      if (_this5.originalGrades.grade !== _this5.grade.grade || _this5.originalGrades.addAttempt !== _this5.grade.addAttempt || _this5.originalGrades.applyToAll !== _this5.grade.applyToAll) {
        return true;
      }
      // Check if outcomes changed.
      if (_this5.gradeInfo?.outcomes) {
        for (const x in _this5.gradeInfo.outcomes) {
          const outcome = _this5.gradeInfo.outcomes[x];
          if (_this5.originalGrades.outcomes[outcome.id] === undefined || _this5.originalGrades.outcomes[outcome.id] != outcome.selectedId) {
            return true;
          }
        }
      }
      if (!_this5.feedback?.plugins) {
        return false;
      }
      try {
        const inputData = _this5.getInputData();
        return _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.hasFeedbackDataChanged(_this5.assign, _this5.userSubmission, _this5.feedback, _this5.submitId, inputData);
      } catch {
        // Error occurred, consider there are no changes.
        return false;
      }
    }).apply(this, arguments);
  }
  /**
   * Submit a grade and feedback.
   */
  submitGrade() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Check if there's something to be saved.
      const modified = yield _this6.hasDataToSave(true);
      if (!modified || !_this6.assign) {
        _this6.dismissModal(false);
        return;
      }
      const attemptNumber = _this6.userSubmission ? _this6.userSubmission.attemptnumber : -1;
      const outcomes = {};
      // Scale "no grade" uses -1 instead of 0.
      const grade = _this6.grade.scale && _this6.grade.grade == 0 ? -1 : _static_utils__WEBPACK_IMPORTED_MODULE_7__.CoreUtils.unformatFloat(_this6.grade.grade, true);
      if (grade === false) {
        // Grade is invalid.
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_11__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.grades.badgrade'));
      }
      const sendingModal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_12__.CoreLoadings.show('core.sending', true);
      (_this6.gradeInfo?.outcomes || []).forEach(outcome => {
        if (outcome.itemNumber && outcome.selectedId) {
          outcomes[outcome.itemNumber] = outcome.selectedId;
        }
      });
      const inputData = _this6.getInputData();
      let pluginData = {};
      try {
        if (_this6.feedback && _this6.feedback.plugins) {
          pluginData = yield _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.prepareFeedbackPluginData(_this6.assign.id, _this6.submitId, _this6.feedback, inputData);
        }
        try {
          // We have all the data, now send it.
          const online = yield _services_assign__WEBPACK_IMPORTED_MODULE_3__.AddonModAssign.submitGradingForm(_this6.assign.id, _this6.submitId, _this6.courseId, grade || 0, attemptNumber, _this6.grade.addAttempt, _this6.gradingStatus || '', _this6.grade.applyToAll, outcomes, pluginData);
          // Data sent, discard draft.
          yield _this6.discardDrafts();
          _this6.dismissModal(true, online);
        } finally {
          _static_events__WEBPACK_IMPORTED_MODULE_13__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_8__.ADDON_MOD_ASSIGN_GRADED_EVENT, {
            assignmentId: _this6.assign.id,
            submissionId: _this6.submitId,
            userId: _this6.currentUserId
          }, _this6.siteId);
        }
      } finally {
        sendingModal.dismiss();
      }
    })();
  }
  /**
   * Get the input data.
   *
   * @returns Input data.
   */
  getInputData() {
    return _static_form__WEBPACK_IMPORTED_MODULE_23__.CoreForms.getDataFromForm(document.forms['addon-mod_assign-edit-feedback-form']);
  }
  /**
   * Discard feedback drafts.
   */
  discardDrafts() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this7.assign && _this7.feedback && _this7.feedback.plugins) {
        // eslint-disable-next-line @typescript-eslint/no-deprecated
        yield _services_assign_helper__WEBPACK_IMPORTED_MODULE_10__.AddonModAssignHelper.discardFeedbackPluginData(_this7.assign.id, _this7.submitId, _this7.feedback);
      }
    })();
  }
  /**
   * Check if the user can leave the view. If there are changes to be saved, it will ask for confirm.
   *
   * @returns Promise resolved with true if can leave the view, rejected otherwise.
   */
  canLeave() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Check if there is data to save.
      const modified = yield _this8.hasDataToSave();
      if (modified) {
        // Modified, confirm user wants to go back.
        const confirmed = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.promiseWorks(_services_overlays_alerts__WEBPACK_IMPORTED_MODULE_16__.CoreAlerts.confirmLeaveWithChanges());
        if (!confirmed) {
          return false;
        }
        yield _this8.discardDrafts();
      }
      return true;
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.setGradeSyncBlocked(false);
    this.isDestroyed = true;
  }
  /**
   * Block or unblock the automatic sync of the user grade.
   *
   * @param block Whether to block or unblock.
   */
  setGradeSyncBlocked(block = false) {
    if (this.isDestroyed) {
      return;
    }
    const syncId = _services_assign_sync__WEBPACK_IMPORTED_MODULE_15__.AddonModAssignSync.getGradeSyncId(this.assign.id, this.submitId);
    if (block) {
      _services_sync__WEBPACK_IMPORTED_MODULE_17__.CoreSync.blockOperation(_constants__WEBPACK_IMPORTED_MODULE_8__.ADDON_MOD_ASSIGN_COMPONENT, syncId);
    } else {
      _services_sync__WEBPACK_IMPORTED_MODULE_17__.CoreSync.unblockOperation(_constants__WEBPACK_IMPORTED_MODULE_8__.ADDON_MOD_ASSIGN_COMPONENT, syncId);
    }
  }
  /**
   * Dismiss the modal.
   *
   * @param savedData Whether data was saved.
   * @param online Whether the submission was done in online or offline (only if saved data)-
   */
  dismissModal(savedData, online) {
    if (savedData) {
      _static_form__WEBPACK_IMPORTED_MODULE_23__.CoreForms.triggerFormSubmittedEvent(this.formElement(), online, _services_sites__WEBPACK_IMPORTED_MODULE_14__.CoreSites.getCurrentSiteId());
    } else {
      _static_form__WEBPACK_IMPORTED_MODULE_23__.CoreForms.triggerFormCancelledEvent(this.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_14__.CoreSites.getCurrentSiteId());
    }
    _singletons__WEBPACK_IMPORTED_MODULE_2__.ModalController.dismiss(savedData);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModAssignEditFeedbackModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModAssignEditFeedbackModalComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵdefineComponent"]({
    type: AddonModAssignEditFeedbackModalComponent,
    selectors: [["addon-mod-assign-edit-feedback-modal"]],
    viewQuery: function AddonModAssignEditFeedbackModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      courseId: "courseId",
      moduleId: "moduleId",
      assign: "assign",
      submitId: "submitId",
      blindId: "blindId",
      gradingStatus: "gradingStatus",
      feedback: "feedback",
      userSubmission: "userSubmission"
    },
    decls: 13,
    vars: 8,
    consts: [["editFeedbackForm", ""], ["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-xmark", "aria-hidden", "true"], [3, "hideUntil"], ["name", "addon-mod_assign-edit-feedback-form"], ["class", "ion-text-wrap", 4, "ngFor", "ngForOf"], [1, "ion-text-wrap"], [3, "assign", "submission", "userId", "plugin", "canEdit", "edit"], ["expand", "block", "type", "submit", 3, "click"], ["name", "grade", "type", "text", "min", "0", "labelPlacement", "stacked", 3, "ngModelChange", "ngModel", "max", "lang", "label", "disabled", "helperText"], ["name", "grade", "interface", "action-sheet", 3, "ngModelChange", "ngModel", "disabled", "cancelText", "interfaceOptions"], ["slot", "label", 1, "item-heading"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], ["name", "outcome", "interface", "action-sheet", 3, "ngModel", "disabled", "cancelText", "interfaceOptions"], ["name", "outcome", "interface", "action-sheet", 3, "ngModelChange", "ngModel", "disabled", "cancelText", "interfaceOptions"], [1, "item-heading"], [1, "core-grading-summary-grade"], [1, "core-grading-summary-penalty"], ["name", "fas-triangle-exclamation", "color", "danger", "aria-hidden", "true"], [3, "assign", "submission", "userId", "plugin", "canEdit", "edit", 4, "ngFor", "ngForOf"], ["name", "applyToAll", 3, "ngModelChange", "ngModel"], ["name", "addAttempt", 3, "ngModelChange", "ngModel"]],
    template: function AddonModAssignEditFeedbackModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](6, "ion-buttons", 1)(7, "ion-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModAssignEditFeedbackModalComponent_Template_ion_button_click_7_listener() {
          return ctx.closeModal();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](9, "ion-icon", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](10, "ion-content")(11, "core-loading", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](12, AddonModAssignEditFeedbackModalComponent_Conditional_12_Template, 12, 10, "form", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](5, 4, "core.gradenoun"));
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](8, 6, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx.gradeInfo ? 12 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_26__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_27__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.TextValueAccessor, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_29__.CoreLoadingComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_30__.CoreFaIconDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_31__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_32__.CoreUpdateNonReactiveAttributesDirective, _feedback_plugin_feedback_plugin__WEBPACK_IMPORTED_MODULE_5__.AddonModAssignFeedbackPluginComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_33__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .core-grading-summary-grade[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.25rem;\n}\n[_nghost-%COMP%]   .core-grading-summary-grade[_ngcontent-%COMP%]   ion-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n[_nghost-%COMP%]   .core-grading-summary-grade[_ngcontent-%COMP%]   .penalty-indicator-icon[_ngcontent-%COMP%] {\n  display: none;\n}\n[_nghost-%COMP%]   .core-grading-summary-penalty[_ngcontent-%COMP%] {\n  color: var(--danger);\n  font-size: 0.75em;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2Fzc2lnbi9jb21wb25lbnRzL2VkaXQtZmVlZGJhY2stbW9kYWwvZWRpdC1mZWVkYmFjay1tb2RhbC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUVJO0VBQ0ksYUFBQTtFQUNBLG1CQUFBO0VBQ0EsWUFBQTtBQURSO0FBR1E7RUFDSSxjQUFBO0FBRFo7QUFJUTtFQUNJLGFBQUE7QUFGWjtBQU1JO0VBQ0ksb0JBQUE7RUFDQSxpQkFBQTtBQUpSIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuXG4gICAgLmNvcmUtZ3JhZGluZy1zdW1tYXJ5LWdyYWRlIHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgICAgICAgZ2FwOiAwLjI1cmVtO1xuXG4gICAgICAgIGlvbi1pY29uIHtcbiAgICAgICAgICAgIGZsZXgtc2hyaW5rOiAwO1xuICAgICAgICB9XG5cbiAgICAgICAgLnBlbmFsdHktaW5kaWNhdG9yLWljb24ge1xuICAgICAgICAgICAgZGlzcGxheTogbm9uZTtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIC5jb3JlLWdyYWRpbmctc3VtbWFyeS1wZW5hbHR5IHtcbiAgICAgICAgY29sb3I6IHZhcigtLWRhbmdlcik7XG4gICAgICAgIGZvbnQtc2l6ZTogMC43NWVtO1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_assign_components_edit-feedback-modal_edit-feedback-modal_ts.js.map