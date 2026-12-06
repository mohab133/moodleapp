"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_userprofilefield_social_component_social_ts"],{

/***/ 98598
/*!****************************************************************!*\
  !*** ./src/addons/userprofilefield/social/component/social.ts ***!
  \****************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonUserProfileFieldSocialComponent: () => (/* binding */ AddonUserProfileFieldSocialComponent)
/* harmony export */ });
/* harmony import */ var _features_user_classes_base_profilefield_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @features/user/classes/base-profilefield-component */ 25266);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../core/components/input-errors/input-errors */ 25880);
/* harmony import */ var _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../core/components/mark-required/mark-required */ 17778);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../core/directives/format-text */ 50302);
var _staticBlock;








function AddonUserProfileFieldSocialComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item")(1, "ion-label")(2, "p", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("text", ctx_r0.field.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId)("wsNotFiltered", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("text", ctx_r0.value)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId)("wsNotFiltered", ctx_r0.valueNotFiltered);
  }
}
function AddonUserProfileFieldSocialComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item", 0)(1, "ion-input", 3)(2, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "core-format-text", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "core-input-errors", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx_r0.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formControlName", ctx_r0.modelName)("placeholder", ctx_r0.field.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("core-mark-required", ctx_r0.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("text", ctx_r0.field.name)("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId)("wsNotFiltered", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("control", ctx_r0.form.controls[ctx_r0.modelName]);
  }
}
/**
 * Directive to render a social user profile field.
 */
class AddonUserProfileFieldSocialComponent extends _features_user_classes_base_profilefield_component__WEBPACK_IMPORTED_MODULE_0__.CoreUserProfileFieldBaseComponent {
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonUserProfileFieldSocialComponent_BaseFactory;
    return function AddonUserProfileFieldSocialComponent_Factory(__ngFactoryType__) {
      return (ɵAddonUserProfileFieldSocialComponent_BaseFactory || (ɵAddonUserProfileFieldSocialComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetInheritedFactory"](AddonUserProfileFieldSocialComponent)))(__ngFactoryType__ || AddonUserProfileFieldSocialComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonUserProfileFieldSocialComponent,
    selectors: [["addon-user-profile-field-social"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵInheritDefinitionFeature"]],
    decls: 2,
    vars: 2,
    consts: [[1, "ion-text-wrap", 3, "formGroup"], [1, "item-heading"], [3, "text", "contextLevel", "contextInstanceId", "courseId", "wsNotFiltered"], ["labelPlacement", "stacked", "type", "text", 3, "formControlName", "placeholder"], ["slot", "label", 3, "core-mark-required"], [3, "control"]],
    template: function AddonUserProfileFieldSocialComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](0, AddonUserProfileFieldSocialComponent_Conditional_0_Template, 6, 10, "ion-item");
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditionalCreate"](1, AddonUserProfileFieldSocialComponent_Conditional_1_Template, 5, 10, "ion-item", 0);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](!ctx.edit && ctx.field && ctx.field.name ? 0 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵconditional"](ctx.edit && ctx.field && ctx.field.shortname && ctx.form ? 1 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_4__.TextValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _core_components_input_errors_input_errors__WEBPACK_IMPORTED_MODULE_5__.CoreInputErrorsComponent, _core_components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_6__.CoreMarkRequiredComponent, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_7__.CoreFormatTextDirective],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_userprofilefield_social_component_social_ts.js.map