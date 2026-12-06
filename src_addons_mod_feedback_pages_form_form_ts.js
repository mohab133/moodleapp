"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_feedback_pages_form_form_ts"],{

/***/ 97861
/*!****************************************************!*\
  !*** ./src/addons/mod/feedback/pages/form/form.ts ***!
  \****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModFeedbackFormPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_feedback__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../services/feedback */ 4593);
/* harmony import */ var _services_feedback_helper__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/feedback-helper */ 2538);
/* harmony import */ var _services_feedback_sync__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../services/feedback-sync */ 99073);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../constants */ 19634);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @features/contentlinks/services/contentlinks-helper */ 10883);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_components_recaptcha_recaptcha__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/components/recaptcha/recaptcha */ 62398);
/* harmony import */ var _core_components_spacer_spacer__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/components/spacer/spacer */ 4060);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
  item: a0
});
const _c1 = a0 => ({
  header: a0
});
function AddonModFeedbackFormPage_Conditional_10_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_feedback.anonymous"));
  }
}
function AddonModFeedbackFormPage_Conditional_10_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_feedback.non_anonymous"));
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](0, "core-spacer");
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Conditional_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementContainer"](0);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](1, "core-format-text", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.cmId)("text", item_r1.presentation)("contextInstanceId", ctx_r1.cmId)("wsNotFiltered", true)("courseId", ctx_r1.courseId);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](1, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Conditional_1_ng_container_1_Template, 1, 0, "ng-container", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Conditional_1_Conditional_2_Template, 2, 6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    const label_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵreference"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngTemplateOutlet", label_r3)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](3, _c0, item_r1));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](item_r1.templateName === "label" ? 2 : -1);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementContainer"](0);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-input", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_2_Template_ion_input_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r4);
      const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](item_r1.value, $event) || (item_r1.value = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](1, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_2_ng_container_1_Template, 1, 0, "ng-container", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    const label_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵreference"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵinterpolate2"]("", item_r1.typ, "_", item_r1.id))("maxlength", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵinterpolate"](item_r1.length));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", item_r1.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("required", item_r1.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngTemplateOutlet", label_r3)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](9, _c0, item_r1));
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_3_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementContainer"](0);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_3_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1, ", ");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-text", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](3, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_3_Conditional_2_Conditional_3_Template, 2, 0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 4, "addon.mod_feedback.numberoutofrange"), " [ ", item_r1.rangefrom, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](item_r1.rangefrom && item_r1.rangeto ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", item_r1.rangeto, " ] ");
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-input", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_3_Template_ion_input_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r5);
      const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](item_r1.value, $event) || (item_r1.value = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](1, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_3_ng_container_1_Template, 1, 0, "ng-container", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_3_Conditional_2_Template, 5, 6, "ion-text", 22);
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    const label_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵreference"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵinterpolate2"]("", item_r1.typ, "_", item_r1.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", item_r1.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("required", item_r1.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngTemplateOutlet", label_r3)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](8, _c0, item_r1));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](item_r1.hasError ? 2 : -1);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_4_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementContainer"](0);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-textarea", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_4_Template_ion_textarea_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r6);
      const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](item_r1.value, $event) || (item_r1.value = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](1, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_4_ng_container_1_Template, 1, 0, "ng-container", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    const label_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵreference"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵinterpolate2"]("", item_r1.typ, "_", item_r1.id))("required", item_r1.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", item_r1.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngTemplateOutlet", label_r3)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](7, _c0, item_r1));
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_5_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementContainer"](0);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_5_ion_select_option_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-select-option", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](1, "core-format-text", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r8 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("value", option_r8.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.cmId)("text", option_r8.label)("contextInstanceId", ctx_r1.cmId)("wsNotFiltered", true)("courseId", ctx_r1.courseId);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-select", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_5_Template_ion_select_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r7);
      const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](item_r1.value, $event) || (item_r1.value = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](2, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_5_ng_container_2_Template, 1, 0, "ng-container", 18)(3, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_5_ion_select_option_3_Template, 2, 7, "ion-select-option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    const label_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵreference"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵinterpolate2"]("", item_r1.typ, "_", item_r1.id))("required", item_r1.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", item_r1.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](1, 10, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](12, _c1, item_r1.cleanedName));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngTemplateOutlet", label_r3)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](14, _c0, item_r1));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", item_r1.choices);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_6_ion_item_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-radio", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](2, "core-format-text", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const option_r10 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("value", option_r10.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.cmId)("text", option_r10.label)("contextInstanceId", ctx_r1.cmId)("wsNotFiltered", true)("courseId", ctx_r1.courseId);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-radio-group", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_6_Template_ion_radio_group_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r9);
      const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](item_r1.value, $event) || (item_r1.value = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](1, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_6_ion_item_1_Template, 3, 7, "ion-item", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵinterpolate2"]("", item_r1.typ, "_", item_r1.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", item_r1.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("required", item_r1.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", item_r1.choices);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_7_ion_item_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item")(1, "ion-checkbox", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("ngModelChange", function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_7_ion_item_0_Template_ion_checkbox_ngModelChange_1_listener($event) {
      const option_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r11).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](option_r12.checked, $event) || (option_r12.checked = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](2, "core-format-text", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const option_r12 = ctx.$implicit;
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("name", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵinterpolate2"]("", item_r1.typ, "_", item_r1.id))("required", item_r1.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("ngModel", option_r12.checked);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.cmId)("text", option_r12.label)("contextInstanceId", ctx_r1.cmId)("wsNotFiltered", true)("courseId", ctx_r1.courseId);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](0, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_7_ion_item_0_Template, 3, 11, "ion-item", 11);
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", item_r1.choices);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_8_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](0, "core-recaptcha", 30);
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("publicKey", item_r1.captcha.recaptchapublickey)("model", item_r1);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_8_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](0, "core-alert-card", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](1, 1, "addon.mod_feedback.captchaofflinewarning"));
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_8_Conditional_0_Conditional_0_Template, 1, 2, "core-recaptcha", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_8_Conditional_0_Conditional_1_Template, 2, 3, "core-alert-card", 31);
  }
  if (rf & 2) {
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3).$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r1.offline() ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!item_r1.captcha || ctx_r1.offline() ? 1 : -1);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_8_Conditional_0_Template, 2, 2);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r1.preview ? 0 : -1);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Conditional_1_Template, 3, 5, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_2_Template, 2, 11, "ion-input", 14)(3, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_3_Template, 3, 10)(4, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_4_Template, 2, 9, "ion-textarea", 15)(5, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_5_Template, 4, 16, "ion-select", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](6, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_6_Template, 2, 6, "ion-radio-group", 17)(7, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_7_Template, 1, 1, "ion-item")(8, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Case_8_Template, 1, 1);
  }
  if (rf & 2) {
    let tmp_8_0;
    let tmp_9_0;
    const item_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵclassProp"]("feedback_is_dependent", item_r1.dependitem > 0)("core-danger-item", item_r1.isEmpty || item_r1.hasError);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!item_r1.slottedLabel ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"]((tmp_8_0 = item_r1.templateName) === "textfield" ? 2 : tmp_8_0 === "numeric" ? 3 : tmp_8_0 === "textarea" ? 4 : tmp_8_0 === "multichoice-d" ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"]((tmp_9_0 = item_r1.templateName) === "multichoice-r" ? 6 : tmp_9_0 === "multichoice-c" ? 7 : tmp_9_0 === "captcha" ? 8 : -1);
  }
}
function AddonModFeedbackFormPage_Conditional_10_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_1_Template, 1, 0, "core-spacer")(2, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Conditional_2_Template, 9, 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](item_r1.typ === "pagebreak" ? 1 : 2);
  }
}
function AddonModFeedbackFormPage_Conditional_10_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-col")(1, "ion-button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModFeedbackFormPage_Conditional_10_Conditional_9_Conditional_1_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r13);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r1.gotoPage(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](2, "ion-icon", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 1, "core.previous"), " ");
  }
}
function AddonModFeedbackFormPage_Conditional_10_Conditional_9_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-col")(1, "ion-button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModFeedbackFormPage_Conditional_10_Conditional_9_Conditional_2_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r14);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r1.gotoPage(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](4, "ion-icon", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 1, "core.next"), " ");
  }
}
function AddonModFeedbackFormPage_Conditional_10_Conditional_9_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-col")(1, "ion-button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModFeedbackFormPage_Conditional_10_Conditional_9_Conditional_3_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r15);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r1.gotoPage(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 1, "core.submit"), " ");
  }
}
function AddonModFeedbackFormPage_Conditional_10_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-row", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModFeedbackFormPage_Conditional_10_Conditional_9_Conditional_1_Template, 5, 3, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModFeedbackFormPage_Conditional_10_Conditional_9_Conditional_2_Template, 5, 3, "ion-col")(3, AddonModFeedbackFormPage_Conditional_10_Conditional_9_Conditional_3_Template, 4, 3, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r1.hasPrevPage ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r1.hasNextPage ? 2 : 3);
  }
}
function AddonModFeedbackFormPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-list", 6)(1, "ion-item", 9)(2, "ion-label")(3, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](6, AddonModFeedbackFormPage_Conditional_10_Conditional_6_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](7, AddonModFeedbackFormPage_Conditional_10_Conditional_7_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](8, AddonModFeedbackFormPage_Conditional_10_ng_container_8_Template, 3, 1, "ng-container", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](9, AddonModFeedbackFormPage_Conditional_10_Conditional_9_Template, 4, 2, "ion-row", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](5, 5, "addon.mod_feedback.mode"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r1.access.isanonymous ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r1.access.isanonymous ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngForOf", ctx_r1.items);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r1.preview ? 9 : -1);
  }
}
function AddonModFeedbackFormPage_Conditional_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_feedback.this_feedback_is_already_submitted"), " ");
  }
}
function AddonModFeedbackFormPage_Conditional_11_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_feedback.feedback_submitted_offline"), " ");
  }
}
function AddonModFeedbackFormPage_Conditional_11_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](0, "core-format-text", 36);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("component", ctx_r1.component)("text", ctx_r1.completionPageContents)("contextInstanceId", ctx_r1.cmId)("courseId", ctx_r1.courseId);
  }
}
function AddonModFeedbackFormPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "core-alert-card", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModFeedbackFormPage_Conditional_11_Conditional_1_Template, 3, 3, "p")(2, AddonModFeedbackFormPage_Conditional_11_Conditional_2_Template, 3, 3, "p")(3, AddonModFeedbackFormPage_Conditional_11_Conditional_3_Template, 1, 4, "core-format-text", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r1.completionPageContents && !ctx_r1.completedOffline ? 1 : !ctx_r1.completionPageContents && ctx_r1.completedOffline ? 2 : 3);
  }
}
function AddonModFeedbackFormPage_Conditional_12_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModFeedbackFormPage_Conditional_12_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r17);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r1.showAnalysis());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](1, "ion-icon", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 1, "addon.mod_feedback.completed_feedbacks"), " ");
  }
}
function AddonModFeedbackFormPage_Conditional_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](1, 1, "core.continue"), " ");
  }
}
function AddonModFeedbackFormPage_Conditional_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](1, 1, "core.course.nextactivity"), " ");
  }
}
function AddonModFeedbackFormPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "div", 8)(1, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModFeedbackFormPage_Conditional_12_Conditional_2_Template, 4, 3, "ion-button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](3, "ion-button", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModFeedbackFormPage_Conditional_12_Template_ion_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r16);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r1.continue());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](4, AddonModFeedbackFormPage_Conditional_12_Conditional_4_Template, 2, 3)(5, AddonModFeedbackFormPage_Conditional_12_Conditional_5_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r1.access.canviewanalysis ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r1.siteAfterSubmit ? 4 : 5);
  }
}
function AddonModFeedbackFormPage_ng_template_13_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).item;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"]("", item_r18.itemnumber, ". ");
  }
}
function AddonModFeedbackFormPage_ng_template_13_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2).item;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](item_r18.postfix);
  }
}
function AddonModFeedbackFormPage_ng_template_13_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModFeedbackFormPage_ng_template_13_Conditional_0_Conditional_1_Template, 2, 1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](2, "core-format-text", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](3, AddonModFeedbackFormPage_ng_template_13_Conditional_0_Conditional_3_Template, 2, 1, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]().item;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("core-mark-required", item_r18.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵattribute"]("slot", item_r18.slottedLabel ? "label" : undefined);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r1.feedback.autonumbering && item_r18.itemnumber ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.cmId)("text", item_r18.name)("contextInstanceId", ctx_r1.cmId)("courseId", ctx_r1.courseId)("wsNotFiltered", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](item_r18.postfix ? 3 : -1);
  }
}
function AddonModFeedbackFormPage_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModFeedbackFormPage_ng_template_13_Conditional_0_Template, 4, 10, "p", 42);
  }
  if (rf & 2) {
    const item_r18 = ctx.item;
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](item_r18.name ? 0 : -1);
  }
}
/**
 * Page that displays feedback form.
 */
