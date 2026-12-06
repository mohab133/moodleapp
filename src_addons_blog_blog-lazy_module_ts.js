"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_blog_blog-lazy_module_ts"],{

/***/ 2920
/*!*********************************************!*\
  !*** ./src/addons/blog/blog-lazy.module.ts ***!
  \*********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ AddonBlogLazyModule)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/mainmenu/mainmenu-tab-routing.module */ 42858);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./constants */ 37184);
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
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_mainmenu_components_user-menu-button_user-menu-button_ts-src_core_f-c19cf4"), __webpack_require__.e("default-src_core_features_tag_components_list_list_ts"), __webpack_require__.e("src_addons_blog_pages_index_index_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/index/index */ 10693)),
    data: {
      mainMenuTabRoot: _constants__WEBPACK_IMPORTED_MODULE_3__.ADDON_BLOG_MAINMENU_PAGE_NAME
    }
  }, {
    path: 'edit/:id',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_editor_components_rich-text-editor_rich-text-editor_ts"), __webpack_require__.e("src_addons_blog_pages_edit-entry_edit-entry_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/edit-entry/edit-entry */ 70885)),
    canDeactivate: [_guards_can_leave__WEBPACK_IMPORTED_MODULE_4__.canLeaveGuard]
  }, ...(0,_features_mainmenu_mainmenu_tab_routing_module__WEBPACK_IMPORTED_MODULE_2__.buildTabMainRoutes)(injector, {
    redirectTo: 'index',
    pathMatch: 'full'
  })];
}
class AddonBlogLazyModule {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonBlogLazyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonBlogLazyModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
    type: AddonBlogLazyModule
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
//# sourceMappingURL=src_addons_blog_blog-lazy_module_ts.js.map