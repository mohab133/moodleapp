"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_directives_download-module-main-file_ts"],{

/***/ 33865
/*!**************************************************************************!*\
  !*** ./src/core/features/course/directives/download-module-main-file.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseDownloadModuleMainFileDirective: () => (/* binding */ CoreCourseDownloadModuleMainFileDirective)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_course_prefetch__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../services/course-prefetch */ 90964);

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
 * Directive to allow downloading and open the main file of a module.
 * When the item with this directive is clicked, the module will be downloaded (if needed) and opened.
 * This is meant for modules like mod_resource.
 *
 * This directive must receive either a module or a moduleId. If no files are provided, it will use module.contents.
 */
class CoreCourseDownloadModuleMainFileDirective {
  constructor() {
    this.options = {};
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef).nativeElement;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    this.element.addEventListener('click', /*#__PURE__*/function () {
      var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (ev) {
        if (!_this.module && !_this.moduleId) {
          return;
        }
        ev.preventDefault();
        ev.stopPropagation();
        const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_4__.CoreLoadings.show();
        const courseId = _this.courseId ? Number(_this.courseId) : undefined;
        try {
          if (!_this.module) {
            const moduleId = Number(_this.moduleId);
            if (!moduleId) {
              return;
            }
            _this.module = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getModule(moduleId, courseId);
          }
          const componentId = _this.componentId ? Number(_this.componentId) : _this.module.id;
          yield _services_course_prefetch__WEBPACK_IMPORTED_MODULE_7__.CoreCoursePrefetch.downloadModuleAndOpenFile(_this.module, courseId ?? _this.module.course, _this.component, componentId, _this.files, undefined, _this.options);
        } catch (error) {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_5__.CoreAlerts.showError(error, {
            default: _singletons__WEBPACK_IMPORTED_MODULE_6__.Translate.instant('core.errordownloading')
          });
        } finally {
          modal.dismiss();
        }
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseDownloadModuleMainFileDirective_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseDownloadModuleMainFileDirective)();
  }, this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineDirective"]({
    type: CoreCourseDownloadModuleMainFileDirective,
    selectors: [["", "core-course-download-module-main-file", ""]],
    inputs: {
      module: "module",
      moduleId: "moduleId",
      courseId: "courseId",
      component: "component",
      componentId: "componentId",
      files: "files",
      options: "options"
    }
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_course_directives_download-module-main-file_ts.js.map