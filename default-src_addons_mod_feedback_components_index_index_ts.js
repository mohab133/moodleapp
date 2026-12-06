"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_feedback_components_index_index_ts"],{

/***/ 91983
/*!***********************************************************!*\
  !*** ./src/addons/mod/feedback/components/index/index.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModFeedbackIndexComponent: () => (/* binding */ AddonModFeedbackIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _components_tabs_tabs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../core/components/tabs/tabs */ 73564);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _services_groups__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/groups */ 15221);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_feedback__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/feedback */ 4593);
/* harmony import */ var _services_feedback_offline__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../services/feedback-offline */ 26463);
/* harmony import */ var _services_feedback_sync__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/feedback-sync */ 99073);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../constants */ 19634);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_chart_chart__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/components/chart/chart */ 47222);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../../core/components/group-selector/group-selector */ 97818);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_components_tabs_tab__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../../core/components/tabs/tab */ 72597);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
function AddonModFeedbackIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function AddonModFeedbackIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](2, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModFeedbackIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("action", function AddonModFeedbackIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModFeedbackIndexComponent_ng_template_8_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainer"](0);
  }
}
function AddonModFeedbackIndexComponent_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](0, AddonModFeedbackIndexComponent_ng_template_8_ng_container_0_Template, 1, 0, "ng-container", 14);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    const tabOverview_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵreference"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngTemplateOutlet", tabOverview_r5);
  }
}
function AddonModFeedbackIndexComponent_Conditional_9_ng_template_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainer"](0);
  }
}
function AddonModFeedbackIndexComponent_Conditional_9_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](0, AddonModFeedbackIndexComponent_Conditional_9_ng_template_2_ng_container_0_Template, 1, 0, "ng-container", 14);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    const tabAnalysis_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵreference"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngTemplateOutlet", tabAnalysis_r7);
  }
}
function AddonModFeedbackIndexComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "core-tab", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("ionSelect", function AddonModFeedbackIndexComponent_Conditional_9_Template_core_tab_ionSelect_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r2.tabChanged(ctx_r2.tabs.analysis.name));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](2, AddonModFeedbackIndexComponent_Conditional_9_ng_template_2_Template, 1, 1, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("id", ctx_r2.tabs.analysis.name)("title", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](1, 2, ctx_r2.tabs.analysis.label));
  }
}
function AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r2.gotoAnswerQuestions(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](1, "ion-icon", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](3, 1, "addon.mod_feedback.preview"), " ");
  }
}
function AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](1, 1, "addon.mod_feedback.complete_the_form"), " ");
  }
}
function AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](1, 1, "addon.mod_feedback.continue_the_form"), " ");
  }
}
function AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_2_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r2.gotoAnswerQuestions());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_2_Conditional_1_Template, 2, 3)(2, AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_2_Conditional_2_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](!ctx_r2.goPage ? 1 : 2);
  }
}
function AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_1_Template, 4, 3, "ion-button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](2, AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Conditional_2_Template, 3, 1, "ion-button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access.canedititems || ctx_r2.access.canviewreports ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access.cancomplete && ctx_r2.access.cansubmit && ctx_r2.access.isopen ? 2 : -1);
  }
}
function AddonModFeedbackIndexComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, AddonModFeedbackIndexComponent_Conditional_10_Conditional_1_Template, 3, 2, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](2, "core-course-module-navigation", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access && (ctx_r2.access.canedititems || ctx_r2.access.canviewreports || !ctx_r2.access.isempty) ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("courseId", ctx_r2.courseId)("currentModuleId", ctx_r2.module.id);
  }
}
function AddonModFeedbackIndexComponent_ng_template_11_Conditional_0_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-item", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function AddonModFeedbackIndexComponent_ng_template_11_Conditional_0_Conditional_14_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r12);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r2.openNonRespondents());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](1, "ion-label")(2, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](4, 2, "addon.mod_feedback.show_nonrespondents"));
  }
}
function AddonModFeedbackIndexComponent_ng_template_11_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdeclareLet"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](1, "ion-list")(2, "core-group-selector", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtwoWayListener"]("selectedChange", function AddonModFeedbackIndexComponent_ng_template_11_Conditional_0_Template_core_group_selector_selectedChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtwoWayBindingSet"](ctx_r2.group, $event) || (ctx_r2.group = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("selectedChange", function AddonModFeedbackIndexComponent_ng_template_11_Conditional_0_Template_core_group_selector_selectedChange_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r10);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r2.setGroup(ctx_r2.group));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "ion-item", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function AddonModFeedbackIndexComponent_ng_template_11_Conditional_0_Template_ion_item_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r10);
      const canViewAttempts_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵreadContextLet"](0);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](canViewAttempts_r11 && ctx_r2.openAttempts());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "ion-label")(5, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "ion-badge", 3)(9, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](11, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](13, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](14, AddonModFeedbackIndexComponent_ng_template_11_Conditional_0_Conditional_14_Template, 5, 4, "ion-item", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](15, "ion-item", 29)(16, "ion-label")(17, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](19, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](20, "ion-badge", 3)(21, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](23, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](25, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    const canViewAttempts_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵstoreLet"](ctx_r2.access.canviewreports && ctx_r2.completedCount > 0);
    const canViewNonRespondents_r14 = !ctx_r2.access.isanonymous && ctx_r2.access.canviewreports;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("groupInfo", ctx_r2.groupInfo);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtwoWayProperty"]("selected", ctx_r2.group);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("hide-detail", !canViewAttempts_r13);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("detail", canViewAttempts_r13 || canViewNonRespondents_r14)("button", canViewAttempts_r13);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](7, 16, "addon.mod_feedback.completed_feedbacks"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r2.completedCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](13, 18, "addon.mod_feedback.completedfeedbackscountdescription", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpureFunction1"](26, _c0, ctx_r2.completedCount)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](canViewNonRespondents_r14 ? 14 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("detail", canViewAttempts_r13 || canViewNonRespondents_r14);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](19, 21, "addon.mod_feedback.questions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r2.itemsCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](25, 23, "addon.mod_feedback.questionscountdescription", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpureFunction1"](28, _c0, ctx_r2.itemsCount)), " ");
  }
}
function AddonModFeedbackIndexComponent_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](0, AddonModFeedbackIndexComponent_ng_template_11_Conditional_0_Template, 26, 30, "ion-list");
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access && ctx_r2.access.canviewanalysis && !ctx_r2.access.isempty ? 0 : -1);
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainer"](0);
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "core-alert-card", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](1, 1, "addon.mod_feedback.feedback_is_not_open"));
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "core-alert-card", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](1, 1, "addon.mod_feedback.this_feedback_is_already_submitted"));
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-item", 33)(1, "ion-label")(2, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](4, 2, "addon.mod_feedback.feedbackopen"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r2.overview.openTimeReadable);
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-item", 33)(1, "ion-label")(2, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](4, 2, "addon.mod_feedback.feedbackclose"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r2.overview.closeTimeReadable);
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-item", 33)(1, "ion-label")(2, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](5, "core-format-text", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](4, 6, "addon.mod_feedback.page_after_submit"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("component", ctx_r2.component)("componentId", ctx_r2.componentId)("text", ctx_r2.feedback.page_after_submit)("contextInstanceId", ctx_r2.module.id)("courseId", ctx_r2.courseId);
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](2, 1, "addon.mod_feedback.anonymous"));
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](2, 1, "addon.mod_feedback.non_anonymous"));
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-item", 33)(1, "ion-label")(2, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](5, AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_4_Conditional_5_Template, 3, 3, "p")(6, AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_4_Conditional_6_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](4, 2, "addon.mod_feedback.mode"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access.isanonymous ? 5 : 6);
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_1_Template, 7, 4, "ion-item", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](2, AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_2_Template, 7, 4, "ion-item", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](3, AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_3_Template, 6, 8, "ion-item", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](4, AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Conditional_4_Template, 7, 4, "ion-item", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access.canedititems && ctx_r2.overview.timeopen ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access.canedititems && ctx_r2.overview.timeclose ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access.canedititems && ctx_r2.feedback && ctx_r2.feedback.page_after_submit ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](!ctx_r2.access.isempty ? 4 : -1);
  }
}
function AddonModFeedbackIndexComponent_ng_template_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "core-loading", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, AddonModFeedbackIndexComponent_ng_template_13_ng_container_1_Template, 1, 0, "ng-container", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](2, AddonModFeedbackIndexComponent_ng_template_13_Conditional_2_Template, 2, 3, "core-alert-card", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](3, AddonModFeedbackIndexComponent_ng_template_13_Conditional_3_Template, 2, 3, "core-alert-card", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](4, AddonModFeedbackIndexComponent_ng_template_13_Conditional_4_Template, 5, 4, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    const basicInfo_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵreference"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("hideUntil", ctx_r2.tabs.overview.loaded);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngTemplateOutlet", basicInfo_r15);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access && ctx_r2.access.cancomplete && !ctx_r2.access.isopen ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access && ctx_r2.access.cancomplete && ctx_r2.access.isopen && !ctx_r2.access.cansubmit ? 3 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access && (ctx_r2.access.canedititems || ctx_r2.access.canviewreports || !ctx_r2.access.isempty) ? 4 : -1);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainer"](0);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "core-alert-card", 31);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("message", ctx_r2.warning);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_7_li_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const data_r16 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](data_r16);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ul");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_7_li_1_Template, 2, 1, "li", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", item_r17.data);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"]("", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](4, 3, "addon.mod_feedback.average"), ": ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](5, 5, item_r17.average, "1.2-2"));
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_8_ng_container_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const data_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](data_r18);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_8_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_8_ng_container_1_Conditional_1_Template, 2, 1, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const data_r18 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](data_r18 ? 1 : -1);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ul");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_8_ng_container_1_Template, 2, 1, "ng-container", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", item_r17.data);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](3, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](2, 2, "addon.mod_feedback.average"), ": ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](3, 4, item_r17.average, "1.2-2"), " ");
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "core-chart", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_9_Conditional_1_Template, 4, 7, "p");
  }
  if (rf & 2) {
    const item_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("type", item_r17.chartType)("data", item_r17.chartData)("labels", item_r17.labels)("contextInstanceId", ctx_r2.module.id)("wsNotFiltered", true)("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](item_r17.average ? 1 : -1);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-item", 36)(1, "ion-label")(2, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](4, "core-format-text", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](6, "core-format-text", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](7, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_7_Template, 6, 8)(8, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_8_Template, 2, 1, "ul")(9, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Case_9_Template, 2, 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    let tmp_19_0;
    const item_r17 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", item_r17.num, ". ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("component", ctx_r2.component)("componentId", ctx_r2.componentId)("text", item_r17.name)("contextInstanceId", ctx_r2.module.id)("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("component", ctx_r2.component)("componentId", ctx_r2.componentId)("text", item_r17.label)("contextInstanceId", ctx_r2.module.id)("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"]((tmp_19_0 = item_r17.templateName) === "numeric" ? 7 : tmp_19_0 === "list" ? 8 : tmp_19_0 === "chart" ? 9 : -1);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_ion_item_1_Template, 10, 12, "ion-item", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", ctx_r2.items);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](0, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_0_Template, 1, 1, "core-alert-card", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Conditional_1_Template, 2, 1, "ion-list");
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.warning ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.items && ctx_r2.items.length ? 1 : -1);
  }
}
function AddonModFeedbackIndexComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "core-loading", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, AddonModFeedbackIndexComponent_ng_template_15_ng_container_1_Template, 1, 0, "ng-container", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](2, AddonModFeedbackIndexComponent_ng_template_15_Conditional_2_Template, 2, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    const basicInfo_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵreference"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("hideUntil", ctx_r2.tabs.analysis.loaded);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngTemplateOutlet", basicInfo_r15);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx_r2.access && (ctx_r2.access.canedititems || !ctx_r2.access.isempty) ? 2 : -1);
  }
}
/**
 * Component that displays a feedback index page.
 */
class AddonModFeedbackIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModuleMainActivityComponent {
  constructor() {
    var _this;
    super();
    _this = this;
    this.tabsComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_tabs_tabs__WEBPACK_IMPORTED_MODULE_3__.CoreTabsComponent, ...(ngDevMode ? [{
      debugName: "tabsComponent"
    }] : []));
    this.selectedTab = _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.OVERVIEW;
    this.group = 0;
    this.component = _constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_COMPONENT_LEGACY;
    this.pluginName = 'feedback';
    this.items = [];
    this.showAnalysis = false;
    this.tabsReady = false;
    this.completedCount = 0;
    this.itemsCount = 0;
    this.overview = {
      timeopen: 0,
      openTimeReadable: '',
      timeclose: 0,
      closeTimeReadable: ''
    };
    this.tabs = {
      overview: {
        name: _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.OVERVIEW,
        label: 'addon.mod_feedback.overview',
        loaded: false
      },
      analysis: {
        name: _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.ANALYSIS,
        label: 'addon.mod_feedback.analysis',
        loaded: false
      }
    };
    this.syncEventName = _constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_AUTO_SYNCED;
    this.checkCompletionAfterLog = false;
    // Listen for form submit events.
    this.submitObserver = _static_events__WEBPACK_IMPORTED_MODULE_11__.CoreEvents.on(_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_FORM_SUBMITTED, /*#__PURE__*/function () {
      var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
        if (!_this.feedback || data.feedbackId !== _this.feedback.id) {
          return;
        }
        _this.tabs.analysis.loaded = false;
        _this.tabs.overview.loaded = false;
        _this.showLoading = true;
        // Prefetch data if needed.
        if (!data.offline && _this.isPrefetched()) {
          yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_10__.CorePromiseUtils.ignoreErrors(_services_feedback_sync__WEBPACK_IMPORTED_MODULE_14__.AddonModFeedbackSync.prefetchModuleAfterUpdate(_this.module, _this.courseId));
        }
        // Load the right tab.
        if (data.tab !== _this.selectedTab) {
          _this.tabChanged(data.tab);
        } else {
          _this.loadContent(true);
        }
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }(), this.siteId);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this2);
      try {
        yield _this2.loadContent(false, true);
      } finally {
        _this2.tabsReady = true;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.feedback) {
        return; // Shouldn't happen.
      }
      yield _services_feedback__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedback.logView(_this3.feedback.id);
      _this3.callAnalyticsLogEvent();
    })();
  }
  /**
   * Call analytics.
   */
  callAnalyticsLogEvent() {
    this.analyticsLogEvent('mod_feedback_view_feedback', {
      url: this.selectedTab === _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.ANALYSIS ? `/mod/feedback/analysis.php?id=${this.module.id}` : undefined
    });
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const promises = [];
      promises.push(_services_feedback__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedback.invalidateFeedbackData(_this4.courseId));
      if (_this4.feedback) {
        promises.push(_services_feedback__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedback.invalidateFeedbackAccessInformationData(_this4.feedback.id));
        promises.push(_services_feedback__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedback.invalidateAnalysisData(_this4.feedback.id));
        promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.invalidateActivityAllowedGroups(_this4.feedback.coursemodule));
        promises.push(_services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.invalidateActivityGroupMode(_this4.feedback.coursemodule));
        promises.push(_services_feedback__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedback.invalidateResumePageData(_this4.feedback.id));
      }
      _this4.tabs.analysis.loaded = false;
      _this4.tabs.overview.loaded = false;
      yield Promise.all(promises);
    })();
  }
  /**
   * @inheritdoc
   */
  isRefreshSyncNeeded(syncEventData) {
    if (syncEventData.feedbackId === this.feedback?.id) {
      // Refresh the data.
      this.content?.scrollToTop();
      return true;
    }
    return false;
  }
  /**
   * @inheritdoc
   */
  fetchContent(_x2) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      try {
        _this5.feedback = yield _services_feedback__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedback.getFeedback(_this5.courseId, _this5.module.id);
        yield _this5.fixPageAfterSubmitFileUrls();
        _this5.description = _this5.feedback.intro;
        _this5.dataRetrieved.emit(_this5.feedback);
        if (sync) {
          // Try to synchronize the feedback.
          yield _this5.syncActivity(showErrors);
        }
        // Check if there are answers stored in offline.
        _this5.access = yield _services_feedback__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedback.getFeedbackAccessInformation(_this5.feedback.id, {
          cmId: _this5.module.id
        });
        _this5.showAnalysis = (_this5.access.canviewreports || _this5.access.canviewanalysis) && !_this5.access.isempty;
        _this5.tabs.analysis.label = _this5.access.canviewreports ? 'addon.mod_feedback.analysis' : 'addon.mod_feedback.completed_feedbacks';
        _this5.firstSelectedTab = 0;
        if (!_this5.showAnalysis) {
          _this5.selectedTab = _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.OVERVIEW;
        }
        if (_this5.selectedTab === _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.ANALYSIS) {
          _this5.firstSelectedTab = 1;
          return yield _this5.fetchFeedbackAnalysisData();
        }
        yield _this5.fetchFeedbackOverviewData();
      } finally {
        if (_this5.feedback) {
          // Check if there are responses stored in offline.
          _this5.hasOffline = yield _services_feedback_offline__WEBPACK_IMPORTED_MODULE_13__.AddonModFeedbackOffline.hasFeedbackOfflineData(_this5.feedback.id);
        }
        if (_this5.tabsReady) {
          // Make sure the right tab is selected.
          _this5.tabsComponent()?.selectTab(_this5.selectedTab ?? _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.OVERVIEW);
        }
      }
    }).apply(this, arguments);
  }
  /**
   * Fix incorrect file URLs in page after submit text.
   *
   * See bug MDL-83474.
   */
  fixPageAfterSubmitFileUrls() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_7__.CoreSites.getSite(_this6.siteId);
      if (!site.isVersionGreaterEqualThan('4.2') || !_this6.feedback?.page_after_submit || !_this6.feedback.pageaftersubmitfiles) {
        return;
      }
      // Replace file URLs that do not have the /0/ in the path.
      // Subdirectories are not allowed in this file area, so the sets of correct and incorrect URLs will never overlap.
      for (const file of _this6.feedback.pageaftersubmitfiles) {
        const incorrectUrl = file.fileurl.replace('/page_after_submit/0/', '/page_after_submit/');
        const incorrectUrlRegex = new RegExp(_static_text__WEBPACK_IMPORTED_MODULE_8__.CoreText.escapeForRegex(incorrectUrl), 'g');
        _this6.feedback.page_after_submit = _this6.feedback.page_after_submit.replace(incorrectUrlRegex, file.fileurl);
      }
    })();
  }
  /**
   * Convenience function to get feedback overview data.
   */
  fetchFeedbackOverviewData() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.access || !_this7.feedback) {
        return;
      }
      const promises = [];
      if (_this7.access.cancomplete && _this7.access.cansubmit && _this7.access.isopen) {
        promises.push(_services_feedback__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedback.getResumePage(_this7.feedback.id, {
          cmId: _this7.module.id
        }).then(goPage => {
          _this7.goPage = goPage > 0 ? goPage : undefined;
          return;
        }));
      }
      if (_this7.access.canedititems) {
        _this7.overview.timeopen = (_this7.feedback.timeopen || 0) * 1000;
        _this7.overview.openTimeReadable = _this7.overview.timeopen ? _static_time__WEBPACK_IMPORTED_MODULE_9__.CoreTime.userDate(_this7.overview.timeopen) : '';
        _this7.overview.timeclose = (_this7.feedback.timeclose || 0) * 1000;
        _this7.overview.closeTimeReadable = _this7.overview.timeclose ? _static_time__WEBPACK_IMPORTED_MODULE_9__.CoreTime.userDate(_this7.overview.timeclose) : '';
      }
      if (_this7.access.canviewanalysis) {
        // Get groups (only for teachers).
        promises.push(_this7.fetchGroupInfo(_this7.module.id));
      }
      try {
        yield Promise.all(promises);
      } finally {
        _this7.tabs.overview.loaded = true;
      }
    })();
  }
  /**
   * Convenience function to get feedback analysis data.
   *
   * @returns Resolved when done.
   */
  fetchFeedbackAnalysisData() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        if (_this8.access?.canviewanalysis) {
          // Get groups (only for teachers).
          yield _this8.fetchGroupInfo(_this8.module.id);
        } else {
          _this8.tabChanged(_constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.OVERVIEW);
        }
      } finally {
        _this8.tabs.analysis.loaded = true;
      }
    })();
  }
  /**
   * Fetch Group info data.
   *
   * @param cmId Course module ID.
   * @returns Resolved when done.
   */
  fetchGroupInfo(cmId) {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this9.groupInfo = yield _services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.getActivityGroupInfo(cmId);
      yield _this9.setGroup(_services_groups__WEBPACK_IMPORTED_MODULE_5__.CoreGroups.validateGroupId(_this9.group, _this9.groupInfo));
    })();
  }
  /**
   * Parse the analysis info to show the info correctly formatted.
   *
   * @param item Item to parse.
   * @returns Parsed item.
   */
  parseAnalysisInfo(item) {
    switch (item.typ) {
      case _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackQuestionType.NUMERIC:
        item.average = item.data.reduce((prev, current) => prev + Number(current), 0) / item.data.length;
        item.templateName = _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackAnalysisTemplateNames.NUMERIC;
        break;
      case _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackQuestionType.INFO:
        item.data = item.data.map(dataItem => {
          const parsed = _static_text__WEBPACK_IMPORTED_MODULE_8__.CoreText.parseJSON(dataItem);
          return parsed.show !== undefined ? parsed.show : false;
        }).filter(dataItem => dataItem); // Filter false entries.
        item.templateName = _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackAnalysisTemplateNames.LIST;
        break;
      case _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackQuestionType.TEXTFIELD:
      case _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackQuestionType.TEXTAREA:
        item.templateName = _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackAnalysisTemplateNames.LIST;
        break;
      case _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackQuestionType.MULTICHOICERATED:
      case _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackQuestionType.MULTICHOICE:
        {
          const parsedData = item.data.map(dataItem => {
            const parsed = _static_text__WEBPACK_IMPORTED_MODULE_8__.CoreText.parseJSON(dataItem);
            return parsed.answertext !== undefined ? parsed : false;
          }).filter(dataItem => dataItem); // Filter false entries.
          // Format labels.
          item.labels = parsedData.map(dataItem => {
            dataItem.quotient = (dataItem.quotient * 100).toFixed(2);
            let label = '';
            if (dataItem.value !== undefined) {
              label = `(${dataItem.value}) `;
            }
            label += dataItem.answertext;
            label += Number(dataItem.quotient) > 0 ? ` (${dataItem.quotient}%)` : '';
            return label;
          });
          item.chartData = parsedData.map(dataItem => Number(dataItem.answercount));
          if (item.typ === _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackQuestionType.MULTICHOICERATED) {
            item.average = parsedData.reduce((prev, current) => prev + Number(current.avg), 0.0);
          }
          const subtype = item.presentation.charAt(0);
          // Display bar chart if there are no answers to avoid division by 0 error.
          const single = subtype !== _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackMultichoiceSubtype.CHECKBOX && item.chartData.some(count => count > 0);
          item.chartType = single ? 'doughnut' : 'bar';
          item.templateName = _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackAnalysisTemplateNames.CHART;
          break;
        }
      default:
        break;
    }
    return item;
  }
  /**
   * Function to go to the questions form.
   *
   * @param preview Preview or edit the form.
   */
  gotoAnswerQuestions(preview = false) {
    _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_PAGE_NAME}/${this.courseId}/${this.module.id}/form`, {
      params: {
        preview,
        fromIndex: true
      }
    });
  }
  /**
   * User entered the page that contains the component.
   */
  ionViewDidEnter() {
    super.ionViewDidEnter();
    this.tabsComponent()?.ionViewDidEnter();
  }
  /**
   * User left the page that contains the component.
   */
  ionViewDidLeave() {
    super.ionViewDidLeave();
    this.tabsComponent()?.ionViewDidLeave();
  }
  /**
   * Open non respondents page.
   */
  openNonRespondents() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_PAGE_NAME}/${this.courseId}/${this.module.id}/nonrespondents`, {
      params: {
        group: this.group
      }
    });
  }
  /**
   * Open attempts page.
   */
  openAttempts() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_15__.ADDON_MOD_FEEDBACK_PAGE_NAME}/${this.courseId}/${this.module.id}/attempts`, {
      params: {
        group: this.group
      }
    });
  }
  /**
   * Tab changed, fetch content again.
   *
   * @param tabName New tab name.
   */
  tabChanged(tabName) {
    const tabHasChanged = this.selectedTab !== undefined && this.selectedTab !== tabName;
    this.selectedTab = tabName;
    if (!this.tabs[this.selectedTab].loaded) {
      this.loadContent(false, false, true);
    }
    if (tabHasChanged) {
      this.callAnalyticsLogEvent();
    }
  }
  /**
   * Set group to see the analysis.
   *
   * @param groupId Group ID.
   */
  setGroup(groupId) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this0.feedback) {
        return;
      }
      _this0.group = groupId;
      const analysis = yield _services_feedback__WEBPACK_IMPORTED_MODULE_12__.AddonModFeedback.getAnalysis(_this0.feedback.id, {
        groupId,
        cmId: _this0.module.id
      });
      _this0.completedCount = analysis.completedcount;
      _this0.itemsCount = analysis.itemscount;
      if (_this0.selectedTab === _constants__WEBPACK_IMPORTED_MODULE_15__.AddonModFeedbackIndexTabName.ANALYSIS) {
        let num = 1;
        _this0.items = analysis.itemsdata.map(itemData => {
          const item = Object.assign(itemData.item, {
            data: itemData.data,
            num: num++
          });
          // Move data inside item.
          if (item.data && item.data.length) {
            return _this0.parseAnalysisInfo(item);
          }
          return false;
        }).filter(item => item);
        _this0.warning = '';
        if (analysis.warnings?.length) {
          const warning = analysis.warnings.find(warning => warning.warningcode === 'insufficientresponsesforthisgroup');
          _this0.warning = warning?.message;
        }
      }
    })();
  }
  /**
   * @inheritdoc
   */
  sync() {
    if (!this.feedback) {
      throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_2__.CoreError('Cannot sync without a feedback.');
    }
    return _services_feedback_sync__WEBPACK_IMPORTED_MODULE_14__.AddonModFeedbackSync.syncFeedback(this.feedback.id);
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.submitObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModFeedbackIndexComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModFeedbackIndexComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdefineComponent"]({
    type: AddonModFeedbackIndexComponent,
    selectors: [["addon-mod-feedback-index"]],
    viewQuery: function AddonModFeedbackIndexComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵviewQuerySignal"](ctx.tabsComponent, _components_tabs_tabs__WEBPACK_IMPORTED_MODULE_3__.CoreTabsComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      selectedTab: "selectedTab",
      group: "group"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵInheritDefinitionFeature"]],
    decls: 17,
    vars: 16,
    consts: [["basicInfo", ""], ["tabOverview", ""], ["tabAnalysis", ""], ["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId", "hasDataToSync"], [3, "hideUntil", "selectedIndex"], [3, "ionSelect", "title", "id"], [3, "id", "title"], ["collapsible-footer", "", "slot", "fixed"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], [4, "ngTemplateOutlet"], [3, "ionSelect", "id", "title"], [1, "list-item-limited-width", "adaptable-buttons-row"], [3, "courseId", "currentModuleId"], ["expand", "block", "fill", "outline", 1, "ion-margin", "ion-text-wrap"], ["expand", "block", 1, "ion-margin", "ion-text-wrap"], ["expand", "block", "fill", "outline", 1, "ion-margin", "ion-text-wrap", 3, "click"], ["name", "fas-magnifying-glass", "slot", "start", "aria-hidden", "true"], ["expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "click"], [3, "selectedChange", "groupInfo", "selected", "courseId"], [1, "ion-text-wrap", 3, "click", "detail", "button"], [1, "item-heading"], ["aria-hidden", "true"], [1, "sr-only"], ["button", "", 1, "ion-text-wrap", 3, "detail"], [1, "ion-text-wrap", "hide-detail", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["type", "info", 3, "message"], ["type", "success", 3, "message"], [1, "ion-text-wrap"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId"], ["class", "ion-text-wrap core-analysis", 4, "ngFor", "ngForOf"], [1, "ion-text-wrap", "core-analysis"], [4, "ngFor", "ngForOf"], ["height", "300", "contextLevel", "module", 3, "type", "data", "labels", "contextInstanceId", "wsNotFiltered", "courseId"]],
    template: function AddonModFeedbackIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "core-navbar-buttons", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](1, AddonModFeedbackIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 4)(2, AddonModFeedbackIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "core-loading", 5)(4, "core-course-module-info", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("completionChanged", function AddonModFeedbackIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.onCompletionChange());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "core-tabs", 7)(6, "core-tab", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("ionSelect", function AddonModFeedbackIndexComponent_Template_core_tab_ionSelect_6_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.tabChanged(ctx.tabs.overview.name));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](8, AddonModFeedbackIndexComponent_ng_template_8_Template, 1, 1, "ng-template");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](9, AddonModFeedbackIndexComponent_Conditional_9_Template, 3, 4, "core-tab", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditionalCreate"](10, AddonModFeedbackIndexComponent_Conditional_10_Template, 3, 3, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](11, AddonModFeedbackIndexComponent_ng_template_11_Template, 1, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplateRefExtractor"])(13, AddonModFeedbackIndexComponent_ng_template_13_Template, 5, 5, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplateRefExtractor"])(15, AddonModFeedbackIndexComponent_ng_template_15_Template, 3, 3, "ng-template", null, 2, _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplateRefExtractor"]);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("module", ctx.module)("description", ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId)("hasDataToSync", ctx.hasOffline);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("hideUntil", ctx.tabsReady)("selectedIndex", ctx.firstSelectedTab);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("title", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](7, 14, ctx.tabs.overview.label))("id", ctx.tabs.overview.name);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](ctx.showAnalysis && ctx.access ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵconditional"](!ctx.showLoading ? 10 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_18__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_21__.NgTemplateOutlet, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_22__.IonList, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_23__.CoreAlertCardComponent, _core_components_chart_chart__WEBPACK_IMPORTED_MODULE_24__.CoreChartComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_25__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_26__.CoreContextMenuItemComponent, _core_components_group_selector_group_selector__WEBPACK_IMPORTED_MODULE_27__.CoreGroupSelectorComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_28__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_29__.CoreNavBarButtonsComponent, _core_components_tabs_tab__WEBPACK_IMPORTED_MODULE_30__.CoreTabComponent, _components_tabs_tabs__WEBPACK_IMPORTED_MODULE_3__.CoreTabsComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_31__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_32__.CoreFormatTextDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_33__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_34__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_17__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_16__.CoreCourseModuleNavigationComponent, _angular_common__WEBPACK_IMPORTED_MODULE_21__.DecimalPipe, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_35__.TranslatePipe],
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
//# sourceMappingURL=default-src_addons_mod_feedback_components_index_index_ts.js.map