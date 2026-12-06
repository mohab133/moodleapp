"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_course-contents-lazy_module_ts"],{

/***/ 50105
/*!*****************************************************************!*\
  !*** ./src/core/features/course/course-contents-lazy.module.ts ***!
  \*****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreCourseContentsLazyModule)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _features_course_course_contents_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/course-contents-routing.module */ 74117);
/* harmony import */ var _features_course_pages_contents_contents__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/pages/contents/contents */ 28643);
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
  const routes = (0,_features_course_course_contents_routing_module__WEBPACK_IMPORTED_MODULE_2__.resolveContentsRoutes)(injector);
  return [{
    path: '',
    component: _features_course_pages_contents_contents__WEBPACK_IMPORTED_MODULE_3__["default"],
    loadChildren: () => routes.children
  }, ...routes.siblings];
}
class CoreCourseContentsLazyModule {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseContentsLazyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseContentsLazyModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineNgModule"]({
    type: CoreCourseContentsLazyModule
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
//# sourceMappingURL=src_core_features_course_course-contents-lazy_module_ts.js.map