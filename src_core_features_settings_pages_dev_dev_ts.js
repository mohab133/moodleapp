"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_settings_pages_dev_dev_ts"],{

/***/ 95350
/*!*****************************************************!*\
  !*** ./src/core/features/settings/pages/dev/dev.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSettingsDevPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _features_login_constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/login/constants */ 84129);
/* harmony import */ var _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/settings/services/settings-helper */ 87455);
/* harmony import */ var _features_usertours_services_user_tours__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/usertours/services/user-tours */ 69751);
/* harmony import */ var _services_cache_manager__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/cache-manager */ 22513);
/* harmony import */ var _services_config__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/config */ 98755);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_file__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/file */ 45507);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _features_settings_constants__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @features/settings/constants */ 50395);
/* harmony import */ var _services_age_check__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @services/age-check */ 72367);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _pipes_duration__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../pipes/duration */ 49780);
/* harmony import */ var _pipes_time_ago__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../pipes/time-ago */ 93453);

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






























const _forTrack0 = ($index, $item) => $item.page;
function CoreSettingsDevPage_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-buttons", 2)(1, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("click", function CoreSettingsDevPage_Conditional_9_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.copyInfo());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](3, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](2, 1, "core.settings.copyinfo"));
  }
}
function CoreSettingsDevPage_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-toggle", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsDevPage_Conditional_22_Template_ion_toggle_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayBindingSet"](ctx_r1.enableStagingSites, $event) || (ctx_r1.enableStagingSites = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("ionChange", function CoreSettingsDevPage_Conditional_22_Template_ion_toggle_ionChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.setEnabledStagingSites($event.detail.checked));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3, "Enable staging sites ");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](4, "ion-badge");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.enableStagingSites);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](ctx_r1.stagingSitesCount);
  }
}
function CoreSettingsDevPage_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-select", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsDevPage_Conditional_27_Template_ion_select_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayBindingSet"](ctx_r1.forcedConnectionMode, $event) || (ctx_r1.forcedConnectionMode = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("ionChange", function CoreSettingsDevPage_Conditional_27_Template_ion_select_ionChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.forcedConnectionModeChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](2, "div", 16)(3, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](4, "Network connection");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](5, "ion-select-option", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](6, "Device default");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](7, "ion-select-option", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](8, "Offline");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](9, "ion-select-option", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](10, "Cellular");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](11, "ion-select-option", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](12, "WiFi");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.forcedConnectionMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("value", ctx_r1.connectionTypes.OFFLINE);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("value", ctx_r1.connectionTypes.CELL);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("value", ctx_r1.connectionTypes.WIFI);
  }
}
function CoreSettingsDevPage_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-toggle", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsDevPage_Conditional_28_Template_ion_toggle_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayBindingSet"](ctx_r1.remoteStyles, $event) || (ctx_r1.remoteStyles = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("ionChange", function CoreSettingsDevPage_Conditional_28_Template_ion_toggle_ionChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.remoteStylesChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3, "Enable remote styles ");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](4, "ion-badge");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](6, "ion-item", 4)(7, "ion-toggle", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsDevPage_Conditional_28_Template_ion_toggle_ngModelChange_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayBindingSet"](ctx_r1.pluginStyles, $event) || (ctx_r1.pluginStyles = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("ionChange", function CoreSettingsDevPage_Conditional_28_Template_ion_toggle_ionChange_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.pluginStylesChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](8, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](9, "Enable site plugin styles ");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](10, "ion-badge");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.remoteStyles);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](ctx_r1.remoteStylesCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.pluginStyles);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](ctx_r1.pluginStylesCount);
  }
}
function CoreSettingsDevPage_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-label")(2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3, "Reset user tours");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](4, "ion-button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("click", function CoreSettingsDevPage_Conditional_29_Template_ion_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.resetUserTours());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](5, "ion-icon", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
  }
}
function CoreSettingsDevPage_For_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("click", function CoreSettingsDevPage_For_49_Template_ion_item_click_0_listener() {
      const item_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openExtraItem(item_r8));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](1, "ion-label")(2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const item_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵinterpolate1"]("ion-text-wrap ", item_r8.class ?? ""));
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](item_r8.title);
  }
}
function CoreSettingsDevPage_Conditional_55_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](1, 1, "core.yes"), " ");
  }
}
function CoreSettingsDevPage_Conditional_56_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](1, 1, "core.no"), " ");
  }
}
function CoreSettingsDevPage_Conditional_57_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](1, 1, "core.yes"), " ");
  }
}
function CoreSettingsDevPage_Conditional_57_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](1, 1, "core.no"), " ");
  }
}
function CoreSettingsDevPage_Conditional_57_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-label")(2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3, "Region has age regulated");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](5, CoreSettingsDevPage_Conditional_57_Conditional_5_Template, 2, 3)(6, CoreSettingsDevPage_Conditional_57_Conditional_6_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.ageCheckRegulated() ? 5 : 6);
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](1, 1, "core.yes"), " ");
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](1, 1, "core.no"), " ");
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_7_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](1, 1, "core.yes"), " ");
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](1, 1, "core.no"), " ");
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-label")(2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3, "Is manager");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](5, CoreSettingsDevPage_Conditional_58_Conditional_7_Conditional_5_Template, 2, 3)(6, CoreSettingsDevPage_Conditional_58_Conditional_7_Conditional_6_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.isManager ? 5 : 6);
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](ctx_r1.privateToken);
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](1, "---");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](ctx_r1.filesAccessKey);
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](1, "---");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_26_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-label")(2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3, "Minimum time between auto-login requests");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](6, "coreDuration");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](6, 1, ctx_r1.autoLoginTimeBetweenRequests));
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_26_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](2, "coreTimeAgo");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](3, "ion-note", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](4, "This value will reset when the app is restarted.");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](2, 1, ctx_r1.lastAutoLoginTime));
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_26_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](1, "---");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](0, CoreSettingsDevPage_Conditional_58_Conditional_26_Conditional_0_Template, 7, 3, "ion-item", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](1, "ion-item", 4)(2, "ion-label")(3, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](4, "Last auto login in this device");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](5, CoreSettingsDevPage_Conditional_58_Conditional_26_Conditional_5_Template, 5, 3)(6, CoreSettingsDevPage_Conditional_58_Conditional_26_Conditional_6_Template, 2, 0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.autoLoginTimeBetweenRequests ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.lastAutoLoginTime && ctx_r1.lastAutoLoginTime > 0 ? 5 : 6);
  }
}
function CoreSettingsDevPage_Conditional_58_For_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-label")(2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const feature_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](feature_r9);
  }
}
function CoreSettingsDevPage_Conditional_58_ForEmpty_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item")(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](2, "There are no features disabled.");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item")(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](2, "There are no overrides.");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_39_For_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-row")(1, "ion-col");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](3, "ion-col", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const override_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](override_r10.method);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](override_r10.count);
  }
}
function CoreSettingsDevPage_Conditional_58_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-grid", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeaterCreate"](1, CoreSettingsDevPage_Conditional_58_Conditional_39_For_2_Template, 5, 2, "ion-row", null, _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeaterTrackByIndex"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](3, "ion-row")(4, "ion-col")(5, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](6, "Total");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](7, "ion-col", 25)(8, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeater"](ctx_r1.wsOverrides());
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](ctx_r1.totalOverrides());
  }
}
function CoreSettingsDevPage_Conditional_58_For_45_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-label")(2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const plugin_r11 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate2"]("", plugin_r11.addon, " (", plugin_r11.component, ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](plugin_r11.version);
  }
}
function CoreSettingsDevPage_Conditional_58_ForEmpty_46_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item")(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](2, "There are no site plugins installed");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
  }
}
function CoreSettingsDevPage_Conditional_58_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-item", 4)(1, "ion-label")(2, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](3, "Is admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](5, CoreSettingsDevPage_Conditional_58_Conditional_5_Template, 2, 3)(6, CoreSettingsDevPage_Conditional_58_Conditional_6_Template, 2, 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](7, CoreSettingsDevPage_Conditional_58_Conditional_7_Template, 7, 1, "ion-item", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](8, "ion-item", 4)(9, "ion-label")(10, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](11, "WebService token");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](12, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](14, "ion-item", 4)(15, "ion-label")(16, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](17, "Private token");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](18, CoreSettingsDevPage_Conditional_58_Conditional_18_Template, 2, 1, "p")(19, CoreSettingsDevPage_Conditional_58_Conditional_19_Template, 2, 0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](20, "ion-item", 4)(21, "ion-label")(22, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](23, "Files access key");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](24, CoreSettingsDevPage_Conditional_58_Conditional_24_Template, 2, 1, "p")(25, CoreSettingsDevPage_Conditional_58_Conditional_25_Template, 2, 0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](26, CoreSettingsDevPage_Conditional_58_Conditional_26_Template, 7, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](27, "ion-item-divider")(28, "ion-label")(29, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](30, "Disabled features");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeaterCreate"](31, CoreSettingsDevPage_Conditional_58_For_32_Template, 4, 1, "ion-item", 4, _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeaterTrackByIdentity"], false, CoreSettingsDevPage_Conditional_58_ForEmpty_33_Template, 3, 0, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](34, "ion-item-divider")(35, "ion-label")(36, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](37, "WebService overrides");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](38, CoreSettingsDevPage_Conditional_58_Conditional_38_Template, 3, 0, "ion-item")(39, CoreSettingsDevPage_Conditional_58_Conditional_39_Template, 10, 1, "ion-grid", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](40, "ion-item-divider")(41, "ion-label")(42, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](43, "Site plugins");
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeaterCreate"](44, CoreSettingsDevPage_Conditional_58_For_45_Template, 6, 3, "ion-item", 4, _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeaterTrackByIdentity"], false, CoreSettingsDevPage_Conditional_58_ForEmpty_46_Template, 3, 0, "ion-item");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.isAdmin ? 5 : 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.isManager !== undefined ? 7 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](ctx_r1.token);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.privateToken ? 18 : 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.filesAccessKey ? 24 : 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.privateToken ? 26 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeater"](ctx_r1.disabledFeatures);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx_r1.wsOverrides().length === 0 ? 38 : 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeater"](ctx_r1.sitePlugins);
  }
}
/**
 * Page that displays the developer options.
 */
