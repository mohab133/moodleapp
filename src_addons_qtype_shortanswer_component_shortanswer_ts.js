"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_qtype_shortanswer_component_shortanswer_ts"],{

/***/ 8315
/*!***************************************************************!*\
  !*** ./src/addons/qtype/shortanswer/component/shortanswer.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonQtypeShortAnswerComponent: () => (/* binding */ AddonQtypeShortAnswerComponent)
/* harmony export */ });
/* harmony import */ var _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/question/classes/base-question-component */ 1762);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;







const _c0 = a0 => [a0];
function AddonQtypeShortAnswerComponent_Conditional_0_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "ion-icon", 4);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("name", ctx_r0.question.input.correctIcon)("color", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction1"](3, _c0, ctx_r0.question.input.correctIconColor))("ariaLabel", ctx_r0.question.input.correctIconLabel);
  }
}
function AddonQtypeShortAnswerComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "ion-input", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](4, AddonQtypeShortAnswerComponent_Conditional_0_Conditional_4_Conditional_4_Template, 1, 5, "ion-icon", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinterpolate1"]("ion-text-wrap addon-qtype-shortanswer-input core-", ctx_r0.question.input.correctIconColor, "-item"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", ctx_r0.question.input.value)("disabled", ctx_r0.question.input.readOnly)("label", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](2, 9, "addon.mod_quiz.answercolon"))("placeholder", ctx_r0.question.input.readOnly ? "" : _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 11, "core.question.answer"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("name", ctx_r0.question.input.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r0.question.input.correctIcon ? 4 : -1);
  }
}
function AddonQtypeShortAnswerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-list")(1, "ion-item", 0)(2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "core-format-text", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](4, AddonQtypeShortAnswerComponent_Conditional_0_Conditional_4_Template, 5, 13, "ion-item", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.question.text)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r0.question.input && !ctx_r0.question.input.isInline ? 4 : -1);
  }
}
/**
 * Component to render a short answer question.
 */
class AddonQtypeShortAnswerComponent extends _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_0__.CoreQuestionBaseComponent {
  /**
   * @inheritdoc
   */
  init() {
    this.initInputTextComponent();
    this.onReadyPromise.resolve();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonQtypeShortAnswerComponent_BaseFactory;
    return function AddonQtypeShortAnswerComponent_Factory(__ngFactoryType__) {
      return (ɵAddonQtypeShortAnswerComponent_BaseFactory || (ɵAddonQtypeShortAnswerComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](AddonQtypeShortAnswerComponent)))(__ngFactoryType__ || AddonQtypeShortAnswerComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonQtypeShortAnswerComponent,
    selectors: [["addon-qtype-shortanswer"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [[1, "ion-text-wrap", "addon-qtype-shortanswer-text"], [3, "component", "componentId", "text", "contextLevel", "contextInstanceId", "courseId"], [3, "class"], ["labelPlacement", "stacked", "type", "text", "autocorrect", "off", 3, "value", "disabled", "label", "placeholder"], ["slot", "end", 1, "core-correct-icon", 3, "name", "color", "ariaLabel"]],
    template: function AddonQtypeShortAnswerComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonQtypeShortAnswerComponent_Conditional_0_Template, 5, 7, "ion-list");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.question && (ctx.question.text || ctx.question.text === "") ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.TextValueAccessor, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_4__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_5__.CoreFormatTextDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_6__.TranslatePipe],
    styles: ["[_nghost-%COMP%]   .core-correct-icon[_ngcontent-%COMP%] {\n  margin-top: 14px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvcXR5cGUvc2hvcnRhbnN3ZXIvY29tcG9uZW50L3Nob3J0YW5zd2VyLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQ0k7RUFDSSxnQkFBQTtBQUFSIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3Qge1xuICAgIC5jb3JlLWNvcnJlY3QtaWNvbiB7XG4gICAgICAgIG1hcmdpbi10b3A6IDE0cHg7XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_qtype_shortanswer_component_shortanswer_ts.js.map