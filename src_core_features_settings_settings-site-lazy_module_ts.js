"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_settings_settings-site-lazy_module_ts"],{

/***/ 62876
/*!*****************************************************************!*\
  !*** ./src/core/features/settings/settings-site-lazy.module.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreettingsSiteLazyModule)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _app_app_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/app/app-routing.module */ 94114);
/* harmony import */ var _services_screen__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/screen */ 93417);
/* harmony import */ var _features_settings_settings_site_routing_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/settings/settings-site-routing.module */ 49450);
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
  const routes = (0,_features_settings_settings_site_routing_module__WEBPACK_IMPORTED_MODULE_4__.resolveSiteRoutes)(injector);
  const mobileRoutes = [{
    path: '',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0"), __webpack_require__.e("default-src_core_classes_items-management_list-items-manager_ts"), __webpack_require__.e("src_core_features_settings_pages_site_site_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @features/settings/pages/site/site */ 4222))
  }, ...routes.siblings];
  const tabletRoutes = [{
    path: '',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_classes_items-management_items-manager_ts-src_core_classes_items-management_-adf0e0"), __webpack_require__.e("default-src_core_classes_items-management_list-items-manager_ts"), __webpack_require__.e("src_core_features_settings_pages_site_site_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @features/settings/pages/site/site */ 4222)),
    loadChildren: () => routes.siblings
  }];
  return [...(0,_app_app_routing_module__WEBPACK_IMPORTED_MODULE_2__.conditionalRoutes)(mobileRoutes, () => _services_screen__WEBPACK_IMPORTED_MODULE_3__.CoreScreen.isMobile), ...(0,_app_app_routing_module__WEBPACK_IMPORTED_MODULE_2__.conditionalRoutes)(tabletRoutes, () => _services_screen__WEBPACK_IMPORTED_MODULE_3__.CoreScreen.isTablet)];
}
class CoreettingsSiteLazyModule {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreettingsSiteLazyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreettingsSiteLazyModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
    type: CoreettingsSiteLazyModule
  }), this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({
    providers: [{
      provide: _angular_router__WEBPACK_IMPORTED_MODULE_1__.ROUTES,
      multi: true,
      useFactory: buildRoutes,
      deps: [_angular_core__WEBPACK_IMPORTED_MODULE_0__.Injector]
    }]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_settings_settings-site-lazy_module_ts.js.map