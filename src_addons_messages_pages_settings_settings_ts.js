"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_messages_pages_settings_settings_ts"],{

/***/ 34445
/*!********************************************************!*\
  !*** ./src/addons/messages/pages/settings/settings.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonMessagesSettingsPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _services_messages__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/messages */ 20728);
/* harmony import */ var _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/user/services/user-preferences */ 11549);
/* harmony import */ var _services_config__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/config */ 98755);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _services_error_helper__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/error-helper */ 49588);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _addons_messages_constants__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @addons/messages/constants */ 40152);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../core/components/alert-card/alert-card */ 87322);
/* harmony import */ var _core_components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../core/components/button-with-spinner/button-with-spinner */ 76954);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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






















function AddonMessagesSettingsPage_Conditional_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-alert-card", 7);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("message", ctx_r0.warningMessage());
  }
}
function AddonMessagesSettingsPage_Conditional_26_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-radio", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("value", ctx_r0.siteValue);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](3, 2, "addon.messages.contactableprivacy_site"), " ");
  }
}
function AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "core-button-with-spinner", 13)(1, "ion-toggle", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayListener"]("ngModelChange", function AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_5_Conditional_0_Template_ion_toggle_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r3);
      const processor_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayBindingSet"](processor_r4.enabled, $event) || (processor_r4.enabled = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ngModelChange", function AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_5_Conditional_0_Template_ion_toggle_ngModelChange_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r3);
      const processor_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2).$implicit;
      const notification_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.changePreference(notification_r5, processor_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const processor_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2).$implicit;
    const notification_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("loading", notification_r5.updating);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayProperty"]("ngModel", processor_r4.enabled);
  }
}
function AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const processor_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", processor_r4.lockedmessage, " ");
  }
}
function AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](0, AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_5_Conditional_0_Template, 2, 2, "core-button-with-spinner", 13)(1, AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_5_Conditional_1_Template, 2, 1, "span", 12);
  }
  if (rf & 2) {
    const processor_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!processor_r4.locked ? 0 : 1);
  }
}
function AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "core.settings.disabled"));
  }
}
function AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "ion-item", 11)(2, "ion-label")(3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](5, AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_5_Template, 2, 1)(6, AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Conditional_6_Template, 3, 3, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const processor_r4 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](processor_r4.displayname);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!ctx_r0.preferences.disableall ? 5 : 6);
  }
}
function AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-card")(1, "ion-item-divider", 5)(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_ng_container_6_Template, 7, 2, "ng-container", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const notification_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](5, 2, "addon.notifications.notificationpreferences"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", notification_r5.processors);
  }
}
function AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_ion_card_1_Template, 7, 4, "ion-card", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const component_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", component_r6.notifications);
  }
}
function AddonMessagesSettingsPage_Conditional_26_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](0, AddonMessagesSettingsPage_Conditional_26_Conditional_17_ng_container_0_Template, 2, 1, "ng-container", 10);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r0.preferences.components);
  }
}
function AddonMessagesSettingsPage_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-card")(1, "ion-list")(2, "ion-radio-group", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayListener"]("ngModelChange", function AddonMessagesSettingsPage_Conditional_26_Template_ion_radio_group_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayBindingSet"](ctx_r0.contactablePrivacy, $event) || (ctx_r0.contactablePrivacy = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ionChange", function AddonMessagesSettingsPage_Conditional_26_Template_ion_radio_group_ionChange_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r0.saveContactablePrivacy(ctx_r0.contactablePrivacy));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "ion-item-divider")(4, "ion-label")(5, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](8, "ion-item", 5)(9, "ion-radio", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](11, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](12, "ion-item", 5)(13, "ion-radio", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](15, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](16, AddonMessagesSettingsPage_Conditional_26_Conditional_16_Template, 4, 4, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](17, AddonMessagesSettingsPage_Conditional_26_Conditional_17_Template, 1, 1, "ng-container");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.contactablePrivacy);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](7, 8, "addon.messages.contactableprivacy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("value", ctx_r0.onlyContactsValue);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](11, 10, "addon.messages.contactableprivacy_onlycontacts"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("value", ctx_r0.courseMemberValue);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](15, 12, "addon.messages.contactableprivacy_coursemember"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r0.allowSiteMessaging ? 16 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r0.preferences ? 17 : -1);
  }
}
/**
 * Page that displays the messages settings page.
 */
