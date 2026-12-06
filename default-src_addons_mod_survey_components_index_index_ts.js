"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_survey_components_index_index_ts"],{

/***/ 33076
/*!*********************************************************!*\
  !*** ./src/addons/mod/survey/components/index/index.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModSurveyIndexComponent: () => (/* binding */ AddonModSurveyIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_survey__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/survey */ 72829);
/* harmony import */ var _services_survey_helper__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../services/survey-helper */ 33438);
/* harmony import */ var _services_survey_offline__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../services/survey-offline */ 74339);
/* harmony import */ var _services_survey_sync__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../services/survey-sync */ 51877);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../constants */ 67039);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_link__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/directives/link */ 23007);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;































const _c0 = a0 => ({
  header: a0
});
const _forTrack0 = ($index, $item) => $item.id;
function AddonModSurveyIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("click", function AddonModSurveyIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](2, "ion-icon", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModSurveyIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("action", function AddonModSurveyIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](0, "core-alert-card", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](1, 1, "addon.mod_survey.surveycompletednograph"));
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_0_For_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-col", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"](" ", option_r4, " ");
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "h3", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](2, "ion-row", 12)(3, "ion-col", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](6, "ion-col", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterCreate"](9, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_0_For_10_Template, 2, 1, "ion-col", 14, _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](11, "ion-item", 15)(12, "ion-label")(13, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    const question_r6 = ctx_r4.$implicit;
    const ɵ$index_29_r7 = ctx_r4.$index;
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵclassProp"]("ion-padding-top", ɵ$index_29_r7 === 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](question_r6.text);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](5, 8, "addon.mod_survey.responses"));
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](8, 10, "core.question.notyetanswered"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeater"](question_r6.optionsArray);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵclassProp"]("even", ɵ$index_29_r7 % 2 === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](question_r6.intro);
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_1_For_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-col", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](1, "ion-radio", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r9 = ctx.$implicit;
    const ɵ$index_73_r10 = ctx.$index;
    const question_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("value", ɵ$index_73_r10 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵattribute"]("aria-label", question_r6.num + ". " + question_r6.text + ": " + option_r9);
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_1_For_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-select-option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r11 = ctx.$implicit;
    const ɵ$index_87_r12 = ctx.$index;
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("value", ɵ$index_87_r12 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](option_r11);
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-radio-group", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayListener"]("ngModelChange", function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_1_Template_ion_radio_group_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r8);
      const question_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]().$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayBindingSet"](ctx_r1.answers[question_r6.name], $event) || (ctx_r1.answers[question_r6.name] = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](1, "ion-row", 17)(2, "ion-col", 18)(3, "span", 19)(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](7, "ion-col", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](8, "ion-radio", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterCreate"](10, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_1_For_11_Template, 2, 2, "ion-col", 20, _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](12, "ion-col", 22)(13, "ion-select", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](14, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayListener"]("ngModelChange", function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_1_Template_ion_select_ngModelChange_13_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r8);
      const question_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]().$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayBindingSet"](ctx_r1.answers[question_r6.name], $event) || (ctx_r1.answers[question_r6.name] = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](15, "ion-select-option", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](17, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterCreate"](18, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_1_For_19_Template, 2, 2, "ion-select-option", 25, _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    const question_r6 = ctx_r4.$implicit;
    const ɵ$index_29_r7 = ctx_r4.$index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.answers[question_r6.name]);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("required", question_r6.required)("name", question_r6.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵclassProp"]("even", ɵ$index_29_r7 % 2 === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵinterpolate1"]("addon-mod_survey-", question_r6.name))("core-mark-required", question_r6.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"]("", question_r6.num, ".");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"](" ", question_r6.text, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵattribute"]("aria-label", question_r6.num + ". " + question_r6.text + ": " + _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](9, 18, "core.question.notyetanswered"));
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeater"](question_r6.optionsArray);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.answers[question_r6.name]);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("required", question_r6.required)("name", question_r6.name)("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](14, 20, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpureFunction1"](24, _c0, question_r6.text));
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵattribute"]("aria-labelledby", "addon-mod_survey-" + question_r6.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](17, 22, "core.question.notyetanswered"));
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeater"](question_r6.optionsArray);
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Conditional_0_For_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-select-option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r14 = ctx.$implicit;
    const ɵ$index_112_r15 = ctx.$index;
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("value", ɵ$index_112_r15 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate"](option_r14);
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-row", 28)(1, "ion-col", 18)(2, "span", 19)(3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](6, "ion-col", 18)(7, "ion-select", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](8, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayListener"]("ngModelChange", function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Conditional_0_Template_ion_select_ngModelChange_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r13);
      const question_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayBindingSet"](ctx_r1.answers[question_r6.name], $event) || (ctx_r1.answers[question_r6.name] = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](9, "ion-select-option", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterCreate"](12, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Conditional_0_For_13_Template, 2, 2, "ion-select-option", 25, _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterTrackByIdentity"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2);
    const question_r6 = ctx_r4.$implicit;
    const ɵ$index_29_r7 = ctx_r4.$index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵclassProp"]("even", ɵ$index_29_r7 % 2 === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵinterpolate1"]("addon-mod_survey-", question_r6.name))("core-mark-required", question_r6.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"]("", question_r6.num, ".");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"](" ", question_r6.text, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.answers[question_r6.name]);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("required", question_r6.required)("name", question_r6.name)("cancelText", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](8, 16, "core.cancel"))("interfaceOptions", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpureFunction1"](20, _c0, question_r6.text));
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵattribute"]("aria-labelledby", "addon-mod_survey-" + question_r6.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("value", question_r6.required ? "-1" : "0")("disabled", question_r6.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](11, 18, "core.question.notyetanswered"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeater"](question_r6.optionsArray);
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-item", 30)(1, "ion-textarea", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayListener"]("ngModelChange", function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Conditional_1_Template_ion_textarea_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r16);
      const question_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayBindingSet"](ctx_r1.answers[question_r6.name], $event) || (ctx_r1.answers[question_r6.name] = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](2, "p", 32)(3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2);
    const question_r6 = ctx_r4.$implicit;
    const ɵ$index_29_r7 = ctx_r4.$index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵclassProp"]("even", ɵ$index_29_r7 % 2 === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.answers[question_r6.name]);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("name", question_r6.name)("required", question_r6.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("core-mark-required", question_r6.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"]("", question_r6.num, ".");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"](" ", question_r6.text, " ");
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](0, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Conditional_0_Template, 14, 22, "ion-row", 26)(1, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Conditional_1_Template, 6, 8, "ion-item", 27);
  }
  if (rf & 2) {
    const question_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](question_r6.type > 0 ? 0 : 1);
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](0, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_0_Template, 15, 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](1, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_1_Template, 20, 26, "ion-radio-group", 10)(2, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Conditional_2_Template, 2, 1);
  }
  if (rf & 2) {
    const question_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"]((question_r6.multiArray == null ? null : question_r6.multiArray.length) ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](question_r6.parent !== 0 ? 1 : !question_r6.multiArray || question_r6.multiArray.length === 0 ? 2 : -1);
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "form")(1, "ion-grid", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeaterCreate"](2, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_For_3_Template, 3, 2, null, null, _forTrack0);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrepeater"](ctx_r1.questions);
  }
}
function AddonModSurveyIndexComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](0, AddonModSurveyIndexComponent_Conditional_5_Conditional_0_Template, 2, 3, "core-alert-card", 8)(1, AddonModSurveyIndexComponent_Conditional_5_Conditional_1_Template, 4, 0, "form");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx_r1.survey.surveydone ? 0 : !ctx_r1.hasOffline && ctx_r1.questions && ctx_r1.questions.length ? 1 : -1);
  }
}
function AddonModSurveyIndexComponent_Conditional_6_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](3, "ion-icon", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("href", ctx_r1.module.url);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](2, 2, "addon.mod_survey.results"), " ");
  }
}
function AddonModSurveyIndexComponent_Conditional_6_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "ion-button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("click", function AddonModSurveyIndexComponent_Conditional_6_Conditional_1_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵrestoreView"](_r17);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_18__["ɵɵresetView"](ctx_r1.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("disabled", !ctx_r1.isValidResponse());
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵpipeBind1"](2, 2, "core.submit"), " ");
  }
}
function AddonModSurveyIndexComponent_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](1, AddonModSurveyIndexComponent_Conditional_6_Conditional_1_Conditional_1_Template, 4, 4, "ion-button", 35)(2, AddonModSurveyIndexComponent_Conditional_6_Conditional_1_Conditional_2_Template, 3, 4, "ion-button", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx_r1.survey.surveydone ? 1 : !ctx_r1.hasOffline && ctx_r1.questions && ctx_r1.questions.length ? 2 : -1);
  }
}
function AddonModSurveyIndexComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](1, AddonModSurveyIndexComponent_Conditional_6_Conditional_1_Template, 3, 1, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelement"](2, "core-course-module-navigation", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx_r1.survey && (ctx_r1.survey.surveydone || !ctx_r1.hasOffline && ctx_r1.questions && ctx_r1.questions.length) ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("courseId", ctx_r1.courseId)("currentModuleId", ctx_r1.module.id);
  }
}
/**
 * Component that displays a survey.
 */
class AddonModSurveyIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_2__.CoreCourseModuleMainActivityComponent {
  constructor() {
    super(...arguments);
    this.component = _constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SURVEY_COMPONENT_LEGACY;
    this.pluginName = 'survey';
    this.questions = [];
    this.answers = {};
    this.syncEventName = _constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SURVEY_AUTO_SYNCED;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this);
      _this.currentUserId = _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteUserId();
      yield _this.loadContent(false, true);
    })();
  }
  /**
   * Perform the invalidate content function.
   *
   * @returns Resolved when done.
   */
  invalidateContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_survey__WEBPACK_IMPORTED_MODULE_7__.AddonModSurvey.invalidateSurveyData(_this2.courseId));
      if (_this2.survey) {
        promises.push(_services_survey__WEBPACK_IMPORTED_MODULE_7__.AddonModSurvey.invalidateQuestions(_this2.survey.id));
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
    if (this.survey && syncEventData.surveyId == this.survey.id && syncEventData.userId == this.currentUserId) {
      return true;
    }
    return false;
  }
  /**
   * @inheritdoc
   */
  fetchContent(_x) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      _this3.survey = yield _services_survey__WEBPACK_IMPORTED_MODULE_7__.AddonModSurvey.getSurvey(_this3.courseId, _this3.module.id);
      _this3.description = _this3.survey.intro;
      _this3.dataRetrieved.emit(_this3.survey);
      if (sync) {
        // Try to synchronize the survey.
        const updated = yield _this3.syncActivity(showErrors);
        if (updated) {
          // Answers were sent, update the survey.
          _this3.survey = yield _services_survey__WEBPACK_IMPORTED_MODULE_7__.AddonModSurvey.getSurvey(_this3.courseId, _this3.module.id);
        }
      }
      // Check if there are answers stored in offline.
      _this3.hasOffline = _this3.survey.surveydone ? false : yield _services_survey_offline__WEBPACK_IMPORTED_MODULE_9__.AddonModSurveyOffline.hasAnswers(_this3.survey.id);
      if (!_this3.survey.surveydone && !_this3.hasOffline) {
        yield _this3.fetchQuestions(_this3.survey.id);
      }
    }).apply(this, arguments);
  }
  /**
   * Convenience function to get survey questions.
   *
   * @param surveyId Survey Id.
   * @returns Promise resolved when done.
   */
  fetchQuestions(surveyId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const questions = yield _services_survey__WEBPACK_IMPORTED_MODULE_7__.AddonModSurvey.getQuestions(surveyId, {
        cmId: _this4.module.id
      });
      _this4.questions = _services_survey_helper__WEBPACK_IMPORTED_MODULE_8__.AddonModSurveyHelper.formatQuestions(questions);
      // Init answers object.
      _this4.questions.forEach(question => {
        if (question.name) {
          const isTextArea = question.multiArray && question.multiArray.length === 0 && question.type === 0;
          _this4.answers[question.name] = question.required ? '-1' : isTextArea ? '' : '0';
        }
        if (question.multiArray && !question.multiArray.length && question.parent === 0 && question.type > 0) {
          // Options shown in a select. Remove all HTML.
          question.optionsArray = question.optionsArray?.map(option => _static_text__WEBPACK_IMPORTED_MODULE_4__.CoreText.cleanTags(option));
        }
      });
    })();
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.survey) {
        return; // Shouldn't happen.
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_11__.CorePromiseUtils.ignoreErrors(_services_survey__WEBPACK_IMPORTED_MODULE_7__.AddonModSurvey.logView(_this5.survey.id));
      _this5.analyticsLogEvent('mod_survey_view_survey');
    })();
  }
  /**
   * Check if answers are valid to be submitted.
   *
   * @returns If answers are valid
   */
  isValidResponse() {
    return !this.questions.some(question => question.required && question.name && (question.type === 0 ? this.answers[question.name] == '' : parseInt(this.answers[question.name], 10) === -1));
  }
  /**
   * Save options selected.
   */
  submit() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.survey) {
        return;
      }
      let modal;
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.confirm(_singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.areyousure'));
        const answers = [];
        modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_13__.CoreLoadings.show('core.sending', true);
        for (const x in _this6.answers) {
          answers.push({
            key: x,
            value: _this6.answers[x]
          });
        }
        const online = yield _services_survey__WEBPACK_IMPORTED_MODULE_7__.AddonModSurvey.submitAnswers(_this6.survey.id, _this6.survey.name, _this6.courseId, answers);
        _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.ACTIVITY_DATA_SENT, {
          module: _this6.moduleName
        });
        if (online && _this6.isPrefetched()) {
          // The survey is downloaded, update the data.
          try {
            const prefetched = yield _services_survey_sync__WEBPACK_IMPORTED_MODULE_10__.AddonModSurveySync.prefetchModuleAfterUpdate(_this6.module, _this6.courseId);
            // Update the view.
            if (prefetched) {
              _this6.showLoadingAndFetch(false, false);
            } else {
              _this6.showLoadingAndRefresh(false);
            }
          } catch {
            // Prefetch failed, refresh the data.
            _this6.showLoadingAndRefresh(false);
          }
        } else {
          // Not downloaded, refresh the data.
          _this6.showLoadingAndRefresh(false);
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_14__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('addon.mod_survey.cannotsubmitsurvey')
        });
      } finally {
        modal?.dismiss();
      }
    })();
  }
  /**
   * @inheritdoc
   */
  sync() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.survey) {
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('Cannot sync without a survey.');
      }
      return _services_survey_sync__WEBPACK_IMPORTED_MODULE_10__.AddonModSurveySync.syncSurvey(_this7.survey.id, _this7.currentUserId);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModSurveyIndexComponent_BaseFactory;
    return function AddonModSurveyIndexComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModSurveyIndexComponent_BaseFactory || (ɵAddonModSurveyIndexComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵgetInheritedFactory"](AddonModSurveyIndexComponent)))(__ngFactoryType__ || AddonModSurveyIndexComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵdefineComponent"]({
    type: AddonModSurveyIndexComponent,
    selectors: [["addon-mod-survey-index"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵInheritDefinitionFeature"]],
    decls: 7,
    vars: 10,
    consts: [["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId", "hasDataToSync"], ["collapsible-footer", "", "slot", "fixed"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], ["type", "success", 3, "message"], [1, "ion-no-padding", "ion-text-wrap"], [3, "ngModel", "required", "name"], [1, "ion-padding-horizontal"], [1, "ion-align-items-center", "ion-hide-md-down", "ion-padding"], ["size", "6", 1, "ion-padding"], ["size", "1", 1, "ion-text-center", "option-name"], ["lines", "full", 1, "ion-text-wrap", "addon-mod_survey-question"], [3, "ngModelChange", "ngModel", "required", "name"], [1, "ion-align-items-center", "ion-padding-horizontal"], ["size", "6"], [3, "id", "core-mark-required"], ["size", "1", 1, "ion-hide-md-down", "ion-text-center"], ["value", "-1"], ["size", "5", 1, "ion-hide-md-up"], ["interface", "action-sheet", 1, "ion-padding", 3, "ngModelChange", "ngModel", "required", "name", "cancelText", "interfaceOptions"], ["value", "-1", "selected", "", "disabled", ""], [3, "value"], [1, "ion-align-items-center", "ion-padding", 3, "even"], ["lines", "none", 1, "ion-text-wrap", 3, "even"], [1, "ion-align-items-center", "ion-padding"], ["selected", "", 3, "value", "disabled"], ["lines", "none", 1, "ion-text-wrap"], ["labelPlacement", "stacked", 3, "ngModelChange", "ngModel", "name", "required"], ["slot", "label", 3, "core-mark-required"], [1, "list-item-limited-width"], [3, "courseId", "currentModuleId"], ["expand", "block", "core-link", "", 1, "ion-text-wrap", "ion-margin", 3, "href"], ["expand", "block", 1, "ion-text-wrap", "ion-margin", 3, "disabled"], ["name", "fas-up-right-from-square", "slot", "end", "aria-hidden", "true"], ["expand", "block", 1, "ion-text-wrap", "ion-margin", 3, "click", "disabled"]],
    template: function AddonModSurveyIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](1, AddonModSurveyIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 1)(2, AddonModSurveyIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementStart"](3, "core-loading", 2)(4, "core-course-module-info", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵlistener"]("completionChanged", function AddonModSurveyIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          return ctx.onCompletionChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](5, AddonModSurveyIndexComponent_Conditional_5_Template, 2, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditionalCreate"](6, AddonModSurveyIndexComponent_Conditional_6_Template, 3, 3, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵproperty"]("module", ctx.module)("description", ctx.survey && !ctx.survey.surveydone && !ctx.hasOffline && ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId)("hasDataToSync", ctx.hasOffline);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](ctx.survey ? 5 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵconditional"](!ctx.showLoading ? 6 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_17__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_20__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_20__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_20__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_20__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_20__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_20__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonGrid, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.IonTextarea, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_21__.TextValueAccessor, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_22__.CoreAlertCardComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_23__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_24__.CoreContextMenuItemComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_25__.CoreLoadingComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_26__.CoreMarkRequiredComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_27__.CoreNavBarButtonsComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_28__.CoreFaIconDirective, _core_directives_link__WEBPACK_IMPORTED_MODULE_29__.CoreLinkDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_30__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_31__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_16__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_15__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_32__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  --grid-background: var(--core-table-odd-cell-background);\n  --even-background: var(--core-table-even-cell-background);\n}\n[_nghost-%COMP%]   .option-name[_ngcontent-%COMP%] {\n  font-size: var(--text-size);\n}\n[_nghost-%COMP%]   .addon-mod_survey-question[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--stroke);\n}\n[_nghost-%COMP%]   ion-row[_ngcontent-%COMP%] {\n  background-color: var(--grid-background);\n}\n[_nghost-%COMP%]   .even[_ngcontent-%COMP%] {\n  background-color: var(--even-background);\n}\n[_nghost-%COMP%]   ion-radio[_ngcontent-%COMP%] {\n  height: var(--a11y-sizing-minTargetSize);\n  width: var(--a11y-sizing-minTargetSize);\n  padding: 12px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL3N1cnZleS9jb21wb25lbnRzL2luZGV4L2luZGV4LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSx3REFBQTtFQUNBLHlEQUFBO0FBQ0o7QUFDSTtFQUNJLDJCQUFBO0FBQ1I7QUFFSTtFQUNJLG1DQUFBO0FBQVI7QUFHSTtFQUNJLHdDQUFBO0FBRFI7QUFJSTtFQUNJLHdDQUFBO0FBRlI7QUFLSTtFQUNJLHdDQUFBO0VBQ0EsdUNBQUE7RUFDQSxhQUFBO0FBSFIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgLS1ncmlkLWJhY2tncm91bmQ6IHZhcigtLWNvcmUtdGFibGUtb2RkLWNlbGwtYmFja2dyb3VuZCk7XG4gICAgLS1ldmVuLWJhY2tncm91bmQ6IHZhcigtLWNvcmUtdGFibGUtZXZlbi1jZWxsLWJhY2tncm91bmQpO1xuXG4gICAgLm9wdGlvbi1uYW1lIHtcbiAgICAgICAgZm9udC1zaXplOiB2YXIoLS10ZXh0LXNpemUpO1xuICAgIH1cblxuICAgIC5hZGRvbi1tb2Rfc3VydmV5LXF1ZXN0aW9uIHtcbiAgICAgICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLXN0cm9rZSk7XG4gICAgfVxuXG4gICAgaW9uLXJvdyB7XG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6IHZhcigtLWdyaWQtYmFja2dyb3VuZCk7XG4gICAgfVxuXG4gICAgLmV2ZW4ge1xuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiB2YXIoLS1ldmVuLWJhY2tncm91bmQpO1xuICAgIH1cblxuICAgIGlvbi1yYWRpbyB7XG4gICAgICAgIGhlaWdodDogdmFyKC0tYTExeS1zaXppbmctbWluVGFyZ2V0U2l6ZSk7XG4gICAgICAgIHdpZHRoOiB2YXIoLS1hMTF5LXNpemluZy1taW5UYXJnZXRTaXplKTtcbiAgICAgICAgcGFkZGluZzogMTJweDtcbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 33438
/*!*********************************************************!*\
  !*** ./src/addons/mod/survey/services/survey-helper.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModSurveyHelper: () => (/* binding */ AddonModSurveyHelper),
/* harmony export */   AddonModSurveyHelperProvider: () => (/* binding */ AddonModSurveyHelperProvider)
/* harmony export */ });
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
var _staticBlock;


