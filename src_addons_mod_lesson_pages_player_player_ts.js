"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_lesson_pages_player_player_ts"],{

/***/ 54352
/*!******************************************************!*\
  !*** ./src/addons/mod/lesson/pages/player/player.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonModLessonPlayerPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_sync__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sync */ 48966);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_lesson__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/lesson */ 21509);
/* harmony import */ var _services_lesson_helper__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/lesson-helper */ 83174);
/* harmony import */ var _services_lesson_offline__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../services/lesson-offline */ 2907);
/* harmony import */ var _services_lesson_sync__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../services/lesson-sync */ 35661);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../constants */ 55101);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/components/progress-bar/progress-bar */ 49234);
/* harmony import */ var _core_components_timer_timer__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/components/timer/timer */ 34198);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_link__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/directives/link */ 23007);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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








































const _c0 = ["questionFormEl"];
const _c1 = a0 => ({
  $a: a0
});
function AddonModLessonPlayerPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-button", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("click", function AddonModLessonPlayerPage_Conditional_9_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.showMenu());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](2, "ion-icon", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](1, 1, "addon.mod_lesson.lessonmenu"));
  }
}
function AddonModLessonPlayerPage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](0, "core-alert-card", 8);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("message", ctx_r1.messages[0].message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "core-timer", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("finished", function AddonModLessonPlayerPage_Conditional_13_Conditional_1_Template_core_timer_finished_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.timeUp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("endTime", ctx_r1.endTime)("timeLeftClassThreshold", -1)("timerText", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](1, 3, "addon.mod_lesson.timeremaining"));
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind2"](4, 1, "addon.mod_lesson.attempt", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction1"](4, _c1, ctx_r1.retake)));
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 14)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.pageData.ongoingscore);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](2, "core-format-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.lesson.coursemodule)("text", ctx_r1.pageContent)("contextInstanceId", ctx_r1.lesson.coursemodule)("courseId", ctx_r1.courseId);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item-divider", 13)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](3, "core-format-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.lesson.coursemodule)("text", ctx_r1.pageContent)("contextInstanceId", ctx_r1.lesson.coursemodule)("courseId", ctx_r1.courseId);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](1, "ion-input", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](2, 7, "addon.mod_lesson.youranswer")))("type", ctx_r1.question.input.type)("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](3, 9, "addon.mod_lesson.youranswer"))("id", ctx_r1.question.input.id)("formControlName", ctx_r1.question.input.name)("maxlength", ctx_r1.question.input.maxlength);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_4_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item")(1, "ion-label", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](4, "core-rich-text-editor", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](3, 8, "core.content"));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](5, 10, "addon.mod_lesson.youranswer")))("control", ctx_r1.question.control)("component", ctx_r1.component)("componentId", ctx_r1.lesson.coursemodule)("autoSave", true)("contextInstanceId", ctx_r1.lesson.coursemodule);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label")(2, "p", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](6, "core-format-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](4, 6, "addon.mod_lesson.youranswer"));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.lesson.coursemodule)("text", ctx_r1.question.useranswer)("contextInstanceId", ctx_r1.lesson.coursemodule)("courseId", ctx_r1.courseId);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](0, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_4_Conditional_0_Template, 6, 12, "ion-item")(1, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_4_Conditional_1_Template, 7, 8, "ion-item", 13);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.question.textarea ? 0 : ctx_r1.question.useranswer ? 1 : -1);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Conditional_0_ion_item_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-radio", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](2, "core-format-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const option_r5 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("id", option_r5.id)("value", option_r5.value)("disabled", option_r5.disabled);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.lesson.coursemodule)("text", option_r5.text)("contextInstanceId", ctx_r1.lesson.coursemodule)("courseId", ctx_r1.courseId);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-radio-group", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtemplate"](1, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Conditional_0_ion_item_1_Template, 3, 8, "ion-item", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("formControlName", ctx_r1.question.controlName);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ngForOf", ctx_r1.question.options);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Conditional_1_ion_item_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-checkbox", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](2, "core-format-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const option_r6 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("id", option_r6.id)("formControlName", option_r6.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.lesson.coursemodule)("text", option_r6.text)("contextInstanceId", ctx_r1.lesson.coursemodule)("courseId", ctx_r1.courseId);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtemplate"](0, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Conditional_1_ion_item_0_Template, 3, 7, "ion-item", 26);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ngForOf", ctx_r1.question.options);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](0, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Conditional_0_Template, 2, 2, "ion-radio-group", 25)(1, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Conditional_1_Template, 1, 1, "ion-item", 13);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](!ctx_r1.question.multi ? 0 : 1);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_6_ion_item_0_ion_select_option_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-select-option", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](1, "core-format-text", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("value", option_r7.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("clean", true)("text", option_r7.label);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_6_ion_item_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-select", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](3, "core-format-text", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtemplate"](4, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_6_ion_item_0_ion_select_option_4_Template, 2, 3, "ion-select-option", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const row_r8 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("id", row_r8.id)("formControlName", row_r8.name)("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](2, 9, "core.cancel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.lesson.coursemodule)("text", row_r8.text)("contextInstanceId", ctx_r1.lesson.coursemodule)("courseId", ctx_r1.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ngForOf", row_r8.options);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtemplate"](0, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_6_ion_item_0_Template, 5, 11, "ion-item", 26);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ngForOf", ctx_r1.question.rows);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "form", 18, 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("ngSubmit", function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Template_form_ngSubmit_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.submitQuestion($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](2, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Conditional_2_Template, 4, 5, "ion-item-divider", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](3, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_3_Template, 4, 11, "ion-item", 13)(4, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_4_Template, 2, 1)(5, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_5_Template, 2, 1)(6, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Case_6_Template, 1, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](7, "ion-button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](9, "input", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    let tmp_6_0;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("formGroup", ctx_r1.questionForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.pageContent ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"]((tmp_6_0 = ctx_r1.question.template) === "shortanswer" ? 3 : tmp_6_0 === "essay" ? 4 : tmp_6_0 === "multichoice" ? 5 : tmp_6_0 === "matching" ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", ctx_r1.question.submitLabel, " ");
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](1, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_1_Template, 3, 5, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](2, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Conditional_2_Template, 10, 4, "form", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](!ctx_r1.question && ctx_r1.pageContent ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.question && ctx_r1.loaded ? 2 : -1);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_5_Conditional_1_ion_col_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-col", 37)(1, "ion-button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("click", function AddonModLessonPlayerPage_Conditional_13_Conditional_5_Conditional_1_ion_col_2_Template_ion_button_click_1_listener() {
      const button_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r9).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.buttonClicked(button_r10.data));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const button_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("id", button_r10.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", button_r10.content, " ");
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-grid", 34)(1, "ion-row", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtemplate"](2, AddonModLessonPlayerPage_Conditional_13_Conditional_5_Conditional_1_ion_col_2_Template, 3, 2, "ion-col", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ngForOf", ctx_r1.pageButtons);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label")(2, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](5, "core-progress-bar", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵinterpolate1"]("addon-mod_lesson-", ctx_r1.cmId, "-progress"));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind2"](4, 6, "addon.mod_lesson.progresscompleted", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction1"](9, _c1, ctx_r1.pageData.progress)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ariaDescribedBy", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵinterpolate1"]("addon-mod_lesson-", ctx_r1.cmId, "-progress"))("progress", ctx_r1.pageData.progress);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](0, "core-alert-card", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](1, 1, "addon.mod_lesson.progressbarteacherwarning2"));
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](1, AddonModLessonPlayerPage_Conditional_13_Conditional_5_Conditional_1_Template, 3, 1, "ion-grid", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](2, AddonModLessonPlayerPage_Conditional_13_Conditional_5_Conditional_2_Template, 6, 11, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](3, AddonModLessonPlayerPage_Conditional_13_Conditional_5_Conditional_3_Template, 2, 3, "core-alert-card", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"]((ctx_r1.pageButtons == null ? null : ctx_r1.pageButtons.length) ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.lesson.progressbar && !ctx_r1.canManage && ctx_r1.pageData ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.lesson.progressbar && ctx_r1.canManage ? 3 : -1);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](0, "core-alert-card", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](1, 1, "addon.mod_lesson.finishretakeoffline"));
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-card-header", 13)(1, "ion-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](3, 1, "addon.mod_lesson.congratulations"));
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.notenoughtimespent.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.numberofpagesviewed.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.youshouldview.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.numberofcorrectanswers.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](1, "ion-label", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("innerHTML", ctx_r1.eolData.displayscorewithessays.message, _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵsanitizeHtml"]);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.displayscorewithoutessays.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.yourcurrentgradeisoutof.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.eolstudentoutoftimenoanswers.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.welldone.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label")(2, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](5, "core-progress-bar", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵinterpolate1"]("addon-mod_lesson-", ctx_r1.cmId, "-progress-end"));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind2"](4, 6, "addon.mod_lesson.progresscompleted", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpureFunction1"](9, _c1, ctx_r1.eolData.progresscompleted.value)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ariaDescribedBy", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵinterpolate1"]("addon-mod_lesson-", ctx_r1.cmId, "-progress-end"))("progress", ctx_r1.eolData.progresscompleted.value);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.displayofgrade.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("click", function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_14_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r11);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.reviewLesson(ctx_r1.reviewPageId));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.reviewlesson"), " ");
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.eolData.modattemptsnoteacher.message);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](1, "core-format-text", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("href", ctx_r1.activityLink.href)("capture", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("text", ctx_r1.activityLink.label)("contextInstanceId", ctx_r1.lesson.coursemodule)("courseId", ctx_r1.courseId);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](2, "core-format-text", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("text", ctx_r1.activityLink.label)("contextInstanceId", ctx_r1.lesson.coursemodule)("courseId", ctx_r1.courseId);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](0, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_0_Template, 2, 3, "core-alert-card", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](1, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](2, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_2_Template, 4, 3, "ion-card-header", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](3, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_3_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](4, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_4_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](5, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_5_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](6, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_6_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](7, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_7_Template, 2, 1, "ion-item", 13)(8, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_8_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](9, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_9_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](10, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_10_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](11, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_11_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](12, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_12_Template, 6, 11, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](13, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_13_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](14, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_14_Template, 3, 3, "ion-button", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](15, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_15_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](16, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_16_Template, 2, 5, "ion-button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](17, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Conditional_17_Template, 3, 3, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"]((ctx_r1.eolData.offline == null ? null : ctx_r1.eolData.offline.value) ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.gradelesson ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.notenoughtimespent ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.numberofpagesviewed ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.youshouldview ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.numberofcorrectanswers ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.displayscorewithessays ? 7 : ctx_r1.eolData.displayscorewithoutessays ? 8 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.yourcurrentgradeisoutof ? 9 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.eolstudentoutoftimenoanswers ? 10 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.welldone ? 11 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.lesson.progressbar && ctx_r1.eolData.progresscompleted ? 12 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.displayofgrade ? 13 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.reviewlesson ? 14 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData.modattemptsnoteacher ? 15 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.activityLink && ctx_r1.activityLink.formatted ? 16 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.activityLink && !ctx_r1.activityLink.formatted ? 17 : -1);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](ctx_r1.processData.ongoingscore);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](1, "core-format-text", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.lesson.coursemodule)("text", ctx_r1.processData.feedback)("contextInstanceId", ctx_r1.lesson.coursemodule)("courseId", ctx_r1.courseId);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "div")(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](3, 3, "addon.mod_lesson.gotoendoflesson"));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](6, 5, "addon.mod_lesson.or"));
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](9, 7, "addon.mod_lesson.continuetonextpage"));
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](2, AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_2_Conditional_2_Template, 2, 5, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](3, AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_2_Conditional_3_Template, 10, 9, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](!ctx_r1.processData.reviewmode ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.review ? 3 : -1);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("click", function AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_3_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r12);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.changePage(ctx_r1.lessonEol));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.finish"), " ");
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_7_ion_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵlistener"]("click", function AddonModLessonPlayerPage_Conditional_13_Conditional_7_ion_button_4_Template_ion_button_click_0_listener() {
      const button_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r13).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.changePage(button_r14.pageId, true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const button_r14 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](2, 1, button_r14.label), " ");
  }
}
function AddonModLessonPlayerPage_Conditional_13_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](1, AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_1_Template, 3, 1, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](2, AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_2_Template, 4, 2, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](3, AddonModLessonPlayerPage_Conditional_13_Conditional_7_Conditional_3_Template, 3, 3, "ion-button", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵtemplate"](4, AddonModLessonPlayerPage_Conditional_13_Conditional_7_ion_button_4_Template, 3, 3, "ion-button", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.processData.ongoingscore && !ctx_r1.processData.reviewmode ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](!ctx_r1.processData.reviewmode || ctx_r1.review ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.review ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("ngForOf", ctx_r1.processDataButtons);
  }
}
function AddonModLessonPlayerPage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](1, AddonModLessonPlayerPage_Conditional_13_Conditional_1_Template, 2, 5, "core-timer", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](2, AddonModLessonPlayerPage_Conditional_13_Conditional_2_Template, 5, 6, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](3, AddonModLessonPlayerPage_Conditional_13_Conditional_3_Template, 3, 1, "ion-item", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](4, AddonModLessonPlayerPage_Conditional_13_Conditional_4_Template, 3, 2, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](5, AddonModLessonPlayerPage_Conditional_13_Conditional_5_Template, 4, 3, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](6, AddonModLessonPlayerPage_Conditional_13_Conditional_6_Template, 18, 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](7, AddonModLessonPlayerPage_Conditional_13_Conditional_7_Template, 5, 4, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵstyleProp"]("width", ctx_r1.lessonWidth)("height", ctx_r1.lessonHeight);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵclassProp"]("addon-mod_lesson-slideshow", ctx_r1.lesson.slideshow);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.endTime ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.showRetake && !ctx_r1.eolData && !ctx_r1.processData ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.pageData && ctx_r1.pageData.ongoingscore && !ctx_r1.eolData && !ctx_r1.processData ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](!ctx_r1.eolData && !ctx_r1.processData ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](!ctx_r1.eolData && !ctx_r1.processData ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.eolData && !ctx_r1.processData ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx_r1.processData ? 7 : -1);
  }
}
/**
 * Page that allows attempting and reviewing a lesson.
 */
