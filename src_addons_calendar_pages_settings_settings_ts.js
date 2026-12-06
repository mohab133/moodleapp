"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_calendar_pages_settings_settings_ts"],{

/***/ 43743
/*!********************************************************!*\
  !*** ./src/addons/calendar/pages/settings/settings.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCalendarSettingsPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/reminders/services/reminders */ 21604);
/* harmony import */ var _features_reminders_constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/reminders/constants */ 43959);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;









function AddonCalendarSettingsPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "ion-item")(1, "ion-select", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtwoWayListener"]("ngModelChange", function AddonCalendarSettingsPage_Conditional_11_Template_ion_select_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtwoWayBindingSet"](ctx_r1.defaultTimeLabel, $event) || (ctx_r1.defaultTimeLabel = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function AddonCalendarSettingsPage_Conditional_11_Template_ion_select_click_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.changeDefaultTime($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "ion-select-option", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.defaultTimeLabel);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("label", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](2, 4, "addon.calendar.defaultnotificationtime"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", ctx_r1.defaultTimeLabel);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx_r1.defaultTimeLabel);
  }
}
/**
 * Page that displays the calendar settings.
 */
class AddonCalendarSettingsPage {
  constructor() {
    this.defaultTimeLabel = '';
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.updateDefaultTimeLabel();
    })();
  }
  /**
   * Change default time.
   *
   * @param e Event.
   * @returns Promise resolved when done.
   */
  changeDefaultTime(e) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.stopPropagation();
      e.stopImmediatePropagation();
      e.preventDefault();
      const {
        CoreRemindersSetReminderMenuComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_reminders_components_set-reminder-menu_set-reminder-menu_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/reminders/components/set-reminder-menu/set-reminder-menu */ 64260));
      const reminderTime = yield _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_1__.CorePopovers.open({
        component: CoreRemindersSetReminderMenuComponent,
        componentProps: {
          initialValue: _this2.defaultTime,
          noReminderLabel: 'core.settings.disabled'
        },
        event: e
      });
      if (reminderTime === undefined) {
        // User canceled.
        return;
      }
      yield _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_2__.CoreReminders.setDefaultNotificationTime(reminderTime.timeBefore ?? _features_reminders_constants__WEBPACK_IMPORTED_MODULE_3__.REMINDERS_DISABLED);
      _this2.updateDefaultTimeLabel();
    })();
  }
  /**
   * Update default time label.
   */
  updateDefaultTimeLabel() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.defaultTime = yield _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_2__.CoreReminders.getDefaultNotificationTime();
      const defaultTime = _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_2__.CoreRemindersService.convertSecondsToValueAndUnit(_this3.defaultTime);
      _this3.defaultTimeLabel = _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_2__.CoreReminders.getUnitValueLabel(defaultTime.value, defaultTime.unit);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCalendarSettingsPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCalendarSettingsPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: AddonCalendarSettingsPage,
    selectors: [["page-addon-calendar-settings"]],
    decls: 12,
    vars: 7,
    consts: [["slot", "start"], [3, "text"], [3, "ngModelChange", "click", "ngModel", "label"], [3, "value"]],
    template: function AddonCalendarSettingsPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "ion-content")(10, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditionalCreate"](11, AddonCalendarSettingsPage_Conditional_11_Template, 5, 6, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](4, 3, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](8, 5, "core.settings.settings"));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditional"](ctx.defaultTimeLabel ? 11 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonSelect, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonSelectOption, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonBackButton, _core_directives_content__WEBPACK_IMPORTED_MODULE_9__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_calendar_pages_settings_settings_ts.js.map