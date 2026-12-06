"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_data_fields_date_component_date_ts"],{

/***/ 91493
/*!***********************************************************!*\
  !*** ./src/addons/mod/data/fields/date/component/date.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModDataFieldDateComponent: () => (/* binding */ AddonModDataFieldDateComponent)
/* harmony export */ });
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _core_utils_dayjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/utils/dayjs */ 94339);
/* harmony import */ var _classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../classes/base-field-plugin-component */ 10093);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_datetime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../../../core/directives/datetime */ 9970);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../../../core/pipes/format-date */ 59528);
var _staticBlock;












function AddonModDataFieldDateComponent_Conditional_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "span", 1);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("core-mark-required", ctx_r0.field.required);
  }
}
function AddonModDataFieldDateComponent_Conditional_0_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "ion-datetime", 6);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("id", "datetime-" + ctx_r0.field.id)("formControlName", "f_" + ctx_r0.field.id)("max", ctx_r0.maxDate)("min", ctx_r0.minDate)("disabled", !!ctx_r0.searchMode && !!ctx_r0.searchFields && !ctx_r0.searchFields["f_" + ctx_r0.field.id + "_z"])("showDefaultButtons", true);
  }
}
function AddonModDataFieldDateComponent_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "core-input-errors", 4);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("control", ctx_r0.form.controls["f_" + ctx_r0.field.id])("errorText", ctx_r0.error);
  }
}
function AddonModDataFieldDateComponent_Conditional_0_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-checkbox", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayListener"]("ngModelChange", function AddonModDataFieldDateComponent_Conditional_0_Conditional_6_Template_ion_checkbox_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayBindingSet"](ctx_r0.searchFields["f_" + ctx_r0.field.id + "_z"], $event) || (ctx_r0.searchFields["f_" + ctx_r0.field.id + "_z"] = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("formControlName", "f_" + ctx_r0.field.id + "_z");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtwoWayProperty"]("ngModel", ctx_r0.searchFields["f_" + ctx_r0.field.id + "_z"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](3, 3, "addon.mod_data.usedate"), " ");
  }
}
function AddonModDataFieldDateComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](1, AddonModDataFieldDateComponent_Conditional_0_Conditional_1_Template, 1, 1, "span", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](2, "ion-datetime-button", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "ion-modal", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, AddonModDataFieldDateComponent_Conditional_0_ng_template_4_Template, 1, 6, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](5, AddonModDataFieldDateComponent_Conditional_0_Conditional_5_Template, 1, 2, "core-input-errors", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](6, AddonModDataFieldDateComponent_Conditional_0_Conditional_6_Template, 4, 5, "ion-item", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx_r0.editMode ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("datetime", "datetime-" + ctx_r0.field.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("keepContentsMounted", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx_r0.error && ctx_r0.editMode ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx_r0.searchMode && ctx_r0.searchFields ? 6 : -1);
  }
}
function AddonModDataFieldDateComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind2"](2, 1, ctx_r0.displayDate, "strftimedate"), " ");
  }
}
/**
 * Component to render data date field.
 */
class AddonModDataFieldDateComponent extends _classes_base_field_plugin_component__WEBPACK_IMPORTED_MODULE_2__.AddonModDataFieldPluginBaseComponent {
  /**
   * @inheritdoc
   */
  init() {
    if (this.displayMode) {
      this.displayDate = this.value?.content ? parseInt(this.value.content, 10) * 1000 : undefined;
      return;
    }
    let dayJSInstance;
    this.maxDate = _static_time__WEBPACK_IMPORTED_MODULE_0__.CoreTime.getDatetimeDefaultMax();
    this.minDate = _static_time__WEBPACK_IMPORTED_MODULE_0__.CoreTime.getDatetimeDefaultMin();
    if (this.searchMode && this.searchFields) {
      this.addControl(`f_${this.field.id}_z`);
      dayJSInstance = this.searchFields['f_' + this.field.id + '_y'] ? (0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_1__.dayjs)(this.searchFields['f_' + this.field.id + '_y'] + '-' + this.searchFields['f_' + this.field.id + '_m'] + '-' + this.searchFields['f_' + this.field.id + '_d']) : (0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_1__.dayjs)();
      this.searchFields[`f_${this.field.id}`] = _static_time__WEBPACK_IMPORTED_MODULE_0__.CoreTime.toDatetimeFormat(dayJSInstance.valueOf());
    } else {
      dayJSInstance = this.value?.content ? (0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_1__.dayjs)(parseInt(this.value.content, 10) * 1000) : (0,_core_utils_dayjs__WEBPACK_IMPORTED_MODULE_1__.dayjs)();
    }
    this.addControl(`f_${this.field.id}`, _static_time__WEBPACK_IMPORTED_MODULE_0__.CoreTime.toDatetimeFormat(dayJSInstance.valueOf()));
    if (!this.searchMode && !this.value?.content) {
      this.onFieldInit.emit({
        fieldid: this.field.id,
        content: String(dayJSInstance.unix())
      });
    }
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModDataFieldDateComponent_BaseFactory;
    return function AddonModDataFieldDateComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModDataFieldDateComponent_BaseFactory || (ɵAddonModDataFieldDateComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](AddonModDataFieldDateComponent)))(__ngFactoryType__ || AddonModDataFieldDateComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: AddonModDataFieldDateComponent,
    selectors: [["addon-mod-data-field-date"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵInheritDefinitionFeature"]],
    decls: 2,
    vars: 2,
    consts: [[3, "formGroup"], [1, "core-mark-required", 3, "core-mark-required"], [3, "datetime"], [3, "keepContentsMounted"], [3, "control", "errorText"], [1, "ion-text-wrap"], ["presentation", "date", 3, "id", "formControlName", "max", "min", "disabled", "showDefaultButtons"], [3, "ngModelChange", "formControlName", "ngModel"]],
    template: function AddonModDataFieldDateComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](0, AddonModDataFieldDateComponent_Conditional_0_Template, 7, 6, "span", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](1, AddonModDataFieldDateComponent_Conditional_1_Template, 3, 4, "span");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx.inputMode && ctx.form ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx.displayMode && ctx.displayDate ? 1 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_3__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonCheckbox, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonDatetime, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonDatetimeButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonModal, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.SelectValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormControlName, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_8__.CoreInputErrorsComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_9__.CoreMarkRequiredComponent, _core_directives_datetime__WEBPACK_IMPORTED_MODULE_10__.CoreIonDatetimeDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_12__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_data_fields_date_component_date_ts.js.map