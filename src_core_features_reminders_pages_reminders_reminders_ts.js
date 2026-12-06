"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_reminders_pages_reminders_reminders_ts"],{

/***/ 86170
/*!******************************************************************!*\
  !*** ./src/core/features/reminders/pages/reminders/reminders.ts ***!
  \******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreRemindersListPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/reminders/services/reminders */ 21604);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _addons_calendar_services_calendar_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @addons/calendar/services/calendar-helper */ 68581);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _features_reminders_constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/reminders/constants */ 43959);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../components/mod-icon/mod-icon */ 32572);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_link__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../directives/link */ 23007);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _pipes_format_date__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../pipes/format-date */ 59528);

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



















const _forTrack0 = ($index, $item) => $item.id;
function CoreRemindersListPage_For_14_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "core-mod-icon", 7);
  }
  if (rf & 2) {
    const reminder_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("modname", reminder_r1.moduleName)("colorize", false);
  }
}
function CoreRemindersListPage_For_14_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "ion-icon", 8);
  }
  if (rf & 2) {
    const reminder_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("name", reminder_r1.icon);
  }
}
function CoreRemindersListPage_For_14_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const reminder_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, reminder_r1.scheduledTime * 1000));
  }
}
function CoreRemindersListPage_For_14_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreRemindersListPage_For_14_Conditional_7_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r2);
      const reminder_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r2.openReminder(reminder_r1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "ion-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "core.view"));
  }
}
function CoreRemindersListPage_For_14_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "ion-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const reminder_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("href", reminder_r1.url)("capture", true)("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 3, "core.view"));
  }
}
function CoreRemindersListPage_For_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-item", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](1, CoreRemindersListPage_For_14_Conditional_1_Template, 1, 2, "core-mod-icon", 7)(2, CoreRemindersListPage_For_14_Conditional_2_Template, 1, 1, "ion-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "ion-label")(4, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](6, CoreRemindersListPage_For_14_Conditional_6_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](7, CoreRemindersListPage_For_14_Conditional_7_Template, 3, 3, "ion-button", 10)(8, CoreRemindersListPage_For_14_Conditional_8_Template, 3, 5, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const reminder_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("item-dimmed", reminder_r1.passed);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](reminder_r1.reminderType === "activity" ? 1 : reminder_r1.icon ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](reminder_r1.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](reminder_r1.scheduledTime ? 6 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](reminder_r1.reminderType === "event" ? 7 : reminder_r1.url ? 8 : -1);
  }
}
function CoreRemindersListPage_ForEmpty_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "core-empty-box", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "core.reminders.noreminders"));
  }
}
/**
 * Page to display reminders stored.
 */
