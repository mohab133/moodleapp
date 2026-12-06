"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_course-lazy_module_ts"],{

/***/ 81560
/*!********************************************************!*\
  !*** ./src/core/features/course/course-lazy.module.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreCourseLazyModule)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 85422);
/* harmony import */ var _features_course_course_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/course-routing.module */ 69342);
/* harmony import */ var _services_course_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./services/course-helper */ 94247);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./constants */ 86123);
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
  const indexRoutes = (0,_features_course_course_routing_module__WEBPACK_IMPORTED_MODULE_2__.resolveIndexRoutes)(injector);
  return [{
    path: _constants__WEBPACK_IMPORTED_MODULE_4__.CORE_COURSE_INDEX_PATH,
    loadChildren: () => [{
      path: '',
      loadComponent: () => __webpack_require__.e(/*! import() */ "src_core_features_course_pages_index_index_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/course/pages/index/index */ 74838)),
      data: {
        isCourseIndex: true
      },
      loadChildren: () => indexRoutes.children
    }, ...indexRoutes.siblings],
    data: {
      checkForcedLanguage: _constants__WEBPACK_IMPORTED_MODULE_4__.CoreCourseForceLanguageSource.COURSE
    }
  }, {
    path: ':courseId/:cmId/module-preview',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_reminders_components_date_date_ts"), __webpack_require__.e("default-src_core_features_course_components_module-completion_module-completion_ts"), __webpack_require__.e("default-src_core_features_course_components_module-navigation_module-navigation_ts"), __webpack_require__.e("default-src_core_features_course_components_module-info_module-info_ts"), __webpack_require__.e("src_core_features_course_pages_module-preview_module-preview_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @features/course/pages/module-preview/module-preview */ 97866)),
    data: {
      checkForcedLanguage: _constants__WEBPACK_IMPORTED_MODULE_4__.CoreCourseForceLanguageSource.COURSE
    }
  }, {
    path: ':courseId/list-mod-type',
    loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_core_features_reminders_components_date_date_ts"), __webpack_require__.e("default-src_core_features_course_components_module-completion_module-completion_ts"), __webpack_require__.e("default-src_core_features_course_components_module-completion-legacy_module-completion-legacy_ts"), __webpack_require__.e("default-src_core_features_course_components_module_module_ts"), __webpack_require__.e("src_core_features_course_pages_list-mod-type_list-mod-type_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! @features/course/pages/list-mod-type/list-mod-type */ 29982)),
    data: {
      checkForcedLanguage: _constants__WEBPACK_IMPORTED_MODULE_4__.CoreCourseForceLanguageSource.COURSE
    }
  }, {
    path: ':courseId/summary',
    loadComponent: () => _services_course_helper__WEBPACK_IMPORTED_MODULE_3__.CoreCourseHelper.getCourseSummaryPage(),
    data: {
      checkForcedLanguage: _constants__WEBPACK_IMPORTED_MODULE_4__.CoreCourseForceLanguageSource.COURSE
    }
  }];
}
class CoreCourseLazyModule {
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseLazyModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseLazyModule)();
  }, this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineNgModule"]({
    type: CoreCourseLazyModule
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
//# sourceMappingURL=src_core_features_course_course-lazy_module_ts.js.map