/**
 * Service that provides helper functions for surveys.
 */
class AddonModSurveyHelperProvider {
  /**
   * Turns a string with values separated by commas into an array.
   *
   * @param value Value to convert.
   * @returns Array if value is a string.
   */
  commaStringToArray(value) {
    if (typeof value !== 'string') {
      return;
    }
    if (value.length > 0) {
      return value.split(',');
    }
    return [];
  }
  /**
   * Gets the parent questions and puts them in an object: ID -> question.
   *
   * @param questions Questions.
   * @returns Object with parent questions.
   */
  getParentQuestions(questions) {
    const parents = {};
    questions.forEach(question => {
      if (question.parent === 0) {
        parents[question.id] = question;
      }
    });
    return parents;
  }
  /**
   * Format a questions list, turning "multi" and "options" strings into arrays and adding the properties
   * 'num' and 'name'.
   *
   * @param questions Questions.
   * @returns Promise resolved with the formatted questions.
   */
  formatQuestions(questions) {
    const strIPreferThat = _singletons__WEBPACK_IMPORTED_MODULE_0__.Translate.instant('addon.mod_survey.ipreferthat');
    const strIFoundThat = _singletons__WEBPACK_IMPORTED_MODULE_0__.Translate.instant('addon.mod_survey.ifoundthat');
    const formatted = [];
    const parents = this.getParentQuestions(questions);
    let num = 1;
    questions.forEach(question => {
      // Copy the object to prevent modifying the original.
      const q1 = {
        ...question,
        required: false,
        name: '',
        num: 0,
        multiArray: this.commaStringToArray(question.multi),
        // Convert into array.
        optionsArray: this.commaStringToArray(question.options) // Convert into array.
      };
      const parent = parents[q1.parent];
      if (parent) {
        // It's a sub-question.
        q1.required = true;
        if (parent.type === 1 || parent.type === 2) {
          // One answer question. Set its name and add it to the returned array.
          q1.name = `q${parent.type === 2 ? 'P' : ''}${q1.id}`;
          q1.num = num++;
        } else {
          // Two answers per question (COLLES P&A). We'll add two questions.
          const q2 = {
            ...q1
          };
          q1.text = `${strIPreferThat} ${q1.text}`;
          q1.name = `qP${q1.id}`;
          q1.num = num++;
          formatted.push(q1);
          q2.text = `${strIFoundThat} ${q2.text}`;
          q2.name = `q${q1.id}`;
          q2.num = num++;
          formatted.push(q2);
          return;
        }
      } else if (q1.multiArray && q1.multiArray.length === 0) {
        // It's a single question.
        q1.name = `q${q1.id}`;
        q1.num = num++;
      } // Otherwise, it's a parent question (heading).
      formatted.push(q1);
    });
    return formatted;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModSurveyHelperProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModSurveyHelperProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
    token: AddonModSurveyHelperProvider,
    factory: AddonModSurveyHelperProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModSurveyHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_0__.makeSingleton)(AddonModSurveyHelperProvider);

/***/ },

