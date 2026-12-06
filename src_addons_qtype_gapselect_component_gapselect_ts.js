"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_qtype_gapselect_component_gapselect_ts"],{

/***/ 74739
/*!***********************************************************!*\
  !*** ./src/addons/qtype/gapselect/component/gapselect.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonQtypeGapSelectComponent: () => (/* binding */ AddonQtypeGapSelectComponent)
/* harmony export */ });
/* harmony import */ var _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/question/classes/base-question-component */ 1762);
/* harmony import */ var _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/question/services/question-helper */ 69319);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
var _staticBlock;






function AddonQtypeGapSelectComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-list", 0)(1, "ion-item", 1)(2, "ion-label")(3, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("afterRender", function AddonQtypeGapSelectComponent_Conditional_0_Template_core_format_text_afterRender_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.questionRendered());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.componentId)("text", ctx_r1.question.text)("contextLevel", ctx_r1.contextLevel)("contextInstanceId", ctx_r1.contextInstanceId)("courseId", ctx_r1.courseId);
  }
}
/**
 * Component to render a gap select question.
 */
class AddonQtypeGapSelectComponent extends _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_0__.CoreQuestionBaseComponent {
  /**
   * @inheritdoc
   */
  init() {
    this.initOriginalTextComponent('.qtext');
    this.onReadyPromise.resolve();
  }
  /**
   * The question has been rendered.
   */
  questionRendered() {
    _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_1__.CoreQuestionHelper.treatCorrectnessIconsClicks(this.hostElement, this.component, this.componentId, this.contextLevel, this.contextInstanceId, this.courseId);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonQtypeGapSelectComponent_BaseFactory;
    return function AddonQtypeGapSelectComponent_Factory(__ngFactoryType__) {
      return (ɵAddonQtypeGapSelectComponent_BaseFactory || (ɵAddonQtypeGapSelectComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonQtypeGapSelectComponent)))(__ngFactoryType__ || AddonQtypeGapSelectComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: AddonQtypeGapSelectComponent,
    selectors: [["addon-qtype-gapselect"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [[1, "addon-qtype-gapselect-container"], [1, "ion-text-wrap"], [3, "afterRender", "component", "componentId", "text", "contextLevel", "contextInstanceId", "courseId"]],
    template: function AddonQtypeGapSelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](0, AddonQtypeGapSelectComponent_Conditional_0_Template, 4, 6, "ion-list", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](ctx.question && (ctx.question.text || ctx.question.text === "") ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_2__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonList, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_6__.CoreFormatTextDirective],
    styles: ["[_nghost-%COMP%]     p {\n  margin: 0 0 0.5em;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvcXR5cGUvZ2Fwc2VsZWN0L2NvbXBvbmVudC9nYXBzZWxlY3Quc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFFSTtFQUNJLGlCQUFBO0FBRFIiLCJzb3VyY2VzQ29udGVudCI6WyIvLyBTdHlsZSBnYXBzZWxlY3QgY29udGVudCBhIGJpdC4gTW9zdCBvZiB0aGVzZSBzdHlsZXMgYXJlIGNvcGllZCBmcm9tIE1vb2RsZS5cbjpob3N0IDo6bmctZGVlcCB7XG4gICAgcCB7XG4gICAgICAgIG1hcmdpbjogMCAwIC41ZW07XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_qtype_gapselect_component_gapselect_ts.js.map