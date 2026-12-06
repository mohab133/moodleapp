"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_notifications_pages_settings_settings_ts"],{

/***/ 71891
/*!*************************************************************!*\
  !*** ./src/addons/notifications/pages/settings/settings.ts ***!
  \*************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonNotificationsSettingsPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _services_config__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/config */ 98755);
/* harmony import */ var _services_local_notifications__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/local-notifications */ 51099);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/user/services/user-preferences */ 11549);
/* harmony import */ var _addons_messageoutput_services_messageoutput_delegate__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @addons/messageoutput/services/messageoutput-delegate */ 2806);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_notifications__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../services/notifications */ 98320);
/* harmony import */ var _addons_notifications_services_notifications_helper__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @addons/notifications/services/notifications-helper */ 26005);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_analytics__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @services/analytics */ 22693);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../../../core/components/button-with-spinner/button-with-spinner */ 76954);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
  preferences: a0
});
const _c1 = () => ["loggedin", "loggedoff"];
function AddonNotificationsSettingsPage_core_context_menu_item_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-context-menu-item", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("action", function AddonNotificationsSettingsPage_core_context_menu_item_14_Template_core_context_menu_item_action_0_listener() {
      const handler_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.openExtraPreferences(handler_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const handler_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("priority", handler_r3.priority)("content", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](1, 3, handler_r3.label))("iconAction", handler_r3.icon);
  }
}
function AddonNotificationsSettingsPage_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](0, "core-alert-card", 10);
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("message", ctx_r3.warningMessage());
  }
}
function AddonNotificationsSettingsPage_Conditional_21_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 12)(1, "ion-toggle", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayListener"]("ngModelChange", function AddonNotificationsSettingsPage_Conditional_21_Conditional_1_Template_ion_toggle_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayBindingSet"](ctx_r3.preferences.enableall, $event) || (ctx_r3.preferences.enableall = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("ngModelChange", function AddonNotificationsSettingsPage_Conditional_21_Conditional_1_Template_ion_toggle_ngModelChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r5);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.enableAll(ctx_r3.preferences.enableall));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](2, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayProperty"]("ngModel", ctx_r3.preferences.enableall);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "addon.notifications.allownotifications"));
  }
}
function AddonNotificationsSettingsPage_Conditional_21_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 12)(1, "ion-toggle", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayListener"]("ngModelChange", function AddonNotificationsSettingsPage_Conditional_21_Conditional_2_Template_ion_toggle_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r6);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayBindingSet"](ctx_r3.notificationSound, $event) || (ctx_r3.notificationSound = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("ngModelChange", function AddonNotificationsSettingsPage_Conditional_21_Conditional_2_Template_ion_toggle_ngModelChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r6);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.changeNotificationSound(ctx_r3.notificationSound));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](2, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayProperty"]("ngModel", ctx_r3.notificationSound);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 2, "addon.notifications.playsound"));
  }
}
function AddonNotificationsSettingsPage_Conditional_21_Conditional_4_ion_select_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-select-option", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const processor_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("value", processor_r8.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", processor_r8.displayname, " ");
  }
}
function AddonNotificationsSettingsPage_Conditional_21_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 13)(1, "ion-select", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayListener"]("ngModelChange", function AddonNotificationsSettingsPage_Conditional_21_Conditional_4_Template_ion_select_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r7);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayBindingSet"](ctx_r3.currentProcessorName, $event) || (ctx_r3.currentProcessorName = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("ionChange", function AddonNotificationsSettingsPage_Conditional_21_Conditional_4_Template_ion_select_ionChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r7);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.changeProcessor($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](2, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](5, AddonNotificationsSettingsPage_Conditional_21_Conditional_4_ion_select_option_5_Template, 2, 2, "ion-select-option", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayProperty"]("ngModel", ctx_r3.currentProcessorName);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 3, "addon.notifications.typeofnotification"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx_r3.preferences == null ? null : ctx_r3.preferences.processors);
  }
}
function AddonNotificationsSettingsPage_Conditional_21_Conditional_5_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainer"](0);
  }
}
function AddonNotificationsSettingsPage_Conditional_21_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](0, AddonNotificationsSettingsPage_Conditional_21_Conditional_5_ng_container_0_Template, 1, 0, "ng-container", 20);
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    const legacySettings_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreference"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngTemplateOutlet", legacySettings_r9)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](2, _c0, ctx_r3.preferences));
  }
}
function AddonNotificationsSettingsPage_Conditional_21_Conditional_6_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainer"](0);
  }
}
function AddonNotificationsSettingsPage_Conditional_21_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](0, AddonNotificationsSettingsPage_Conditional_21_Conditional_6_ng_container_0_Template, 1, 0, "ng-container", 20);
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2);
    const settings_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵreference"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngTemplateOutlet", settings_r10)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction1"](2, _c0, ctx_r3.preferences));
  }
}
function AddonNotificationsSettingsPage_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonNotificationsSettingsPage_Conditional_21_Conditional_1_Template, 5, 4, "ion-item", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](2, AddonNotificationsSettingsPage_Conditional_21_Conditional_2_Template, 5, 4, "ion-item", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](3, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](4, AddonNotificationsSettingsPage_Conditional_21_Conditional_4_Template, 6, 5, "ion-item", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, AddonNotificationsSettingsPage_Conditional_21_Conditional_5_Template, 1, 4, "ng-container")(6, AddonNotificationsSettingsPage_Conditional_21_Conditional_6_Template, 1, 4, "ng-container");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r3.preferences ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r3.canChangeSound ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"]((ctx_r3.preferences == null ? null : ctx_r3.preferences.processors == null ? null : ctx_r3.preferences.processors.length) ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx_r3.loggedInOffLegacyMode ? 5 : 6);
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-button-with-spinner", 35)(1, "ion-toggle", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayListener"]("ngModelChange", function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Conditional_0_Template_ion_toggle_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r11);
      const state_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
      const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayBindingSet"](notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r12].checked, $event) || (notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r12].checked = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("ngModelChange", function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Conditional_0_Template_ion_toggle_ngModelChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r11);
      const state_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
      const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.changePreferenceLegacy(notification_r13, state_r12));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const state_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
    const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("loading", notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r12].updating);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayProperty"]("ngModel", notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r12].checked);
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.settings.forced"), " ");
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.settings.disallowed"), " ");
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](0, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Conditional_0_Template, 2, 2, "core-button-with-spinner", 35)(1, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Conditional_1_Template, 3, 3, "span", 34)(2, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Conditional_2_Template, 3, 3, "span", 34);
  }
  if (rf & 2) {
    const state_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!notification_r13.processorsByName[ctx_r3.currentProcessorName].locked ? 0 : notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r12].checked ? 1 : 2);
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.settings.disabled"));
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-col", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_1_Template, 3, 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](2, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Conditional_2_Template, 3, 3, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const state_r12 = ctx.$implicit;
    const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const preferences_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).preferences;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](preferences_r14.enableall && notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r12] ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!preferences_r14.enableall ? 2 : -1);
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-toggle", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayListener"]("ngModelChange", function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_1_Conditional_1_Template_ion_toggle_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r15);
      const state_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3).$implicit;
      const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayBindingSet"](notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r16].checked, $event) || (notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r16].checked = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("ngModelChange", function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_1_Conditional_1_Template_ion_toggle_ngModelChange_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r15);
      const state_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3).$implicit;
      const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.changePreferenceLegacy(notification_r13, state_r16));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const state_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3).$implicit;
    const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayProperty"]("ngModel", notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r16].checked);
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-button-with-spinner", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_1_Conditional_1_Template, 1, 1, "ion-toggle", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const state_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
    const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("loading", notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r16].updating);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!notification_r13.processorsByName[ctx_r3.currentProcessorName].locked ? 1 : -1);
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.settings.forced"), " ");
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.settings.disallowed"), " ");
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_1_Template, 2, 2, "core-button-with-spinner", 35)(2, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_2_Template, 3, 3, "span", 34)(3, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Conditional_3_Template, 3, 3, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const state_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!notification_r13.processorsByName[ctx_r3.currentProcessorName].locked ? 1 : notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r16].checked ? 2 : 3);
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.settings.disabled"));
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-item", 36)(1, "ion-label", 37)(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_5_Template, 4, 1, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Conditional_6_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const state_r16 = ctx.$implicit;
    const notification_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const preferences_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).preferences;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 3, "core.settings." + state_r16));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](preferences_r14.enableall && notification_r13.processorsByName[ctx_r3.currentProcessorName][state_r16] ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!preferences_r14.enableall ? 6 : -1);
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-item", 27)(2, "ion-label")(3, "ion-row", 28)(4, "ion-col", 29)(5, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](7, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_col_7_Template, 3, 2, "ion-col", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](8, "ion-item", 31)(9, "ion-label")(10, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](12, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_ion_item_12_Template, 7, 5, "ion-item", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const notification_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](notification_r13.displayname);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction0"](4, _c1));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](notification_r13.displayname);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpureFunction0"](5, _c1));
  }
}
function AddonNotificationsSettingsPage_ng_template_22_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerStart"](0, 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-card-header", 23)(2, "ion-item", 24)(3, "ion-label", 12)(4, "ion-row", 23)(5, "ion-col", 23)(6, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](8, "ion-col", 25)(9, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](12, "ion-col", 25)(13, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](16, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_ng_container_16_Template, 13, 6, "ng-container", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const component_r17 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](component_r17.displayname);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](11, 4, "core.settings.loggedin"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](15, 6, "core.settings.loggedoff"));
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", component_r17.notifications);
  }
}
function AddonNotificationsSettingsPage_ng_template_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](0, AddonNotificationsSettingsPage_ng_template_22_ng_container_0_Template, 17, 8, "ng-container", 21);
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx_r3.components);
  }
}
function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-toggle", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayListener"]("ngModelChange", function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_1_Conditional_1_Template_ion_toggle_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r18);
      const notification_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3).$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayBindingSet"](notification_r19.processorsByName[ctx_r3.currentProcessorName].enabled, $event) || (notification_r19.processorsByName[ctx_r3.currentProcessorName].enabled = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("ngModelChange", function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_1_Conditional_1_Template_ion_toggle_ngModelChange_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r18);
      const notification_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3).$implicit;
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r3.changePreference(notification_r19));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const notification_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3).$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtwoWayProperty"]("ngModel", notification_r19.processorsByName[ctx_r3.currentProcessorName].enabled);
  }
}
function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "core-button-with-spinner", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_1_Conditional_1_Template, 1, 1, "ion-toggle", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const notification_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("loading", notification_r19.processorsByName[ctx_r3.currentProcessorName].updating);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!notification_r19.processorsByName[ctx_r3.currentProcessorName].locked ? 1 : -1);
  }
}
function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.settings.forced"), " ");
  }
}
function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.settings.disallowed"), " ");
  }
}
function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](1, AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_1_Template, 2, 2, "core-button-with-spinner", 35)(2, AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_2_Template, 3, 3, "span", 34)(3, AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Conditional_3_Template, 3, 3, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const notification_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!notification_r19.processorsByName[ctx_r3.currentProcessorName].locked ? 1 : notification_r19.processorsByName[ctx_r3.currentProcessorName].enabled ? 2 : 3);
  }
}
function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](2, 1, "core.settings.disabled"));
  }
}
function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-item", 40)(2, "ion-label")(3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](5, AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_5_Template, 4, 1, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](6, AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Conditional_6_Template, 3, 3, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const notification_r19 = ctx.$implicit;
    const preferences_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"](2).preferences;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](notification_r19.displayname);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](preferences_r20.enableall ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](!preferences_r20.enableall ? 6 : -1);
  }
}
function AddonNotificationsSettingsPage_ng_template_24_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerStart"](0, 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](1, "ion-item-divider", 12)(2, "ion-label")(3, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](5, AddonNotificationsSettingsPage_ng_template_24_ng_container_0_ng_container_5_Template, 7, 3, "ng-container", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const component_r21 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](component_r21.displayname);
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", component_r21.notifications);
  }
}
function AddonNotificationsSettingsPage_ng_template_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](0, AddonNotificationsSettingsPage_ng_template_24_ng_container_0_Template, 6, 2, "ng-container", 21);
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx_r3.components);
  }
}
/**
 * Page that displays notifications settings.
 */