/***/ 51877
/*!*******************************************************!*\
  !*** ./src/addons/mod/survey/services/survey-sync.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModSurveySync: () => (/* binding */ AddonModSurveySync),
/* harmony export */   AddonModSurveySyncProvider: () => (/* binding */ AddonModSurveySyncProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/network-error */ 49446);
/* harmony import */ var _features_course_classes_activity_sync__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/classes/activity-sync */ 37690);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/log-helper */ 97254);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _classes_errors_wserror__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @classes/errors/wserror */ 43411);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _survey__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./survey */ 72829);
/* harmony import */ var _survey_offline__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./survey-offline */ 74339);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../constants */ 67039);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;














/**
 * Service to sync surveys.
 */
class AddonModSurveySyncProvider extends _features_course_classes_activity_sync__WEBPACK_IMPORTED_MODULE_2__.CoreCourseActivitySyncBaseProvider {
  constructor() {
    super('AddonModSurveySyncProvider');
    this.componentTranslatableString = 'survey';
  }
  /**
   * Get the ID of a survey sync.
   *
   * @param surveyId Survey ID.
   * @param userId User the answers belong to.
   * @returns Sync ID.
   * @protected
   */
  getSyncId(surveyId, userId) {
    return `${surveyId}#${userId}`;
  }
  /**
   * Try to synchronize all the surveys in a certain site or in all sites.
   *
   * @param siteId Site ID to sync. If not defined, sync all sites.
   * @param force Whether to force sync not depending on last execution.
   * @returns Promise resolved if sync is successful, rejected if sync fails.
   */
  syncAllSurveys(siteId, force) {
    return this.syncOnSites('all surveys', siteId => this.syncAllSurveysFunc(!!force, siteId), siteId);
  }
  /**
   * Sync all pending surveys on a site.
   *
   * @param force Whether to force sync not depending on last execution.
   * @param siteId Site ID to sync.
   * @returns Promise resolved if sync is successful, rejected if sync fails.
   */
  syncAllSurveysFunc(force, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get all survey answers pending to be sent in the site.
      const entries = yield _survey_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModSurveyOffline.getAllData(siteId);
      // Sync all surveys.
      const promises = entries.map(/*#__PURE__*/function () {
        var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (entry) {
          const result = yield force ? _this.syncSurvey(entry.surveyid, entry.userid, siteId) : _this.syncSurveyIfNeeded(entry.surveyid, entry.userid, siteId);
          if (result && result.updated) {
            // Sync successful, send event.
            _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.trigger(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SURVEY_AUTO_SYNCED, {
              surveyId: entry.surveyid,
              userId: entry.userid,
              warnings: result.warnings
            }, siteId);
          }
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
      yield Promise.all(promises);
    })();
  }
  /**
   * Sync a survey only if a certain time has passed since the last time.
   *
   * @param surveyId Survey ID.
   * @param userId User the answers belong to.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved when the survey is synced or if it doesn't need to be synced.
   */
  syncSurveyIfNeeded(surveyId, userId, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const syncId = _this2.getSyncId(surveyId, userId);
      const needed = yield _this2.isSyncNeeded(syncId, siteId);
      if (needed) {
        return _this2.syncSurvey(surveyId, userId, siteId);
      }
    })();
  }
  /**
   * Synchronize a survey.
   *
   * @param surveyId Survey ID.
   * @param userId User the answers belong to. If not defined, current user.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  syncSurvey(surveyId, userId, siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getSite(siteId);
      siteId = site.getId();
      userId = userId || site.getUserId();
      const syncId = _this3.getSyncId(surveyId, userId);
      const currentSyncPromise = _this3.getOngoingSync(syncId, siteId);
      if (currentSyncPromise) {
        // There's already a sync ongoing for this site, return the promise.
        return currentSyncPromise;
      }
      _this3.logger.debug(`Try to sync survey '${surveyId}' for user '${userId}'`);
      // Get offline events.
      const syncPromise = _this3.performSyncSurvey(surveyId, userId, siteId);
      return _this3.addOngoingSync(syncId, syncPromise, siteId);
    })();
  }
  /**
   * Perform the survey sync.
   *
   * @param surveyId Survey ID.
   * @param userId User the answers belong to. If not defined, current user.
   * @param siteId Site ID.
   * @returns Promise resolved if sync is successful, rejected otherwise.
   */
  performSyncSurvey(surveyId, userId, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const result = {
        warnings: [],
        updated: false
      };
      // Sync offline logs.
      _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_features_course_services_log_helper__WEBPACK_IMPORTED_MODULE_4__.CoreCourseLogHelper.syncActivity(_constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SURVEY_COMPONENT_LEGACY, surveyId, siteId));
      let answersNumber = 0;
      let data;
      try {
        // Get answers to be sent.
        data = yield _survey_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModSurveyOffline.getSurveyData(surveyId, siteId, userId);
        answersNumber = data.answers.length;
      } catch {
        // Ignore errors.
      }
      if (answersNumber > 0 && data) {
        if (!_services_network__WEBPACK_IMPORTED_MODULE_5__.CoreNetwork.isOnline()) {
          // Cannot sync in offline.
          throw new _classes_errors_network_error__WEBPACK_IMPORTED_MODULE_1__.CoreNetworkError();
        }
        result.courseId = data.courseid;
        // Send the answers.
        try {
          yield _survey__WEBPACK_IMPORTED_MODULE_10__.AddonModSurvey.submitAnswersOnline(surveyId, data.answers, siteId);
          result.updated = true;
          // Answers sent, delete them.
          yield _survey_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModSurveyOffline.deleteSurveyAnswers(surveyId, siteId, userId);
        } catch (error) {
          if (!_classes_errors_wserror__WEBPACK_IMPORTED_MODULE_7__.CoreWSError.isWebServiceError(error)) {
            // Local error, reject.
            throw error;
          }
          // The WebService has thrown an error, this means that answers cannot be submitted. Delete them.
          result.updated = true;
          yield _survey_offline__WEBPACK_IMPORTED_MODULE_11__.AddonModSurveyOffline.deleteSurveyAnswers(surveyId, siteId, userId);
          // Answers deleted, add a warning.
          _this4.addOfflineDataDeletedWarning(result.warnings, data.name, error);
        }
        if (result.courseId) {
          yield _survey__WEBPACK_IMPORTED_MODULE_10__.AddonModSurvey.invalidateSurveyData(result.courseId, siteId);
          // Data has been sent to server, update survey data.
          const module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getModuleBasicInfoByInstance(surveyId, _constants__WEBPACK_IMPORTED_MODULE_12__.ADDON_MOD_SURVEY_MODNAME, {
            siteId
          });
          _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_this4.prefetchModuleAfterUpdate(module, result.courseId, undefined, siteId));
        }
      }
      const syncId = _this4.getSyncId(surveyId, userId);
      // Sync finished, set sync time.
      _static_promise_utils__WEBPACK_IMPORTED_MODULE_13__.CorePromiseUtils.ignoreErrors(_this4.setSyncTime(syncId, siteId));
      return result;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModSurveySyncProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModSurveySyncProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineInjectable"]({
    token: AddonModSurveySyncProvider,
    factory: AddonModSurveySyncProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModSurveySync = (0,_singletons__WEBPACK_IMPORTED_MODULE_8__.makeSingleton)(AddonModSurveySyncProvider);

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
//# sourceMappingURL=default-src_addons_mod_survey_components_index_index_ts.js.map