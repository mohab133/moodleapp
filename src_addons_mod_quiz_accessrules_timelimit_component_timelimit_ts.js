"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_quiz_accessrules_timelimit_component_timelimit_ts"],{

/***/ 30044
/*!**************************************************************************!*\
  !*** ./src/addons/mod/quiz/accessrules/timelimit/component/timelimit.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModQuizAccessTimeLimitComponent: () => (/* binding */ AddonModQuizAccessTimeLimitComponent)
/* harmony export */ });
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;






const _c0 = a0 => ({
  $a: a0
});
/**
 * Component to render the preflight for time limit.
 */
class AddonModQuizAccessTimeLimitComponent {
  constructor() {
    this.prefetch = false; // Whether the user is prefetching the quiz.
    this.readableTimeLimit = '';
  }
  ngOnInit() {
    if (!this.quiz?.timelimit) {
      return;
    }
    this.readableTimeLimit = _static_time__WEBPACK_IMPORTED_MODULE_0__.CoreTime.formatTime(this.quiz?.timelimit);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModQuizAccessTimeLimitComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModQuizAccessTimeLimitComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AddonModQuizAccessTimeLimitComponent,
    selectors: [["addon-mod-quiz-access-time-limit"]],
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
    template: function AddonModQuizAccessTimeLimitComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label")(2, "p", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](4, 2, "addon.mod_quiz.confirmstartheader"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](7, 4, "addon.mod_quiz.confirmstart", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](7, _c0, ctx.readableTimeLimit)));
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_2__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonLabel, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_5__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_quiz_accessrules_timelimit_component_timelimit_ts.js.map