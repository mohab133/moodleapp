"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_qtype_description_component_description_ts"],{

/***/ 89123
/*!***************************************************************!*\
  !*** ./src/addons/qtype/description/component/description.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonQtypeDescriptionComponent: () => (/* binding */ AddonQtypeDescriptionComponent)
/* harmony export */ });
/* harmony import */ var _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/question/classes/base-question-component */ 1762);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
var _staticBlock;





function AddonQtypeDescriptionComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "input", 0);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("name", ctx_r0.seenInput.name)("value", ctx_r0.seenInput.value);
  }
}
function AddonQtypeDescriptionComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](1, AddonQtypeDescriptionComponent_Conditional_0_Conditional_1_Template, 1, 2, "input", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "ion-item", 1)(3, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r0.seenInput ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("component", ctx_r0.component)("componentId", ctx_r0.componentId)("text", ctx_r0.question.text)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId);
  }
}
/**
 * Component to render a description question.
 */
class AddonQtypeDescriptionComponent extends _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_0__.CoreQuestionBaseComponent {
  /**
   * @inheritdoc
   */
  init() {
    const questionEl = this.initComponent();
    if (!questionEl) {
      this.onReadyPromise.resolve();
      return;
    }
    // Get the "seen" hidden input.
    const input = questionEl.querySelector('input[type="hidden"][name*=seen]');
    if (!input) {
      this.onReadyPromise.resolve();
      return;
    }
    this.seenInput = {
      name: input.name,
      value: input.value
    };
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonQtypeDescriptionComponent_BaseFactory;
    return function AddonQtypeDescriptionComponent_Factory(__ngFactoryType__) {
      return (ɵAddonQtypeDescriptionComponent_BaseFactory || (ɵAddonQtypeDescriptionComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](AddonQtypeDescriptionComponent)))(__ngFactoryType__ || AddonQtypeDescriptionComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonQtypeDescriptionComponent,
    selectors: [["addon-qtype-description"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [["type", "hidden", 3, "name", "value"], [1, "ion-text-wrap"], [3, "component", "componentId", "text", "contextLevel", "contextInstanceId", "courseId"]],
    template: function AddonQtypeDescriptionComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonQtypeDescriptionComponent_Conditional_0_Template, 5, 7, "ion-list");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.question && (ctx.question.text || ctx.question.text === "") ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.IonList, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_4__.CoreFormatTextDirective],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_qtype_description_component_description_ts.js.map