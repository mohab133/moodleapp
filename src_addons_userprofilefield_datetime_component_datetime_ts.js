"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_userprofilefield_datetime_component_datetime_ts"],{

/***/ 12722
/*!********************************************************************!*\
  !*** ./src/addons/userprofilefield/datetime/component/datetime.ts ***!
  \********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonUserProfileFieldDatetimeComponent: () => (/* binding */ AddonUserProfileFieldDatetimeComponent)
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _static_time__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @static/time */ 47846);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _features_user_classes_base_profilefield_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/user/classes/base-profilefield-component */ 25266);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_datetime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../core/directives/datetime */ 9970);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../core/pipes/format-date */ 59528);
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














function AddonUserProfileFieldDatetimeComponent_Conditional_0_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 1, ctx_r0.valueNumber * 1000));
  }
}
function AddonUserProfileFieldDatetimeComponent_Conditional_0_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r0.displayValue);
  }
}
function AddonUserProfileFieldDatetimeComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "p", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](4, AddonUserProfileFieldDatetimeComponent_Conditional_0_Conditional_4_Template, 3, 3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](5, AddonUserProfileFieldDatetimeComponent_Conditional_0_Conditional_5_Template, 2, 1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("text", ctx_r0.field.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId)("wsNotFiltered", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx_r0.valueNumber ? 4 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx_r0.displayValue ? 5 : -1);
  }
}
function AddonUserProfileFieldDatetimeComponent_Conditional_1_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](2, 2, "core.choosedots"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵpipeBind1"](5, 4, "core.choosedots"));
  }
}
function AddonUserProfileFieldDatetimeComponent_Conditional_1_ng_template_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-datetime", 10)(1, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](2, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("id", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinterpolate1"]("profile-field-datetime-", ctx_r0.field.shortname))("formControlName", ctx_r0.modelName)("presentation", ctx_r0.ionDateTimePresentation)("max", ctx_r0.max)("min", ctx_r0.min)("showDefaultButtons", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("text", ctx_r0.field.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId)("wsNotFiltered", true);
  }
}
function AddonUserProfileFieldDatetimeComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-label", 3)(2, "label", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](3, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "ion-datetime-button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](5, AddonUserProfileFieldDatetimeComponent_Conditional_1_Conditional_5_Template, 6, 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "ion-modal", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](7, AddonUserProfileFieldDatetimeComponent_Conditional_1_ng_template_7_Template, 3, 12, "ng-template");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](8, "core-input-errors", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("for", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinterpolate1"]("profile-field-datetime-", ctx_r0.field.shortname, "-button"))("core-mark-required", ctx_r0.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("text", ctx_r0.field.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId)("wsNotFiltered", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("datetime", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinterpolate1"]("profile-field-datetime-", ctx_r0.field.shortname))("id", _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵinterpolate1"]("profile-field-datetime-", ctx_r0.field.shortname, "-button"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"]((ctx_r0.control == null ? null : ctx_r0.control.value) === undefined ? 5 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("keepContentsMounted", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("control", ctx_r0.form.controls[ctx_r0.modelName]);
  }
}
/**
 * Directive to render a datetime user profile field.
 */
class AddonUserProfileFieldDatetimeComponent extends _features_user_classes_base_profilefield_component__WEBPACK_IMPORTED_MODULE_3__.CoreUserProfileFieldBaseComponent {
  constructor() {
    super(...arguments);
    this.ionDateTimePresentation = 'date';
  }
  /**
   * @inheritdoc
   */
  initForNonEdit(field) {
    if (field.displayvalue) {
      this.displayValue = field.displayvalue;
      return;
    }
    this.valueNumber = Number(field.value);
  }
  /**
   * @inheritdoc
   */
  initForEdit(field) {
    super.initForEdit(field);
    // Check if it's only date or it has time too.
    const hasTime = _static_utils__WEBPACK_IMPORTED_MODULE_2__.CoreUtils.isTrueOrOne(field.param3);
    // Calculate format to use.
    this.ionDateTimePresentation = hasTime ? 'date-time' : 'date';
    // Check min value.
    if (field.param1 && Number(field.param1)) {
      this.min = field.param1;
    }
    // Check max value.
    if (field.param2 && Number(field.param2)) {
      this.max = field.param2;
    }
    this.min = this.min || _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.getDatetimeDefaultMin();
    this.max = this.max || _static_time__WEBPACK_IMPORTED_MODULE_1__.CoreTime.getDatetimeDefaultMax();
  }
  /**
   * @inheritdoc
   */
  createFormControl(field) {
    const formData = {
      value: field.defaultdata && field.defaultdata !== '0' ? field.defaultdata : undefined,
      disabled: this.disabled
    };
    return new _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormControl(formData, {
      validators: this.required && !field.locked ? _angular_forms__WEBPACK_IMPORTED_MODULE_0__.Validators.required : null,
      nonNullable: true
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonUserProfileFieldDatetimeComponent_BaseFactory;
    return function AddonUserProfileFieldDatetimeComponent_Factory(__ngFactoryType__) {
      return (ɵAddonUserProfileFieldDatetimeComponent_BaseFactory || (ɵAddonUserProfileFieldDatetimeComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetInheritedFactory"](AddonUserProfileFieldDatetimeComponent)))(__ngFactoryType__ || AddonUserProfileFieldDatetimeComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: AddonUserProfileFieldDatetimeComponent,
    selectors: [["addon-user-profile-field-datetime"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵInheritDefinitionFeature"]],
    decls: 2,
    vars: 2,
    consts: [[1, "ion-text-wrap", 3, "formGroup"], [1, "item-heading"], [3, "text", "contextLevel", "contextInstanceId", "courseId", "wsNotFiltered"], ["position", "stacked"], [3, "core-mark-required", "for"], [3, "datetime", "id"], [3, "keepContentsMounted"], [3, "control"], ["slot", "date-target"], ["slot", "time-target"], [3, "id", "formControlName", "presentation", "max", "min", "showDefaultButtons"], ["slot", "title"]],
    template: function AddonUserProfileFieldDatetimeComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](0, AddonUserProfileFieldDatetimeComponent_Conditional_0_Template, 6, 7, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditionalCreate"](1, AddonUserProfileFieldDatetimeComponent_Conditional_1_Template, 9, 16, "ion-item", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](!ctx.edit && ctx.field && ctx.field.name ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵconditional"](ctx.edit && ctx.field && ctx.field.shortname && ctx.form ? 1 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonDatetime, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonDatetimeButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonModal, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.SelectValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_0__.FormControlName, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_7__.CoreInputErrorsComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_8__.CoreMarkRequiredComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_9__.CoreFormatTextDirective, _core_directives_datetime__WEBPACK_IMPORTED_MODULE_10__.CoreIonDatetimeDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_12__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_userprofilefield_datetime_component_datetime_ts.js.map