class AddonNotificationsSettingsPage {
  constructor() {
    this.currentProcessorName = 'airnotifier';
    this.preferencesLoaded = false;
    this.notificationSound = false;
    this.processorHandlers = [];
    this.loggedInOffLegacyMode = false;
    this.warningMessage = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "warningMessage"
    }] : []));
    this.canChangeSound = _services_local_notifications__WEBPACK_IMPORTED_MODULE_3__.CoreLocalNotifications.canDisableSound();
    const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getRequiredCurrentSite();
    this.loggedInOffLegacyMode = !currentSite.isVersionGreaterEqualThan('4.0');
    this.logView = _static_time__WEBPACK_IMPORTED_MODULE_14__.CoreTime.once(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _services_analytics__WEBPACK_IMPORTED_MODULE_15__.CoreAnalytics.logEvent({
        type: _services_analytics__WEBPACK_IMPORTED_MODULE_15__.CoreAnalyticsEventType.VIEW_ITEM_LIST,
        ws: 'core_message_get_user_notification_preferences',
        name: _singletons__WEBPACK_IMPORTED_MODULE_16__.Translate.instant('addon.notifications.notificationpreferences'),
        data: {
          category: 'notifications'
        },
        url: '/message/notificationpreferences.php'
      });
    }));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.canChangeSound) {
        _this.notificationSound = yield _services_config__WEBPACK_IMPORTED_MODULE_2__.CoreConfig.get(_core_constants__WEBPACK_IMPORTED_MODULE_8__.CoreConfigSettingKey.NOTIFICATION_SOUND, true);
      }
      _this.fetchPreferences();
    })();
  }
  /**
   * Fetches preferences data.
   *
   * @returns Resolved when done.
   */
  fetchPreferences() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const preferences = yield _services_notifications__WEBPACK_IMPORTED_MODULE_11__.AddonNotifications.getNotificationPreferences();
        _this2.warningMessage.set(undefined);
        // Initialize current processor. Load "Mobile" (airnotifier) if available.
        let currentProcessor = preferences.processors.find(processor => processor.name == _this2.currentProcessorName);
        if (!currentProcessor) {
          currentProcessor = preferences.processors[0];
        }
        if (!currentProcessor) {
          // Shouldn't happen.
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_9__.CoreError('No processor found');
        }
        preferences.enableall = !preferences.disableall;
        _this2.preferences = _addons_notifications_services_notifications_helper__WEBPACK_IMPORTED_MODULE_12__.AddonNotificationsHelper.formatPreferences(preferences);
        _this2.loadProcessor(currentProcessor);
        _this2.logView();
      } catch (error) {
        if (error.errorcode === 'nopermissions') {
          _this2.warningMessage.set(_services_error_helper__WEBPACK_IMPORTED_MODULE_17__.CoreErrorHelper.getErrorMessageFromError(error));
          return;
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error);
      } finally {
        _this2.preferencesLoaded = true;
      }
    })();
  }
  /**
   * Load a processor.
   *
   * @param processor Processor object.
   */
  loadProcessor(processor) {
    if (!processor) {
      return;
    }
    this.currentProcessorName = processor.name;
    this.processorHandlers = [];
    this.components = _addons_notifications_services_notifications_helper__WEBPACK_IMPORTED_MODULE_12__.AddonNotificationsHelper.getProcessorComponents(processor.name, this.preferences?.components || []);
    if (!processor.hassettings || !processor.supported) {
      return;
    }
    const handlerData = _addons_messageoutput_services_messageoutput_delegate__WEBPACK_IMPORTED_MODULE_7__.AddonMessageOutputDelegate.getDisplayData(processor);
    if (handlerData) {
      this.processorHandlers.push(handlerData);
    }
  }
  /**
   * Update preferences after a certain time. The purpose is to store the updated data, it won't be reflected in the view.
   */
  updatePreferencesAfterDelay() {
    // Cancel pending updates.
    clearTimeout(this.updateTimeout);
    this.updateTimeout = window.setTimeout(() => {
      this.updateTimeout = undefined;
      this.updatePreferences();
    }, 5000);
  }
  /**
   * Update preferences. The purpose is to store the updated data, it won't be reflected in the view.
   *
   * @returns Promise resolved when done.
   */
  updatePreferences() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_services_notifications__WEBPACK_IMPORTED_MODULE_11__.AddonNotifications.invalidateNotificationPreferences());
      yield _services_notifications__WEBPACK_IMPORTED_MODULE_11__.AddonNotifications.getNotificationPreferences();
    })();
  }
  /**
   * The selected processor was changed.
   *
   * @param name Name of the selected processor.
   */
  changeProcessor(name) {
    const processor = this.preferences?.processors.find(processor => processor.name == name);
    if (processor) {
      this.loadProcessor(processor);
    }
  }
  /**
   * Refresh the list of preferences.
   *
   * @param refresher Refresher.
   */
  refreshPreferences(refresher) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_services_notifications__WEBPACK_IMPORTED_MODULE_11__.AddonNotifications.invalidateNotificationPreferences());
        yield _this3.fetchPreferences();
      } finally {
        refresher?.complete();
      }
    })();
  }
  /**
   * Open extra preferences.
   *
   * @param handlerData The handler data to open.
   */
  openExtraPreferences(handlerData) {
    _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.navigateToSitePath(handlerData.page, {
      params: handlerData.pageParams
    });
  }
  /**
   * Open reminders page.
   */
  openReminders() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_13__.CoreNavigator.navigateToSitePath('reminders');
  }
  /**
   * Change the value of a certain preference.
   *
   * @param notification Notification object.
   * @param state State name, ['loggedin', 'loggedoff'].
   * @returns Promise resolved when done.
   */
  changePreferenceLegacy(notification, state) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const processor = notification.processorsByName?.[_this4.currentProcessorName];
      if (!processor) {
        return;
      }
      const processorState = processor[state];
      const preferenceName = `${notification.preferencekey}_${processorState.name}`;
      let value = notification.processors.filter(processor => processor[state].checked).map(processor => processor.name).join(',');
      if (value == '') {
        value = 'none';
      }
      processorState.updating = true;
      try {
        yield _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_6__.CoreUserPreferences.setPreferenceOnline(preferenceName, value);
        // Update the preferences since they were modified.
        _this4.updatePreferencesAfterDelay();
      } catch (error) {
        // Show error and revert change.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error);
        processor[state].checked = !processor[state].checked;
      } finally {
        processorState.updating = false;
      }
    })();
  }
  /**
   * Change the value of a certain preference.
   *
   * @param notification Notification object.
   * @returns Promise resolved when done.
   */
  changePreference(notification) {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const processor = notification.processorsByName?.[_this5.currentProcessorName];
      if (!processor) {
        return;
      }
      const preferenceName = `${notification.preferencekey}_enabled`;
      let value = notification.processors.filter(processor => processor.enabled).map(processor => processor.name).join(',');
      if (value == '') {
        value = 'none';
      }
      processor.updating = true;
      try {
        yield _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_6__.CoreUserPreferences.setPreferenceOnline(preferenceName, value);
        // Update the preferences since they were modified.
        _this5.updatePreferencesAfterDelay();
      } catch (error) {
        // Show error and revert change.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error);
        processor.enabled = !processor.enabled;
      } finally {
        processor.updating = false;
      }
    })();
  }
  /**
   * Enable all notifications changed.
   *
   * @param enable Whether to enable or disable.
   * @returns Promise resolved when done.
   */
  enableAll(enable) {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.preferences) {
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_18__.CoreLoadings.show('core.sending', true);
      try {
        _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_6__.CoreUserPreferences.setPreferencesOnline([], !enable);
        // Update the preferences since they were modified.
        _this6.updatePreferencesAfterDelay();
      } catch (error) {
        // Show error and revert change.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_19__.CoreAlerts.showError(error);
        _this6.preferences.enableall = !_this6.preferences.enableall;
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Change the notification sound setting.
   *
   * @param enabled True to enable the notification sound, false to disable it.
   */
  changeNotificationSound(enabled) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_services_config__WEBPACK_IMPORTED_MODULE_2__.CoreConfig.set(_core_constants__WEBPACK_IMPORTED_MODULE_8__.CoreConfigSettingKey.NOTIFICATION_SOUND, enabled ? 1 : 0));
      const siteId = _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getCurrentSiteId();
      _static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_10__.CoreEvents.NOTIFICATION_SOUND_CHANGED, {
        enabled
      }, siteId);
      _services_local_notifications__WEBPACK_IMPORTED_MODULE_3__.CoreLocalNotifications.rescheduleAll();
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    // If there is a pending action to update preferences, execute it right now.
    if (this.updateTimeout) {
      clearTimeout(this.updateTimeout);
      this.updatePreferences();
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonNotificationsSettingsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonNotificationsSettingsPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵdefineComponent"]({
    type: AddonNotificationsSettingsPage,
    selectors: [["page-addon-notifications-settings"]],
    decls: 26,
    vars: 18,
    consts: [["legacySettings", ""], ["settings", ""], ["slot", "start"], [3, "text"], ["slot", "end"], ["iconAction", "fas-bell", 3, "action", "priority", "content"], [3, "priority", "content", "iconAction", "action", 4, "ngFor", "ngForOf"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "column", "placeholderHeight", "48px", 3, "hideUntil"], ["type", "warning", 3, "message"], [3, "action", "priority", "content", "iconAction"], [1, "ion-text-wrap"], [1, "ion-text-wrap", "addon-notification-type-form"], [3, "ngModelChange", "ngModel"], [1, "item-heading"], ["interface", "popover", 3, "ngModelChange", "ionChange", "ngModel"], ["slot", "label", 1, "item-heading"], ["class", "ion-text-wrap", 3, "value", 4, "ngFor", "ngForOf"], [1, "ion-text-wrap", 3, "value"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], ["class", "ion-margin-top", 4, "ngFor", "ngForOf"], [1, "ion-margin-top"], [1, "ion-no-padding"], [1, "ion-text-wrap", "divider"], ["size", "2", 1, "ion-text-center", "ion-no-padding", "ion-hide-md-down"], [4, "ngFor", "ngForOf"], ["lines", "none", 1, "ion-text-wrap", "ion-hide-md-down", "addon-notifications-table-content", "only-links"], [1, "ion-no-padding", "ion-align-items-center"], [1, "ion-margin-horizontal", "ion-no-padding"], ["size", "2", "class", "ion-text-center ion-no-padding", 4, "ngFor", "ngForOf"], [1, "ion-text-wrap", "ion-no-margin", "ion-hide-md-up"], ["class", "ion-text-wrap ion-hide-md-up", "lines", "none", 4, "ngFor", "ngForOf"], ["size", "2", 1, "ion-text-center", "ion-no-padding"], [1, "text-gray"], [3, "loading"], ["lines", "none", 1, "ion-text-wrap", "ion-hide-md-up"], [1, "ion-margin-horizontal"], ["slot", "end", 1, "text-gray"], [3, "ngModel"], ["lines", "none", 1, "ion-text-wrap"]],
    template: function AddonNotificationsSettingsPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](9, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](10, "core-navbar-buttons", 4)(11, "core-context-menu")(12, "core-context-menu-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](13, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("action", function AddonNotificationsSettingsPage_Template_core_context_menu_item_action_12_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx.openReminders());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](14, AddonNotificationsSettingsPage_core_context_menu_item_14_Template, 2, 5, "core-context-menu-item", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](15, "ion-content")(16, "ion-refresher", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵlistener"]("ionRefresh", function AddonNotificationsSettingsPage_Template_ion_refresher_ionRefresh_16_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx.refreshPreferences($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelement"](17, "ion-refresher-content", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipe"](18, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementStart"](19, "core-loading", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditionalCreate"](20, AddonNotificationsSettingsPage_Conditional_20_Template, 1, 1, "core-alert-card", 10)(21, AddonNotificationsSettingsPage_Conditional_21_Template, 7, 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplate"](22, AddonNotificationsSettingsPage_ng_template_22_Template, 1, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplateRefExtractor"])(24, AddonNotificationsSettingsPage_ng_template_24_Template, 1, 1, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtemplateRefExtractor"]);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](8, 12, "addon.notifications.notifications"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("priority", 100)("content", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](13, 14, "core.reminders.scheduledreminders"));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("ngForOf", ctx.processorHandlers);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("disabled", !ctx.preferencesLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵpipeBind1"](18, 16, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵproperty"]("hideUntil", ctx.preferencesLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵconditional"](ctx.warningMessage() ? 20 : 21);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_20__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_22__.NgTemplateOutlet, _angular_forms__WEBPACK_IMPORTED_MODULE_23__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_23__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonCardHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonCol, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonRow, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_24__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_25__.CoreAlertCardComponent, _core_components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_26__.CoreButtonWithSpinnerComponent, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_27__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_28__.CoreContextMenuItemComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_29__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_30__.CoreNavBarButtonsComponent, _core_directives_content__WEBPACK_IMPORTED_MODULE_31__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_32__.TranslatePipe],
    styles: [".addon-notifications-table-content[_ngcontent-%COMP%]   ion-row[_ngcontent-%COMP%] {\n  min-height: 35px;\n}\n\nion-item-divider[_ngcontent-%COMP%], ion-card-header[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--stroke);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbm90aWZpY2F0aW9ucy9wYWdlcy9zZXR0aW5ncy9zZXR0aW5ncy5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksZ0JBQUE7QUFDSjs7QUFFQTtFQUNJLG1DQUFBO0FBQ0oiLCJzb3VyY2VzQ29udGVudCI6WyIuYWRkb24tbm90aWZpY2F0aW9ucy10YWJsZS1jb250ZW50IGlvbi1yb3cge1xuICAgIG1pbi1oZWlnaHQ6IDM1cHg7XG59XG5cbmlvbi1pdGVtLWRpdmlkZXIsIGlvbi1jYXJkLWhlYWRlciB7XG4gICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLXN0cm9rZSk7XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_notifications_pages_settings_settings_ts.js.map