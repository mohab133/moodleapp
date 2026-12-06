"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_h5pactivity_components_index_index_ts"],{

/***/ 96698
/*!**************************************************************!*\
  !*** ./src/addons/mod/h5pactivity/components/index/index.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModH5PActivityIndexComponent: () => (/* binding */ AddonModH5PActivityIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/course/classes/main-activity-component */ 69006);
/* harmony import */ var _features_h5p_classes_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/h5p/classes/helper */ 74691);
/* harmony import */ var _features_h5p_services_h5p__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/h5p/services/h5p */ 84424);
/* harmony import */ var _features_xapi_services_offline__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/xapi/services/offline */ 59863);
/* harmony import */ var _features_xapi_services_xapi__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/xapi/services/xapi */ 65630);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/h5pactivity */ 34961);
/* harmony import */ var _services_h5pactivity_sync__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../services/h5pactivity-sync */ 8257);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../constants */ 9153);
/* harmony import */ var _features_h5p_classes_errors_missing_dependencies_error__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @features/h5p/classes/errors/missing-dependencies-error */ 33354);
/* harmony import */ var _features_h5p_classes_errors_unsupported_package_error__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @features/h5p/classes/errors/unsupported-package-error */ 174);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_h5p_components_h5p_iframe_h5p_iframe__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @features/h5p/components/h5p-iframe/h5p-iframe */ 11076);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../../../../core/components/progress-bar/progress-bar */ 49234);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_link__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ../../../../../core/directives/link */ 23007);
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











































function AddonModH5PActivityIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "core-context-menu-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("action", function AddonModH5PActivityIndexComponent_Conditional_2_Template_core_context_menu_item_action_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.viewMyAttempts());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("priority", 1000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](1, 2, "addon.mod_h5pactivity.attempts_report"));
  }
}
function AddonModH5PActivityIndexComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "core-context-menu-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("action", function AddonModH5PActivityIndexComponent_Conditional_3_Template_core_context_menu_item_action_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.viewAllAttempts());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("priority", 1000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](1, 2, "addon.mod_h5pactivity.attempts_report"));
  }
}
function AddonModH5PActivityIndexComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "core-context-menu-item", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("action", function AddonModH5PActivityIndexComponent_Conditional_4_Template_core_context_menu_item_action_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](1, 2, "core.info"));
  }
}
function AddonModH5PActivityIndexComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function AddonModH5PActivityIndexComponent_Conditional_5_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "ion-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModH5PActivityIndexComponent_Conditional_9_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "p", 14)(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    const error_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreadContextLet"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](error_r7.title);
  }
}
function AddonModH5PActivityIndexComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "core-empty-box", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](1, AddonModH5PActivityIndexComponent_Conditional_9_Conditional_1_Template, 3, 1, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    const error_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreadContextLet"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](error_r7.title ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](error_r7.message);
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "core-alert-card", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](4, "translate");
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("message", !ctx_r2.siteCanDownload ? _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](1, 1, "core.h5p.offlinedisabled") + " " + _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 3, "addon.mod_h5pactivity.offlinedisabledwarning") : _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 5, "core.course.activitynotavailableoffline") + " " + _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](4, 7, "core.needinternettoaccessit"));
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "core-alert-card", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](1, 1, "addon.mod_h5pactivity.previewmode"));
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item", 19)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 1, ctx_r2.stateMessage));
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_2_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.downloadAndPlayManually($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, "addon.mod_h5pactivity.downloadh5pfile"), " ");
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_3_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "p", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 1, ctx_r2.progressMessage));
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_3_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "core-progress-bar", 24);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("progress", ctx_r2.percentage)("a11yText", ctx_r2.progressMessage);
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item", 21)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](4, AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_3_Conditional_4_Template, 3, 3, "p", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](5, AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_3_Conditional_5_Template, 1, 2, "core-progress-bar", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 3, "core.loading"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r2.progressMessage ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r2.showPercentage ? 5 : -1);
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](1, AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_1_Template, 4, 3, "ion-item", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](2, AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_2_Template, 3, 3, "ion-button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](3, AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Conditional_3_Template, 6, 5, "ion-item", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r2.stateMessage ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](!ctx_r2.downloading && ctx_r2.needsDownload ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r2.downloading ? 3 : -1);
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "core-h5p-iframe", 18);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("fileUrl", ctx_r2.fileUrl)("displayOptions", ctx_r2.displayOptions)("onlinePlayerUrl", ctx_r2.onlinePlayerUrl)("trackComponent", ctx_r2.trackComponent)("contextId", ctx_r2.h5pActivity == null ? null : ctx_r2.h5pActivity.context)("enableInAppFullscreen", true)("saveFreq", ctx_r2.saveFreq)("state", ctx_r2.contentState)("component", ctx_r2.component)("componentId", ctx_r2.componentId)("fileTimemodified", ctx_r2.deployedFile == null ? null : ctx_r2.deployedFile.timemodified);
  }
}
function AddonModH5PActivityIndexComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonModH5PActivityIndexComponent_Conditional_10_Conditional_0_Template, 5, 9, "core-alert-card", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](1, AddonModH5PActivityIndexComponent_Conditional_10_Conditional_1_Template, 2, 3, "core-alert-card", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](2, AddonModH5PActivityIndexComponent_Conditional_10_Conditional_2_Template, 4, 3, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](3, AddonModH5PActivityIndexComponent_Conditional_10_Conditional_3_Template, 1, 11, "core-h5p-iframe", 18);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r2.triedToPlay && !ctx_r2.isOnline() && (!ctx_r2.siteCanDownload || ctx_r2.hasMissingDependencies) ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r2.accessInfo && !ctx_r2.accessInfo.cansubmit ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r2.deployedFile && !ctx_r2.playing ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r2.playing ? 3 : -1);
  }
}
function AddonModH5PActivityIndexComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "ion-icon", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("href", ctx_r2.module.url)("showBrowserWarning", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 3, "core.openinbrowser"), " ");
  }
}
/**
 * Component that displays an H5P activity entry page.
 */
