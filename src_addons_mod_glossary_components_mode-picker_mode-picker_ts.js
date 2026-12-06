"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_glossary_components_mode-picker_mode-picker_ts"],{

/***/ 3454
/*!***********************************************************************!*\
  !*** ./src/addons/mod/glossary/components/mode-picker/mode-picker.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModGlossaryModePickerPopoverComponent: () => (/* binding */ AddonModGlossaryModePickerPopoverComponent)
/* harmony export */ });
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;








function AddonModGlossaryModePickerPopoverComponent_ion_item_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-item", 2)(1, "ion-radio", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const mode_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", mode_r1.key);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpipeBind1"](3, 2, mode_r1.langkey), " ");
  }
}
/**
 * Component to display the mode picker.
 */
class AddonModGlossaryModePickerPopoverComponent {
  constructor() {
    this.browseModes = [];
    this.selectedMode = '';
    this.modes = [];
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.browseModes.forEach(mode => {
      switch (mode) {
        case 'letter':
          this.modes.push({
            key: 'letter_all',
            langkey: 'addon.mod_glossary.byalphabet'
          });
          break;
        case 'cat':
          this.modes.push({
            key: 'cat_all',
            langkey: 'addon.mod_glossary.bycategory'
          });
          break;
        case 'date':
          this.modes.push({
            key: 'newest_first',
            langkey: 'addon.mod_glossary.bynewestfirst'
          });
          this.modes.push({
            key: 'recently_updated',
            langkey: 'addon.mod_glossary.byrecentlyupdated'
          });
          break;
        case 'author':
          this.modes.push({
            key: 'author_all',
            langkey: 'addon.mod_glossary.byauthor'
          });
          break;
        default:
      }
    });
  }
  /**
   * Function called when a mode is clicked.
   */
  modePicked() {
    _singletons__WEBPACK_IMPORTED_MODULE_0__.PopoverController.dismiss(this.selectedMode);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModGlossaryModePickerPopoverComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModGlossaryModePickerPopoverComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: AddonModGlossaryModePickerPopoverComponent,
    selectors: [["addon-mod-glossary-mode-picker-popover"]],
    inputs: {
      browseModes: "browseModes",
      selectedMode: "selectedMode"
    },
    decls: 3,
    vars: 2,
    consts: [[3, "ngModelChange", "ionChange", "ngModel"], ["class", "ion-text-wrap", 4, "ngFor", "ngForOf"], [1, "ion-text-wrap"], [3, "value"]],
    template: function AddonModGlossaryModePickerPopoverComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ion-content")(1, "ion-radio-group", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtwoWayListener"]("ngModelChange", function AddonModGlossaryModePickerPopoverComponent_Template_ion_radio_group_ngModelChange_1_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtwoWayBindingSet"](ctx.selectedMode, $event) || (ctx.selectedMode = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ionChange", function AddonModGlossaryModePickerPopoverComponent_Template_ion_radio_group_ionChange_1_listener() {
          return ctx.modePicked();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, AddonModGlossaryModePickerPopoverComponent_ion_item_2_Template, 4, 4, "ion-item", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtwoWayProperty"]("ngModel", ctx.selectedMode);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx.modes);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.SelectValueAccessor, _core_directives_content__WEBPACK_IMPORTED_MODULE_6__.CoreContentDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_7__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_glossary_components_mode-picker_mode-picker_ts.js.map