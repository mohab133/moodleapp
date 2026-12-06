"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_components_overview-item-completion_overview-item-completion_ts"],{

/***/ 52258
/*!**************************************************************************************************!*\
  !*** ./src/core/features/course/components/overview-item-completion/overview-item-completion.ts ***!
  \**************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseOverviewItemCompletionComponent: () => (/* binding */ CoreCourseOverviewItemCompletionComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _module_completion_module_completion__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../module-completion/module-completion */ 20644);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_course_services_course_overview__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/course/services/course-overview */ 5248);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);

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







function CoreCourseOverviewItemCompletionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "core-course-module-completion", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("completionChanged", function CoreCourseOverviewItemCompletionComponent_Conditional_0_Template_core_course_module_completion_completionChanged_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.onCompletionChanged());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("completion", ctx_r1.completion())("moduleName", ctx_r1.activity().name)("moduleId", ctx_r1.activity().cmid)("showCompletionConditions", true)("showManualCompletion", true);
  }
}
/**
 * Component to display module completion information in an overview item.
 */
class CoreCourseOverviewItemCompletionComponent {
  constructor() {
    var _this = this;
    this.courseId = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "courseId"
    }] : []));
    this.activity = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "activity"
    }] : []));
    this.item = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "item"
    }] : []));
    this.completion = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "completion"
    }] : []));
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.effect)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const activity = _this.activity();
      const item = _this.item();
      // @todo: This data could be calculated in the completion components to make them more reusable.
      const completion = yield _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_6__.CoreCourseHelper.loadOfflineCompletionData(activity.cmid, {
        ...item.parsedData,
        tracking: item.parsedData.isautomatic ? 2 /* CoreCourseModuleCompletionTracking.AUTOMATIC */ : 1 /* CoreCourseModuleCompletionTracking.MANUAL */,
        cmid: activity.cmid,
        courseId: _this.courseId()
      });
      _this.completion.set(completion);
    }));
  }
  /**
   * Completion has changed.
   */
  onCompletionChanged() {
    // Only invalidate the data, don't re-fetch it to decrease data usage.
    // This means that if a user then accesses the overview in offline he can see outdated info.
    _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_features_course_services_course_overview__WEBPACK_IMPORTED_MODULE_8__.CoreCourseOverview.invalidateInformation(this.courseId(), this.activity().modname));
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseOverviewItemCompletionComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseOverviewItemCompletionComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: CoreCourseOverviewItemCompletionComponent,
    selectors: [["core-course-overview-item-completion"]],
    inputs: {
      courseId: [1, "courseId"],
      activity: [1, "activity"],
      item: [1, "item"]
    },
    decls: 1,
    vars: 1,
    consts: [[3, "completion", "moduleName", "moduleId", "showCompletionConditions", "showManualCompletion"], [3, "completionChanged", "completion", "moduleName", "moduleId", "showCompletionConditions", "showManualCompletion"]],
    template: function CoreCourseOverviewItemCompletionComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](0, CoreCourseOverviewItemCompletionComponent_Conditional_0_Template, 1, 5, "core-course-module-completion", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.completion() ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _module_completion_module_completion__WEBPACK_IMPORTED_MODULE_5__.CoreCourseModuleCompletionComponent],
    styles: ["[_nghost-%COMP%]   core-course-module-completion[_ngcontent-%COMP%] {\n  margin-left: 0;\n  margin-right: 0;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvdXJzZS9jb21wb25lbnRzL292ZXJ2aWV3LWl0ZW0tY29tcGxldGlvbi9vdmVydmlldy1pdGVtLWNvbXBsZXRpb24uc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDSTtFQUNJLGNBQUE7RUFDQSxlQUFBO0FBQVIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgY29yZS1jb3Vyc2UtbW9kdWxlLWNvbXBsZXRpb24ge1xuICAgICAgICBtYXJnaW4tbGVmdDogMDtcbiAgICAgICAgbWFyZ2luLXJpZ2h0OiAwO1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_course_components_overview-item-completion_overview-item-completion_ts.js.map