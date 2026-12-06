"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_course_components_module-completion_module-completion_ts"],{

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

/***/ },

/***/ 20644
/*!************************************************************************************!*\
  !*** ./src/core/features/course/components/module-completion/module-completion.ts ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseModuleCompletionComponent: () => (/* binding */ CoreCourseModuleCompletionComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_classes_module_completion__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/classes/module-completion */ 67840);
/* harmony import */ var _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/overlays/popovers */ 24813);
/* harmony import */ var _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course-helper */ 94247);
/* harmony import */ var _features_user_services_user__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/user/services/user */ 98870);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;













function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_0_Conditional_0_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.completionClicked($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](4, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "core.course.todo"), " ");
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_0_Conditional_1_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.completionClicked($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "ion-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](5, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 1, "core.course.done"), " ");
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_0_Conditional_0_Template, 5, 3, "ion-button", 2)(1, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_0_Conditional_1_Template, 6, 3, "ion-button", 3);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](!ctx_r1.completed ? 0 : 1);
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "core.course.manualcompletionnotsynced"));
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_0_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.completionClicked($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "ion-icon", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](4, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_0_Conditional_4_Template, 2, 3, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", ctx_r1.accessibleDescription);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](3, 3, "core.course.completion_manual:done"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.completion.offline ? 4 : -1);
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "core.course.manualcompletionnotsynced"));
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_1_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.completionClicked($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](3, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_1_Conditional_3_Template, 2, 3, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", ctx_r1.accessibleDescription);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 3, "core.course.completion_manual:markdone"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.completion.offline ? 3 : -1);
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_0_Template, 5, 5, "ion-button", 9)(1, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Conditional_1_Template, 4, 5, "ion-button", 10);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.completed ? 0 : 1);
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_0_Template, 2, 1)(1, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Conditional_1_Template, 2, 1);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.completion.isautomatic ? 0 : 1);
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_1_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.completionClicked($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](4, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 1, "core.course.completionmenuitem"), " ");
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", ctx_r1.accessibleDescription);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](2, 2, "core.course.completion_manual:markdone"), " ");
  }
}
function CoreCourseModuleCompletionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_0_Template, 2, 1)(1, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_1_Template, 5, 3, "ion-button", 0)(2, CoreCourseModuleCompletionComponent_Conditional_0_Conditional_2_Template, 3, 4, "ion-button", 1);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r1.completion.istrackeduser ? 0 : ctx_r1.completion.isautomatic || ctx_r1.inCourse ? 1 : 2);
  }
}
/**
 * Component to handle activity completion. It shows a checkbox with the current status, and allows manually changing
 * the completion if it's allowed.
 *
 * Example usage:
 *
 * <core-course-module-completion [completion]="module.completiondata" [moduleName]="module.name"
 *     (completionChanged)="completionChanged()"></core-course-module-completion>
 */