class AddonModFeedbackFormPage {
  constructor() {
    this.content = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent);
    this.forceLeave = false;
    this.preview = false;
    this.fromIndex = false;
    this.component = _constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_COMPONENT_LEGACY;
    this.offline = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.linkedSignal)(() => !this.isOnline(), ...(ngDevMode ? [{
      debugName: "offline"
    }] : []));
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_5__.CoreNetwork.onlineSignal;
    this.feedbackLoaded = false;
    this.items = [];
    this.hasPrevPage = false;
    this.hasNextPage = false;
    this.completed = false;
    this.completedOffline = false;
    this.currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getRequiredCurrentSite();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        _this.currentPage = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteNumberParam('page');
        _this.title = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('title');
        _this.preview = !!_services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteBooleanParam('preview');
        _this.fromIndex = !!_services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteBooleanParam('fromIndex');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
        return;
      }
      yield _this.fetchData();
      if (!_this.access || _this.access.isempty && !_this.access.canedititems && !_this.access.canviewreports) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.nopermissiontoaccesspage'));
        _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
        return;
      }
      if (!_this.feedback || !_this.module) {
        return;
      }
      try {
        yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.logView(_this.feedback.id, true);
        _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.checkModuleCompletion(_this.courseId, _this.module.completiondata);
      } catch {
        // Ignore errors.
      }
    })();
  }
  /**
   * View entered.
   */
  ionViewDidEnter() {
    this.forceLeave = false;
  }
  /**
   * @inheritdoc
   */
  canLeave() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.forceLeave) {
        return true;
      }
      if (!_this2.preview) {
        const responses = _services_feedback_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedbackHelper.getPageItemsResponses(_this2.items);
        if (_this2.items && !_this2.completed && _this2.originalData) {
          // Form submitted. Check if there is any change.
          if (!_static_object__WEBPACK_IMPORTED_MODULE_20__.CoreObject.basicLeftCompare(responses, _this2.originalData, 3)) {
            yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.confirmLeaveWithChanges();
          }
        }
      }
      return true;
    })();
  }
  /**
   * Fetch all the data required for the view.
   *
   * @returns Promise resolved when done.
   */
  fetchData() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this3.module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getModule(_this3.cmId, _this3.courseId, undefined, true, false, _this3.currentSite.getId());
        const options = {
          cmId: _this3.cmId,
          readingStrategy: _this3.offline() ? 1 /* CoreSitesReadingStrategy.PREFER_CACHE */ : 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
          siteId: _this3.currentSite.getId()
        };
        _this3.feedback = yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.getFeedback(_this3.courseId, _this3.cmId);
        _this3.title = _this3.feedback.name || _this3.title;
        yield _this3.fetchAccessData(options);
        let page = 0;
        if (!_this3.preview && _this3.access?.cansubmit && !_this3.access?.isempty) {
          page = _this3.currentPage ?? (yield _this3.fetchResumePage(options));
        } else {
          _this3.preview = true;
        }
        yield _this3.fetchFeedbackPageData(page);
      } catch (message) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(message, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.course.errorgetmodule')
        });
        _this3.forceLeave = true;
        _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
      } finally {
        _this3.feedbackLoaded = true;
      }
    })();
  }
  /**
   * Fetch access information.
   *
   * @param options Options.
   */
  fetchAccessData(options) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.feedback) {
        return;
      }
      try {
        _this4.access = yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.getFeedbackAccessInformation(_this4.feedback.id, options);
      } catch (error) {
        if (_this4.offline() || _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_19__.CoreWSError.isWebServiceError(error)) {
          // Already offline or shouldn't go offline, fail.
          throw error;
        }
        // If it fails, go offline.
        _this4.offline.set(true);
        options.readingStrategy = 1 /* CoreSitesReadingStrategy.PREFER_CACHE */;
        _this4.access = yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.getFeedbackAccessInformation(_this4.feedback.id, options);
      }
    })();
  }
  /**
   * Get resume page from WS.
   *
   * @param options Options.
   * @returns Promise resolved with the page to resume.
   */
  fetchResumePage(options) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.feedback) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_17__.CoreError('Cannot fetch resume page: missing feedback');
      }
      try {
        return yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.getResumePage(_this5.feedback.id, options);
      } catch (error) {
        if (_this5.offline() || _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_19__.CoreWSError.isWebServiceError(error)) {
          // Already offline or shouldn't go offline, fail.
          throw error;
        }
        // Go offline.
        _this5.offline.set(true);
        options.readingStrategy = 1 /* CoreSitesReadingStrategy.PREFER_CACHE */;
        return _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.getResumePage(_this5.feedback.id, options);
      }
    })();
  }
  /**
   * Fetch page data.
   *
   * @param page Page to load.
   */
  fetchFeedbackPageData() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (page = 0) {
      _this6.items = [];
      const response = yield _this6.fetchPageItems(page);
      _this6.items = response.items.map(itemData => _services_feedback_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedbackHelper.getItemForm(itemData, _this6.preview)).filter(itemData => itemData); // Filter items with errors.
      if (!_this6.preview) {
        const itemsCopy = _static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.clone(_this6.items); // Copy the array to avoid modifications.
        _this6.originalData = _services_feedback_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedbackHelper.getPageItemsResponses(itemsCopy);
      }
      _this6.analyticsLogEvent();
    }).apply(this, arguments);
  }
  /**
   * Fetch page items.
   *
   * @param page Page to get.
   * @returns Promise resolved with WS response.
   */
  fetchPageItems(page) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.feedback) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_17__.CoreError('Cannot fetch page items: missing feedback');
      }
      const options = {
        cmId: _this7.cmId,
        readingStrategy: _this7.offline() ? 1 /* CoreSitesReadingStrategy.PREFER_CACHE */ : 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
        siteId: _this7.currentSite.getId()
      };
      if (_this7.preview) {
        const response = yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.getItems(_this7.feedback.id, options);
        return {
          items: response.items,
          warnings: response.warnings,
          hasnextpage: false,
          hasprevpage: false
        };
      }
      _this7.currentPage = page;
      let response;
      try {
        response = yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.getPageItemsWithValues(_this7.feedback.id, page, options);
      } catch (error) {
        if (_this7.offline() || _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_19__.CoreWSError.isWebServiceError(error)) {
          // Already offline or shouldn't go offline, fail.
          throw error;
        }
        // Go offline.
        _this7.offline.set(true);
        options.readingStrategy = 1 /* CoreSitesReadingStrategy.PREFER_CACHE */;
        response = yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.getPageItemsWithValues(_this7.feedback.id, page, options);
      }
      _this7.hasPrevPage = !!response.hasprevpage;
      _this7.hasNextPage = !!response.hasnextpage;
      return response;
    })();
  }
  /**
   * Function to allow page navigation through the questions form.
   *
   * @param goPrevious If true it will go back to the previous page, if false, it will go forward.
   */
  gotoPage(goPrevious) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this8.feedback || _this8.currentPage === undefined) {
        return;
      }
      _this8.content().scrollToTop();
      _this8.feedbackLoaded = false;
      const responses = _services_feedback_helper__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedbackHelper.getPageItemsResponses(_this8.items);
      const formHasErrors = _this8.items.some(item => item.isEmpty || item.hasError);
      try {
        // Sync other pages first.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_18__.CorePromiseUtils.ignoreErrors(_services_feedback_sync__WEBPACK_IMPORTED_MODULE_13__.AddonModFeedbackSync.syncFeedback(_this8.feedback.id));
        const response = yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.processPage(_this8.feedback.id, _this8.currentPage, responses, {
          goPrevious,
          formHasErrors,
          courseId: _this8.courseId,
          cmId: _this8.cmId
        });
        if (response.completed) {
          // Form is completed, show completion message and buttons.
          _this8.items = [];
          _this8.completed = true;
          _this8.completedOffline = !!response.offline;
          _this8.completionPageContents = response.completionpagecontents;
          _this8.siteAfterSubmit = response.siteaftersubmit;
          _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.ACTIVITY_DATA_SENT, {
            module: 'feedback'
          });
          // Invalidate access information so user will see home page updated (continue form or completion messages).
          yield Promise.all([_services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.invalidateFeedbackAccessInformationData(_this8.feedback.id), _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.invalidateResumePageData(_this8.feedback.id)]);
          // If form has been submitted, the info has been already invalidated but we should update index view.
          _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_FORM_SUBMITTED, {
            feedbackId: _this8.feedback.id,
            tab: _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.OVERVIEW,
            offline: _this8.completedOffline
          });
          yield _this8.fetchAccessData({
            cmId: _this8.cmId,
            readingStrategy: _this8.offline() ? 1 /* CoreSitesReadingStrategy.PREFER_CACHE */ : 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
            siteId: _this8.currentSite.getId()
          });
          _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.checkModuleCompletion(_this8.courseId, _this8.module?.completiondata);
        } else if (typeof response.jumpto !== 'number' || response.jumpto === _this8.currentPage) {
          // Errors on questions, stay in page.
        } else {
          // Invalidate access information so user will see home page updated (continue form).
          yield _services_feedback__WEBPACK_IMPORTED_MODULE_11__.AddonModFeedback.invalidateResumePageData(_this8.feedback.id);
          _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_FORM_SUBMITTED, {
            feedbackId: _this8.feedback.id,
            tab: _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.OVERVIEW,
            offline: _this8.completedOffline
          });
          // Fetch the new page.
          yield _this8.fetchFeedbackPageData(response.jumpto);
        }
      } catch (message) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_21__.CoreAlerts.showError(message, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_9__.Translate.instant('core.course.errorgetmodule')
        });
      } finally {
        _this8.feedbackLoaded = true;
      }
    })();
  }
  /**
   * Function to link implemented features.
   */
  showAnalysis() {
    if (!this.feedback) {
      return;
    }
    if (this.fromIndex) {
      // Previous page is the index page, go back.
      _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_FORM_SUBMITTED, {
        feedbackId: this.feedback.id,
        tab: _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.ANALYSIS,
        offline: this.completedOffline
      });
      _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
      return;
    }
    _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_PAGE_NAME}/${this.courseId}/${this.cmId}`, {
      params: {
        module: this.module,
        tab: _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.ANALYSIS
      }
    });
  }
  /**
   * Function to go to the page after submit.
   *
   * @returns Promise resolved when done.
   */
  continue() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this9.siteAfterSubmit) {
        return _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_16__.CoreLoadings.show();
      try {
        yield _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_23__.CoreContentLinksHelper.visitLink(_this9.siteAfterSubmit, {
          siteId: _this9.currentSite.id
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Log event in analytics.
   */
  analyticsLogEvent() {
    if (!this.feedback) {
      return;
    }
    if (this.preview) {
      _services_analytics__WEBPACK_IMPORTED_MODULE_14__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_14__.CoreAnalyticsEventType.VIEW_ITEM,
        ws: 'mod_feedback_get_items',
        name: this.feedback.name,
        data: {
          id: this.feedback.id,
          category: 'feedback'
        },
        url: `/mod/feedback/print.php?id=${this.cmId}&courseid=${this.courseId}`
      });
      return;
    }
    let url = '/mod/feedback/complete.php';
    if (!this.completed) {
      url += `?id=${this.cmId}` + (this.currentPage ? `&gopage=${this.currentPage}` : '') + `&courseid=${this.courseId}`;
    }
    _services_analytics__WEBPACK_IMPORTED_MODULE_14__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_14__.CoreAnalyticsEventType.VIEW_ITEM,
      ws: this.completed ? 'mod_feedback_get_feedback_access_information' : 'mod_feedback_get_page_items',
      name: this.feedback.name,
      data: {
        id: this.feedback.id,
        category: 'feedback',
        page: this.currentPage
      },
      url
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModFeedbackFormPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModFeedbackFormPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵdefineComponent"]({
    type: AddonModFeedbackFormPage,
    selectors: [["page-addon-mod-feedback-form"]],
    viewQuery: function AddonModFeedbackFormPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵviewQuerySignal"](ctx.content, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵqueryAdvance"]();
      }
    },
    decls: 15,
    vars: 10,
    consts: [["label", ""], ["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], [1, "limited-width"], [1, "has-spacer", 3, "hideUntil"], [1, "ion-no-margin", "has-spacer"], ["type", "success"], ["collapsible-footer", "", "slot", "fixed", "appearOnBottom", ""], [1, "ion-text-wrap"], [1, "item-heading"], [4, "ngFor", "ngForOf"], [1, "ion-align-items-center", "spacer-top"], [1, "ion-text-wrap", "addon-mod_feedback-item"], ["labelPlacement", "stacked", "type", "text", "autocorrect", "off", 3, "ngModel", "name", "maxlength", "required"], ["labelPlacement", "stacked", 3, "required", "name", "ngModel"], ["labelPlacement", "stacked", "interface", "action-sheet", 3, "required", "name", "ngModel", "cancelText", "interfaceOptions"], [3, "ngModel", "required", "name"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "wsNotFiltered", "courseId"], ["labelPlacement", "stacked", "type", "text", "autocorrect", "off", 3, "ngModelChange", "ngModel", "name", "maxlength", "required"], ["labelPlacement", "stacked", "type", "number", 3, "ngModelChange", "ngModel", "name", "required"], ["color", "danger", 1, "addon-mod_feedback-item-error"], ["labelPlacement", "stacked", 3, "ngModelChange", "required", "name", "ngModel"], ["labelPlacement", "stacked", "interface", "action-sheet", 3, "ngModelChange", "required", "name", "ngModel", "cancelText", "interfaceOptions"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [3, "ngModelChange", "ngModel", "required", "name"], ["class", "ion-text-wrap", 4, "ngFor", "ngForOf"], ["value", "option.value", 3, "ngModelChange", "required", "name", "ngModel"], ["modelValueName", "value", 3, "publicKey", "model"], ["type", "warning", 3, "message"], ["expand", "block", "fill", "outline", 1, "ion-text-wrap", 3, "click"], ["name", "fas-chevron-left", "slot", "start", "aria-hidden", "true"], ["expand", "block", 1, "ion-text-wrap", 3, "click"], ["name", "fas-chevron-right", "slot", "end", "aria-hidden", "true"], ["componentId", "componentId", "contextLevel", "module", 3, "component", "text", "contextInstanceId", "courseId"], [1, "list-item-limited-width", "adaptable-buttons-row"], ["expand", "block", "fill", "outline", 1, "ion-text-wrap", "ion-margin"], ["expand", "block", 1, "ion-text-wrap", "ion-margin", 3, "click"], ["expand", "block", "fill", "outline", 1, "ion-text-wrap", "ion-margin", 3, "click"], ["name", "fas-chart-bar", "slot", "start", "aria-hidden", "true"], [1, "ion-text-wrap", 3, "core-mark-required"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId", "wsNotFiltered"], [1, "addon-mod_feedback-postfix"]],
    template: function AddonModFeedbackFormPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](7, "core-format-text", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](8, "ion-content", 4)(9, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](10, AddonModFeedbackFormPage_Conditional_10_Template, 10, 7, "ion-list", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](11, AddonModFeedbackFormPage_Conditional_11_Template, 4, 1, "core-alert-card", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](12, AddonModFeedbackFormPage_Conditional_12_Template, 6, 2, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](13, AddonModFeedbackFormPage_ng_template_13_Template, 1, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplateRefExtractor"]);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 8, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.cmId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("hideUntil", ctx.feedbackLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx.items && ctx.items.length ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx.completed ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx.feedbackLoaded && ctx.completed ? 12 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_22__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_26__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_26__.NgTemplateOutlet, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonText, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTextarea, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.NumericValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_28__.CoreAlertCardComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_29__.CoreLoadingComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_30__.CoreMarkRequiredComponent, _core_components_recaptcha_recaptcha__WEBPACK_IMPORTED_MODULE_31__.CoreRecaptchaComponent, _core_components_spacer_spacer__WEBPACK_IMPORTED_MODULE_32__.CoreSpacerComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_33__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_34__.CoreFormatTextDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_35__.CoreCollapsibleFooterDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_36__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_37__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_38__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  --dependant-background: var(--gray-200);\n}\n[_nghost-%COMP%]   .feedback_is_dependent[_ngcontent-%COMP%] {\n  --background: var(--dependant-background);\n}\n\n:root.dark[_nghost-%COMP%], :root.dark   [_nghost-%COMP%] {\n  --dependant-background: var(--gray-800);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2ZlZWRiYWNrL2ZlZWRiYWNrLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSx1Q0FBQTtBQUNKO0FBQ0k7RUFDSSx5Q0FBQTtBQUNSOztBQUlBO0VBQ0ksdUNBQUE7QUFESiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICAtLWRlcGVuZGFudC1iYWNrZ3JvdW5kOiB2YXIoLS1ncmF5LTIwMCk7XG5cbiAgICAuZmVlZGJhY2tfaXNfZGVwZW5kZW50IHtcbiAgICAgICAgLS1iYWNrZ3JvdW5kOiB2YXIoLS1kZXBlbmRhbnQtYmFja2dyb3VuZCk7XG4gICAgfVxuXG59XG5cbjpob3N0LWNvbnRleHQoOnJvb3QuZGFyaykge1xuICAgIC0tZGVwZW5kYW50LWJhY2tncm91bmQ6IHZhcigtLWdyYXktODAwKTtcbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */", "[_nghost-%COMP%]   .addon-mod_feedback-item[_ngcontent-%COMP%]   ion-label.label-stacked[_ngcontent-%COMP%] {\n  margin: 11px 0px 10px;\n  transform: none;\n}\n[_nghost-%COMP%]   .addon-mod_feedback-item-error[_ngcontent-%COMP%] {\n  padding-top: 5px;\n  padding-bottom: 8px;\n}\n[_nghost-%COMP%]   .addon-mod_feedback-item[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  --color: initial;\n}\n[_nghost-%COMP%]   .addon-mod_feedback-item[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%]     .label-text-wrapper {\n  font-size: var(--text-size);\n  transform: none;\n  -webkit-transform: none;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2ZlZWRiYWNrL3BhZ2VzL2Zvcm0vZm9ybS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNJO0VBQ0kscUJBQUE7RUFDQSxlQUFBO0FBQVI7QUFHSTtFQUNJLGdCQUFBO0VBQ0EsbUJBQUE7QUFEUjtBQUtRO0VBQ0ksZ0JBQUE7QUFIWjtBQU9ZO0VBQ0ksMkJBQUE7RUFDQSxlQUFBO0VBQ0EsdUJBQUE7QUFMaEIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgLmFkZG9uLW1vZF9mZWVkYmFjay1pdGVtIGlvbi1sYWJlbC5sYWJlbC1zdGFja2VkIHtcbiAgICAgICAgbWFyZ2luOiAxMXB4IDBweCAxMHB4O1xuICAgICAgICB0cmFuc2Zvcm06IG5vbmU7XG4gICAgfVxuXG4gICAgLmFkZG9uLW1vZF9mZWVkYmFjay1pdGVtLWVycm9yIHtcbiAgICAgICAgcGFkZGluZy10b3A6IDVweDtcbiAgICAgICAgcGFkZGluZy1ib3R0b206IDhweDtcbiAgICB9XG5cbiAgICAuYWRkb24tbW9kX2ZlZWRiYWNrLWl0ZW0ge1xuICAgICAgICBwIHtcbiAgICAgICAgICAgIC0tY29sb3I6IGluaXRpYWw7XG4gICAgICAgIH1cblxuICAgICAgICBpb24taW5wdXQgOjpuZy1kZWVwIHtcbiAgICAgICAgICAgIC5sYWJlbC10ZXh0LXdyYXBwZXIge1xuICAgICAgICAgICAgICAgIGZvbnQtc2l6ZTogdmFyKC0tdGV4dC1zaXplKTtcbiAgICAgICAgICAgICAgICB0cmFuc2Zvcm06IG5vbmU7XG4gICAgICAgICAgICAgICAgLXdlYmtpdC10cmFuc2Zvcm06IG5vbmU7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_feedback_pages_form_form_ts.js.map