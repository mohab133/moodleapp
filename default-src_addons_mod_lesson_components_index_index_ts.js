"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_lesson_components_index_index_ts"],{

/***/ 10190
/*!*********************************************************!*\
  !*** ./src/addons/mod/lesson/components/index/index.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModLessonIndexComponent: () => (/* binding */ AddonModLessonIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _components_tabs_tabs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../core/components/tabs/tabs */ 73564);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/handlers/prefetch */ 15712);
/* harmony import */ var _services_lesson__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../services/lesson */ 21509);
/* harmony import */ var _services_lesson_offline__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/lesson-offline */ 2907);
/* harmony import */ var _services_lesson_sync__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/lesson-sync */ 35661);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../constants */ 55101);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/components/progress-bar/progress-bar */ 49234);
/* harmony import */ var _core_components_tabs_tab__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/components/tabs/tab */ 72597);
/* harmony import */ var _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _core_directives_auto_focus__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../../core/directives/auto-focus */ 69901);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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












































const _c0 = ["passwordForm"];
const _c1 = a0 => ({
  $a: a0
});
const _forTrack0 = ($index, $item) => $item.id;
function AddonModLessonIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModLessonIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](2, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModLessonIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("action", function AddonModLessonIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModLessonIndexComponent_ng_template_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "core-alert-card", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](1, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("innerHTML", ctx_r2.preventReasons[0].message, _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵsanitizeHtml"]);
  }
}
function AddonModLessonIndexComponent_ng_template_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-card")(1, "form", 17, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("ngSubmit", function AddonModLessonIndexComponent_ng_template_8_Conditional_1_Template_form_ngSubmit_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r5);
      const passwordinput_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵreference"](5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.submitPassword($event, passwordinput_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](3, "ion-item", 18)(4, "ion-input", 19, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](8, "ion-input-password-toggle", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](9, "ion-button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](12, "input", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](6, 5, "core.login.password")))("clearOnEdit", false)("label", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](7, 7, "addon.mod_lesson.enterpassword"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](11, 9, "addon.mod_lesson.continue"), " ");
  }
}
function AddonModLessonIndexComponent_ng_template_8_Conditional_2_Conditional_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementContainer"](0);
  }
}
function AddonModLessonIndexComponent_ng_template_8_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](1, AddonModLessonIndexComponent_ng_template_8_Conditional_2_Conditional_1_ng_container_1_Template, 1, 0, "ng-container", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    const buttons_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵreference"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngTemplateOutlet", buttons_r7);
  }
}
function AddonModLessonIndexComponent_ng_template_8_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "core-loading", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModLessonIndexComponent_ng_template_8_Conditional_2_Conditional_1_Template, 2, 1, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("hideUntil", !ctx_r2.showSpinner)("fullscreen", false)("placeholderLimit", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.lesson && !ctx_r2.preventReasons.length || ctx_r2.retakeToReview ? 1 : -1);
  }
}
function AddonModLessonIndexComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModLessonIndexComponent_ng_template_8_Conditional_0_Template, 2, 1, "core-alert-card", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModLessonIndexComponent_ng_template_8_Conditional_1_Template, 13, 11, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModLessonIndexComponent_ng_template_8_Conditional_2_Template, 2, 4, "core-loading", 15);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.lesson && ctx_r2.preventReasons.length ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.askPassword ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.canViewReports ? 2 : -1);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "core-empty-box", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](1, "core-format-text", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("text", ctx_r2.selectedGroupEmptyMessage)("contextInstanceId", ctx_r2.courseId)("wsNotFiltered", true);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](0, "core-empty-box", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](1, 1, "addon.mod_lesson.nolessonattempts"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind2"](2, 1, "core.percentagenumber", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](4, _c1, ctx_r2.overview.avescore)), " ");
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind2"](2, 1, "core.percentagenumber", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](4, _c1, ctx_r2.overview.highscore)), " ");
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind2"](2, 1, "core.percentagenumber", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](4, _c1, ctx_r2.overview.lowscore)), " ");
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-row")(1, "ion-col", 30)(2, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](5, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_5_Template, 3, 6, "p")(6, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_6_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](7, "ion-col", 30)(8, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](10, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](11, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_11_Template, 3, 6, "p")(12, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_12_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](13, "ion-col", 30)(14, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](16, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](17, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_17_Template, 3, 6, "p")(18, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Conditional_18_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 6, "addon.mod_lesson.averagescore"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.numofattempts > 0 ? 5 : 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](10, 8, "addon.mod_lesson.highscore"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.highscore !== null ? 11 : 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](16, 10, "addon.mod_lesson.lowscore"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.lowscore !== null ? 17 : 18);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](ctx_r2.avetimeReadable);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"), " ");
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](ctx_r2.hightimeReadable);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](ctx_r2.lowtimeReadable);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_28_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind2"](2, 1, "core.percentagenumber", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](4, _c1, ctx_r2.overview.avescore)), " ");
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_28_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-col", 30)(1, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](4, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_28_Conditional_4_Template, 3, 6, "p")(5, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_28_Conditional_5_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 2, "addon.mod_lesson.averagescore"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.numofattempts > 0 ? 4 : 5);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](ctx_r2.avetimeReadable);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"), " ");
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_36_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind2"](2, 1, "core.percentagenumber", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](4, _c1, ctx_r2.overview.highscore)), " ");
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_36_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-col", 30)(1, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](4, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_36_Conditional_4_Template, 3, 6, "p")(5, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_36_Conditional_5_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 2, "addon.mod_lesson.highscore"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.highscore !== null ? 4 : 5);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](ctx_r2.hightimeReadable);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_44_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind2"](2, 1, "core.percentagenumber", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpureFunction1"](4, _c1, ctx_r2.overview.lowscore)), " ");
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_44_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-col", 30)(1, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](4, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_44_Conditional_4_Template, 3, 6, "p")(5, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_44_Conditional_5_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 2, "addon.mod_lesson.lowscore"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.lowscore !== null ? 4 : 5);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](ctx_r2.lowtimeReadable);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.notcompleted"));
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-card", 27)(1, "ion-card-header", 18)(2, "ion-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](5, "ion-grid", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](6, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_6_Template, 19, 12, "ion-row");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](7, "ion-row")(8, "ion-col", 30)(9, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](12, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_12_Template, 2, 1, "p")(13, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_13_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](14, "ion-col", 30)(15, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](17, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](18, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_18_Template, 2, 1, "p")(19, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_19_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](20, "ion-col", 30)(21, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](23, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](24, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_24_Template, 2, 1, "p")(25, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_25_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](26, "ion-grid", 32)(27, "ion-row");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](28, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_28_Template, 6, 4, "ion-col", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](29, "ion-col")(30, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](32, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](33, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_33_Template, 2, 1, "p")(34, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_34_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](35, "ion-row");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](36, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_36_Template, 6, 4, "ion-col", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](37, "ion-col")(38, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](39);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](40, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](41, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_41_Template, 2, 1, "p")(42, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_42_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](43, "ion-row");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](44, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_44_Template, 6, 4, "ion-col", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](45, "ion-col")(46, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](47);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](48, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](49, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_49_Template, 2, 1, "p")(50, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Conditional_50_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 23, "addon.mod_lesson.lessonstats"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.lessonscored ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](11, 25, "addon.mod_lesson.averagetime"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.avetime !== null && ctx_r2.overview.numofattempts ? 12 : 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](17, 27, "addon.mod_lesson.hightime"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.hightime !== null ? 18 : 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](23, 29, "addon.mod_lesson.lowtime"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.lowtime !== null ? 24 : 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.lessonscored ? 28 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵclassProp"]("ion-text-center", ctx_r2.overview.lessonscored);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](32, 31, "addon.mod_lesson.averagetime"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.avetime !== null && ctx_r2.overview.numofattempts ? 33 : 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.lessonscored ? 36 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵclassProp"]("ion-text-center", ctx_r2.overview.lessonscored);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](40, 33, "addon.mod_lesson.hightime"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.hightime !== null ? 41 : 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.lessonscored ? 44 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵclassProp"]("ion-text-center", ctx_r2.overview.lessonscored);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](48, 35, "addon.mod_lesson.lowtime"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview.lowtime !== null ? 49 : 50);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_5_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_5_For_6_Template_ion_item_click_0_listener() {
      const student_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r10).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.openRetake(student_r11.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](1, "core-user-avatar", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](2, "ion-label")(3, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](5, "core-progress-bar", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const student_r11 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("user", student_r11)("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](student_r11.fullname);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("progress", student_r11.bestgrade);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-card")(1, "ion-card-header", 18)(2, "ion-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵrepeaterCreate"](5, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_5_For_6_Template, 6, 5, "ion-item", 33, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](4, 1, "addon.mod_lesson.overview"));
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵrepeater"](ctx_r2.overview.students);
  }
}
function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "core-loading", 5)(1, "core-group-selector", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayListener"]("selectedChange", function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Template_core_group_selector_selectedChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayBindingSet"](ctx_r2.group, $event) || (ctx_r2.group = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("selectedChange", function AddonModLessonIndexComponent_Conditional_9_ng_template_2_Template_core_group_selector_selectedChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.setGroup(ctx_r2.group));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](2, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_2_Template, 2, 3, "core-empty-box", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](3, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_3_Template, 2, 3, "core-empty-box", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](4, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_4_Template, 51, 37, "ion-card", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](5, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Conditional_5_Template, 7, 3, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("hideUntil", ctx_r2.reportLoaded);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("groupInfo", ctx_r2.groupInfo);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtwoWayProperty"]("selected", ctx_r2.group);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.lesson && !ctx_r2.overview && ctx_r2.selectedGroupEmptyMessage ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r2.overview && !ctx_r2.selectedGroupEmptyMessage ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.overview ? 5 : -1);
  }
}
function AddonModLessonIndexComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "core-tab", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("ionSelect", function AddonModLessonIndexComponent_Conditional_9_Template_core_tab_ionSelect_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.reportsSelected());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](2, AddonModLessonIndexComponent_Conditional_9_ng_template_2_Template, 6, 8, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](1, 1, "addon.mod_lesson.reports"));
  }
}
function AddonModLessonIndexComponent_Conditional_10_Conditional_1_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementContainer"](0);
  }
}
function AddonModLessonIndexComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "div", 37)(1, "core-loading", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](2, AddonModLessonIndexComponent_Conditional_10_Conditional_1_ng_container_2_Template, 1, 0, "ng-container", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    const buttons_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵreference"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("hideUntil", !ctx_r2.showSpinner)("fullscreen", false)("placeholderLimit", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("ngTemplateOutlet", buttons_r7);
  }
}
function AddonModLessonIndexComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModLessonIndexComponent_Conditional_10_Conditional_1_Template, 3, 4, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](2, "core-course-module-navigation", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r2.canViewReports && (ctx_r2.lesson && !ctx_r2.preventReasons.length || ctx_r2.retakeToReview) ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("courseId", ctx_r2.courseId)("currentModuleId", ctx_r2.module.id);
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 18)(1, "ion-label", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](4, "ion-button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModLessonIndexComponent_ng_template_11_Conditional_0_Template_ion_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r12);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.review());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 2, "addon.mod_lesson.retakefinishedinsync"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](6, 4, "addon.mod_lesson.review"), " ");
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 18)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](2, "p", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](4, "ion-row")(5, "ion-col")(6, "ion-button", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_0_Conditional_0_Template_ion_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.start(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](9, "ion-col")(10, "ion-button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_0_Conditional_0_Template_ion_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r13);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.start(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("innerHTML", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 3, "addon.mod_lesson.youhaveseen"), _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵsanitizeHtml"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](8, 5, "core.no"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](12, 7, "core.yes"), " ");
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](1, "ion-label", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](3, "ion-button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_0_Conditional_1_Template_ion_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r14);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.start(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("innerHTML", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 2, "addon.mod_lesson.leftduringtimed"), _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵsanitizeHtml"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](5, 4, "addon.mod_lesson.continue"), " ");
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_0_Conditional_0_Template, 13, 9, "ion-item", 18)(1, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_0_Conditional_1_Template, 6, 6);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r2.lesson.timelimit ? 0 : ctx_r2.lesson.retake ? 1 : -1);
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-item", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](1, "ion-label", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("innerHTML", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.leftduringtimednoretake"), _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵsanitizeHtml"]);
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_0_Template, 2, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Conditional_1_Template, 3, 3, "ion-item", 18);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r2.finishedOffline ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.lesson.timelimit && !ctx_r2.lesson.retake ? 1 : -1);
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_1_Conditional_0_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r15);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.start(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "core.start"), " ");
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_1_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r16);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.start(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelement"](1, "ion-icon", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](3, 1, "addon.mod_lesson.preview"), " ");
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_1_Conditional_0_Template, 3, 3, "ion-button", 41)(1, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_1_Conditional_1_Template, 4, 3, "ion-button", 44);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx_r2.canManage ? 0 : 1);
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "ion-button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("click", function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r17);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx_r2.start(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](2, 1, "addon.mod_lesson.continue"), " ");
  }
}
function AddonModLessonIndexComponent_ng_template_11_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_0_Template, 2, 2)(1, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_1_Template, 2, 1)(2, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Conditional_2_Template, 3, 3, "ion-button", 41);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.leftDuringTimed ? 0 : !ctx_r2.finishedOffline ? 1 : 2);
  }
}
function AddonModLessonIndexComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](0, AddonModLessonIndexComponent_ng_template_11_Conditional_0_Template, 7, 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModLessonIndexComponent_ng_template_11_Conditional_1_Template, 3, 1);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.retakeToReview ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx_r2.lesson && !ctx_r2.preventReasons.length ? 1 : -1);
  }
}
/**
 * Component that displays a lesson entry page.
 */
class AddonModLessonIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModuleMainActivityComponent {
  constructor() {
    super(...arguments);
    this.tabsComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChild)(_components_tabs_tabs__WEBPACK_IMPORTED_MODULE_3__.CoreTabsComponent, ...(ngDevMode ? [{
      debugName: "tabsComponent"
    }] : []));
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.viewChild)('passwordForm', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.group = 0; // The group to display.
    this.component = _constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_LESSON_COMPONENT_LEGACY;
    this.pluginName = 'lesson';
    this.selectedTab = _constants__WEBPACK_IMPORTED_MODULE_19__.AddonModLessonTab.ATTEMPT; // The initial selected tab.
    this.preventReasons = []; // List of reasons that prevent the lesson from being seen.
    this.syncEventName = _constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_LESSON_AUTO_SYNCED;
    this.hasPlayed = false; // Whether the user has gone to the lesson player (attempted).
    this.dataSent = false; // Whether some data was sent to server while playing the lesson.
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this);
      _this.selectedTab = _this.action === 'report' ? _constants__WEBPACK_IMPORTED_MODULE_19__.AddonModLessonTab.REPORT : _constants__WEBPACK_IMPORTED_MODULE_19__.AddonModLessonTab.ATTEMPT;
      yield _this.loadContent(false, true);
    })();
  }
  /**
   * Change the group displayed.
   *
   * @param groupId Group ID to display.
   * @returns Promise resolved when done.
   */
  changeGroup(groupId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.reportLoaded = false;
      try {
        yield _this2.setGroup(groupId);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_20__.CoreAlerts.showError(error, {
          default: 'Error getting report.'
        });
      } finally {
        _this2.reportLoaded = true;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent(_x) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      let lessonReady = true;
      _this3.askPassword = false;
      _this3.lesson = yield _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getLesson(_this3.courseId, _this3.module.id);
      _this3.dataRetrieved.emit(_this3.lesson);
      _this3.description = _this3.lesson.intro; // Show description only if intro is present.
      if (sync) {
        // Try to synchronize the lesson.
        yield _this3.syncActivity(showErrors);
      }
      _this3.accessInfo = yield _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getAccessInformation(_this3.lesson.id, {
        cmId: _this3.module.id
      });
      _this3.canManage = _this3.accessInfo.canmanage;
      _this3.canViewReports = _this3.accessInfo.canviewreports;
      _this3.preventReasons = [];
      const promises = [];
      if (_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.isLessonOffline(_this3.lesson)) {
        // Handle status.
        _this3.setStatusListener();
        promises.push(_this3.loadOfflineData());
      }
      if (_this3.accessInfo.preventaccessreasons.length) {
        let preventReason = _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getPreventAccessReason(_this3.accessInfo, false);
        const askPassword = preventReason?.reason === 'passwordprotectedlesson';
        if (askPassword) {
          try {
            // The lesson requires a password. Check if there is one in memory or DB.
            const password = _this3.password ? _this3.password : yield _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getStoredPassword(_this3.lesson.id);
            yield _this3.validatePassword(password);
            // Now that we have the password, get the access reason again ignoring the password.
            preventReason = _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getPreventAccessReason(_this3.accessInfo, true);
            if (preventReason) {
              _this3.preventReasons = [preventReason];
            }
          } catch {
            // No password or the validation failed. Show password form.
            _this3.askPassword = true;
            _this3.preventReasons = [preventReason];
            lessonReady = false;
          }
        } else {
          // Lesson cannot be started.
          _this3.preventReasons = [preventReason];
          lessonReady = false;
        }
      }
      if (_this3.selectedTab === _constants__WEBPACK_IMPORTED_MODULE_19__.AddonModLessonTab.REPORT && _this3.canViewReports) {
        // Only fetch the report data if the tab is selected.
        promises.push(_this3.fetchReportData());
      }
      yield Promise.all(promises);
      if (lessonReady) {
        // Lesson can be started, don't ask the password and don't show prevent messages.
        _this3.lessonReady();
      }
    }).apply(this, arguments);
  }
  /**
   * Load offline data for the lesson.
   *
   * @returns Promise resolved when done.
   */
  loadOfflineData() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.lesson || !_this4.accessInfo) {
        return;
      }
      const promises = [];
      const options = {
        cmId: _this4.module.id
      };
      // Check if there is offline data.
      promises.push(_services_lesson_sync__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonSync.hasDataToSync(_this4.lesson.id, _this4.accessInfo.attemptscount).then(hasData => {
        _this4.hasOffline = hasData;
        return;
      }));
      // Check if there is a retake finished in a synchronization.
      promises.push(_services_lesson_sync__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonSync.getRetakeFinishedInSync(_this4.lesson.id).then(retake => {
        if (retake && retake.retake == _this4.accessInfo.attemptscount - 1) {
          // The retake finished is still the last retake. Allow reviewing it.
          _this4.retakeToReview = retake;
        } else {
          _this4.retakeToReview = undefined;
          if (retake) {
            _services_lesson_sync__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonSync.deleteRetakeFinishedInSync(_this4.lesson.id);
          }
        }
        return;
      }));
      // Check if the ser has a finished retake in offline.
      promises.push(_services_lesson_offline__WEBPACK_IMPORTED_MODULE_14__.AddonModLessonOffline.hasFinishedRetake(_this4.lesson.id).then(finished => {
        _this4.finishedOffline = finished;
        return;
      }));
      // Update the list of content pages viewed and question attempts.
      promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getContentPagesViewedOnline(_this4.lesson.id, _this4.accessInfo.attemptscount, options));
      promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getQuestionsAttemptsOnline(_this4.lesson.id, _this4.accessInfo.attemptscount, options));
      yield Promise.all(promises);
    })();
  }
  /**
   * Fetch the reports data.
   *
   * @returns Promise resolved when done.
   */
  fetchReportData() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.module) {
        return;
      }
      try {
        _this5.groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_6__.CoreGroups.getActivityGroupInfo(_this5.module.id);
        yield _this5.setGroup(_services_groups__WEBPACK_IMPORTED_MODULE_6__.CoreGroups.validateGroupId(_this5.group, _this5.groupInfo));
      } finally {
        _this5.reportLoaded = true;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  hasSyncSucceed(result) {
    if (result.updated || this.dataSent) {
      // Check completion status if something was sent.
      this.checkCompletion();
    }
    this.dataSent = false;
    return result.updated;
  }
  /**
   * User entered the page that contains the component.
   */
  ionViewDidEnter() {
    super.ionViewDidEnter();
    this.tabsComponent()?.ionViewDidEnter();
    if (!this.hasPlayed) {
      return;
    }
    // Update data when we come back from the player since the status could have changed.
    this.hasPlayed = false;
    this.dataSentObserver?.off(); // Stop listening for changes.
    this.dataSentObserver = undefined;
    // Refresh data.
    this.showLoadingAndRefresh(true, false);
  }
  /**
   * User left the page that contains the component.
   */
  ionViewDidLeave() {
    super.ionViewDidLeave();
    this.tabsComponent()?.ionViewDidLeave();
  }
  /**
   * Perform the invalidate content function.
   *
   * @returns Promise resolved when done.
   */
  invalidateContent() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.invalidateLessonData(_this6.courseId));
      if (_this6.lesson) {
        promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.invalidateAccessInformation(_this6.lesson.id));
        promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.invalidatePages(_this6.lesson.id));
        promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.invalidateLessonWithPassword(_this6.lesson.id));
        promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.invalidateTimers(_this6.lesson.id));
        promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.invalidateContentPagesViewed(_this6.lesson.id));
        promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.invalidateQuestionsAttempts(_this6.lesson.id));
        promises.push(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.invalidateRetakesOverview(_this6.lesson.id));
        if (_this6.module) {
          promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_6__.CoreGroups.invalidateActivityGroupInfo(_this6.module.id));
        }
      }
      yield Promise.all(promises);
    })();
  }
  /**
   * Compares sync event data with current data to check if refresh content is needed.
   *
   * @param syncEventData Data receiven on sync observer.
   * @returns True if refresh is needed, false otherwise.
   */
  isRefreshSyncNeeded(syncEventData) {
    return !!(this.lesson && syncEventData.lessonId == this.lesson.id);
  }
  /**
   * Function called when the lesson is ready to be seen (no pending prevent access reasons).
   */
  lessonReady() {
    this.askPassword = false;
    this.leftDuringTimed = this.hasOffline || _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.leftDuringTimed(this.accessInfo);
    if (this.password) {
      // Store the password in DB.
      _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.storePassword(this.lesson.id, this.password);
    }
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.lesson || _this7.preventReasons.length) {
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.logViewLesson(_this7.lesson.id, _this7.password));
    })();
  }
  /**
   * Call analytics.
   */
  callAnalyticsLogEvent() {
    this.analyticsLogEvent('mod_lesson_view_lesson', {
      url: this.selectedTab === _constants__WEBPACK_IMPORTED_MODULE_19__.AddonModLessonTab.REPORT ? `/mod/lesson/report.php?id=${this.module.id}&action=reportoverview` : undefined
    });
  }
  /**
   * Open the lesson player.
   *
   * @param continueLast Whether to continue the last retake.
   * @returns Promise resolved when done.
   */
  playLesson(continueLast) {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this8.lesson || !_this8.accessInfo) {
        return;
      }
      // Calculate the pageId to load. If there is timelimit, lesson is always restarted from the start.
      let pageId;
      if (_this8.hasOffline) {
        if (continueLast) {
          pageId = yield _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getLastPageSeen(_this8.lesson.id, _this8.accessInfo.attemptscount, {
            cmId: _this8.module.id
          });
        } else {
          pageId = _this8.accessInfo.firstpageid;
        }
      } else if (_this8.leftDuringTimed && !_this8.lesson.timelimit) {
        pageId = continueLast ? _this8.accessInfo.lastpageseen : _this8.accessInfo.firstpageid;
      }
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_LESSON_PAGE_NAME}/${_this8.courseId}/${_this8.module.id}/player`, {
        params: {
          pageId: pageId,
          password: _this8.password
        }
      });
      // Detect if anything was sent to server.
      _this8.hasPlayed = true;
      _this8.dataSentObserver?.off();
      _this8.dataSentObserver = _static_events__WEBPACK_IMPORTED_MODULE_11__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_LESSON_DATA_SENT_EVENT, data => {
        if (data.lessonId !== _this8.lesson?.id || data.type === 'launch') {
          // Ignore launch sending because it only affects timers.
          return;
        }
        if (data.type === 'finish') {
          // Lesson finished, check completion now.
          _this8.dataSent = false;
          _this8.checkCompletion();
        } else {
          _this8.dataSent = true;
        }
      }, _this8.siteId);
    })();
  }
  /**
   * First tab selected.
   */
  indexSelected() {
    const tabHasChanged = this.selectedTab !== _constants__WEBPACK_IMPORTED_MODULE_19__.AddonModLessonTab.ATTEMPT;
    this.selectedTab = _constants__WEBPACK_IMPORTED_MODULE_19__.AddonModLessonTab.ATTEMPT;
    if (tabHasChanged) {
      this.callAnalyticsLogEvent();
    }
  }
  /**
   * Reports tab selected.
   */
  reportsSelected() {
    const tabHasChanged = this.selectedTab !== _constants__WEBPACK_IMPORTED_MODULE_19__.AddonModLessonTab.REPORT;
    this.selectedTab = _constants__WEBPACK_IMPORTED_MODULE_19__.AddonModLessonTab.REPORT;
    if (!this.groupInfo) {
      this.fetchReportData().catch(error => {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_20__.CoreAlerts.showError(error, {
          default: 'Error getting report.'
        });
      });
    }
    if (tabHasChanged) {
      this.callAnalyticsLogEvent();
    }
  }
  /**
   * Review the lesson.
   */
  review() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this9.retakeToReview || !_this9.lesson) {
        // No retake to review, stop.
        return;
      }
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_LESSON_PAGE_NAME}/${_this9.courseId}/${_this9.module.id}/player`, {
        params: {
          pageId: _this9.retakeToReview.pageid,
          password: _this9.password,
          review: true,
          retake: _this9.retakeToReview.retake
        }
      });
      _this9.retakeToReview = undefined;
    })();
  }
  /**
   * Set a group to view the reports.
   *
   * @param groupId Group ID.
   * @returns Promise resolved when done.
   */
  setGroup(groupId) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this0.lesson) {
        return;
      }
      _this0.group = groupId;
      _this0.selectedGroupEmptyMessage = '';
      // Search the name of the group if it isn't all participants.
      if (groupId && _this0.groupInfo && _this0.groupInfo.groups) {
        const group = _this0.groupInfo.groups.find(group => groupId == group.id);
        _this0.selectedGroupEmptyMessage = group ? _singletons__WEBPACK_IMPORTED_MODULE_18__.Translate.instant('addon.mod_lesson.nolessonattemptsgroup', {
          $a: group.name
        }) : '';
      }
      // Get the overview of retakes for the group.
      const data = yield _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getRetakesOverview(_this0.lesson.id, {
        groupId,
        cmId: _this0.lesson.coursemodule
      });
      if (!data) {
        _this0.overview = data;
        return;
      }
      const formattedData = data;
      // Format times and grades.
      if (formattedData.avetime != null && formattedData.numofattempts) {
        formattedData.avetime = Math.floor(formattedData.avetime / formattedData.numofattempts);
        _this0.avetimeReadable = _static_time__WEBPACK_IMPORTED_MODULE_16__.CoreTime.formatTime(formattedData.avetime);
      }
      if (formattedData.hightime != null) {
        _this0.hightimeReadable = _static_time__WEBPACK_IMPORTED_MODULE_16__.CoreTime.formatTime(formattedData.hightime);
      }
      if (formattedData.lowtime != null) {
        _this0.lowtimeReadable = _static_time__WEBPACK_IMPORTED_MODULE_16__.CoreTime.formatTime(formattedData.lowtime);
      }
      if (formattedData.lessonscored) {
        if (formattedData.numofattempts && formattedData.avescore != null) {
          formattedData.avescore = _static_text__WEBPACK_IMPORTED_MODULE_9__.CoreText.roundToDecimals(formattedData.avescore, 2);
        }
        if (formattedData.highscore != null) {
          formattedData.highscore = _static_text__WEBPACK_IMPORTED_MODULE_9__.CoreText.roundToDecimals(formattedData.highscore, 2);
        }
        if (formattedData.lowscore != null) {
          formattedData.lowscore = _static_text__WEBPACK_IMPORTED_MODULE_9__.CoreText.roundToDecimals(formattedData.lowscore, 2);
        }
      }
      if (formattedData.students) {
        // Get the user data for each student returned.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.allPromises(formattedData.students.map(/*#__PURE__*/function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (student) {
            student.bestgrade = _static_text__WEBPACK_IMPORTED_MODULE_9__.CoreText.roundToDecimals(student.bestgrade, 2);
            const user = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_features_user_services_user__WEBPACK_IMPORTED_MODULE_5__.CoreUser.getProfile(student.id, _this0.courseId, true));
            if (user) {
              student.profileimageurl = user.profileimageurl;
            }
          });
          return function (_x2) {
            return _ref.apply(this, arguments);
          };
        }()));
      }
      _this0.overview = formattedData;
    })();
  }
  /**
   * @inheritdoc
   */
  showStatus(status) {
    this.showSpinner = status === _core_constants__WEBPACK_IMPORTED_MODULE_1__.DownloadStatus.DOWNLOADING;
  }
  /**
   * Start the lesson.
   *
   * @param continueLast Whether to continue the last attempt.
   */
  start(continueLast) {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this1.showSpinner || !_this1.lesson) {
        // Lesson is being downloaded or not retrieved, abort.
        return;
      }
      if (!_services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.isLessonOffline(_this1.lesson) || _this1.currentStatus == _core_constants__WEBPACK_IMPORTED_MODULE_1__.DownloadStatus.DOWNLOADED) {
        // Not downloadable or already downloaded, open it.
        _this1.playLesson(continueLast);
        return;
      }
      // Lesson supports offline and isn't downloaded, download it.
      _this1.showSpinner = true;
      try {
        yield _services_handlers_prefetch__WEBPACK_IMPORTED_MODULE_12__.AddonModLessonPrefetchHandler.prefetch(_this1.module, _this1.courseId, true);
        // Success downloading, open lesson.
        _this1.playLesson(continueLast);
      } catch (error) {
        if (_this1.hasOffline) {
          // Error downloading but there is something offline, allow continuing it.
          _this1.playLesson(continueLast);
        } else {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_20__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_18__.Translate.instant('core.errordownloading')
          });
        }
      } finally {
        _this1.showSpinner = false;
      }
    })();
  }
  /**
   * Submit password for password protected lessons.
   *
   * @param e Event.
   * @param passwordEl The password input.
   */
  submitPassword(e, passwordEl) {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.preventDefault();
      e.stopPropagation();
      const password = passwordEl?.value;
      if (!password) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_20__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_18__.Translate.instant('addon.mod_lesson.emptypassword'));
        return;
      }
      _this10.showLoading = true;
      try {
        yield _this10.validatePassword(password);
        // Password validated.
        _this10.lessonReady();
        // Now that we have the password, get the access reason again ignoring the password.
        const preventReason = _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getPreventAccessReason(_this10.accessInfo, true);
        _this10.preventReasons = preventReason ? [preventReason] : [];
        // Log view now that we have the password.
        _this10.logActivity();
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_20__.CoreAlerts.showError(error);
      } finally {
        _this10.showLoading = false;
        _static_form__WEBPACK_IMPORTED_MODULE_8__.CoreForms.triggerFormSubmittedEvent(_this10.formElement(), true, _this10.siteId);
      }
    })();
  }
  /**
   * @inheritdoc
   */
  sync() {
    var _this11 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this11.lesson) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_17__.CoreError('Cannot sync without a lesson.');
      }
      const result = yield _services_lesson_sync__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonSync.syncLesson(_this11.lesson.id, true);
      if (!result.updated && _this11.dataSent && _this11.isPrefetched()) {
        // The user sent data to server, but not in the sync process. Check if we need to fetch data.
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_services_lesson_sync__WEBPACK_IMPORTED_MODULE_15__.AddonModLessonSync.prefetchModuleAfterUpdate(_this11.module, _this11.courseId));
      }
      return result;
    })();
  }
  /**
   * Validate a password and retrieve extra data.
   *
   * @param password The password to validate.
   * @returns Promise resolved when done.
   */
  validatePassword(password) {
    var _this12 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this12.lesson = yield _services_lesson__WEBPACK_IMPORTED_MODULE_13__.AddonModLesson.getLessonWithPassword(_this12.lesson.id, {
          password,
          cmId: _this12.module.id
        });
        _this12.password = password;
      } catch (error) {
        _this12.password = '';
        throw error;
      }
    })();
  }
  /**
   * Open a certain user retake.
   *
   * @param userId User ID to view.
   * @returns Promise resolved when done.
   */
  openRetake(userId) {
    var _this13 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_19__.ADDON_MOD_LESSON_PAGE_NAME}/${_this13.courseId}/${_this13.module.id}/user-retake/${userId}`);
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.dataSentObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModLessonIndexComponent_BaseFactory;
    return function AddonModLessonIndexComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModLessonIndexComponent_BaseFactory || (ɵAddonModLessonIndexComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetInheritedFactory"](AddonModLessonIndexComponent)))(__ngFactoryType__ || AddonModLessonIndexComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵdefineComponent"]({
    type: AddonModLessonIndexComponent,
    selectors: [["addon-mod-lesson-index"]],
    viewQuery: function AddonModLessonIndexComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵviewQuerySignal"](ctx.tabsComponent, _components_tabs_tabs__WEBPACK_IMPORTED_MODULE_3__.CoreTabsComponent, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵqueryAdvance"](2);
      }
    },
    inputs: {
      group: "group",
      action: "action"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵInheritDefinitionFeature"]],
    decls: 13,
    vars: 15,
    consts: [["buttons", ""], ["passwordForm", ""], ["passwordinput", ""], ["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId", "hasDataToSync"], [3, "hideUntil", "selectedIndex"], [3, "ionSelect", "title"], [3, "title"], ["collapsible-footer", "", "slot", "fixed"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], ["type", "info"], ["placeholderType", "column", "placeholderHeight", "28px", 3, "hideUntil", "fullscreen", "placeholderLimit"], [3, "innerHTML"], [3, "ngSubmit"], [1, "ion-text-wrap"], ["labelPlacement", "stacked", "name", "password", "type", "password", "core-auto-focus", "", 3, "placeholder", "clearOnEdit", "label"], ["slot", "end", "showIcon", "fas-eye", "hideIcon", "fas-eye-slash"], ["expand", "block", "type", "submit"], ["type", "submit", 1, "core-submit-hidden-enter"], [4, "ngTemplateOutlet"], [3, "selectedChange", "groupInfo", "selected", "courseId"], ["icon", "fas-chart-bar"], ["icon", "fas-chart-bar", 3, "message"], [1, "addon-mod_lesson-lessonstats"], ["contextLevel", "course", 3, "text", "contextInstanceId", "wsNotFiltered"], [1, "ion-text-wrap", "ion-hide-md-down"], [1, "ion-text-center"], [1, "item-heading"], [1, "ion-text-wrap", "ion-hide-md-up"], ["button", "", 1, "ion-text-wrap", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["slot", "start", 3, "user", "courseId"], ["a11yText", "core.gradenoun", 3, "progress"], [1, "list-item-limited-width"], [3, "courseId", "currentModuleId"], [1, "ion-padding-bottom"], ["expand", "block", 1, "ion-text-wrap", "ion-margin", 3, "click"], ["expand", "block", 1, "ion-text-wrap", "ion-margin"], ["expand", "block", "fill", "outline", 3, "click"], ["expand", "block", 3, "click"], ["expand", "block", "fill", "outline", 1, "ion-text-wrap", "ion-margin"], ["expand", "block", "fill", "outline", 1, "ion-text-wrap", "ion-margin", 3, "click"], ["name", "fas-magnifying-glass", "slot", "start", "aria-hidden", "true"]],
    template: function AddonModLessonIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](0, "core-navbar-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](1, AddonModLessonIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 4)(2, AddonModLessonIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](3, "core-loading", 5)(4, "core-course-module-info", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("completionChanged", function AddonModLessonIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx.onCompletionChange());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementStart"](5, "core-tabs", 7)(6, "core-tab", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵlistener"]("ionSelect", function AddonModLessonIndexComponent_Template_core_tab_ionSelect_6_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵresetView"](ctx.indexSelected());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](8, AddonModLessonIndexComponent_ng_template_8_Template, 3, 3, "ng-template");
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](9, AddonModLessonIndexComponent_Conditional_9_Template, 3, 3, "core-tab", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditionalCreate"](10, AddonModLessonIndexComponent_Conditional_10_Template, 3, 3, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplate"](11, AddonModLessonIndexComponent_ng_template_11_Template, 2, 2, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵtemplateRefExtractor"]);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("module", ctx.module)("description", ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId)("hasDataToSync", ctx.hasOffline);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("hideUntil", !ctx.showLoading)("selectedIndex", ctx.selectedTab);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵpipeBind1"](7, 13, "addon.mod_lesson.preview"));
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](ctx.canViewReports ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_25__["ɵɵconditional"](!ctx.showLoading ? 10 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_23__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_26__.NgTemplateOutlet, _angular_forms__WEBPACK_IMPORTED_MODULE_27__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_27__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonCardTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonGrid, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonInputPasswordToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_28__.TextValueAccessor, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_29__.CoreAlertCardComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_30__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_31__.CoreContextMenuItemComponent, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_32__.CoreEmptyBoxComponent, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_33__.CoreGroupSelectorComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_34__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_35__.CoreNavBarButtonsComponent, _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_36__.CoreProgressBarComponent, _core_components_tabs_tab__WEBPACK_IMPORTED_MODULE_37__.CoreTabComponent, _components_tabs_tabs__WEBPACK_IMPORTED_MODULE_3__.CoreTabsComponent, _core_components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_38__.CoreUserAvatarComponent, _core_directives_auto_focus__WEBPACK_IMPORTED_MODULE_39__.CoreAutoFocusDirective, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_40__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_41__.CoreFormatTextDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_42__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_43__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_22__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_21__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_44__.TranslatePipe],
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
//# sourceMappingURL=default-src_addons_mod_lesson_components_index_index_ts.js.map