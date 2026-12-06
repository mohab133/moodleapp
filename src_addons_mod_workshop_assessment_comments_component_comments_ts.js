"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_workshop_assessment_comments_component_comments_ts"],{

/***/ 4617
/*!***************************************************************************!*\
  !*** ./src/addons/mod/workshop/assessment/comments/component/comments.ts ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModWorkshopAssessmentStrategyCommentsComponent: () => (/* binding */ AddonModWorkshopAssessmentStrategyCommentsComponent)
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
function AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Conditional_1_Conditional_6_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-input-errors", 6);
  }
  if (rf & 2) {
    const n_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3).index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("errorText", ctx_r2.fieldErrors["peercomment_" + n_r2]);
  }
}
function AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Conditional_1_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 3)(1, "ion-textarea", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Conditional_1_Conditional_6_Template_ion_textarea_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const n_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).index;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r2.selectedValues[n_r2].peercomment, $event) || (ctx_r2.selectedValues[n_r2].peercomment = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](5, AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Conditional_1_Conditional_6_Conditional_5_Template, 1, 1, "core-input-errors", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    const field_r5 = ctx_r3.$implicit;
    const n_r2 = ctx_r3.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r2.selectedValues[n_r2].peercomment);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("core-auto-rows", ctx_r2.selectedValues[n_r2].peercomment);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("core-mark-required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](4, 5, "addon.mod_workshop_assessment_comments.dimensioncommentfor", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](8, _c0, field_r5.dimtitle)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r2.fieldErrors["peercomment_" + n_r2] ? 5 : -1);
  }
}
function AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 1)(1, "ion-label")(2, "p", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](6, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    const field_r5 = ctx_r3.$implicit;
    const n_r2 = ctx_r3.index;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](4, 4, "addon.mod_workshop_assessment_comments.dimensioncommentfor", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](7, _c0, field_r5.dimtitle)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r2.selectedValues[n_r2].peercomment)("contextInstanceId", ctx_r2.moduleId)("courseId", ctx_r2.courseId);
  }
}
function AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 1)(2, "ion-label")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](5, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](6, AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Conditional_1_Conditional_6_Template, 6, 10, "ion-item", 3)(7, AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Conditional_1_Conditional_7_Template, 7, 9, "ion-item", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const field_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](field_r5.dimtitle);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", field_r5.description)("contextInstanceId", ctx_r2.moduleId)("courseId", ctx_r2.courseId);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx_r2.edit ? 6 : 7);
  }
}
function AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "section");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](1, AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Conditional_1_Template, 8, 5, "ion-card");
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
 * Component for comments assessment strategy.
 */
class AddonModWorkshopAssessmentStrategyCommentsComponent extends _classes_assessment_strategy_component__WEBPACK_IMPORTED_MODULE_0__.AddonModWorkshopAssessmentStrategyBaseComponent {
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModWorkshopAssessmentStrategyCommentsComponent_BaseFactory;
    return function AddonModWorkshopAssessmentStrategyCommentsComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModWorkshopAssessmentStrategyCommentsComponent_BaseFactory || (ɵAddonModWorkshopAssessmentStrategyCommentsComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetInheritedFactory"](AddonModWorkshopAssessmentStrategyCommentsComponent)))(__ngFactoryType__ || AddonModWorkshopAssessmentStrategyCommentsComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AddonModWorkshopAssessmentStrategyCommentsComponent,
    selectors: [["addon-mod-workshop-assessment-strategy-comments"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵInheritDefinitionFeature"]],
    decls: 1,
    vars: 1,
    consts: [[4, "ngFor", "ngForOf"], [1, "ion-text-wrap"], ["contextLevel", "module", 3, "text", "contextInstanceId", "courseId"], ["lines", "none"], ["labelPlacement", "stacked", 3, "ngModelChange", "ngModel", "core-auto-rows"], ["slot", "label", 3, "core-mark-required"], [3, "errorText"], [1, "item-heading"]],
    template: function AddonModWorkshopAssessmentStrategyCommentsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, AddonModWorkshopAssessmentStrategyCommentsComponent_section_0_Template, 2, 1, "section", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.assessment.form == null ? null : ctx.assessment.form.fields);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonTextarea, _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.TextValueAccessor, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_7__.CoreInputErrorsComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_8__.CoreMarkRequiredComponent, _core_directives_auto_rows__WEBPACK_IMPORTED_MODULE_9__.CoreAutoRowsDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_10__.CoreFormatTextDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_11__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_workshop_assessment_comments_component_comments_ts.js.map