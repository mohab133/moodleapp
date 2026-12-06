"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_classes_module-completion_ts"],{

/***/ 67840
/*!***************************************************************!*\
  !*** ./src/core/features/course/classes/module-completion.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleCompletionBaseComponent: () => (/* binding */ CoreCourseModuleCompletionBaseComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 12481);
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
 * Base class for completion components.
 */
class CoreCourseModuleCompletionBaseComponent {
  constructor() {
    this.completionChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter(); // Notify when completion changes.
  }
  /**
   * @inheritdoc
   */
  ngOnChanges(changes) {
    if (changes.completion && this.completion) {
      this.calculateData();
    }
  }
  /**
   * Calculate data to render the completion.
   */
  calculateData() {
    return;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseModuleCompletionBaseComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseModuleCompletionBaseComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: CoreCourseModuleCompletionBaseComponent,
    selectors: [["ng-component"]],
    inputs: {
      completion: "completion",
      moduleId: "moduleId",
      moduleName: "moduleName"
    },
    outputs: {
      completionChanged: "completionChanged"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵNgOnChangesFeature"]],
    decls: 0,
    vars: 0,
    template: function CoreCourseModuleCompletionBaseComponent_Template(rf, ctx) {},
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_course_classes_module-completion_ts.js.map