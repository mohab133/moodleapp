"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_mainmenu_mainmenu-lazy_module_ts"],{

/***/ 41438
/*!************************************************************!*\
  !*** ./src/core/features/mainmenu/mainmenu-lazy.module.ts ***!
  \************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreMainMenuLazyModule)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _mainmenu_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./mainmenu-routing.module */ 16844);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./constants */ 36684);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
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
  const mainMenuRoutes = (0,_mainmenu_routing_module__WEBPACK_IMPORTED_MODULE_2__.resolveMainMenuRoutes)(injector);
  return [{
    path: '',
    loadComponent: () => __webpack_require__.e(/*! import() */ "default-src_core_features_mainmenu_components_user-menu-button_user-menu-button_ts-src_core_f-c19cf4").then(__webpack_require__.bind(__webpack_require__, /*! @features/mainmenu/pages/menu/menu */ 66929)),
    loadChildren: () => [{
      path: _constants__WEBPACK_IMPORTED_MODULE_3__.MAIN_MENU_HOME_PAGE_NAME,
      loadChildren: () => __webpack_require__.e(/*! import() */ "src_core_features_mainmenu_mainmenu-home-lazy_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./mainmenu-home-lazy.module */ 39850))
    }, {
      path: _constants__WEBPACK_IMPORTED_MODULE_3__.MAIN_MENU_MORE_PAGE_NAME,
      loadChildren: () => __webpack_require__.e(/*! import() */ "src_core_features_mainmenu_mainmenu-more-lazy_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./mainmenu-more-lazy.module */ 17896))
    }, ...mainMenuRoutes.children]
  }, ...mainMenuRoutes.siblings];
}
class CoreMainMenuLazyModule {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreMainMenuLazyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreMainMenuLazyModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineNgModule"]({
    type: CoreMainMenuLazyModule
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
//# sourceMappingURL=src_core_features_mainmenu_mainmenu-lazy_module_ts.js.map