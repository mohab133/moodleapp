"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_messageoutput_airnotifier_pages_devices_devices_ts"],{

/***/ 11388
/*!***********************************************************************!*\
  !*** ./src/addons/messageoutput/airnotifier/pages/devices/devices.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonMessageOutputAirnotifierDevicesPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_pushnotifications_services_pushnotifications__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/pushnotifications/services/pushnotifications */ 70318);
/* harmony import */ var _services_airnotifier__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/airnotifier */ 77083);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../../core/components/button-with-spinner/button-with-spinner */ 76954);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

var _staticBlock;














function AddonMessageOutputAirnotifierDevicesPage_ng_container_14_ion_item_7_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "p")(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](3, 1, "core.currentdevice"));
  }
}
function AddonMessageOutputAirnotifierDevicesPage_ng_container_14_ion_item_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ion-item", 8)(1, "ion-label")(2, "p", 9)(3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](6, AddonMessageOutputAirnotifierDevicesPage_ng_container_14_ion_item_7_Conditional_6_Template, 4, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](9, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](10, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](11, "core-button-with-spinner", 10)(12, "ion-toggle", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtwoWayListener"]("ngModelChange", function AddonMessageOutputAirnotifierDevicesPage_ng_container_14_ion_item_7_Template_ion_toggle_ngModelChange_12_listener($event) {
      const device_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r1).$implicit;
      _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtwoWayBindingSet"](device_r2.enable, $event) || (device_r2.enable = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("ngModelChange", function AddonMessageOutputAirnotifierDevicesPage_ng_container_14_ion_item_7_Template_ion_toggle_ngModelChange_12_listener() {
      const device_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r2.enableDevice(device_r2, !!device_r2.enable));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const device_r2 = ctx.$implicit;
    const platform_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵclassProp"]("item-current", device_r2.current);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinterpolate1"]("device-", device_r2.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate2"]("", device_r2.name, " ", device_r2.model);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate2"](" (", platform_r4.platform, " ", device_r2.version, ") ");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](device_r2.current ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](9, 14, "core.lastmodified"), ": ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind2"](10, 16, device_r2.timemodified * 1000, "strftimedatetimeshort"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("loading", device_r2.updating);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtwoWayProperty"]("ngModel", device_r2.enable);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵattribute"]("aria-labelledby", "device-" + device_r2.id);
  }
}
function AddonMessageOutputAirnotifierDevicesPage_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "ion-item-divider", 6)(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "ion-card")(6, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](7, AddonMessageOutputAirnotifierDevicesPage_ng_container_14_ion_item_7_Template, 13, 19, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const platform_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](platform_r4.platform);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", platform_r4.devices);
  }
}
/**
 * Page that displays the list of devices.
 */