class CoreCourseModuleCompletionComponent extends _features_course_classes_module_completion__WEBPACK_IMPORTED_MODULE_1__.CoreCourseModuleCompletionBaseComponent {
  constructor() {
    super(...arguments);
    this.showCompletionConditions = false; // Whether to show activity completion conditions.
    this.showManualCompletion = false; // Whether to show manual completion.
    this.inCourse = false; // Whether the component is displayed in a course.
    this.completed = false;
    this.accessibleDescription = null;
    this.showCompletionInfo = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    if (!this.completion) {
      return;
    }
    this.showCompletionInfo = this.showCompletionConditions || this.showManualCompletion;
    if (!this.showCompletionInfo) {
      return;
    }
    if (!this.completion.isautomatic && this.completion.istrackeduser) {
      this.completionObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.MANUAL_COMPLETION_CHANGED, data => {
        if (!this.completion || this.completion.cmid != data.completion.cmid) {
          return;
        }
        this.completion = data.completion;
        this.calculateData();
        this.completionChanged.emit(this.completion);
      });
    }
  }
  /**
   * @inheritdoc
   */
  calculateData() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.completion || !_this.completion.istrackeduser) {
        return;
      }
      const completionStatus = _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_3__.CoreCourseHelper.getCompletionStatus(_this.completion);
      _this.completed = completionStatus !== 0 /* CoreCourseModuleCompletionStatus.COMPLETION_INCOMPLETE */ && completionStatus !== 3 /* CoreCourseModuleCompletionStatus.COMPLETION_COMPLETE_FAIL */;
      if (!_this.completion.isautomatic) {
        // Set an accessible description for manual completions with overridden completion state.
        if (_this.completion.overrideby) {
          const fullName = yield _features_user_services_user__WEBPACK_IMPORTED_MODULE_4__.CoreUser.getUserFullNameWithDefault(_this.completion.overrideby, _this.completion.courseId);
          const setByData = {
            $a: {
              activityname: _this.moduleName,
              setby: fullName
            }
          };
          const setByLangKey = _this.completion.state ? 'completion_setby:manual:done' : 'completion_setby:manual:markdone';
          _this.accessibleDescription = _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant(`core.course.${setByLangKey}`, setByData);
        } else {
          const langKey = _this.completion.state ? 'completion_manual:aria:done' : 'completion_manual:aria:markdone';
          _this.accessibleDescription = _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant(`core.course.${langKey}`, {
            $a: _this.moduleName
          });
        }
      }
    })();
  }
  /**
   * Completion clicked.
   *
   * @param event The click event.
   */
  completionClicked(event) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.completion || !_this2.showCompletionInfo) {
        return;
      }
      event.stopPropagation();
      event.preventDefault();
      if (_this2.completion.isautomatic || !_this2.completion.istrackeduser) {
        // Fake clicked element to correct position of the popover.
        let target = event.target;
        if (target && target.tagName !== 'ION-BUTTON') {
          target = target.parentElement;
        }
        const {
          CoreCourseModuleCompletionDetailsComponent
        } = yield __webpack_require__.e(/*! import() */ "src_core_features_course_components_module-completion-details_module-completion-details_ts").then(__webpack_require__.bind(__webpack_require__, /*! ../module-completion-details/module-completion-details */ 22664));
        _services_overlays_popovers__WEBPACK_IMPORTED_MODULE_2__.CorePopovers.openWithoutResult({
          component: CoreCourseModuleCompletionDetailsComponent,
          componentProps: {
            completion: _this2.completion
          },
          event: {
            target
          }
        });
      } else {
        yield _features_course_services_course_helper__WEBPACK_IMPORTED_MODULE_3__.CoreCourseHelper.changeManualCompletion(_this2.completion);
        _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.trigger(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.MANUAL_COMPLETION_CHANGED, {
          completion: _this2.completion
        });
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnChanges(changes) {
    if (changes.completion && this.completion && this.completion.istrackeduser) {
      this.calculateData();
    }
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.completionObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵCoreCourseModuleCompletionComponent_BaseFactory;
    return function CoreCourseModuleCompletionComponent_Factory(__ngFactoryType__) {
      return (ɵCoreCourseModuleCompletionComponent_BaseFactory || (ɵCoreCourseModuleCompletionComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetInheritedFactory"](CoreCourseModuleCompletionComponent)))(__ngFactoryType__ || CoreCourseModuleCompletionComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: CoreCourseModuleCompletionComponent,
    selectors: [["core-course-module-completion"]],
    inputs: {
      showCompletionConditions: [2, "showCompletionConditions", "showCompletionConditions", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean],
      showManualCompletion: [2, "showManualCompletion", "showManualCompletion", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean],
      inCourse: [2, "inCourse", "inCourse", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_7__.toBoolean]
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵInheritDefinitionFeature"], _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵNgOnChangesFeature"]],
    decls: 1,
    vars: 1,
    consts: [["fill", "outline", 1, "chip", "ion-text-nowrap"], ["fill", "outline", "disabled", "", 1, "completioninfo", "completion_incomplete", "chip", "ion-text-nowrap", 3, "ariaLabel"], ["fill", "outline", 1, "completioninfo", "completion_incomplete", "chip", "ion-text-nowrap"], ["color", "success", 1, "completioninfo", "completion_complete", "chip", "ion-text-nowrap"], ["fill", "outline", 1, "completioninfo", "completion_incomplete", "chip", "ion-text-nowrap", 3, "click"], ["role", "presentation", "aria-hidden", "true", 1, "select-icon"], [1, "select-icon-inner"], ["color", "success", 1, "completioninfo", "completion_complete", "chip", "ion-text-nowrap", 3, "click"], ["name", "fas-check", "slot", "start", "aria-hidden", "true"], ["color", "success", 1, "completioninfo", "completion_complete", "chip", "ion-text-nowrap", 3, "ariaLabel"], ["fill", "outline", 1, "completioninfo", "completion_incomplete", "chip", "ion-text-nowrap", 3, "ariaLabel"], ["color", "success", 1, "completioninfo", "completion_complete", "chip", "ion-text-nowrap", 3, "click", "ariaLabel"], ["name", "fas-arrows-rotate", "slot", "end"], ["fill", "outline", 1, "completioninfo", "completion_incomplete", "chip", "ion-text-nowrap", 3, "click", "ariaLabel"], ["fill", "outline", 1, "chip", "ion-text-nowrap", 3, "click"]],
    template: function CoreCourseModuleCompletionComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, CoreCourseModuleCompletionComponent_Conditional_0_Template, 3, 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.showCompletionInfo && ctx.completion ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonIcon, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__.CoreFaIconDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_13__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  margin: var(--margin, 4px);\n}\n[_nghost-%COMP%]   ion-button[_ngcontent-%COMP%] {\n  margin: 0px;\n}\n[_nghost-%COMP%]   ion-button.button-solid.ion-color-success[_ngcontent-%COMP%]::part(native) {\n  background: var(--ion-color-tint);\n  color: var(--ion-color-shade);\n}\n[_nghost-%COMP%]   ion-button.button-solid.ion-color-success.ion-focused[_ngcontent-%COMP%]::part(native) {\n  background: var(--ion-color);\n  color: var(--ion-color-contrast);\n}\n[_nghost-%COMP%]   ion-button.button-outline[_ngcontent-%COMP%]::part(native) {\n  border-color: var(--gray-400);\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL2NvdXJzZS9jb21wb25lbnRzL21vZHVsZS1jb21wbGV0aW9uL21vZHVsZS1jb21wbGV0aW9uLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxjQUFBO0VBQ0EsMEJBQUE7QUFDSjtBQUNJO0VBQ0ksV0FBQTtBQUNSO0FBRUk7RUFDSSxpQ0FBQTtFQUNBLDZCQUFBO0FBQVI7QUFHSTtFQUNJLDRCQUFBO0VBQ0EsZ0NBQUE7QUFEUjtBQUlJO0VBQ0ksNkJBQUE7QUFGUiIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHtcbiAgICBkaXNwbGF5OiBibG9jaztcbiAgICBtYXJnaW46IHZhcigtLW1hcmdpbiwgNHB4KTtcblxuICAgIGlvbi1idXR0b24ge1xuICAgICAgICBtYXJnaW46IDBweDtcbiAgICB9XG5cbiAgICBpb24tYnV0dG9uLmJ1dHRvbi1zb2xpZC5pb24tY29sb3Itc3VjY2Vzczo6cGFydChuYXRpdmUpe1xuICAgICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1pb24tY29sb3ItdGludCk7XG4gICAgICAgIGNvbG9yOiB2YXIoLS1pb24tY29sb3Itc2hhZGUpO1xuICAgIH1cblxuICAgIGlvbi1idXR0b24uYnV0dG9uLXNvbGlkLmlvbi1jb2xvci1zdWNjZXNzLmlvbi1mb2N1c2VkOjpwYXJ0KG5hdGl2ZSkge1xuICAgICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1pb24tY29sb3IpO1xuICAgICAgICBjb2xvcjogdmFyKC0taW9uLWNvbG9yLWNvbnRyYXN0KTtcbiAgICB9XG5cbiAgICBpb24tYnV0dG9uLmJ1dHRvbi1vdXRsaW5lOjpwYXJ0KG5hdGl2ZSl7XG4gICAgICAgIGJvcmRlci1jb2xvcjogdmFyKC0tZ3JheS00MDApO1xuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_course_components_module-completion_module-completion_ts.js.map