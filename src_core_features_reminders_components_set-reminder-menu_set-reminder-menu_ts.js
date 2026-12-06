"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_reminders_components_set-reminder-menu_set-reminder-menu_ts"],{

/***/ 64260
/*!***************************************************************************************!*\
  !*** ./src/core/features/reminders/components/set-reminder-menu/set-reminder-menu.ts ***!
  \***************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreRemindersSetReminderMenuComponent: () => (/* binding */ CoreRemindersSetReminderMenuComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/reminders/services/reminders */ 21604);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_reminders_constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/reminders/constants */ 43959);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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












const _forTrack0 = ($index, $item) => $item.radioValue;
function CoreRemindersSetReminderMenuComponent_For_9_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "ion-icon", 2);
  }
}
function CoreRemindersSetReminderMenuComponent_For_9_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreRemindersSetReminderMenuComponent_For_9_Conditional_0_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const option_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.setReminder(option_r2.radioValue));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "ion-label")(2, "p", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](4, CoreRemindersSetReminderMenuComponent_For_9_Conditional_0_Conditional_4_Template, 1, 0, "ion-icon", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-selected", ctx_r2.currentValue() === option_r2.radioValue);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](option_r2.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r2.currentValue() === option_r2.radioValue ? 4 : -1);
  }
}
function CoreRemindersSetReminderMenuComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](0, CoreRemindersSetReminderMenuComponent_For_9_Conditional_0_Template, 5, 4, "ion-item", 4);
  }
  if (rf & 2) {
    const option_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](option_r2.enabled ? 0 : -1);
  }
}
function CoreRemindersSetReminderMenuComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "ion-icon", 2);
  }
}
function CoreRemindersSetReminderMenuComponent_Conditional_18_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "ion-icon", 2);
  }
}
function CoreRemindersSetReminderMenuComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreRemindersSetReminderMenuComponent_Conditional_18_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.disableReminder());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "ion-label")(2, "p", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](5, CoreRemindersSetReminderMenuComponent_Conditional_18_Conditional_5_Template, 1, 0, "ion-icon", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-selected", ctx_r2.currentValue() === "disabled");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](4, 4, ctx_r2.noReminderLabel()));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx_r2.currentValue() === "disabled" ? 5 : -1);
  }
}
/**
 * This component is meant to display a popover with the reminder options.
 */