class CoreRemindersListPage {
  constructor() {
    this.reminders = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.signal)([], ...(ngDevMode ? [{
      debugName: "reminders"
    }] : []));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this.load();
    })();
  }
  /**
   * Refresh the list of reminders.
   *
   * @param refresher Refresher element.
   */
  doRefresh(refresher) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this2.load();
      } finally {
        refresher?.complete();
      }
    })();
  }
  /**
   * Load the list of reminders and related information.
   */
  load() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const now = _static_time__WEBPACK_IMPORTED_MODULE_8__.CoreTime.timestamp();
      try {
        const reminders = yield _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_3__.CoreReminders.getAllReminders();
        const defaultTime = yield _features_reminders_services_reminders__WEBPACK_IMPORTED_MODULE_3__.CoreReminders.getDefaultNotificationTime();
        const wsOptions = {
          readingStrategy: 1 /* CoreSitesReadingStrategy.PREFER_CACHE */
        };
        let remindersToDisplay = yield Promise.all(reminders.map(/*#__PURE__*/function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (reminder) {
            const reminderToDisplay = {
              ...reminder
            };
            const timebefore = reminder.timebefore === _features_reminders_constants__WEBPACK_IMPORTED_MODULE_7__.REMINDERS_DEFAULT_REMINDER_TIMEBEFORE ? defaultTime : reminder.timebefore;
            if (timebefore === _features_reminders_constants__WEBPACK_IMPORTED_MODULE_7__.REMINDERS_DISABLED) {
              // Notification is disabled.
              reminderToDisplay.passed = true;
              reminderToDisplay.scheduledTime = undefined;
              return reminderToDisplay;
            }
            reminderToDisplay.scheduledTime = reminderToDisplay.time - timebefore;
            if (reminderToDisplay.scheduledTime < now) {
              reminderToDisplay.passed = true;
            }
            try {
              let mod = undefined;
              switch (reminderToDisplay.component) {
                case 'AddonCalendarEvents':
                  reminderToDisplay.reminderType = 'event';
                  reminderToDisplay.icon = _addons_calendar_services_calendar_helper__WEBPACK_IMPORTED_MODULE_5__.AddonCalendarHelper.getEventIcon(reminderToDisplay.type) || _addons_calendar_services_calendar_helper__WEBPACK_IMPORTED_MODULE_5__.AddonCalendarHelper.getEventIcon('course');
                  reminderToDisplay.url = ''; // We want to open the event.
                  break;
                case 'course':
                  reminderToDisplay.reminderType = 'course';
                  reminderToDisplay.icon = 'fas-graduation-cap';
                  break;
                default:
                  mod = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_6__.CoreCourse.getModuleBasicInfo(reminderToDisplay.instanceId, wsOptions);
                  reminderToDisplay.reminderType = 'activity';
                  reminderToDisplay.moduleName = mod.modname;
              }
            } catch {
              // Ignore errors, we just won't show the icon or module name.
            }
            return reminderToDisplay;
          });
          return function (_x) {
            return _ref.apply(this, arguments);
          };
        }()));
        remindersToDisplay = remindersToDisplay.filter(reminder => reminder.scheduledTime !== undefined).sort((a, b) => (a.scheduledTime ?? 0) - (b.scheduledTime ?? 0));
        _this3.reminders.set(remindersToDisplay);
      } catch {
        _this3.reminders.set([]);
      }
    })();
  }
  /**
   * Navigate to the reminder event.
   *
   * @param reminder Reminder to open.
   */
  openReminder(reminder) {
    if (reminder.reminderType === 'event') {
      _services_navigator__WEBPACK_IMPORTED_MODULE_4__.CoreNavigator.navigateToSitePath(`/calendar/event/${reminder.instanceId}`);
      return;
    }
    // Not implemented, shouldn't happen.
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreRemindersListPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreRemindersListPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: CoreRemindersListPage,
    selectors: [["page-core-reminders-list"]],
    decls: 16,
    vars: 11,
    consts: [["slot", "start"], [3, "text"], ["slot", "fixed", 3, "ionRefresh"], [3, "pullingText"], [1, "ion-text-wrap", 3, "item-dimmed"], ["icon", "fas-bell", 3, "message"], [1, "ion-text-wrap"], ["slot", "start", 3, "modname", "colorize"], ["aria-hidden", "true", "slot", "start", 3, "name"], [1, "item-heading"], ["fill", "clear", "slot", "end", "color", "primary", 3, "ariaLabel"], ["fill", "clear", "slot", "end", "color", "primary", "core-link", "", 3, "href", "capture", "ariaLabel"], ["fill", "clear", "slot", "end", "color", "primary", 3, "click", "ariaLabel"], ["name", "fas-eye", "aria-hidden", "true", "slot", "icon-only"]],
    template: function CoreRemindersListPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "ion-content")(9, "ion-refresher", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ionRefresh", function CoreRemindersListPage_Template_ion_refresher_ionRefresh_9_listener($event) {
          return ctx.doRefresh($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](10, "ion-refresher-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](12, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeaterCreate"](13, CoreRemindersListPage_For_14_Template, 9, 6, "ion-item", 4, _forTrack0, false, CoreRemindersListPage_ForEmpty_15_Template, 2, 3, "core-empty-box", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 5, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](7, 7, "core.reminders.scheduledreminders"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](11, 9, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrepeater"](ctx.reminders());
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_2__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_12__.CoreEmptyBoxComponent, _components_mod_icon_mod_icon__WEBPACK_IMPORTED_MODULE_13__.CoreModIconComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__.CoreFaIconDirective, _directives_link__WEBPACK_IMPORTED_MODULE_15__.CoreLinkDirective, _directives_content__WEBPACK_IMPORTED_MODULE_16__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_17__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_18__.TranslatePipe, _pipes_format_date__WEBPACK_IMPORTED_MODULE_19__.CoreFormatDatePipe],
    styles: ["[_nghost-%COMP%]   core-mod-icon[_ngcontent-%COMP%] {\n  --module-icon-padding: 0px;\n  --size: 24px;\n  --margin-end: 32px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3JlbWluZGVycy9wYWdlcy9yZW1pbmRlcnMvcmVtaW5kZXJzLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDSSwwQkFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtBQUFSIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAgIGNvcmUtbW9kLWljb24ge1xuICAgICAgICAtLW1vZHVsZS1pY29uLXBhZGRpbmc6IDBweDtcbiAgICAgICAgLS1zaXplOiAyNHB4O1xuICAgICAgICAtLW1hcmdpbi1lbmQ6IDMycHg7XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_reminders_pages_reminders_reminders_ts.js.map