class AddonMessageOutputAirnotifierDevicesPage {
  constructor() {
    this.platformDevices = [];
    this.loaded = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.fetchDevices();
  }
  /**
   * Fetches the list of devices.
   *
   * @returns Promise resolved when done.
   */
  fetchDevices() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const devices = yield _services_airnotifier__WEBPACK_IMPORTED_MODULE_2__.AddonMessageOutputAirnotifier.getUserDevices();
        _this.formatDevices(devices);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_4__.CoreAlerts.showError(error);
      } finally {
        _this.loaded = true;
      }
    })();
  }
  /**
   * Add some calculated data for devices.
   *
   * @param devices Devices to format.
   */
  formatDevices(devices) {
    this.platformDevices = [];
    const formattedDevices = {};
    const pushId = _features_pushnotifications_services_pushnotifications__WEBPACK_IMPORTED_MODULE_1__.CorePushNotifications.getPushId();
    // Convert enabled to boolean and search current device.
    devices.forEach(device => {
      if (formattedDevices[device.platform] === undefined) {
        formattedDevices[device.platform] = {
          platform: device.platform,
          devices: []
        };
      }
      device.enable = !!device.enable;
      device.current = pushId === device.pushid;
      formattedDevices[device.platform].devices.push(device);
    });
    for (const platform in formattedDevices) {
      const devices = formattedDevices[platform];
      devices.devices.sort((a, b) => b.timemodified - a.timemodified);
      devices.platform = devices.platform.replace('-fcm', '');
      this.platformDevices.push(devices);
    }
  }
  /**
   * Update list of devices after a certain time. The purpose is to store the updated data, it won't be reflected in the view.
   */
  updateDevicesAfterDelay() {
    // Cancel pending updates.
    if (this.updateTimeout) {
      clearTimeout(this.updateTimeout);
    }
    this.updateTimeout = window.setTimeout(() => {
      this.updateTimeout = undefined;
      this.updateDevices();
    }, 5000);
  }
  /**
   * Fetch devices. The purpose is to store the updated data, it won't be reflected in the view.
   */
  updateDevices() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__.CorePromiseUtils.ignoreErrors(_services_airnotifier__WEBPACK_IMPORTED_MODULE_2__.AddonMessageOutputAirnotifier.invalidateUserDevices());
      yield _services_airnotifier__WEBPACK_IMPORTED_MODULE_2__.AddonMessageOutputAirnotifier.getUserDevices();
    })();
  }
  /**
   * Refresh the list of devices.
   *
   * @param refresher Refresher.
   */
  refreshDevices(refresher) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_3__.CorePromiseUtils.ignoreErrors(_services_airnotifier__WEBPACK_IMPORTED_MODULE_2__.AddonMessageOutputAirnotifier.invalidateUserDevices());
        yield _this2.fetchDevices();
      } finally {
        refresher?.complete();
      }
    })();
  }
  /**
   * Enable or disable a certain device.
   *
   * @param device The device object.
   * @param enable True to enable the device, false to disable it.
   */
  enableDevice(device, enable) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      device.updating = true;
      try {
        yield _services_airnotifier__WEBPACK_IMPORTED_MODULE_2__.AddonMessageOutputAirnotifier.enableDevice(device.id, enable);
        // Update the list of devices since it was modified.
        _this3.updateDevicesAfterDelay();
      } catch (error) {
        // Show error and revert change.
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_4__.CoreAlerts.showError(error);
        device.enable = !device.enable;
      } finally {
        device.updating = false;
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    // If there is a pending action to update devices, execute it right now.
    if (this.updateTimeout) {
      clearTimeout(this.updateTimeout);
      this.updateDevices();
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonMessageOutputAirnotifierDevicesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonMessageOutputAirnotifierDevicesPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: AddonMessageOutputAirnotifierDevicesPage,
    selectors: [["page-addon-message-output-airnotifier-devices"]],
    decls: 15,
    vars: 13,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "hideUntil"], [4, "ngFor", "ngForOf"], [1, "ion-text-wrap"], ["class", "ion-text-wrap", "lines", "none", 3, "item-current", 4, "ngFor", "ngForOf"], ["lines", "none", 1, "ion-text-wrap"], [1, "item-heading", 3, "id"], ["slot", "end", 3, "loading"], [3, "ngModelChange", "ngModel"]],
    template: function AddonMessageOutputAirnotifierDevicesPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](9, "ion-content")(10, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("ionRefresh", function AddonMessageOutputAirnotifierDevicesPage_Template_ion_refresher_ionRefresh_10_listener($event) {
          return ctx.refreshDevices($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](11, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](13, "core-loading", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](14, AddonMessageOutputAirnotifierDevicesPage_ng_container_14_Template, 8, 2, "ng-container", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](4, 7, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](8, 9, "addon.messageoutput_airnotifier.processorsettingsdesc"));
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](12, 11, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx.platformDevices);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonBackButton, _core_components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_11__.CoreButtonWithSpinnerComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_12__.CoreLoadingComponent, _core_directives_content__WEBPACK_IMPORTED_MODULE_13__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_15__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_messageoutput_airnotifier_pages_devices_devices_ts.js.map