class CoreSettingsDevPage {
  constructor() {
    this.rtl = false;
    this.forceSafeAreaMargins = false;
    this.direction = 'ltr';
    this.alwaysShowLoginForm = false;
    this.remoteStyles = true;
    this.remoteStylesCount = 0;
    this.pluginStyles = true;
    this.pluginStylesCount = 0;
    this.sitePlugins = [];
    this.userToursEnabled = true;
    this.stagingSitesCount = 0;
    this.isAdmin = false;
    this.disabledFeatures = [];
    this.showNetworkOverride = _core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConstants.isDevOrTestingBuild();
    this.connectionTypes = _services_network__WEBPACK_IMPORTED_MODULE_12__.CoreNetworkConnectionType;
    this.forcedConnectionMode = 'default';
    this.extraPageItems = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)([], ...(ngDevMode ? [{
      debugName: "extraPageItems"
    }] : []));
    this.wsOverrides = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)([], ...(ngDevMode ? [{
      debugName: "wsOverrides"
    }] : []));
    this.totalOverrides = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => this.wsOverrides().reduce((sum, override) => sum + override.count, 0), ...(ngDevMode ? [{
      debugName: "totalOverrides"
    }] : []));
    this.ageCheckEnabled = _services_age_check__WEBPACK_IMPORTED_MODULE_22__.CoreAgeCheck.isEnabled();
    this.ageCheckRegulated = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "ageCheckRegulated"
    }] : []));
  }
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.rtl = _services_platform__WEBPACK_IMPORTED_MODULE_13__.CorePlatform.isRTL;
      _this.RTLChanged();
      _this.forceSafeAreaMargins = document.documentElement.classList.contains('force-safe-area-margins');
      _this.safeAreaChanged();
      _this.forcedConnectionMode = _services_network__WEBPACK_IMPORTED_MODULE_12__.CoreNetwork.getForceConnectionMode() ?? 'default';
      const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_14__.CoreSites.getCurrentSite();
      _this.siteId = currentSite?.getId();
      _this.stagingSitesCount = _core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConstants.CONFIG.sites.filter(site => site.staging).length;
      _this.extraPageItems.set(_features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.getDevExtraPageItems());
      if (_this.stagingSitesCount) {
        _this.enableStagingSites = yield _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.hasEnabledStagingSites();
        _this.previousEnableStagingSites = _this.enableStagingSites;
      }
      _this.alwaysShowLoginForm = Boolean(yield _services_config__WEBPACK_IMPORTED_MODULE_8__.CoreConfig.get(_features_login_constants__WEBPACK_IMPORTED_MODULE_4__.ALWAYS_SHOW_LOGIN_FORM, 0));
      void _this.loadAgeCheck();
      if (!currentSite) {
        return;
      }
      _this.remoteStyles = false;
      _this.remoteStylesCount = 0;
      _this.pluginStyles = false;
      _this.pluginStylesCount = 0;
      _this.userToursEnabled = !_features_usertours_services_user_tours__WEBPACK_IMPORTED_MODULE_6__.CoreUserTours.isDisabled();
      const privateToken = currentSite.getPrivateToken();
      const filesAccessKey = currentSite.getFilesAccessKey();
      _this.token = `...${currentSite.getToken().slice(-3)}`;
      _this.privateToken = privateToken && `...${privateToken.slice(-3)}`;
      _this.filesAccessKey = filesAccessKey && `...${filesAccessKey.slice(-3)}`;
      _this.autoLoginTimeBetweenRequests = yield currentSite.getAutoLoginMinTimeBetweenRequests();
      _this.lastAutoLoginTime = currentSite.getLastAutoLoginTime();
      _this.isAdmin = currentSite.isAdmin();
      // Check isManager only if LMS version is >= 5.2 because the function works properly since that version.
      if (currentSite.isVersionGreaterEqualThan('5.2')) {
        _this.isManager = currentSite.isManager();
      }
      document.head.querySelectorAll('style').forEach(style => {
        if (_this.siteId && style.id.endsWith(_this.siteId)) {
          if (style.innerHTML.length > 0) {
            _this.remoteStylesCount++;
          }
          _this.remoteStyles = _this.remoteStyles || style.getAttribute('media') !== 'disabled';
        }
        if (style.id.startsWith('siteplugin-')) {
          if (style.innerHTML.length > 0) {
            _this.pluginStylesCount++;
          }
          _this.pluginStyles = _this.pluginStyles || style.getAttribute('media') !== 'disabled';
        }
      });
      _this.sitePlugins = _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_20__.CoreSitePlugins.getCurrentSitePluginList().map(plugin => ({
        addon: plugin.addon,
        component: plugin.component,
        version: plugin.version
      }));
      _this.disabledFeatures = currentSite.getDisabledFeatures().split(',').filter(feature => feature.trim().length > 0) ?? [];
      const overrides = currentSite.getApplicableWSOverrides();
      _this.wsOverrides.set(Object.keys(overrides).map(method => ({
        method,
        count: overrides[method].length
      })));
    })();
  }
  /**
   * Load the age check result if the age check feature is enabled.
   */
  loadAgeCheck() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.ageCheckEnabled) {
        const ageCheck = yield _services_age_check__WEBPACK_IMPORTED_MODULE_22__.CoreAgeCheck.getResult();
        _this2.ageCheckRegulated.set(ageCheck?.regulated ?? false);
      }
    })();
  }
  /**
   * Called when the rtl is enabled or disabled.
   */
  RTLChanged() {
    this.direction = this.rtl ? 'rtl' : 'ltr';
    document.dir = this.direction;
  }
  /**
   * Called when safe area margins is enabled or disabled.
   */
  safeAreaChanged() {
    document.documentElement.classList.toggle('force-safe-area-margins', this.forceSafeAreaMargins);
  }
  /**
   * Called when always show login form is enabled or disabled.
   */
  alwaysShowLoginFormChanged() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const value = Number(_this3.alwaysShowLoginForm);
      yield _services_config__WEBPACK_IMPORTED_MODULE_8__.CoreConfig.set(_features_login_constants__WEBPACK_IMPORTED_MODULE_4__.ALWAYS_SHOW_LOGIN_FORM, value);
      _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.trigger(_features_login_constants__WEBPACK_IMPORTED_MODULE_4__.ALWAYS_SHOW_LOGIN_FORM_CHANGED, {
        value
      });
    })();
  }
  /**
   * Called when remote styles is enabled or disabled.
   */
  remoteStylesChanged() {
    document.head.querySelectorAll('style').forEach(style => {
      if (this.siteId && style.id.endsWith(this.siteId)) {
        if (this.remoteStyles) {
          style.removeAttribute('media');
        } else {
          style.setAttribute('media', 'disabled');
        }
      }
    });
  }
  /**
   * Called when remote styles is enabled or disabled.
   */
  pluginStylesChanged() {
    document.head.querySelectorAll('style').forEach(style => {
      if (style.id.startsWith('siteplugin-')) {
        if (this.pluginStyles) {
          style.removeAttribute('media');
        } else {
          style.setAttribute('media', 'disabled');
        }
      }
    });
  }
  /**
   * Open error log.
   */
  openErrorLog() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_11__.CoreNavigator.navigate(_features_settings_constants__WEBPACK_IMPORTED_MODULE_21__.CORE_SETTINGS_ERROR_LOG_PAGE_NAME);
  }
  /**
   * Copies site info.
   */
  copyInfo() {
    _static_text__WEBPACK_IMPORTED_MODULE_16__.CoreText.copyToClipboard(JSON.stringify({
      disabledFeatures: this.disabledFeatures,
      sitePlugins: this.sitePlugins,
      autoLoginTimeBetweenRequests: this.autoLoginTimeBetweenRequests,
      lastAutoLoginTime: this.lastAutoLoginTime
    }));
  }
  /**
   * Reset all user tours.
   */
  resetUserTours() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _features_usertours_services_user_tours__WEBPACK_IMPORTED_MODULE_6__.CoreUserTours.resetTours();
      yield _services_config__WEBPACK_IMPORTED_MODULE_8__.CoreConfig.delete(_features_login_constants__WEBPACK_IMPORTED_MODULE_4__.FAQ_QRCODE_INFO_DONE);
      _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_15__.CoreToasts.show({
        message: 'User tours have been reset'
      });
    })();
  }
  /**
   * Force or reset the network connection mode.
   */
  forcedConnectionModeChanged() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const mode = _this4.forcedConnectionMode === 'default' ? undefined : _this4.forcedConnectionMode;
      yield _services_network__WEBPACK_IMPORTED_MODULE_12__.CoreNetwork.setForcedConnectionModeSetting(mode);
      _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_15__.CoreToasts.show({
        message: mode ? `Network connection forced to ${mode}` : 'Network connection reset to device default'
      });
    })();
  }
  /**
   * Invalidate app caches.
   */
  invalidateCaches() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const success = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_18__.CoreLoadings.showOperationModals('Invalidating caches', false, /*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
        yield _services_cache_manager__WEBPACK_IMPORTED_MODULE_7__.CoreCacheManager.invalidate();
        return true;
      }));
      if (!success) {
        return;
      }
      yield _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_15__.CoreToasts.show({
        message: 'Caches invalidated',
        duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_15__.ToastDuration.LONG
      });
    })();
  }
  /**
   * Delete all data from the app.
   */
  clearFileStorage() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const sites = yield _services_sites__WEBPACK_IMPORTED_MODULE_14__.CoreSites.getSitesIds();
      yield _services_file__WEBPACK_IMPORTED_MODULE_10__.CoreFile.clearDeletedSitesFolder(sites);
      yield _services_file__WEBPACK_IMPORTED_MODULE_10__.CoreFile.clearTmpFolder();
      _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_15__.CoreToasts.show({
        message: 'File storage cleared'
      });
    })();
  }
  setEnabledStagingSites(enabled) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this5.enableStagingSites === _this5.previousEnableStagingSites) {
        return;
      }
      try {
        yield _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.setEnabledStagingSites(enabled);
        _this5.previousEnableStagingSites = enabled;
      } catch (error) {
        _this5.enableStagingSites = !enabled;
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_17__.CoreAlerts.showError(error);
      }
    })();
  }
  /**
   * Open an extra item's page.
   *
   * @param item Item to open.
   */
  openExtraItem(item) {
    _services_navigator__WEBPACK_IMPORTED_MODULE_11__.CoreNavigator.navigate(item.page, {
      params: item.pageParams
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSettingsDevPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSettingsDevPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵdefineComponent"]({
    type: CoreSettingsDevPage,
    selectors: [["page-core-app-settings-dev"]],
    decls: 59,
    vars: 19,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], [1, "list-item-limited-width"], [1, "ion-text-wrap"], [3, "ngModelChange", "ionChange", "ngModel"], [1, "item-heading"], ["aria-label", "Invalidate caches", "fill", "clear", "slot", "end", 3, "click"], ["slot", "icon-only", "aria-hidden", "true", "name", "fas-rotate-right"], ["aria-label", "Clear File Storage", "fill", "clear", "slot", "end", 3, "click"], ["slot", "icon-only", "aria-hidden", "true", "name", "fas-broom"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["button", "", 3, "class", "detail"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-clipboard", "aria-hidden", "true"], ["interface", "popover", 3, "ngModelChange", "ionChange", "ngModel"], ["slot", "label"], [1, "item-heading", "ion-text-wrap"], ["value", "default"], [3, "value"], ["aria-label", "Reset user tours", "fill", "clear", "slot", "end", 3, "click"], ["slot", "icon-only", "aria-hidden", "true", "name", "fas-repeat"], ["button", "", 3, "click", "detail"], [1, "ion-text-wrap", "ion-padding-horizontal"], [1, "core-text-sm"], [1, "ion-text-end"]],
    template: function CoreSettingsDevPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](9, CoreSettingsDevPage_Conditional_9_Template, 4, 3, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](10, "ion-content")(11, "ion-list", 3)(12, "ion-item", 4)(13, "ion-toggle", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsDevPage_Template_ion_toggle_ngModelChange_13_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayBindingSet"](ctx.rtl, $event) || (ctx.rtl = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("ionChange", function CoreSettingsDevPage_Template_ion_toggle_ionChange_13_listener() {
          return ctx.RTLChanged();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](14, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](15, "Change text direction");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](16, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](17);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](18, "ion-item", 4)(19, "ion-toggle", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsDevPage_Template_ion_toggle_ngModelChange_19_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayBindingSet"](ctx.forceSafeAreaMargins, $event) || (ctx.forceSafeAreaMargins = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("ionChange", function CoreSettingsDevPage_Template_ion_toggle_ionChange_19_listener() {
          return ctx.safeAreaChanged();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](20, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](21, "Force safe area margins");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](22, CoreSettingsDevPage_Conditional_22_Template, 6, 2, "ion-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](23, "ion-item", 4)(24, "ion-toggle", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsDevPage_Template_ion_toggle_ngModelChange_24_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayBindingSet"](ctx.alwaysShowLoginForm, $event) || (ctx.alwaysShowLoginForm = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("ionChange", function CoreSettingsDevPage_Template_ion_toggle_ionChange_24_listener() {
          return ctx.alwaysShowLoginFormChanged();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](25, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](26, "Always show login form");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](27, CoreSettingsDevPage_Conditional_27_Template, 13, 4, "ion-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](28, CoreSettingsDevPage_Conditional_28_Template, 12, 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](29, CoreSettingsDevPage_Conditional_29_Template, 6, 0, "ion-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](30, "ion-item", 4)(31, "ion-label")(32, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](33, "Invalidate caches");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](34, "ion-button", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("click", function CoreSettingsDevPage_Template_ion_button_click_34_listener() {
          return ctx.invalidateCaches();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](35, "ion-icon", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](36, "ion-item", 4)(37, "ion-label")(38, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](39, "Clean file storage");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](40, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](41, "Clear deleted sites from file storage and temp folder");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](42, "ion-button", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("click", function CoreSettingsDevPage_Template_ion_button_click_42_listener() {
          return ctx.clearFileStorage();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelement"](43, "ion-icon", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](44, "ion-item", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵlistener"]("click", function CoreSettingsDevPage_Template_ion_item_click_44_listener() {
          return ctx.openErrorLog();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](45, "ion-label")(46, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](47, "Error log");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeaterCreate"](48, CoreSettingsDevPage_For_49_Template, 4, 5, "ion-item", 12, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](50, "ion-item", 4)(51, "ion-label")(52, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtext"](53, "Age check enabled");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementStart"](54, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](55, CoreSettingsDevPage_Conditional_55_Template, 2, 3)(56, CoreSettingsDevPage_Conditional_56_Template, 2, 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](57, CoreSettingsDevPage_Conditional_57_Template, 7, 1, "ion-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditionalCreate"](58, CoreSettingsDevPage_Conditional_58_Template, 47, 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](4, 15, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵpipeBind1"](8, 17, "core.settings.developeroptions"));
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.siteId ? 9 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayProperty"]("ngModel", ctx.rtl);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtextInterpolate"](ctx.direction);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayProperty"]("ngModel", ctx.forceSafeAreaMargins);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.stagingSitesCount && ctx.enableStagingSites !== undefined ? 22 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵtwoWayProperty"]("ngModel", ctx.alwaysShowLoginForm);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.showNetworkOverride ? 27 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.siteId ? 28 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.userToursEnabled ? 29 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵproperty"]("detail", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵrepeater"](ctx.extraPageItems());
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.ageCheckEnabled ? 55 : 56);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.ageCheckEnabled ? 57 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_23__["ɵɵconditional"](ctx.siteId ? 58 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_19__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_24__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_24__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonGrid, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonNote, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_25__.IonBackButton, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_26__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_27__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_28__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_29__.TranslatePipe, _pipes_duration__WEBPACK_IMPORTED_MODULE_30__.CoreDurationPipe, _pipes_time_ago__WEBPACK_IMPORTED_MODULE_31__.CoreTimeAgoPipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_settings_pages_dev_dev_ts.js.map