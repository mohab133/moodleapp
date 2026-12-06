"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_fields_textarea_component_textarea_ts"],{

/***/ 18653
/*!*******************************************************************!*\
  !*** ./src/addons/mod/data/fields/textarea/component/textarea.ts ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataFieldTextareaComponent: () => (/* binding */ AddonModDataFieldTextareaComponent)
/* harmony export */ });
/* harmony import */ var _classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../classes/base-field-plugin-component */ 10093);
/* harmony import */ var _services_file_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/file-helper */ 88436);
/* harmony import */ var _addons_mod_data_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @addons/mod/data/constants */ 95209);
/* harmony import */ var _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/editor/components/rich-text-editor/rich-text-editor */ 41450);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../../../core/directives/format-text */ 50302);
var _staticBlock;











function AddonModDataFieldTextareaComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "ion-input", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("placeholder", ctx_r0.field.name)("formControlName", "f_" + ctx_r0.field.id);
  }
}
function AddonModDataFieldTextareaComponent_Conditional_0_Conditional_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "core-input-errors", 5);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("control", ctx_r0.form.controls["f_" + ctx_r0.field.id])("errorText", ctx_r0.error);
  }
}
function AddonModDataFieldTextareaComponent_Conditional_0_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "span", 3)(1, "core-rich-text-editor", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](2, AddonModDataFieldTextareaComponent_Conditional_0_Conditional_2_Conditional_2_Template, 1, 2, "core-input-errors", 5);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("core-mark-required", ctx_r0.field.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("control", ctx_r0.form.controls["f_" + ctx_r0.field.id])("placeholder", ctx_r0.field.name)("name", "f_" + ctx_r0.field.id)("component", ctx_r0.component)("componentId", ctx_r0.componentId)("autoSave", true)("contextInstanceId", ctx_r0.componentId)("elementId", "field_" + ctx_r0.field.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx_r0.error ? 2 : -1);
  }
}
function AddonModDataFieldTextareaComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](1, AddonModDataFieldTextareaComponent_Conditional_0_Conditional_1_Template, 1, 2, "ion-input", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](2, AddonModDataFieldTextareaComponent_Conditional_0_Conditional_2_Template, 3, 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx_r0.searchMode ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx_r0.editMode ? 2 : -1);
  }
}
function AddonModDataFieldTextareaComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "core-format-text", 1);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("text", ctx_r0.format(ctx_r0.value))("component", ctx_r0.component)("componentId", ctx_r0.componentId)("contextInstanceId", ctx_r0.componentId)("courseId", ctx_r0.database.course)("sanitize", ctx_r0.recordHasOffline);
  }
}
/**
 * Component to render data number field.
 */
class AddonModDataFieldTextareaComponent extends _classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_0__.AddonModDataFieldPluginBaseComponent {
  /**
   * Format value to be shown. Replacing plugin file Urls.
   *
   * @param value Value to replace.
   * @returns Replaced string to be rendered.
   */
  format(value) {
    const files = value && value.files || [];
    return value ? _services_file_helper__WEBPACK_IMPORTED_MODULE_1__.CoreFileHelper.replacePluginfileUrls(value.content || '', files) : '';
  }
  /**
   * Initialize field.
   */
  init() {
    this.component = _addons_mod_data_constants__WEBPACK_IMPORTED_MODULE_2__.ADDON_MOD_DATA_COMPONENT_LEGACY;
    this.componentId = this.database?.coursemodule;
    if (this.displayMode) {
      return;
    }
    let text;
    // Check if rich text editor is enabled.
    if (this.editMode) {
      text = this.format(this.value);
    }
    this.addControl(`f_${this.field.id}`, text);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataFieldTextareaComponent_BaseFactory;
    return function AddonModDataFieldTextareaComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModDataFieldTextareaComponent_BaseFactory || (ɵAddonModDataFieldTextareaComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](AddonModDataFieldTextareaComponent)))(__ngFactoryType__ || AddonModDataFieldTextareaComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: AddonModDataFieldTextareaComponent,
    selectors: [["addon-mod-data-field-textarea"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵInheritDefinitionFeature"]],
    decls: 2,
    vars: 2,
    consts: [[3, "formGroup"], ["contextLevel", "module", 3, "text", "component", "componentId", "contextInstanceId", "courseId", "sanitize"], ["type", "text", 3, "placeholder", "formControlName"], [1, "core-mark-required", 3, "core-mark-required"], ["contextLevel", "module", "ngDefaultControl", "", 3, "control", "placeholder", "name", "component", "componentId", "autoSave", "contextInstanceId", "elementId"], [3, "control", "errorText"]],
    template: function AddonModDataFieldTextareaComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](0, AddonModDataFieldTextareaComponent_Conditional_0_Template, 3, 3, "span", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](1, AddonModDataFieldTextareaComponent_Conditional_1_Template, 1, 6, "core-format-text", 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx.inputMode && ctx.form ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx.displayMode && ctx.value ? 1 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.TextValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControlName, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_8__.CoreInputErrorsComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_9__.CoreMarkRequiredComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_10__.CoreFormatTextDirective, _features_editor_components_rich_text_editor_rich_text_editor__WEBPACK_IMPORTED_MODULE_3__.CoreEditorRichTextEditorComponent],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_fields_textarea_component_textarea_ts.js.map