class AddonModLessonPlayerPage {
  constructor() {
    this.content = _angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild.required(_ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent);
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('questionFormEl', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.component = _constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_LESSON_COMPONENT_LEGACY;
    this.lessonEol = -9 /* AddonModLessonJumpTo.EOL */;
    this.messages = []; // Messages to display to the user.
    this.processDataButtons = []; // Buttons to display after processing a page.
    this.forceLeave = false; // If true, don't perform any check when leaving the view.
    this.menuShown = false;
    this.changeDetector = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef);
    this.formBuilder = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this.cmId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteNumberParam('cmId');
        _this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRequiredRouteNumberParam('courseId');
        _this.password = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteParam('password');
        _this.review = !!_services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteBooleanParam('review');
        _this.currentPage = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteNumberParam('pageId');
        _this.retakeToReview = _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.getRouteNumberParam('retake');
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error);
        _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.back();
        return;
      }
      try {
        // Fetch the Lesson data.
        const success = yield _this.fetchLessonData();
        if (success) {
          // Review data loaded or new retake started, remove any retake being finished in sync.
          _services_lesson_sync__WEBPACK_IMPORTED_MODULE_17__.AddonModLessonSync.deleteRetakeFinishedInSync(_this.lesson.id);
        }
      } finally {
        _this.loaded = true;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    if (this.lesson) {
      // Unblock the lesson so it can be synced.
      _services_sync__WEBPACK_IMPORTED_MODULE_9__.CoreSync.unblockOperation(_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_LESSON_COMPONENT, this.lesson.id);
    }
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved if we can leave it, rejected if not.
   */
  canLeave() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.forceLeave || !_this2.questionForm) {
        return true;
      }
      if (_this2.question && !_this2.eolData && !_this2.processData && _this2.originalData) {
        // Question shown. Check if there is any change.
        if (!_static_object__WEBPACK_IMPORTED_MODULE_11__.CoreObject.basicLeftCompare(_this2.questionForm.getRawValue(), _this2.originalData, 3)) {
          yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.confirmLeaveWithChanges();
        }
      }
      _static_form__WEBPACK_IMPORTED_MODULE_18__.CoreForms.triggerFormCancelledEvent(_this2.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteId());
      return true;
    })();
  }
  /**
   * Runs when the page is about to leave and no longer be the active page.
   */
  ionViewWillLeave() {
    if (this.menuShown) {
      _singletons__WEBPACK_IMPORTED_MODULE_12__.ModalController.dismiss();
    }
  }
  /**
   * A button was clicked.
   *
   * @param data Button data.
   */
  buttonClicked(data) {
    this.processPage(data);
  }
  /**
   * Call a function and go offline if allowed and the call fails.
   *
   * @param func Function to call.
   * @param options Options passed to the function.
   * @returns Promise resolved in success, rejected otherwise.
   */
  callFunction(func, options) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        return yield func();
      } catch (error) {
        if (_this3.offline || _this3.review || !_services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.isLessonOffline(_this3.lesson)) {
          // Already offline or not allowed.
          throw error;
        }
        if (_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_23__.CoreWSError.isWebServiceError(error)) {
          // WebService returned an error, cannot perform the action.
          throw error;
        }
        // Go offline and retry.
        _this3.offline = true;
        // Get the possible jumps now.
        _this3.jumps = yield _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getPagesPossibleJumps(_this3.lesson.id, {
          cmId: _this3.cmId,
          readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
        });
        // Call the function again with offline mode and the new jumps.
        options.readingStrategy = 1 /* CoreSitesReadingStrategy.PREFER_CACHE */;
        options.jumps = _this3.jumps;
        options.offline = true;
        return func();
      }
    })();
  }
  /**
   * Change the page from menu or when continuing from a feedback page.
   *
   * @param pageId Page to load.
   * @param ignoreCurrent If true, allow loading current page.
   */
  changePage(pageId, ignoreCurrent) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!ignoreCurrent && !_this4.eolData && _this4.currentPage == pageId) {
        // Page already loaded, stop.
        return;
      }
      _this4.loaded = false;
      _this4.messages = [];
      try {
        yield _this4.loadPage(pageId);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error, {
          default: 'Error loading page'
        });
      } finally {
        _this4.loaded = true;
      }
    })();
  }
  /**
   * Get the lesson data and load the page.
   *
   * @returns Promise resolved with true if success, resolved with false otherwise.
   */
  fetchLessonData() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this5.lesson = yield _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getLesson(_this5.courseId, _this5.cmId);
        _this5.title = _this5.lesson.name; // Temporary title.
        // Block the lesson so it cannot be synced.
        _services_sync__WEBPACK_IMPORTED_MODULE_9__.CoreSync.blockOperation(_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_LESSON_COMPONENT, _this5.lesson.id);
        // Wait for any ongoing sync to finish. We won't sync a lesson while it's being played.
        yield _services_lesson_sync__WEBPACK_IMPORTED_MODULE_17__.AddonModLessonSync.waitForSync(_this5.lesson.id);
        // If lesson has offline data already, use offline mode.
        _this5.offline = yield _services_lesson_offline__WEBPACK_IMPORTED_MODULE_16__.AddonModLessonOffline.hasOfflineData(_this5.lesson.id);
        if (!_this5.offline && !_services_network__WEBPACK_IMPORTED_MODULE_6__.CoreNetwork.isOnline() && _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.isLessonOffline(_this5.lesson) && !_this5.review) {
          // Lesson doesn't have offline data, but it allows offline and the device is offline. Use offline mode.
          _this5.offline = true;
        }
        const lessonId = _this5.lesson.id;
        const options = {
          cmId: _this5.cmId,
          readingStrategy: _this5.offline ? 1 /* CoreSitesReadingStrategy.PREFER_CACHE */ : 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
        };
        _this5.accessInfo = yield _this5.callFunction(() => _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getAccessInformation(lessonId, options), options);
        const promises = [];
        _this5.canManage = _this5.accessInfo.canmanage;
        _this5.retake = _this5.accessInfo.attemptscount;
        _this5.showRetake = !_this5.currentPage && _this5.retake > 0; // Only show it in first page if it isn't the first retake.
        if (_this5.accessInfo.preventaccessreasons.length) {
          // If it's a password protected lesson and we have the password, allow playing it.
          const preventReason = _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getPreventAccessReason(_this5.accessInfo, !!_this5.password, _this5.review);
          if (preventReason) {
            // Lesson cannot be played, show message and go back.
            throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__.CoreError(preventReason.message);
          }
        }
        if (_this5.review && _this5.retakeToReview != _this5.accessInfo.attemptscount - 1) {
          // Reviewing a retake that isn't the last one. Error.
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.mod_lesson.errorreviewretakenotlast'));
        }
        if (_this5.password) {
          // Lesson uses password, get the whole lesson object.
          const options = {
            password: _this5.password,
            cmId: _this5.cmId,
            readingStrategy: _this5.offline ? 1 /* CoreSitesReadingStrategy.PREFER_CACHE */ : 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
          };
          promises.push(_this5.callFunction(() => _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getLessonWithPassword(lessonId, options), options).then(lesson => {
            _this5.lesson = lesson;
            return;
          }));
        }
        if (_this5.offline) {
          // Offline mode, get the list of possible jumps to allow navigation.
          promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getPagesPossibleJumps(_this5.lesson.id, {
            cmId: _this5.cmId,
            readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
          }).then(jumpList => {
            _this5.jumps = jumpList;
            return;
          }));
        }
        yield Promise.all(promises);
        _this5.mediaFile = _this5.lesson.mediafiles?.[0];
        _this5.lessonWidth = _this5.lesson.slideshow ? _static_dom__WEBPACK_IMPORTED_MODULE_24__.CoreDom.formatSizeUnits(_this5.lesson.width ?? '100%') : '';
        _this5.lessonHeight = _this5.lesson.slideshow ? _static_dom__WEBPACK_IMPORTED_MODULE_24__.CoreDom.formatSizeUnits(_this5.lesson.height ?? '100%') : '';
        yield _this5.launchRetake(_this5.currentPage);
        return true;
      } catch (error) {
        if (_this5.review && _this5.retakeToReview && _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_23__.CoreWSError.isWebServiceError(error)) {
          // The user cannot review the retake. Unmark the retake as being finished in sync.
          yield _services_lesson_sync__WEBPACK_IMPORTED_MODULE_17__.AddonModLessonSync.deleteRetakeFinishedInSync(_this5.lesson.id);
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('core.course.errorgetmodule')
        });
        _this5.forceLeave = true;
        _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.back();
        return false;
      }
    })();
  }
  /**
   * Finish the retake.
   *
   * @param outOfTime Whether the retake is finished because the user ran out of time.
   */
  finishRetake(outOfTime) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.lesson) {
        return;
      }
      const lesson = _this6.lesson;
      _this6.messages = [];
      if (_this6.offline && _services_network__WEBPACK_IMPORTED_MODULE_6__.CoreNetwork.isOnline()) {
        // Offline mode but the app is online. Try to sync the data.
        const result = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_22__.CorePromiseUtils.ignoreErrors(_services_lesson_sync__WEBPACK_IMPORTED_MODULE_17__.AddonModLessonSync.syncLesson(lesson.id, true, true));
        if (result?.warnings?.length) {
          // Some data was deleted. Check if the retake has changed.
          const info = yield _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getAccessInformation(lesson.id, {
            cmId: _this6.cmId
          });
          if (info.attemptscount != _this6.accessInfo.attemptscount) {
            // The retake has changed. Leave the view and show the error.
            _this6.forceLeave = true;
            _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.back();
            throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_5__.CoreError(result.warnings[0]);
          }
          // Retake hasn't changed, show the warning and finish the retake in offline.
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.show({
            message: result.warnings[0]
          });
        }
        _this6.offline = false;
      }
      // Now finish the retake.
      const options = {
        password: _this6.password,
        outOfTime,
        review: _this6.review,
        offline: _this6.offline,
        accessInfo: _this6.accessInfo
      };
      const data = yield _this6.callFunction(() => _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.finishRetake(lesson, _this6.courseId, options), options);
      _this6.title = lesson.name;
      _this6.eolData = data.data;
      _this6.messages = _this6.messages.concat(data.messages);
      _this6.processData = undefined;
      _this6.endTime = undefined;
      _static_events__WEBPACK_IMPORTED_MODULE_13__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_13__.CoreEvents.ACTIVITY_DATA_SENT, {
        module: 'lesson'
      });
      // Format activity link if present.
      if (_this6.eolData.activitylink) {
        _this6.activityLink = _services_lesson_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonHelper.formatActivityLink(_this6.eolData.activitylink.value);
      } else {
        _this6.activityLink = undefined;
      }
      // Format review lesson if present.
      if (_this6.eolData.reviewlesson) {
        const params = _static_url__WEBPACK_IMPORTED_MODULE_10__.CoreUrl.extractUrlParams(_this6.eolData.reviewlesson.value);
        if (!params || !params.pageid) {
          // No pageid in the URL, the user cannot review (probably didn't answer any question).
          delete _this6.eolData.reviewlesson;
        } else {
          _this6.reviewPageId = Number(params.pageid);
        }
      }
      _this6.logPageLoaded(-9 /* AddonModLessonJumpTo.EOL */, _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.mod_lesson.congratulations'));
    })();
  }
  /**
   * Jump to a certain page after performing an action.
   *
   * @param pageId The page to load.
   */
  jumpToPage(pageId) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (pageId === 0) {
        // Not a valid page, return to entry view.
        // This happens, for example, when the user clicks to go to previous page and there is no previous page.
        _this7.forceLeave = true;
        _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.back();
        return;
      } else if (pageId == -9 /* AddonModLessonJumpTo.EOL */) {
        // End of lesson reached.
        yield _this7.finishRetake();
        return;
      }
      // Load new page.
      _this7.messages = [];
      yield _this7.loadPage(pageId);
    })();
  }
  /**
   * Start or continue a retake.
   *
   * @param pageId The page to load.
   */
  launchRetake(pageId) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let data;
      if (_this8.review) {
        // Review mode, no need to launch the retake.
      } else if (!_this8.offline) {
        // Not in offline mode, launch the retake.
        data = yield _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.launchRetake(_this8.lesson.id, _this8.password, pageId);
      } else {
        // Check if there is a finished offline retake.
        const finished = yield _services_lesson_offline__WEBPACK_IMPORTED_MODULE_16__.AddonModLessonOffline.hasFinishedRetake(_this8.lesson.id);
        if (finished) {
          // Always show EOL page.
          pageId = -9 /* AddonModLessonJumpTo.EOL */;
        }
      }
      _this8.currentPage = pageId || _this8.accessInfo.firstpageid;
      _this8.messages = data?.messages || [];
      if (_this8.lesson.timelimit && !_this8.accessInfo.canmanage) {
        // Get the last lesson timer.
        const timers = yield _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getTimers(_this8.lesson.id, {
          cmId: _this8.cmId,
          readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
        });
        _this8.endTime = timers[timers.length - 1].starttime + _this8.lesson.timelimit;
      }
      yield _this8.loadPage(_this8.currentPage);
    })();
  }
  /**
   * Load the lesson menu.
   */
  loadMenu() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this9.loadingMenu || !_this9.lesson) {
        // Already loading.
        return;
      }
      try {
        _this9.loadingMenu = true;
        const lessonId = _this9.lesson.id;
        const options = {
          password: _this9.password,
          cmId: _this9.cmId,
          readingStrategy: _this9.offline ? 1 /* CoreSitesReadingStrategy.PREFER_CACHE */ : 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
        };
        const pages = yield _this9.callFunction(() => _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getPages(lessonId, options), options);
        _this9.lessonPages = pages.map(entry => entry.page);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error, {
          default: 'Error loading menu.'
        });
      } finally {
        _this9.loadingMenu = false;
      }
    })();
  }
  /**
   * Load a certain page.
   *
   * @param pageId The page to load.
   */
  loadPage(pageId) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (pageId === -9 /* AddonModLessonJumpTo.EOL */) {
        // End of lesson reached.
        yield _this0.finishRetake();
        return;
      } else if (!_this0.lesson) {
        return;
      }
      const lesson = _this0.lesson;
      const options = {
        password: _this0.password,
        review: _this0.review,
        includeContents: true,
        cmId: _this0.cmId,
        readingStrategy: _this0.offline ? 1 /* CoreSitesReadingStrategy.PREFER_CACHE */ : 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */,
        accessInfo: _this0.accessInfo,
        jumps: _this0.jumps,
        includeOfflineData: true
      };
      const data = yield _this0.callFunction(() => _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getPageData(lesson, pageId, options), options);
      if (data.newpageid === -9 /* AddonModLessonJumpTo.EOL */) {
        // End of lesson reached.
        yield _this0.finishRetake();
        return;
      }
      _this0.pageData = data;
      _this0.title = data.page.title;
      _this0.pageContent = _services_lesson_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonHelper.getPageContentsFromPageData(data);
      _this0.loaded = true;
      _this0.currentPage = pageId;
      _this0.messages = _this0.messages.concat(data.messages);
      // Page loaded, hide EOL and feedback data if shown.
      _this0.eolData = _this0.processData = undefined;
      if (_services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.isQuestionPage(data.page.type)) {
        // Create an empty FormGroup without controls, they will be added in getQuestionFromPageData.
        _this0.questionForm = _this0.formBuilder.group({});
        _this0.pageButtons = [];
        _this0.question = _services_lesson_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonHelper.getQuestionFromPageData(_this0.questionForm, data);
        _this0.originalData = _this0.questionForm.getRawValue(); // Use getRawValue to include disabled values.
      } else {
        _this0.pageButtons = _services_lesson_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonHelper.getPageButtonsFromHtml(data.pagecontent || '');
        _this0.question = undefined;
        _this0.originalData = undefined;
      }
      // Don't display the navigation menu in review mode, using them displays errors.
      if (data.displaymenu && !_this0.displayMenu && !_this0.review) {
        // Load the menu.
        _this0.loadMenu();
      }
      _this0.displayMenu = !_this0.review && !!data.displaymenu;
      if (!_this0.firstPageLoaded) {
        _this0.firstPageLoaded = true;
      } else {
        _this0.showRetake = false;
      }
      _this0.logPageLoaded(pageId, data.page?.title ?? '');
    })();
  }
  /**
   * Log page loaded.
   *
   * @param pageId Page ID.
   * @param title Page title.
   */
  logPageLoaded(pageId, title) {
    if (!this.lesson) {
      return;
    }
    _services_analytics__WEBPACK_IMPORTED_MODULE_19__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_19__.CoreAnalyticsEventType.VIEW_ITEM,
      ws: 'mod_lesson_get_page_data',
      name: `${this.lesson.name}: ${title}`,
      data: {
        id: this.lesson.id,
        pageid: pageId,
        category: 'lesson'
      },
      url: `/mod/lesson/view.php?id=${this.lesson.id}&pageid=${pageId}`
    });
  }
  /**
   * Log continue page.
   */
  logContinuePageLoaded() {
    if (!this.lesson) {
      return;
    }
    _services_analytics__WEBPACK_IMPORTED_MODULE_19__.CoreAnalytics.logEvent({
      type: _services_analytics__WEBPACK_IMPORTED_MODULE_19__.CoreAnalyticsEventType.VIEW_ITEM,
      ws: 'mod_lesson_process_page',
      name: this.lesson.name + ': ' + _singletons__WEBPACK_IMPORTED_MODULE_12__.Translate.instant('addon.mod_lesson.continue'),
      data: {
        id: this.lesson.id,
        category: 'lesson'
      },
      url: '/mod/lesson/continue.php'
    });
  }
  /**
   * Process a page, sending some data.
   *
   * @param data The data to send.
   * @param formSubmitted Whether a form was submitted.
   */
  processPage(data, formSubmitted) {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this1.lesson || !_this1.pageData) {
        return;
      }
      _this1.loaded = false;
      const lesson = _this1.lesson;
      const pageData = _this1.pageData;
      const options = {
        password: _this1.password,
        review: _this1.review,
        offline: _this1.offline,
        accessInfo: _this1.accessInfo,
        jumps: _this1.jumps
      };
      try {
        const result = yield _this1.callFunction(() => _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.processPage(lesson, _this1.courseId, pageData, data, options), options);
        if (formSubmitted) {
          _static_form__WEBPACK_IMPORTED_MODULE_18__.CoreForms.triggerFormSubmittedEvent(_this1.formElement(), result.sent, _services_sites__WEBPACK_IMPORTED_MODULE_8__.CoreSites.getCurrentSiteId());
        }
        if (!_this1.offline && !_this1.review && _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.isLessonOffline(lesson)) {
          // Lesson allows offline and the user changed some data in server. Update cached data.
          const retake = _this1.accessInfo.attemptscount;
          const options = {
            cmId: _this1.cmId,
            readingStrategy: 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */
          };
          // Update in background the list of content pages viewed or question attempts.
          if (_services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.isQuestionPage(_this1.pageData?.page?.type || -1)) {
            _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getQuestionsAttemptsOnline(lesson.id, retake, options);
          } else {
            _services_lesson__WEBPACK_IMPORTED_MODULE_14__.AddonModLesson.getContentPagesViewedOnline(lesson.id, retake, options);
          }
        }
        if (result.nodefaultresponse || result.inmediatejump) {
          // Don't display feedback or force a redirect to a new page. Load the new page.
          yield _this1.jumpToPage(result.newpageid);
          return;
        }
        // Not inmediate jump, show the feedback.
        result.feedback = _services_lesson_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonHelper.removeQuestionFromFeedback(result.feedback);
        _this1.messages = result.messages;
        _this1.processData = result;
        _this1.processDataButtons = [];
        if (lesson.review && !result.correctanswer && !result.noanswer && !result.isessayquestion && !result.maxattemptsreached && !result.reviewmode) {
          // User can try again, show button to do so.
          _this1.processDataButtons.push({
            label: 'addon.mod_lesson.reviewquestionback',
            pageId: _this1.currentPage
          });
        }
        // Button to continue.
        if (lesson.review && !result.correctanswer && !result.noanswer && !result.isessayquestion && !result.maxattemptsreached) {
          /* If both the "Yes, I'd like to try again" and "No, I just want to go on to the next question" point to the
              same page then don't show the "No, I just want to go on to the next question" button. It's confusing. */
          if (pageData.page?.id != result.newpageid) {
            // Button to continue the lesson (the page to go is configured by the teacher).
            _this1.processDataButtons.push({
              label: 'addon.mod_lesson.reviewquestioncontinue',
              pageId: result.newpageid
            });
          }
        } else {
          _this1.processDataButtons.push({
            label: 'addon.mod_lesson.continue',
            pageId: result.newpageid
          });
        }
        _this1.logContinuePageLoaded();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error, {
          default: 'Error processing page'
        });
      } finally {
        _this1.loaded = true;
      }
    })();
  }
  /**
   * Review the lesson.
   *
   * @param pageId Page to load.
   */
  reviewLesson(pageId) {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this10.loaded = false;
      _this10.review = true;
      _this10.offline = false; // Don't allow offline mode in review.
      try {
        yield _this10.loadPage(pageId);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error, {
          default: 'Error loading page'
        });
      } finally {
        _this10.loaded = true;
      }
    })();
  }
  /**
   * Submit a question.
   *
   * @param e Event.
   */
  submitQuestion(e) {
    e.preventDefault();
    e.stopPropagation();
    this.loaded = false;
    // Use getRawValue to include disabled values.
    const data = _services_lesson_helper__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonHelper.prepareQuestionData(this.question, this.questionForm.getRawValue());
    this.processPage(data, true).finally(() => {
      this.loaded = true;
    });
  }
  /**
   * Time up.
   */
  timeUp() {
    var _this11 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Time up called, hide the timer.
      _this11.endTime = undefined;
      _this11.loaded = false;
      try {
        yield _this11.finishRetake(true);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_25__.CoreAlerts.showError(error, {
          default: 'Error finishing attempt'
        });
      } finally {
        _this11.loaded = true;
      }
    })();
  }
  /**
   * Show the navigation modal.
   */
  showMenu() {
    var _this12 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this12.menuShown = true;
      const {
        AddonModLessonMenuModalPage
      } = yield __webpack_require__.e(/*! import() */ "src_addons_mod_lesson_components_menu-modal_menu-modal_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../../components/menu-modal/menu-modal */ 81790));
      yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_21__.CoreModals.openSideModal({
        component: AddonModLessonMenuModalPage,
        componentProps: {
          pageInstance: _this12
        }
      });
      _this12.menuShown = false;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModLessonPlayerPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModLessonPlayerPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵdefineComponent"]({
    type: AddonModLessonPlayerPage,
    selectors: [["page-addon-mod-lesson-player"]],
    viewQuery: function AddonModLessonPlayerPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵviewQuerySignal"](ctx.content, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵqueryAdvance"](2);
      }
    },
    decls: 14,
    vars: 10,
    consts: [["questionFormEl", ""], ["slot", "start"], [3, "text"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["slot", "end"], ["fill", "clear", 3, "ariaLabel"], [1, "limited-width"], [3, "hideUntil"], ["type", "info", 3, "message"], [3, "addon-mod_lesson-slideshow", "width", "height"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-list-ul", "slot", "icon-only", "aria-hidden", "true"], [3, "endTime", "timeLeftClassThreshold", "timerText"], [1, "ion-text-wrap"], [1, "addon-mod_lesson-ongoingscore", "ion-text-wrap"], [3, "finished", "endTime", "timeLeftClassThreshold", "timerText"], [3, "formGroup"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId"], [3, "ngSubmit", "formGroup"], ["expand", "block", "type", "submit", 1, "ion-text-wrap", "ion-margin"], ["type", "submit", 1, "core-submit-hidden-enter"], ["autocorrect", "off", 3, "type", "placeholder", "ariaLabel", "id", "formControlName", "maxlength"], [1, "sr-only"], ["contextLevel", "module", "elementId", "answer_editor", 3, "placeholder", "control", "component", "componentId", "autoSave", "contextInstanceId"], [1, "item-heading"], [3, "formControlName"], ["class", "ion-text-wrap", 4, "ngFor", "ngForOf"], [3, "id", "value", "disabled"], [3, "id", "formControlName"], ["interface", "action-sheet", 3, "id", "formControlName", "cancelText"], ["slot", "label", "contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId"], [3, "value", 4, "ngFor", "ngForOf"], [3, "value"], [3, "clean", "text"], [1, "ion-text-wrap", "addon-mod_lesson-pagebuttons"], [1, "ion-align-items-center"], ["size", "12", "size-md", "6", "size-lg", "3", "col-xl", "", 4, "ngFor", "ngForOf"], ["size", "12", "size-md", "6", "size-lg", "3", "col-xl", ""], ["expand", "block", "fill", "outline", 1, "ion-text-wrap", 3, "click", "id"], [3, "id"], [3, "progress", "ariaDescribedBy"], ["type", "warning", 3, "message"], ["expand", "block", 1, "ion-text-wrap", "ion-margin"], ["expand", "block", "fill", "outline", "core-link", "", 1, "ion-text-wrap", "ion-margin", 3, "href", "capture"], [3, "innerHTML"], ["expand", "block", 1, "ion-text-wrap", "ion-margin", 3, "click"], ["expand", "block", "class", "ion-text-wrap ion-margin", "fill", "outline", 3, "click", 4, "ngFor", "ngForOf"], ["expand", "block", "fill", "outline", 1, "ion-text-wrap", "ion-margin", 3, "click"]],
    template: function AddonModLessonPlayerPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelement"](7, "core-format-text", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](8, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](9, AddonModLessonPlayerPage_Conditional_9_Template, 3, 3, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementStart"](10, "ion-content", 6)(11, "core-loading", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](12, AddonModLessonPlayerPage_Conditional_12_Template, 1, 1, "core-alert-card", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditionalCreate"](13, AddonModLessonPlayerPage_Conditional_13_Template, 8, 13, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵpipeBind1"](4, 8, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("text", ctx.title)("contextInstanceId", ctx.lesson == null ? null : ctx.lesson.coursemodule)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx.displayMenu || ctx.mediaFile ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx.lesson && (ctx.messages == null ? null : ctx.messages.length) ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_28__["ɵɵconditional"](ctx.lesson ? 13 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_27__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_29__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.MaxLengthValidator, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonCardTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonGrid, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonBackButton, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_30__.CoreAlertCardComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_31__.CoreLoadingComponent, _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_32__.CoreProgressBarComponent, _core_components_timer_timer__WEBPACK_IMPORTED_MODULE_33__.CoreTimerComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_34__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_35__.CoreFormatTextDirective, _core_directives_link__WEBPACK_IMPORTED_MODULE_36__.CoreLinkDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_37__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_38__.CoreUpdateNonReactiveAttributesDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_26__.CoreEditorRichTextEditorComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_39__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  --background-odd: var(--light);\n}\n\n:root.dark[_nghost-%COMP%], :root.dark   [_nghost-%COMP%] {\n  --background-odd: var(--gray-800);\n}\n\n[_nghost-%COMP%]     .addon-mod_lesson-slideshow {\n  max-width: 100%;\n  max-height: 100%;\n  margin: 0 auto;\n  overflow: scroll;\n}\n[_nghost-%COMP%]     .studentanswer {\n  padding-inline-start: 8px;\n}\n[_nghost-%COMP%]     table {\n  width: 100%;\n  margin-top: 1.5rem;\n}\n[_nghost-%COMP%]     table tr:nth-child(odd) {\n  background-color: var(--background-odd);\n}\n[_nghost-%COMP%]     table tr:last-child td {\n  border-bottom: 0px;\n}\n[_nghost-%COMP%]     table td {\n  padding: 5px;\n  line-height: 1.5;\n  border-bottom: 1px solid var(--stroke);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2xlc3Nvbi9wYWdlcy9wbGF5ZXIvcGxheWVyLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRyw4QkFBQTtBQUNIOztBQUVBO0VBQ0csaUNBQUE7QUFDSDs7QUFHSTtFQUNJLGVBQUE7RUFDQSxnQkFBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtBQUFSO0FBR0k7RUFDSSx5QkFBQTtBQURSO0FBSUk7RUFDSSxXQUFBO0VBQ0Esa0JBQUE7QUFGUjtBQUlRO0VBQ0ksdUNBQUE7QUFGWjtBQUtRO0VBQ0ksa0JBQUE7QUFIWjtBQU1RO0VBQ0ksWUFBQTtFQUNBLGdCQUFBO0VBQ0Esc0NBQUE7QUFKWiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgIC0tYmFja2dyb3VuZC1vZGQ6IHZhcigtLWxpZ2h0KTtcbn1cblxuOmhvc3QtY29udGV4dCg6cm9vdC5kYXJrKSB7XG4gICAtLWJhY2tncm91bmQtb2RkOiB2YXIoLS1ncmF5LTgwMCk7XG59XG5cbjpob3N0IDo6bmctZGVlcCB7XG4gICAgLmFkZG9uLW1vZF9sZXNzb24tc2xpZGVzaG93IHtcbiAgICAgICAgbWF4LXdpZHRoOiAxMDAlO1xuICAgICAgICBtYXgtaGVpZ2h0OiAxMDAlO1xuICAgICAgICBtYXJnaW46IDAgYXV0bztcbiAgICAgICAgb3ZlcmZsb3c6IHNjcm9sbDtcbiAgICB9XG5cbiAgICAuc3R1ZGVudGFuc3dlciB7XG4gICAgICAgIHBhZGRpbmctaW5saW5lLXN0YXJ0OiA4cHg7XG4gICAgfVxuXG4gICAgdGFibGUge1xuICAgICAgICB3aWR0aDogMTAwJTtcbiAgICAgICAgbWFyZ2luLXRvcDogMS41cmVtO1xuXG4gICAgICAgIHRyOm50aC1jaGlsZChvZGQpIHtcbiAgICAgICAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWJhY2tncm91bmQtb2RkKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHRyOmxhc3QtY2hpbGQgdGQge1xuICAgICAgICAgICAgYm9yZGVyLWJvdHRvbTogMHB4O1xuICAgICAgICB9XG5cbiAgICAgICAgdGQge1xuICAgICAgICAgICAgcGFkZGluZzogNXB4O1xuICAgICAgICAgICAgbGluZS1oZWlnaHQ6IDEuNTtcbiAgICAgICAgICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCB2YXIoLS1zdHJva2UpO1xuICAgICAgICB9XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_lesson_pages_player_player_ts.js.map