class AddonModH5PActivityIndexComponent extends _features_course_classes_main_activity_component__WEBPACK_IMPORTED_MODULE_5__.CoreCourseModuleMainActivityComponent {
  constructor() {
    var _this;
    super();
    _this = this;
    this.onActivityFinish = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.component = _constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_H5PACTIVITY_COMPONENT_LEGACY;
    this.pluginName = 'h5pactivity';
    this.downloading = false; // Whether the H5P file is being downloaded.
    this.needsDownload = false; // Whether the file needs to be downloaded.
    this.showPercentage = false; // Whether to show the percentage.
    this.playing = false; // Whether the package is being played.
    this.siteCanDownload = false;
    this.hasOffline = false;
    this.isOpeningPage = false;
    this.canViewAllAttempts = false;
    this.saveStateEnabled = false;
    this.hasMissingDependencies = false;
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_10__.CoreNetwork.onlineSignal;
    this.triedToPlay = false;
    this.unsupportedPackageError = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "unsupportedPackageError"
    }] : []));
    this.fetchContentDefaultError = 'addon.mod_h5pactivity.errorgetactivity';
    this.syncEventName = _constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_H5PACTIVITY_AUTO_SYNCED;
    this.checkCompletionAfterLog = false; // It's called later, when the user plays the package.
    this.offlineErrorAlert = null;
    this.site = _services_sites__WEBPACK_IMPORTED_MODULE_13__.CoreSites.getRequiredCurrentSite();
    this.siteCanDownload = this.site.canDownloadFiles() && !_features_h5p_services_h5p__WEBPACK_IMPORTED_MODULE_7__.CoreH5P.isOfflineDisabledInSite();
    // Listen for messages from the iframe.
    this.messageListenerFunction = event => this.onIframeMessage(event);
    window.addEventListener('message', this.messageListenerFunction);
    // React to a network status change.
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.effect)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const online = _this.isOnline();
      if (online) {
        if (_this.offlineErrorAlert) {
          // Back online, dismiss the offline error alert.
          _this.offlineErrorAlert.dismiss();
          _this.offlineErrorAlert = null;
        }
        if (_this.triedToPlay) {
          // User couldn't play the package because he was offline, but he reconnected. Try again.
          _this.triedToPlay = false;
          _this.play();
        }
      } else if (_this.playing && !_this.fileUrl && _this.trackComponent) {
        // User lost connection while playing an online package with tracking. Show an error.
        _this.offlineErrorAlert = yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_27__.CoreAlerts.showError(new _classes_errors_error__WEBPACK_IMPORTED_MODULE_25__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_24__.Translate.instant('core.course.changesofflinemaybelost'), {
          title: _singletons__WEBPACK_IMPORTED_MODULE_24__.Translate.instant('core.youreoffline')
        }));
      }
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this2);
      _this2.loadContent(false, true);
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent(_x) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh, sync = false, showErrors = false) {
      // Always show loading and stop playing, the package needs to be reloaded with the latest data.
      _this3.showLoading = true;
      _this3.playing = false;
      _this3.h5pActivity = yield _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.getH5PActivity(_this3.courseId, _this3.module.id, {
        siteId: _this3.siteId
      });
      _this3.dataRetrieved.emit(_this3.h5pActivity);
      _this3.description = _this3.h5pActivity.intro;
      _this3.displayOptions = _features_h5p_classes_helper__WEBPACK_IMPORTED_MODULE_6__.CoreH5PHelper.decodeDisplayOptions(_this3.h5pActivity.displayoptions);
      if (sync) {
        yield _this3.syncActivity(showErrors);
      }
      yield Promise.all([_this3.checkHasOffline(), _this3.fetchAccessInfo(), _this3.fetchDeployedFileData()]);
      yield _this3.loadContentState(); // Loading the state requires the access info.
      _this3.trackComponent = _this3.h5pActivity.enabletracking && _this3.accessInfo?.cansubmit ? _constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_H5PACTIVITY_TRACK_COMPONENT : '';
      _this3.canViewAllAttempts = !!_this3.h5pActivity.enabletracking && !!_this3.accessInfo?.canreviewattempts && _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.canGetUsersAttemptsInSite();
      if (_this3.h5pActivity.package && _this3.h5pActivity.package[0]) {
        // The online player should use the original file, not the trusted one.
        _this3.onlinePlayerUrl = _features_h5p_services_h5p__WEBPACK_IMPORTED_MODULE_7__.CoreH5P.h5pPlayer.calculateOnlinePlayerUrl(_this3.site.getURL(), _this3.h5pActivity.package[0].fileurl, _this3.displayOptions, _this3.trackComponent);
      }
      if (_this3.unsupportedPackageError()) {
        return;
      } else if (!_this3.siteCanDownload || _this3.state === _core_constants__WEBPACK_IMPORTED_MODULE_4__.DownloadStatus.DOWNLOADED || _this3.hasMissingDependencies) {
        // Cannot download the file or already downloaded, play the package directly.
        _this3.play();
      } else if ((_this3.state == _core_constants__WEBPACK_IMPORTED_MODULE_4__.DownloadStatus.DOWNLOADABLE_NOT_DOWNLOADED || _this3.state == _core_constants__WEBPACK_IMPORTED_MODULE_4__.DownloadStatus.OUTDATED) && _this3.isOnline() && _this3.deployedFile?.filesize && _services_filepool__WEBPACK_IMPORTED_MODULE_11__.CoreFilepool.shouldDownload(_this3.deployedFile.filesize)) {
        // Package is small, download and play it automatically. Don't block this function for this.
        _this3.downloadAndPlay();
      }
    }).apply(this, arguments);
  }
  /**
   * Fetch the access info and store it in the right variables.
   *
   * @returns Promise resolved when done.
   */
  checkHasOffline() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.h5pActivity) {
        return;
      }
      _this4.hasOffline = yield _features_xapi_services_offline__WEBPACK_IMPORTED_MODULE_8__.CoreXAPIOffline.contextHasData(_this4.h5pActivity.context, _this4.siteId);
    })();
  }
  /**
   * Fetch the access info and store it in the right variables.
   *
   * @returns Promise resolved when done.
   */
  fetchAccessInfo() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.h5pActivity) {
        return;
      }
      _this5.accessInfo = yield _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.getAccessInformation(_this5.h5pActivity.id, {
        cmId: _this5.module.id,
        siteId: _this5.siteId
      });
    })();
  }
  /**
   * Fetch the deployed file data if needed and store it in the right variables.
   *
   * @returns Promise resolved when done.
   */
  fetchDeployedFileData() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.siteCanDownload || !_this6.h5pActivity) {
        // Cannot download the file, no need to fetch the file data.
        return;
      }
      const deployedFile = yield _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.getDeployedFile(_this6.h5pActivity, {
        displayOptions: _this6.displayOptions,
        siteId: _this6.siteId
      });
      const [hasMissingDependencies, unsupportedPackage] = yield Promise.all([_services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.hasMissingDependencies(_this6.module.id, deployedFile), _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.getUnsupportedPackage(_this6.module.id, deployedFile)]);
      _this6.hasMissingDependencies = hasMissingDependencies;
      _this6.unsupportedPackageError.set(unsupportedPackage ? new _features_h5p_classes_errors_unsupported_package_error__WEBPACK_IMPORTED_MODULE_22__.CoreH5PUnsupportedPackageError(unsupportedPackage.reason) : undefined);
      if (_this6.hasMissingDependencies || _this6.unsupportedPackageError()) {
        return;
      }
      _this6.deployedFile = deployedFile;
      _this6.fileUrl = _services_file_helper__WEBPACK_IMPORTED_MODULE_17__.CoreFileHelper.getFileUrl(deployedFile);
      // Listen for changes in the state.
      const eventName = yield _services_filepool__WEBPACK_IMPORTED_MODULE_11__.CoreFilepool.getFileEventNameByUrl(_this6.site.getId(), _this6.fileUrl);
      if (!_this6.observer) {
        _this6.observer = _static_events__WEBPACK_IMPORTED_MODULE_14__.CoreEvents.on(eventName, () => {
          _this6.calculateFileState();
        });
      }
      yield _this6.calculateFileState();
    })();
  }
  /**
   * Load the content's state (if enabled and there's any).
   */
  loadContentState() {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.h5pActivity || !_this7.accessInfo || !_services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.isSaveStateEnabled(_this7.h5pActivity, _this7.accessInfo)) {
        _this7.saveStateEnabled = false;
        _this7.contentState = undefined;
        return;
      }
      _this7.saveStateEnabled = true;
      _this7.saveFreq = _this7.h5pActivity.savestatefreq;
      const contentState = yield _features_xapi_services_xapi__WEBPACK_IMPORTED_MODULE_9__.CoreXAPI.getState(_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_H5PACTIVITY_TRACK_COMPONENT, _this7.h5pActivity.context, _constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_H5PACTIVITY_STATE_ID, {
        appComponent: _constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_H5PACTIVITY_COMPONENT_LEGACY,
        appComponentId: _this7.h5pActivity.coursemodule,
        readingStrategy: 3 /* CoreSitesReadingStrategy.PREFER_NETWORK */
      });
      if (contentState === null) {
        _this7.contentState = undefined;
        return;
      }
      const contentStateObj = _static_text__WEBPACK_IMPORTED_MODULE_18__.CoreText.parseJSON(contentState, {
        h5p: '{}'
      });
      // The H5P state doesn't always use JSON, so an h5p property was added to jsonize it.
      _this7.contentState = contentStateObj.h5p ?? '{}';
    })();
  }
  /**
   * Calculate the state of the deployed file.
   *
   * @returns Promise resolved when done.
   */
  calculateFileState() {
    var _this8 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this8.fileUrl || !_this8.deployedFile) {
        return;
      }
      _this8.state = yield _services_filepool__WEBPACK_IMPORTED_MODULE_11__.CoreFilepool.getFileStateByUrl(_this8.site.getId(), _this8.fileUrl, _this8.deployedFile.timemodified);
      _this8.showFileState();
    })();
  }
  /**
   * @inheritdoc
   */
  invalidateContent() {
    return _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.invalidateActivityData(this.courseId);
  }
  /**
   * Displays some data based on the state of the main file.
   */
  showFileState() {
    var _this9 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this9.state === _core_constants__WEBPACK_IMPORTED_MODULE_4__.DownloadStatus.OUTDATED) {
        _this9.stateMessage = 'addon.mod_h5pactivity.filestateoutdated';
        _this9.needsDownload = true;
      } else if (_this9.state === _core_constants__WEBPACK_IMPORTED_MODULE_4__.DownloadStatus.DOWNLOADABLE_NOT_DOWNLOADED) {
        _this9.stateMessage = 'addon.mod_h5pactivity.filestatenotdownloaded';
        _this9.needsDownload = true;
      } else if (_this9.state === _core_constants__WEBPACK_IMPORTED_MODULE_4__.DownloadStatus.DOWNLOADING) {
        _this9.stateMessage = '';
        if (!_this9.downloading) {
          // It's being downloaded right now but the view isn't tracking it. "Restore" the download.
          yield _this9.downloadDeployedFile();
          _this9.play();
        }
      } else {
        _this9.stateMessage = '';
        _this9.needsDownload = false;
      }
    })();
  }
  /**
   * Download the file and play it.
   *
   * @param event Click event.
   */
  downloadAndPlayManually(event) {
    var _this0 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event?.preventDefault();
      event?.stopPropagation();
      if (!_this0.deployedFile) {
        return;
      }
      if (!_this0.isOnline()) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_27__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_24__.Translate.instant('core.networkerrormsg'));
        return;
      }
      try {
        // Confirm the download if needed.
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_27__.CoreAlerts.confirmDownloadSize({
          size: _this0.deployedFile.filesize || 0,
          total: true
        });
      } catch {
        return;
      }
      yield _this0.downloadAndPlay();
    })();
  }
  /**
   * Download the file and play it.
   */
  downloadAndPlay() {
    var _this1 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this1.downloadDeployedFile();
        if (!_this1.isDestroyed) {
          _this1.play();
        }
      } catch (error) {
        if (_services_error_helper__WEBPACK_IMPORTED_MODULE_26__.CoreErrorHelper.isCanceledError(error) || _this1.isDestroyed) {
          // User cancelled or view destroyed, stop.
          return;
        }
        if (_services_error_helper__WEBPACK_IMPORTED_MODULE_26__.CoreErrorHelper.isNetworkError(error)) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_27__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_24__.Translate.instant('core.errordownloading')
          });
          return;
        }
        // Cannot download the file, use online player.
        _this1.hasMissingDependencies = error instanceof _features_h5p_classes_errors_missing_dependencies_error__WEBPACK_IMPORTED_MODULE_21__.CoreH5PMissingDependenciesError;
        _this1.unsupportedPackageError.set(error instanceof _features_h5p_classes_errors_unsupported_package_error__WEBPACK_IMPORTED_MODULE_22__.CoreH5PUnsupportedPackageError ? error : undefined);
        _this1.fileUrl = undefined;
        if (_this1.unsupportedPackageError()) {
          return;
        }
        _this1.play();
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_23__.CoreToasts.show({
          message: _singletons__WEBPACK_IMPORTED_MODULE_24__.Translate.instant('core.course.activityrequiresconnection'),
          duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_23__.ToastDuration.LONG
        });
      }
    })();
  }
  /**
   * Download athe H5P deployed file or restores an ongoing download.
   *
   * @returns Promise resolved when done.
   */
  downloadDeployedFile() {
    var _this10 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this10.fileUrl || !_this10.deployedFile) {
        return;
      }
      const deployedFile = _this10.deployedFile;
      _this10.downloading = true;
      _this10.progressMessage = 'core.downloading';
      // Delete offline states when downloading the package because it means the package has changed or user deleted it.
      _this10.deleteOfflineStates();
      try {
        yield _services_filepool__WEBPACK_IMPORTED_MODULE_11__.CoreFilepool.downloadUrl(_this10.site.getId(), _this10.fileUrl, false, _this10.component, _this10.componentId, deployedFile.timemodified, data => {
          if (!data) {
            return;
          }
          _this10.percentage = undefined;
          _this10.showPercentage = false;
          if (data.message) {
            // Show a message.
            _this10.progressMessage = data.message;
          } else if (data.loaded !== undefined) {
            // Downloading or unzipping.
            const totalSize = _this10.progressMessage === 'core.downloading' ? deployedFile.filesize : data.total;
            if (totalSize !== undefined) {
              const percentageNumber = Number(data.loaded / totalSize) * 100;
              _this10.percentage = percentageNumber.toFixed(1);
              _this10.showPercentage = percentageNumber >= 0 && percentageNumber <= 100;
            }
          }
        });
      } finally {
        _this10.progressMessage = undefined;
        _this10.percentage = undefined;
        _this10.showPercentage = false;
        _this10.downloading = false;
      }
    })();
  }
  /**
   * Play the package.
   */
  play() {
    var _this11 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this11.h5pActivity) {
        return;
      }
      if (!_this11.fileUrl && !_this11.isOnline()) {
        _this11.triedToPlay = true;
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_27__.CoreAlerts.showError(new _classes_errors_error__WEBPACK_IMPORTED_MODULE_25__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_24__.Translate.instant('core.connectandtryagain'), {
          title: _singletons__WEBPACK_IMPORTED_MODULE_24__.Translate.instant('core.course.activitynotavailableoffline')
        }));
        return;
      }
      _this11.playing = true;
      // Mark the activity as viewed.
      yield _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.logView(_this11.h5pActivity.id, _this11.siteId);
      _this11.checkCompletion();
      _this11.analyticsLogEvent('mod_h5pactivity_view_h5pactivity');
      if (!_this11.fileUrl && _this11.trackComponent) {
        // User is playing the package in online, invalidate attempts to fetch latest data.
        _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.invalidateUserAttempts(_this11.h5pActivity.id, _services_sites__WEBPACK_IMPORTED_MODULE_13__.CoreSites.getCurrentSiteUserId());
      }
    })();
  }
  /**
   * Go to view user attempts.
   */
  viewMyAttempts() {
    var _this12 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this12.isOpeningPage = true;
      const userId = _services_sites__WEBPACK_IMPORTED_MODULE_13__.CoreSites.getCurrentSiteUserId();
      try {
        if (!_this12.fileUrl && _this12.trackComponent && _this12.h5pActivity) {
          // User is playing the package in online, invalidate attempts to fetch latest data.
          yield _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.invalidateUserAttempts(_this12.h5pActivity.id, _services_sites__WEBPACK_IMPORTED_MODULE_13__.CoreSites.getCurrentSiteUserId());
        }
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_H5PACTIVITY_PAGE_NAME}/${_this12.courseId}/${_this12.module.id}/userattempts/${userId}`);
      } finally {
        _this12.isOpeningPage = false;
      }
    })();
  }
  /**
   * Go to view all user attempts.
   */
  viewAllAttempts() {
    var _this13 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this13.isOpeningPage = true;
      try {
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_12__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_H5PACTIVITY_PAGE_NAME}/${_this13.courseId}/${_this13.module.id}/users`);
      } finally {
        _this13.isOpeningPage = false;
      }
    })();
  }
  /**
   * Treat an iframe message event.
   *
   * @param event Event.
   * @returns Promise resolved when done.
   */
  onIframeMessage(event) {
    var _this14 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = event.data;
      if (!data || !_this14.h5pActivity) {
        return;
      }
      if (_features_xapi_services_xapi__WEBPACK_IMPORTED_MODULE_9__.CoreXAPI.canPostStatementsInSite(_this14.site) && _this14.isCurrentXAPIPostStatement(data)) {
        _this14.postStatements(data);
      } else if (_this14.saveStateEnabled && _this14.isCurrentXAPIState(data, 'xapi_post_state') && _this14.isXAPIPostState(data)) {
        _this14.postState(data);
      } else if (_this14.saveStateEnabled && _this14.isCurrentXAPIState(data, 'xapi_delete_state')) {
        _this14.deleteState(data);
      }
    })();
  }
  /**
   * Check if an event is an H5P event meant for this app.
   *
   * @param data Event data.
   * @returns Whether it's an H5P event meant for this app.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isH5PEventForApp(data) {
    return data.environment === 'moodleapp' && data.context === 'h5p';
  }
  /**
   * Check if an activity ID (an IRI) belongs to the current activity.
   *
   * @param activityId Activity ID (IRI).
   * @returns Whether it belongs to the current activity.
   */
  activityIdIsCurrentActivity(activityId) {
    if (!activityId || !this.h5pActivity) {
      return false;
    }
    if (!this.site.containsUrl(activityId)) {
      // The event belongs to another site, weird scenario. Maybe some JS running in background.
      return false;
    }
    const match = activityId.match(/xapi\/activity\/(\d+)/);
    return !!match && Number(match[1]) === this.h5pActivity.context;
  }
  /**
   * Check if an event is an XAPI post statement of the current activity.
   *
   * @param data Event data.
   * @returns Whether it's an XAPI post statement of the current activity.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isCurrentXAPIPostStatement(data) {
    if (!this.h5pActivity) {
      return false;
    }
    if (!this.isH5PEventForApp(data) || data.action !== 'xapi_post_statement' || !data.statements) {
      return false;
    }
    // Check the event belongs to this activity.
    return this.activityIdIsCurrentActivity(data.statements[0] && data.statements[0].object && data.statements[0].object.id);
  }
  /**
   * Post statements.
   *
   * @param data Event data.
   */
  postStatements(data) {
    var _this15 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this15.h5pActivity) {
        return;
      }
      try {
        const options = {
          offline: _this15.hasOffline,
          courseId: _this15.courseId,
          extra: _this15.h5pActivity.name,
          siteId: _this15.site.getId()
        };
        const sent = yield _features_xapi_services_xapi__WEBPACK_IMPORTED_MODULE_9__.CoreXAPI.postStatements(_this15.h5pActivity.context, data.component, JSON.stringify(data.statements), options);
        _this15.hasOffline = !sent;
        _this15.deleteOfflineStates(); // Posting statements means attempt has finished, delete any offline state.
        if (sent) {
          try {
            // Invalidate attempts.
            yield _services_h5pactivity__WEBPACK_IMPORTED_MODULE_15__.AddonModH5PActivity.invalidateUserAttempts(_this15.h5pActivity.id, undefined, _this15.siteId);
          } catch {
            // Ignore errors.
          }
          // Check if the H5P has ended. Final statements don't include a subContentId.
          const hasEnded = data.statements.some(statement => !statement.object.id.includes('subContentId='));
          if (hasEnded) {
            _this15.onActivityFinish.emit(hasEnded);
            _this15.checkCompletion();
          }
        }
      } catch (error) {
        _this15.logger.error('Error posting statements for activity: ', error);
      }
    })();
  }
  /**
   * Check if an event is an XAPI state event of the current activity.
   *
   * @param data Event data.
   * @param action Action to check.
   * @returns Whether it's an XAPI state event of the current activity.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isCurrentXAPIState(data, action) {
    if (!this.h5pActivity) {
      return false;
    }
    if (!this.isH5PEventForApp(data) || data.action !== action) {
      return false;
    }
    // Check the event belongs to this activity.
    return this.activityIdIsCurrentActivity(data.activityId);
  }
  /**
   * Check if an xAPI state event data is a post state event.
   *
   * @param data Event data.
   * @returns Whether it's an XAPI post state.
   */
  isXAPIPostState(data) {
    return 'stateData' in data;
  }
  /**
   * Post state.
   *
   * @param data Event data.
   */
  postState(data) {
    var _this16 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const options = {
          offline: _this16.hasOffline,
          courseId: _this16.courseId,
          extra: _this16.h5pActivity?.name,
          siteId: _this16.site.getId()
        };
        const sent = yield _features_xapi_services_xapi__WEBPACK_IMPORTED_MODULE_9__.CoreXAPI.postState(data.component, data.activityId, data.agent, data.stateId, data.stateData, options);
        _this16.hasOffline = !sent;
      } catch (error) {
        _this16.logger.error('Error posting state for activity: ', error);
      }
    })();
  }
  /**
   * Delete state.
   *
   * @param data Event data.
   */
  deleteState(data) {
    var _this17 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _features_xapi_services_xapi__WEBPACK_IMPORTED_MODULE_9__.CoreXAPI.deleteState(data.component, data.activityId, data.agent, data.stateId, {
          siteId: _this17.site.getId()
        });
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_27__.CoreAlerts.showError(error, {
          default: 'Error sending tracking data.'
        });
      }
    })();
  }
  /**
   * Delete offline states for current activity.
   */
  deleteOfflineStates() {
    var _this18 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this18.h5pActivity) {
        return;
      }
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_19__.CorePromiseUtils.ignoreErrors(_features_xapi_services_offline__WEBPACK_IMPORTED_MODULE_8__.CoreXAPIOffline.deleteStates(_constants__WEBPACK_IMPORTED_MODULE_20__.ADDON_MOD_H5PACTIVITY_TRACK_COMPONENT, {
        itemId: _this18.h5pActivity.context
      }));
    })();
  }
  /**
   * @inheritdoc
   */
  sync() {
    var _this19 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this19.h5pActivity) {
        return {
          updated: false,
          warnings: []
        };
      }
      return _services_h5pactivity_sync__WEBPACK_IMPORTED_MODULE_16__.AddonModH5PActivitySync.syncActivity(_this19.h5pActivity.context, _this19.site.getId());
    })();
  }
  /**
   * @inheritdoc
   */
  autoSyncEventReceived() {
    this.checkHasOffline();
  }
  /**
   * Component destroyed.
   */
  ngOnDestroy() {
    super.ngOnDestroy();
    this.observer?.off();
    // Wait a bit to make sure all messages have been received.
    setTimeout(() => {
      window.removeEventListener('message', this.messageListenerFunction);
    }, 2000);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModH5PActivityIndexComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModH5PActivityIndexComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonModH5PActivityIndexComponent,
    selectors: [["addon-mod-h5pactivity-index"]],
    outputs: {
      onActivityFinish: "onActivityFinish"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    decls: 14,
    vars: 17,
    consts: [["slot", "end"], ["iconAction", "fas-chart-bar", 3, "priority", "content"], ["iconAction", "fas-circle-info", 3, "priority", "content"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId", "hasDataToSync"], ["icon", "fas-globe"], ["collapsible-footer", "", "slot", "fixed"], ["expand", "block", "core-link", "", 1, "ion-text-wrap", "ion-margin", 3, "href", "showBrowserWarning"], [3, "hidden", "courseId", "currentModuleId"], ["iconAction", "fas-chart-bar", 3, "action", "priority", "content"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], [1, "core-h5p-unsupported-error-title"], [1, "core-h5p-unsupported-error-message"], ["type", "warning", 3, "message"], ["type", "info", 3, "message"], [3, "fileUrl", "displayOptions", "onlinePlayerUrl", "trackComponent", "contextId", "enableInAppFullscreen", "saveFreq", "state", "component", "componentId", "fileTimemodified"], [1, "ion-text-wrap"], ["expand", "block", 1, "ion-text-wrap", "ion-margin"], [1, "ion-text-center"], ["expand", "block", 1, "ion-text-wrap", "ion-margin", 3, "click"], [1, "item-heading"], [3, "progress", "a11yText"], ["name", "fas-up-right-from-square", "slot", "end", "aria-hidden", "true"]],
    template: function AddonModH5PActivityIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "core-navbar-buttons", 0)(1, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](2, AddonModH5PActivityIndexComponent_Conditional_2_Template, 2, 4, "core-context-menu-item", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](3, AddonModH5PActivityIndexComponent_Conditional_3_Template, 2, 4, "core-context-menu-item", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](4, AddonModH5PActivityIndexComponent_Conditional_4_Template, 2, 4, "core-context-menu-item", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](5, AddonModH5PActivityIndexComponent_Conditional_5_Template, 3, 3, "ion-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "core-loading", 4)(7, "core-course-module-info", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("completionChanged", function AddonModH5PActivityIndexComponent_Template_core_course_module_info_completionChanged_7_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx.onCompletionChange());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdeclareLet"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](9, AddonModH5PActivityIndexComponent_Conditional_9_Template, 4, 2, "core-empty-box", 6)(10, AddonModH5PActivityIndexComponent_Conditional_10_Template, 4, 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](12, AddonModH5PActivityIndexComponent_Conditional_12_Template, 4, 5, "ion-button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](13, "core-course-module-navigation", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.h5pActivity && ctx.h5pActivity.enabletracking && ctx.accessInfo && !ctx.accessInfo.canreviewattempts ? 2 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.canViewAllAttempts ? 3 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.courseContentsPage ? 4 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](!ctx.courseContentsPage ? 5 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("module", ctx.module)("description", ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId)("hasDataToSync", ctx.hasOffline);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        const error_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵstoreLet"](ctx.unsupportedPackageError());
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](error_r9 ? 9 : 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.unsupportedPackageError() ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("hidden", ctx.showLoading)("courseId", ctx.courseId)("currentModuleId", ctx.module.id);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_30__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_32__.IonSpinner, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_33__.CoreAlertCardComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_34__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_35__.CoreContextMenuItemComponent, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_36__.CoreEmptyBoxComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_37__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_38__.CoreNavBarButtonsComponent, _core_components_progress_bar_progress_bar__WEBPACK_IMPORTED_MODULE_39__.CoreProgressBarComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_40__.CoreFaIconDirective, _core_directives_link__WEBPACK_IMPORTED_MODULE_41__.CoreLinkDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_42__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_43__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_29__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_28__.CoreCourseModuleNavigationComponent, _features_h5p_components_h5p_iframe_h5p_iframe__WEBPACK_IMPORTED_MODULE_31__.CoreH5PIframeComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_44__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   core-empty-box[_ngcontent-%COMP%] {\n  padding-bottom: calc(var(--root-safe-area-bottom) + 104px);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2g1cGFjdGl2aXR5L2NvbXBvbmVudHMvaW5kZXgvaW5kZXguc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUVJLDBEQUFBO0FBRFIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgY29yZS1lbXB0eS1ib3gge1xuICAgICAgICAvLyBBZGQgcGFkZGluZyBib3R0b20gdG8gYWxpZ24gaXQgbW9yZSB0byB0aGUgdmVydGljYWwgY2VudGVyLlxuICAgICAgICBwYWRkaW5nLWJvdHRvbTogY2FsYyh2YXIoLS1yb290LXNhZmUtYXJlYS1ib3R0b20pICsgMTA0cHgpO1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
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
//# sourceMappingURL=default-src_addons_mod_h5pactivity_components_index_index_ts.js.map