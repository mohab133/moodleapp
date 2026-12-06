"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_calendar_calendar-lazy_module_ts"],{

/***/ 23316
/*!*****************************************************!*\
  !*** ./src/addons/calendar/calendar-lazy.module.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonCalendarLazyModule)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/mainmenu/mainmenu-tab-routing.module */ 42858);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./constants */ 99234);
/* harmony import */ var _guards_can_leave__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @guards/can-leave */ 6007);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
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
 * Build module routes.
 *
 * @param injector Injector.
 * @returns Routes.
 */
function buildRoutes(injector) {
  return [{
    path: 'index',
    data: {
      mainMenuTabRoot: _constants__WEBPACK_IMPORTED_MODULE_3__.ADDON_CALENDAR_PAGE_NAME
    },
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_mainmenu_components_user-menu-button_user-menu-button_ts-src_core_f-c19cf4"), __webpack_require__.e("default-src_addons_calendar_components_calendar-event-card_calendar-event-card_ts-src_core_cl-480cb7"), __webpack_require__.e("src_addons_calendar_pages_index_index_ts-src_core_classes_items-management_items-manager-sour-06efe5")]).then(__webpack_require__.bind(__webpack_require__, /*! @addons/calendar/pages/index */ 28327))
  }, {
    path: 'calendar-settings',
    loadComponent: () => __webpack_require__.e(/*! import() */ "src_addons_calendar_pages_settings_settings_ts").then(__webpack_require__.bind(__webpack_require__, /*! @addons/calendar/pages/settings/settings */ 43743))
  }, {
    path: 'day',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0"), __webpack_require__.e("default-src_addons_calendar_components_calendar-event-card_calendar-event-card_ts-src_core_cl-480cb7"), __webpack_require__.e("common"), __webpack_require__.e("src_addons_calendar_pages_day_day_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @addons/calendar/pages/day/day */ 98587))
  }, {
    path: 'event/:id',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0"), __webpack_require__.e("common"), __webpack_require__.e("src_addons_calendar_pages_event_event_ts-src_core_classes_items-management_routed-items-manager_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @addons/calendar/pages/event/event */ 30759))
  }, {
    path: 'edit/:eventId',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_editor_components_rich-text-editor_rich-text-editor_ts"), __webpack_require__.e("src_addons_calendar_pages_edit-event_edit-event_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @addons/calendar/pages/edit-event/edit-event */ 95391)),
    canDeactivate: [_guards_can_leave__WEBPACK_IMPORTED_MODULE_4__.canLeaveGuard]
  }, ...(0,_features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_2__.buildTabMainRoutes)(injector, {
    redirectTo: 'index',
    pathMatch: 'full'
  })];
}
class AddonCalendarLazyModule {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonCalendarLazyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonCalendarLazyModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
    type: AddonCalendarLazyModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({
    providers: [{
      provide: _angular_router__WEBPACK_IMPORTED_MODULE_1__.ROUTES,
      multi: true,
      deps: [_angular_core__WEBPACK_IMPORTED_MODULE_0__.Injector],
      useFactory: buildRoutes
    }]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_calendar_calendar-lazy_module_ts.js.map