class AddonMessagesSettingsPage {
  constructor() {
    this.preferencesLoaded = false;
    this.allowSiteMessaging = false;
    this.onlyContactsValue = 1 /* AddonMessagesMessagePrivacy.ONLYCONTACTS */;
    this.courseMemberValue = 0 /* AddonMessagesMessagePrivacy.COURSEMEMBER */;
    this.siteValue = 2 /* AddonMessagesMessagePrivacy.SITE */;
    this.sendOnEnter = false;
    this.warningMessage = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "warningMessage"
    }] : []));
    this.loggedInOffLegacyMode = false;
    const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getRequiredCurrentSite();
    this.allowSiteMessaging = currentSite.canUseAdvancedFeature('messagingallusers');
    this.loggedInOffLegacyMode = !currentSite.isVersionGreaterEqualThan('4.0');
    this.asyncInit();
  }
  asyncInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.sendOnEnter = !!(yield _services_config__WEBPACK_IMPORTED_MODULE_4__.CoreConfig.get(_core_constants__WEBPACK_IMPORTED_MODULE_7__.CoreConfigSettingKey.SEND_ON_ENTER, !_services_platform__WEBPACK_IMPORTED_MODULE_8__.CorePlatform.isMobile()));
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.fetchPreferences();
  }
  /**
   * Fetches preference data.
   *
   * @returns Promise resolved when done.
   */
  fetchPreferences() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const preferences = yield _services_messages__WEBPACK_IMPORTED_MODULE_2__.AddonMessages.getMessagePreferences();
        // Simplify the preferences.
        for (const component of preferences.components) {
          // Only display get the notification preferences.
          component.notifications = component.notifications.filter(notification => notification.preferencekey === _addons_messages_constants__WEBPACK_IMPORTED_MODULE_11__.ADDON_MESSAGES_NOTIFICATION_PREFERENCES_KEY);
          if (_this2.loggedInOffLegacyMode) {
            // Load enabled from loggedin / loggedoff values.
            component.notifications.forEach(notification => {
              notification.processors.forEach(processor => {
                processor.enabled = processor.loggedin.checked || processor.loggedoff.checked;
              });
            });
          }
        }
        _this2.preferences = preferences;
        _this2.contactablePrivacy = preferences.blocknoncontacts;
        _this2.previousContactableValue = _this2.contactablePrivacy;
        _this2.warningMessage.set(undefined);
      } catch (error) {
        if (error.errorcode === 'nopermissions') {
          _this2.warningMessage.set(_services_error_helper__WEBPACK_IMPORTED_MODULE_9__.CoreErrorHelper.getErrorMessageFromError(error));
          return;
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error);
      } finally {
        _this2.preferencesLoaded = true;
      }
    })();
  }
  /**
   * Update preferences. The purpose is to store the updated data, it won't be reflected in the view.
   */
  updatePreferences() {
    _services_messages__WEBPACK_IMPORTED_MODULE_2__.AddonMessages.invalidateMessagePreferences().finally(() => {
      this.fetchPreferences();
    });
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
   * Save the contactable privacy setting..
   *
   * @param value The value to set.
   */
  saveContactablePrivacy(value) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this3.contactablePrivacy == _this3.previousContactableValue) {
        // Value hasn't changed from previous, it probably means that we just fetched the value from the server.
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_10__.CoreLoadings.show('core.sending', true);
      try {
        yield _features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_3__.CoreUserPreferences.setPreferenceOnline('message_blocknoncontacts', String(value));
        // Update the preferences since they were modified.
        _this3.updatePreferencesAfterDelay();
        _this3.previousContactableValue = _this3.contactablePrivacy;
      } catch (message) {
        // Show error and revert change.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(message);
        _this3.contactablePrivacy = _this3.previousContactableValue;
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Change the value of a certain preference.
   *
   * @param notification Notification object.
   * @param processor Notification processor.
   * @since 3.6
   */
  changePreference(notification, processor) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Update both states at the same time.
      let value = notification.processors.filter(processor => processor.enabled).map(processor => processor.name).join(',');
      if (value == '') {
        value = 'none';
      }
      notification.updating = true;
      const promises = [];
      if (_this4.loggedInOffLegacyMode) {
        promises.push(_features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_3__.CoreUserPreferences.setPreferenceOnline(`${notification.preferencekey}_loggedin`, value));
        promises.push(_features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_3__.CoreUserPreferences.setPreferenceOnline(`${notification.preferencekey}_loggedoff`, value));
      } else {
        promises.push(_features_user_services_user_preferences__WEBPACK_IMPORTED_MODULE_3__.CoreUserPreferences.setPreferenceOnline(`${notification.preferencekey}_enabled`, value));
      }
      try {
        yield Promise.all(promises);
        // Update the preferences since they were modified.
        _this4.updatePreferencesAfterDelay();
      } catch (error) {
        // Show error and revert change.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error);
        processor.enabled = !processor.enabled;
      } finally {
        notification.updating = false;
      }
    })();
  }
  /**
   * Refresh the list of preferences.
   *
   * @param refresher Refresher.
   */
  refreshPreferences(refresher) {
    _services_messages__WEBPACK_IMPORTED_MODULE_2__.AddonMessages.invalidateMessagePreferences().finally(() => {
      this.fetchPreferences().finally(() => {
        refresher?.complete();
      });
    });
  }
  /**
   * Send on Enter toggle has changed.
   */
  sendOnEnterChanged() {
    // Save the value.
    _services_config__WEBPACK_IMPORTED_MODULE_4__.CoreConfig.set(_core_constants__WEBPACK_IMPORTED_MODULE_7__.CoreConfigSettingKey.SEND_ON_ENTER, this.sendOnEnter ? 1 : 0);
    // Notify the app.
    _static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_5__.CoreEvents.SEND_ON_ENTER_CHANGED, {
      sendOnEnter: !!this.sendOnEnter
    }, _services_sites__WEBPACK_IMPORTED_MODULE_6__.CoreSites.getCurrentSiteId());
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
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonMessagesSettingsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonMessagesSettingsPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: AddonMessagesSettingsPage,
    selectors: [["page-addon-messages-settings"]],
    decls: 27,
    vars: 20,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [1, "ion-text-wrap"], [3, "ngModelChange", "ngModel"], ["type", "warning", 3, "message"], [3, "ngModelChange", "ionChange", "ngModel"], ["labelPlacement", "end", "justify", "start", 3, "value"], [4, "ngFor", "ngForOf"], ["lines", "none", 1, "ion-text-wrap"], ["slot", "end", 1, "text-gray"], ["slot", "end", 3, "loading"]],
    template: function AddonMessagesSettingsPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "ion-content")(10, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ionRefresh", function AddonMessagesSettingsPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          return ctx.refreshPreferences($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](11, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "core-loading", 4)(14, "ion-card")(15, "ion-list")(16, "ion-item-divider", 5)(17, "ion-label")(18, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](19);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](20, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](21, "ion-item", 5)(22, "ion-toggle", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayListener"]("ngModelChange", function AddonMessagesSettingsPage_Template_ion_toggle_ngModelChange_22_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayBindingSet"](ctx.sendOnEnter, $event) || (ctx.sendOnEnter = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ngModelChange", function AddonMessagesSettingsPage_Template_ion_toggle_ngModelChange_22_listener() {
          return ctx.sendOnEnterChanged();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](23);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](24, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](25, AddonMessagesSettingsPage_Conditional_25_Template, 1, 1, "core-alert-card", 7)(26, AddonMessagesSettingsPage_Conditional_26_Template, 18, 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](8, 12, "addon.messages.messages"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", !ctx.preferencesLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](12, 14, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", ctx.preferencesLoaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](20, 16, "core.settings.general"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayProperty"]("ngModel", ctx.sendOnEnter);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](24, 18, "addon.messages.useentertosend"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.warningMessage() ? 25 : 26);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_13__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_15__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_16__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonBackButton, _core_components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_18__.CoreAlertCardComponent, _core_components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_19__.CoreButtonWithSpinnerComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_20__.CoreLoadingComponent, _core_directives_content__WEBPACK_IMPORTED_MODULE_21__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_22__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_messages_pages_settings_settings_ts.js.map