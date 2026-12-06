"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_fields_url_component_url_ts"],{

/***/ 23851
/*!*********************************************************!*\
  !*** ./src/addons/mod/data/fields/url/component/url.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataFieldUrlComponent: () => (/* binding */ AddonModDataFieldUrlComponent)
/* harmony export */ });
/* harmony import */ var _classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../classes/base-field-plugin-component */ 10093);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_link__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../core/directives/link */ 23007);
var _staticBlock;








function AddonModDataFieldUrlComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "span", 1);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("core-mark-required", ctx_r0.field.required);
  }
}
function AddonModDataFieldUrlComponent_Conditional_0_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "core-input-errors", 3);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("control", ctx_r0.form.controls["f_" + ctx_r0.field.id])("errorText", ctx_r0.error);
  }
}
function AddonModDataFieldUrlComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](1, AddonModDataFieldUrlComponent_Conditional_0_Conditional_1_Template, 1, 1, "span", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "ion-input", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](3, AddonModDataFieldUrlComponent_Conditional_0_Conditional_3_Template, 1, 2, "core-input-errors", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r0.editMode ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formControlName", "f_" + ctx_r0.field.id)("placeholder", ctx_r0.field.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r0.error && ctx_r0.editMode ? 3 : -1);
  }
}
function AddonModDataFieldUrlComponent_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "a", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("href", ctx_r0.value.content, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsanitizeUrl"])("capture", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.displayValue);
  }
}
function AddonModDataFieldUrlComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.displayValue);
  }
}
function AddonModDataFieldUrlComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonModDataFieldUrlComponent_Conditional_1_Conditional_0_Template, 2, 3, "a", 4)(1, AddonModDataFieldUrlComponent_Conditional_1_Conditional_1_Template, 2, 1, "span");
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx_r0.autoLink ? 0 : 1);
  }
}
/**
 * Component to render data url field.
 */
class AddonModDataFieldUrlComponent extends _classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_0__.AddonModDataFieldPluginBaseComponent {
  constructor() {
    super(...arguments);
    this.autoLink = false;
    this.displayValue = '';
  }
  /**
   * @inheritdoc
   */
  init() {
    if (this.displayMode) {
      return;
    }
    let value;
    if (this.editMode && this.value) {
      value = this.value.content;
    }
    this.addControl(`f_${this.field.id}`, value);
  }
  /**
   * Calculate data for show or list mode.
   */
  calculateShowListData() {
    if (!this.value || !this.value.content) {
      return;
    }
    const url = this.value.content;
    const text = this.field.param2 || this.value.content1; // Param2 forces the text to display.
    this.autoLink = parseInt(this.field.param1, 10) === 1;
    if (this.autoLink) {
      this.displayValue = text || url;
    } else {
      // No auto link, always display the URL.
      this.displayValue = url;
    }
  }
  /**
   * @inheritdoc
   */
  updateValue(value) {
    super.updateValue(value);
    if (this.displayMode) {
      this.calculateShowListData();
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataFieldUrlComponent_BaseFactory;
    return function AddonModDataFieldUrlComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModDataFieldUrlComponent_BaseFactory || (ɵAddonModDataFieldUrlComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](AddonModDataFieldUrlComponent)))(__ngFactoryType__ || AddonModDataFieldUrlComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonModDataFieldUrlComponent,
    selectors: [["addon-mod-data-field-url"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    decls: 2,
    vars: 2,
    consts: [[3, "formGroup"], [1, "core-mark-required", 3, "core-mark-required"], ["type", "url", 3, "formControlName", "placeholder"], [3, "control", "errorText"], ["core-link", "", 3, "href", "capture"]],
    template: function AddonModDataFieldUrlComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonModDataFieldUrlComponent_Conditional_0_Template, 4, 5, "span", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](1, AddonModDataFieldUrlComponent_Conditional_1_Template, 2, 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.inputMode && ctx.form ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.displayMode && ctx.value && ctx.value.content ? 1 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.TextValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_5__.CoreInputErrorsComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_6__.CoreMarkRequiredComponent, _core_directives_link__WEBPACK_IMPORTED_MODULE_7__.CoreLinkDirective],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_fields_url_component_url_ts.js.map