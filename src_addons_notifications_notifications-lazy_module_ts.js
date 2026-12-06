"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_notifications_notifications-lazy_module_ts"],{

/***/ 45414
/*!***************************************************************!*\
  !*** ./src/addons/notifications/notifications-lazy.module.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonNotificationsLazyModule)
/* harmony export */ });
/* harmony import */ var _app_app_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/app/app-routing.module */ 94114);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/mainmenu/mainmenu-tab-routing.module */ 42858);
/* harmony import */ var _services_screen__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/screen */ 93417);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./constants */ 30494);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);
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
    path: 'list',
    data: {
      mainMenuTabRoot: _constants__WEBPACK_IMPORTED_MODULE_5__.ADDONS_NOTIFICATIONS_MAIN_PAGE_NAME
    },
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0"), __webpack_require__.e("default-src_core_classes_items-management_list-items-manager_ts"), __webpack_require__.e("default-src_core_features_mainmenu_components_user-menu-button_user-menu-button_ts-src_core_f-c19cf4"), __webpack_require__.e("common"), __webpack_require__.e("src_addons_notifications_pages_list_list_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @addons/notifications/pages/list/list */ 54529)),
    loadChildren: () => (0,_app_app_routing_module__WEBPACK_IMPORTED_MODULE_0__.conditionalRoutes)([{
      path: ':id',
      loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0"), __webpack_require__.e("common"), __webpack_require__.e("src_addons_notifications_pages_notification_notification_ts-src_core_classes_items-management-99e30b")]).then(__webpack_require__.bind(__webpack_require__, /*! @addons/notifications/pages/notification/notification */ 16215))
    }], () => _services_screen__WEBPACK_IMPORTED_MODULE_4__.CoreScreen.isTablet)
  }, ...(0,_app_app_routing_module__WEBPACK_IMPORTED_MODULE_0__.conditionalRoutes)([{
    path: 'list/:id',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0"), __webpack_require__.e("common"), __webpack_require__.e("src_addons_notifications_pages_notification_notification_ts-src_core_classes_items-management-99e30b")]).then(__webpack_require__.bind(__webpack_require__, /*! @addons/notifications/pages/notification/notification */ 16215))
  }], () => _services_screen__WEBPACK_IMPORTED_MODULE_4__.CoreScreen.isMobile), {
    path: 'notification',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0"), __webpack_require__.e("common"), __webpack_require__.e("src_addons_notifications_pages_notification_notification_ts-src_core_classes_items-management-99e30b")]).then(__webpack_require__.bind(__webpack_require__, /*! @addons/notifications/pages/notification/notification */ 16215))
  }, ...(0,_features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_3__.buildTabMainRoutes)(injector, {
    redirectTo: 'list',
    pathMatch: 'full'
  })];
}
class AddonNotificationsLazyModule {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonNotificationsLazyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonNotificationsLazyModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineNgModule"]({
    type: AddonNotificationsLazyModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({
    providers: [{
      provide: _angular_router__WEBPACK_IMPORTED_MODULE_2__.ROUTES,
      multi: true,
      deps: [_angular_core__WEBPACK_IMPORTED_MODULE_1__.Injector],
      useFactory: buildRoutes
    }]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_notifications_notifications-lazy_module_ts.js.map