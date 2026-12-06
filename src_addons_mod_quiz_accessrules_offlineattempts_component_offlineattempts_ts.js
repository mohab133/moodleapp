"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_quiz_accessrules_offlineattempts_component_offlineattempts_ts"],{

/***/ 31400
/*!**************************************************************************************!*\
  !*** ./src/addons/mod/quiz/accessrules/offlineattempts/component/offlineattempts.ts ***!
  \**************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModQuizAccessOfflineAttemptsComponent: () => (/* binding */ AddonModQuizAccessOfflineAttemptsComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _addons_mod_quiz_services_quiz_sync__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/quiz/services/quiz-sync */ 74149);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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








const _c0 = a0 => ({
  $a: a0
});
/**
 * Component to render the preflight for offline attempts.
 */
class AddonModQuizAccessOfflineAttemptsComponent {
  constructor() {
    this.prefetch = false; // Whether the user is prefetching the quiz.
    this.syncTimeReadable = '';
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Always set confirmdatasaved to 1. Sending the data means the user accepted.
      _this.form?.addControl('confirmdatasaved', _this.fb.control(1));
      if (!_this.quiz) {
        return;
      }
      const time = yield _addons_mod_quiz_services_quiz_sync__WEBPACK_IMPORTED_MODULE_2__.AddonModQuizSync.getSyncTime(_this.quiz.id);
      _this.syncTimeReadable = _addons_mod_quiz_services_quiz_sync__WEBPACK_IMPORTED_MODULE_2__.AddonModQuizSync.getReadableTimeFromTimestamp(time);
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModQuizAccessOfflineAttemptsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModQuizAccessOfflineAttemptsComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: AddonModQuizAccessOfflineAttemptsComponent,
    selectors: [["addon-mod-quiz-access-offline-attempts"]],
    inputs: {
      rule: "rule",
      quiz: "quiz",
      attempt: "attempt",
      prefetch: [2, "prefetch", "prefetch", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__.toBoolean],
      siteId: "siteId",
      form: "form"
    },
    decls: 8,
    vars: 9,
    consts: [[1, "ion-text-wrap"], [1, "item-heading"]],
    template: function AddonModQuizAccessOfflineAttemptsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label")(2, "p", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](4, 2, "core.settings.synchronization"));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind2"](7, 4, "addon.mod_quiz.confirmcontinueoffline", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpureFunction1"](7, _c0, ctx.syncTimeReadable)));
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonLabel, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_8__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_quiz_accessrules_offlineattempts_component_offlineattempts_ts.js.map