class CoreRemindersSetReminderMenuComponent {
  constructor() {
    this.initialValue = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "initialValue"
    }] : []));
    this.eventTime = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "eventTime"
    }] : []));
    this.noReminderLabel = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)('', ...(ngDevMode ? [{
      debugName: "noReminderLabel"
    }] : []));
    this.currentValue = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('0m', ...(ngDevMode ? [{
      debugName: "currentValue"
    }] : []));
    this.customLabel = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('', ...(ngDevMode ? [{
      debugName: "customLabel"
    }] : []));
    this.customValue = 10;
    this.customUnits = _features_reminders_constants__WEBPACK_IMPORTED_MODULE_8__.CoreRemindersUnits.MINUTE;
    this.presetOptions = [{
      radioValue: '0m',
      value: 0,
      unit: _features_reminders_constants__WEBPACK_IMPORTED_MODULE_8__.CoreRemindersUnits.MINUTE,
      label: '',
      enabled: true
    }, {
      radioValue: '1h',
      value: 1,
      unit: _features_reminders_constants__WEBPACK_IMPORTED_MODULE_8__.CoreRemindersUnits.HOUR,
      label: '',
      enabled: true
    }, {
      radioValue: '12h',
      value: 12,
      unit: _features_reminders_constants__WEBPACK_IMPORTED_MODULE_8__.CoreRemindersUnits.HOUR,
      label: '',
      enabled: true
    }, {
      radioValue: '1d',
      value: 1,
      unit: _features_reminders_constants__WEBPACK_IMPORTED_MODULE_8__.CoreRemindersUnits.DAY,
      label: '',
      enabled: true
    }];
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.presetOptions.forEach(option => {
        option.label = _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_3__.CoreReminders.getUnitValueLabel(option.value, option.unit);
        option.enabled = _this.isValidTime(option.unit, option.value);
      });
      const initialValue = _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_3__.CoreRemindersService.convertSecondsToValueAndUnit(_this.initialValue());
      if (initialValue.value === _features_reminders_constants__WEBPACK_IMPORTED_MODULE_8__.REMINDERS_DISABLED) {
        _this.currentValue.set('disabled');
        return;
      }
      // Search if it's one of the preset options.
      const option = _this.presetOptions.find(option => option.value === initialValue?.value && option.unit === initialValue.unit);
      if (option) {
        _this.currentValue.set(option.radioValue);
      } else {
        // It's a custom value.
        _this.setCurrentCustomValue(initialValue);
      }
    })();
  }
  /**
   * Set the reminder.
   *
   * @param value Value to set.
   */
  setReminder(value) {
    const option = this.presetOptions.find(option => option.radioValue === value);
    if (!option) {
      _singletons__WEBPACK_IMPORTED_MODULE_6__.PopoverController.dismiss();
      return;
    }
    _singletons__WEBPACK_IMPORTED_MODULE_6__.PopoverController.dismiss({
      timeBefore: option.unit * option.value
    });
  }
  /**
   * Disable the reminder.
   */
  disableReminder() {
    _singletons__WEBPACK_IMPORTED_MODULE_6__.PopoverController.dismiss({
      timeBefore: undefined
    });
  }
  /**
   * Check the time is on the future.
   *
   * @param unit Time unit.
   * @param value Time value.
   * @returns Whether is a valid time or not.
   */
  isValidTime(unit, value) {
    const eventTime = this.eventTime();
    if (!eventTime) {
      return true;
    }
    const timebefore = unit * value;
    return (eventTime - timebefore) * 1000 > Date.now();
  }
  /**
   * Custom value input clicked.
   *
   * @param ev Click event.
   */
  setCustom(ev) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      ev.stopPropagation();
      ev.preventDefault();
      const {
        CoreRemindersSetReminderCustomComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_reminders_components_set-reminder-custom_set-reminder-custom_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../set-reminder-custom/set-reminder-custom */ 42492));
      const reminderTime = yield _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_4__.CorePopovers.open({
        component: CoreRemindersSetReminderCustomComponent,
        componentProps: {
          customValue: _this2.customValue,
          customUnits: _this2.customUnits
        },
        waitForDismissCompleted: true // To be able to close parent popup.
      });
      if (reminderTime === undefined) {
        // User canceled.
        return;
      }
      _this2.setCurrentCustomValue(reminderTime);
      // Let the dimissed popover to be removed.
      yield _static_wait__WEBPACK_IMPORTED_MODULE_5__.CoreWait.nextTick();
      _singletons__WEBPACK_IMPORTED_MODULE_6__.PopoverController.dismiss({
        timeBefore: Math.abs(_this2.customValue) * _this2.customUnits
      });
    })();
  }
  /**
   * Set the current custom value.
   *
   * @param reminderTime Reminder value and unit.
   */
  setCurrentCustomValue(reminderTime) {
    this.currentValue.set('custom');
    this.customValue = reminderTime.value;
    this.customUnits = reminderTime.unit;
    this.customLabel.set(_features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_3__.CoreReminders.getUnitValueLabel(this.customValue, this.customUnits));
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreRemindersSetReminderMenuComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreRemindersSetReminderMenuComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: CoreRemindersSetReminderMenuComponent,
    selectors: [["ng-component"]],
    inputs: {
      initialValue: [1, "initialValue"],
      eventTime: [1, "eventTime"],
      noReminderLabel: [1, "noReminderLabel"]
    },
    decls: 19,
    vars: 11,
    consts: [["button", "", 1, "ion-text-wrap", 3, "click", "detail"], [1, "item-heading"], ["name", "fas-check", "slot", "end", "aria-hidden", "true"], ["button", "", 1, "ion-text-wrap", "text-danger", "border-top", 3, "detail"], ["button", "", 1, "ion-text-wrap", 3, "detail"], ["button", "", 1, "ion-text-wrap", "text-danger", "border-top", 3, "click", "detail"]],
    template: function CoreRemindersSetReminderMenuComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "ion-content")(7, "ion-content");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeaterCreate"](8, CoreRemindersSetReminderMenuComponent_For_9_Template, 1, 1, null, null, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "ion-item", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreRemindersSetReminderMenuComponent_Template_ion_item_click_10_listener($event) {
          return ctx.setCustom($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "ion-label")(12, "p", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](17, CoreRemindersSetReminderMenuComponent_Conditional_17_Template, 1, 0, "ion-icon", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](18, CoreRemindersSetReminderMenuComponent_Conditional_18_Template, 6, 6, "ion-item", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](5, 7, "core.reminders.setareminder"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrepeater"](ctx.presetOptions);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("detail", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-selected", ctx.currentValue() === "custom");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](14, 9, "core.reminders.custom"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx.customLabel());
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.currentValue() === "custom" ? 17 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.noReminderLabel() ? 18 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonToolbar, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_11__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_12__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_13__.TranslatePipe],
    styles: ["ion-item.border-top[_ngcontent-%COMP%] {\n  border-top: 1px solid var(--stroke);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3JlbWluZGVycy9jb21wb25lbnRzL3NldC1yZW1pbmRlci1tZW51L3NldC1yZW1pbmRlci1tZW51LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxtQ0FBQTtBQUNKIiwic291cmNlc0NvbnRlbnQiOlsiaW9uLWl0ZW0uYm9yZGVyLXRvcCB7XG4gICAgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHZhcigtLXN0cm9rZSk7XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_reminders_components_set-reminder-menu_set-reminder-menu_ts.js.map