"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_mainmenu_mainmenu-home-lazy_module_ts"],{

/***/ 39850
/*!*****************************************************************!*\
  !*** ./src/core/features/mainmenu/mainmenu-home-lazy.module.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreMainMenuHomeLazyModule)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/mainmenu/mainmenu-tab-routing.module */ 42858);
/* harmony import */ var _features_mainmenu_mainmenu_home_routing_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/mainmenu/mainmenu-home-routing.module */ 69984);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./constants */ 36684);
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
  const routes = (0,_features_mainmenu_mainmenu_home_routing_module__WEBPACK_IMPORTED_MODULE_3__.resolveHomeRoutes)(injector);
  return [...(0,_features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_2__.buildTabMainRoutes)(injector, {
    path: '',
    data: {
      mainMenuTabRoot: _constants__WEBPACK_IMPORTED_MODULE_4__.MAIN_MENU_HOME_PAGE_NAME
    },
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_mainmenu_components_user-menu-button_user-menu-button_ts-src_core_f-c19cf4"), __webpack_require__.e("default-src_core_components_site-logo_site-logo_ts"), __webpack_require__.e("src_core_features_mainmenu_pages_home_home_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @features/mainmenu/pages/home/home */ 15025)),
    children: routes.children
  }), ...routes.siblings];
}
class CoreMainMenuHomeLazyModule {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreMainMenuHomeLazyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreMainMenuHomeLazyModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
    type: CoreMainMenuHomeLazyModule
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
//# sourceMappingURL=src_core_features_mainmenu_mainmenu-home-lazy_module_ts.js.map