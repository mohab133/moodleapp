"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_qtype_multianswer_component_multianswer_ts"],{

/***/ 33375
/*!***************************************************************!*\
  !*** ./src/addons/qtype/multianswer/component/multianswer.ts ***!
  \***************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonQtypeMultiAnswerComponent: () => (/* binding */ AddonQtypeMultiAnswerComponent)
/* harmony export */ });
/* harmony import */ var _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/question/classes/base-question-component */ 1762);
/* harmony import */ var _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/question/services/question-helper */ 69319);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
var _staticBlock;






function AddonQtypeMultiAnswerComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-list", 0)(1, "div", 1)(2, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("afterRender", function AddonQtypeMultiAnswerComponent_Conditional_0_Template_core_format_text_afterRender_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.questionRendered());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("component", ctx_r1.component)("componentId", ctx_r1.componentId)("text", ctx_r1.question.text)("contextLevel", ctx_r1.contextLevel)("contextInstanceId", ctx_r1.contextInstanceId)("courseId", ctx_r1.courseId);
  }
}
/**
 * Component to render a multianswer question.
 */
class AddonQtypeMultiAnswerComponent extends _features_question_classes_base_question_component__WEBPACK_IMPORTED_MODULE_0__.CoreQuestionBaseComponent {
  /**
   * @inheritdoc
   */
  init() {
    this.initOriginalTextComponent('.formulation');
    this.onReadyPromise.resolve();
  }
  /**
   * The question has been rendered.
   */
  questionRendered() {
    _features_question_services_question_helper__WEBPACK_IMPORTED_MODULE_1__.CoreQuestionHelper.treatCorrectnessIconsClicks(this.hostElement, this.component, this.componentId, this.contextLevel, this.contextInstanceId, this.courseId);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonQtypeMultiAnswerComponent_BaseFactory;
    return function AddonQtypeMultiAnswerComponent_Factory(__ngFactoryType__) {
      return (ɵAddonQtypeMultiAnswerComponent_BaseFactory || (ɵAddonQtypeMultiAnswerComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetInheritedFactory"](AddonQtypeMultiAnswerComponent)))(__ngFactoryType__ || AddonQtypeMultiAnswerComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: AddonQtypeMultiAnswerComponent,
    selectors: [["addon-qtype-multianswer"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [[1, "addon-qtype-multianswer-container"], [1, "fake-ion-item", "ion-text-wrap"], [3, "afterRender", "component", "componentId", "text", "contextLevel", "contextInstanceId", "courseId"]],
    template: function AddonQtypeMultiAnswerComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](0, AddonQtypeMultiAnswerComponent_Conditional_0_Template, 3, 6, "ion-list", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](ctx.question && (ctx.question.text || ctx.question.text === "") ? 0 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_2__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonList, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_6__.CoreFormatTextDirective],
    styles: ["[_nghost-%COMP%]     p {\n  margin: 0 0 0.5em;\n}\n[_nghost-%COMP%]     .answer div.r0, [_nghost-%COMP%]     .answer div.r1, [_nghost-%COMP%]     .answer td.r0, [_nghost-%COMP%]     .answer td.r1 {\n  padding: 0.3em;\n}\n[_nghost-%COMP%]     table {\n  width: 100%;\n  display: table;\n}\n[_nghost-%COMP%]     tr {\n  display: table-row;\n}\n[_nghost-%COMP%]     td {\n  display: table-cell;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvcXR5cGUvbXVsdGlhbnN3ZXIvY29tcG9uZW50L211bHRpYW5zd2VyLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRUk7RUFDSSxpQkFBQTtBQURSO0FBSUk7RUFDSSxjQUFBO0FBRlI7QUFLSTtFQUNJLFdBQUE7RUFDQSxjQUFBO0FBSFI7QUFNSTtFQUNJLGtCQUFBO0FBSlI7QUFPSTtFQUNJLG1CQUFBO0FBTFIiLCJzb3VyY2VzQ29udGVudCI6WyIvLyBTdHlsZSBtdWx0aWFuc3dlciBjb250ZW50IGEgYml0LiBNb3N0IG9mIHRoZXNlIHN0eWxlcyBhcmUgY29waWVkIGZyb20gTW9vZGxlLlxuOmhvc3QgOjpuZy1kZWVwIHtcbiAgICBwIHtcbiAgICAgICAgbWFyZ2luOiAwIDAgLjVlbTtcbiAgICB9XG5cbiAgICAuYW5zd2VyIGRpdi5yMCwgLmFuc3dlciBkaXYucjEsIC5hbnN3ZXIgdGQucjAsIC5hbnN3ZXIgdGQucjEge1xuICAgICAgICBwYWRkaW5nOiAwLjNlbTtcbiAgICB9XG5cbiAgICB0YWJsZSB7XG4gICAgICAgIHdpZHRoOiAxMDAlO1xuICAgICAgICBkaXNwbGF5OiB0YWJsZTtcbiAgICB9XG5cbiAgICB0ciB7XG4gICAgICAgIGRpc3BsYXk6IHRhYmxlLXJvdztcbiAgICB9XG5cbiAgICB0ZCB7XG4gICAgICAgIGRpc3BsYXk6IHRhYmxlLWNlbGw7XG4gICAgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_qtype_multianswer_component_multianswer_ts.js.map