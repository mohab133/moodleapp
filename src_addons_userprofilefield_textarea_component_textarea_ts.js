"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_userprofilefield_textarea_component_textarea_ts"],{

/***/ 55584
/*!********************************************************************!*\
  !*** ./src/addons/userprofilefield/textarea/component/textarea.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonUserProfileFieldTextareaComponent: () => (/* binding */ AddonUserProfileFieldTextareaComponent)
/* harmony export */ });
/* harmony import */ var _features_user_classes_base_profilefield_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/user/classes/base-profilefield-component */ 25266);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
var _staticBlock;









function AddonUserProfileFieldTextareaComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "p", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](5, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r0.field.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId)("wsNotFiltered", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r0.value)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId)("wsNotFiltered", ctx_r0.valueNotFiltered);
  }
}
function AddonUserProfileFieldTextareaComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label", 3)(2, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "core-rich-text-editor", 5)(5, "core-input-errors", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("core-mark-required", ctx_r0.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r0.field.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId)("wsNotFiltered", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("control", ctx_r0.control)("placeholder", ctx_r0.field.name)("autoSave", true)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("elementId", ctx_r0.modelName);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("control", ctx_r0.control);
  }
}
/**
 * Directive to render a textarea user profile field.
 */
class AddonUserProfileFieldTextareaComponent extends _features_user_classes_base_profilefield_component__WEBPACK_IMPORTED_MODULE_0__.CoreUserProfileFieldBaseComponent {
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonUserProfileFieldTextareaComponent_BaseFactory;
    return function AddonUserProfileFieldTextareaComponent_Factory(__ngFactoryType__) {
      return (ɵAddonUserProfileFieldTextareaComponent_BaseFactory || (ɵAddonUserProfileFieldTextareaComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetInheritedFactory"](AddonUserProfileFieldTextareaComponent)))(__ngFactoryType__ || AddonUserProfileFieldTextareaComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AddonUserProfileFieldTextareaComponent,
    selectors: [["addon-user-profile-field-textarea"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵInheritDefinitionFeature"]],
    decls: 2,
    vars: 2,
    consts: [[1, "ion-text-wrap", 3, "formGroup"], [1, "item-heading"], [3, "text", "contextLevel", "contextInstanceId", "courseId", "wsNotFiltered"], ["position", "stacked"], [3, "core-mark-required"], [3, "control", "placeholder", "autoSave", "contextLevel", "contextInstanceId", "elementId"], [3, "control"]],
    template: function AddonUserProfileFieldTextareaComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](0, AddonUserProfileFieldTextareaComponent_Conditional_0_Template, 6, 10, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, AddonUserProfileFieldTextareaComponent_Conditional_1_Template, 6, 14, "ion-item", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!ctx.edit && ctx.field && ctx.field.name ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.edit && ctx.field && ctx.field.shortname ? 1 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_2__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonLabel, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_6__.CoreInputErrorsComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_7__.CoreMarkRequiredComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_8__.CoreFormatTextDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_1__.CoreEditorRichTextEditorComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_userprofilefield_textarea_component_textarea_ts.js.map