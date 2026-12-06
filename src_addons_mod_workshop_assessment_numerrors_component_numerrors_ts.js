"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_assessment_numerrors_component_numerrors_ts"],{

/***/ 33631
/*!*****************************************************************************!*\
  !*** ./src/addons/mod/workshop/assessment/numerrors/component/numerrors.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopAssessmentStrategyNumErrorsComponent: () => (/* binding */ AddonModWorkshopAssessmentStrategyNumErrorsComponent)
/* harmony export */ });
/* harmony import */ var _classes_assessment_strategy_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../classes/assessment-strategy-component */ 10332);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_auto_rows__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../../core/directives/auto-rows */ 43952);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;











const _c0 = a0 => ({
  "$a": a0
});
function AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-input-errors", 6);
  }
  if (rf & 2) {
    const n_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("errorText", ctx_r2.fieldErrors["grade_" + n_r2]);
  }
}
function AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 9)(1, "ion-textarea", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Conditional_20_Template_ion_textarea_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const n_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).index;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r2.selectedValues[n_r2].peercomment, $event) || (ctx_r2.selectedValues[n_r2].peercomment = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    const field_r6 = ctx_r4.$implicit;
    const n_r2 = ctx_r4.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.selectedValues[n_r2].peercomment);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("name", "peercomment_" + n_r2)("core-auto-rows", ctx_r2.selectedValues[n_r2].peercomment)("label", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](2, 4, "addon.mod_workshop_assessment_numerrors.dimensioncommentfor", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](7, _c0, field_r6.dimtitle)));
  }
}
function AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 1)(1, "ion-label")(2, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](6, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    const field_r6 = ctx_r4.$implicit;
    const n_r2 = ctx_r4.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](4, 4, "addon.mod_workshop_assessment_numerrors.dimensioncommentfor", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](7, _c0, field_r6.dimtitle)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r2.selectedValues[n_r2].peercomment)("contextInstanceId", ctx_r2.moduleId)("courseId", ctx_r2.courseId);
  }
}
function AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 1)(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](5, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "ion-list")(7, "ion-radio-group", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Template_ion_radio_group_ngModelChange_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const n_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().index;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r2.selectedValues[n_r2].grade, $event) || (ctx_r2.selectedValues[n_r2].grade = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "ion-item")(9, "ion-label", 4)(10, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](12, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](13, AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Conditional_13_Template, 1, 1, "core-input-errors", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "ion-item")(15, "ion-radio", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](16, "core-format-text", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "ion-item")(18, "ion-radio", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](19, "core-format-text", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](20, AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Conditional_20_Template, 3, 9, "ion-item", 9)(21, AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Conditional_21_Template, 7, 9, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    const field_r6 = ctx_r4.$implicit;
    const n_r2 = ctx_r4.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](field_r6.dimtitle);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", field_r6.description)("contextInstanceId", ctx_r2.moduleId)("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.selectedValues[n_r2].grade);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("name", "grade_" + n_r2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("core-mark-required", ctx_r2.edit);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](12, 18, "addon.mod_workshop.yourassessmentfor", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](21, _c0, field_r6.dimtitle)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r2.edit && ctx_r2.fieldErrors["grade_" + n_r2] ? 13 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", -1)("disabled", !ctx_r2.edit);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", field_r6.grade0)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", 1)("disabled", !ctx_r2.edit);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", field_r6.grade1)("filter", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r2.edit ? 20 : 21);
  }
}
function AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "section");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Conditional_1_Template, 22, 23, "ion-card");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const n_r2 = ctx.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](n_r2 < (ctx_r2.assessment.form == null ? null : ctx_r2.assessment.form.dimenssionscount) ? 1 : -1);
  }
}
/**
 * Component for numerrors assessment strategy.
 */
class AddonModWorkshopAssessmentStrategyNumErrorsComponent extends _classes_assessment_strategy_component__WEBPACK_IMPORTED_MODULE_0__.AddonModWorkshopAssessmentStrategyBaseComponent {
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWorkshopAssessmentStrategyNumErrorsComponent_BaseFactory;
    return function AddonModWorkshopAssessmentStrategyNumErrorsComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModWorkshopAssessmentStrategyNumErrorsComponent_BaseFactory || (ɵAddonModWorkshopAssessmentStrategyNumErrorsComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetInheritedFactory"](AddonModWorkshopAssessmentStrategyNumErrorsComponent)))(__ngFactoryType__ || AddonModWorkshopAssessmentStrategyNumErrorsComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AddonModWorkshopAssessmentStrategyNumErrorsComponent,
    selectors: [["addon-mod-workshop-assessment-strategy-numerrors"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [[4, "ngFor", "ngForOf"], [1, "ion-text-wrap"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], [3, "ngModelChange", "ngModel", "name"], ["position", "stacked"], [3, "core-mark-required"], [3, "errorText"], ["labelPlacement", "end", "justify", "start", 3, "value", "disabled"], [3, "text", "filter"], ["lines", "none"], ["labelPlacement", "stacked", 3, "ngModelChange", "ngModel", "name", "core-auto-rows", "label"], [1, "item-heading"]],
    template: function AddonModWorkshopAssessmentStrategyNumErrorsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, AddonModWorkshopAssessmentStrategyNumErrorsComponent_section_0_Template, 2, 1, "section", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.assessment.form == null ? null : ctx.assessment.form.fields);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonTextarea, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.TextValueAccessor, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_7__.CoreInputErrorsComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_8__.CoreMarkRequiredComponent, _core_directives_auto_rows__WEBPACK_IMPORTED_MODULE_9__.CoreAutoRowsDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_10__.CoreFormatTextDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_assessment_numerrors_component_numerrors_ts.js.map