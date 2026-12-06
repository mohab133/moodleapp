"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_search_components_search-box_search-box_ts"],{

/***/ 75357
/*!**********************************************************************!*\
  !*** ./src/core/features/search/components/search-box/search-box.ts ***!
  \**********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSearchBoxComponent: () => (/* binding */ CoreSearchBoxComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_search_history_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/search-history.service */ 64254);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_auto_focus__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../directives/auto-focus */ 69901);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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














const _c0 = ["searchForm"];
const _c1 = a0 => ({
  "format": a0
});
const _c2 = a0 => ({
  "$a": a0
});
const _forTrack0 = ($index, $item) => $item.searchedtext;
function CoreSearchBoxComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CoreSearchBoxComponent_Conditional_5_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.clearForm());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "ion-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 2, "core.clearsearch"))("disabled", !ctx_r2.searchText() && (ctx_r2.inputValue() === "" || ctx_r2.disabled()));
  }
}
function CoreSearchBoxComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 6)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](3, 1, "core.search.err_minlength", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](6, _c2, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction1"](4, _c1, ctx_r2.lengthCheck()))), " ");
  }
}
function CoreSearchBoxComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-item", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function CoreSearchBoxComponent_For_9_Template_ion_item_click_0_listener($event) {
      const item_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.historyClicked($event, item_r5.searchedtext));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](item_r5.searchedtext);
  }
}
/**
 * Component to display a "search box".
 *
 * @description
 * This component will display a standalone search box with its search button in order to have a better UX.
 *
 * Example usage:
 * <core-search-box (searchTextChange)="search($event)" [placeholder]="'core.courses.search' | translate"
 *     [searchLabel]="'core.courses.search' | translate" [autoFocus]="true" />
 */
class CoreSearchBoxComponent {
  constructor() {
    this.searchLabel = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(_singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.search'), ...(ngDevMode ? [{
      debugName: "searchLabel"
    }] : [])); // Label to be used on action button.
    this.placeholder = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(_singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.search'), ...(ngDevMode ? [{
      debugName: "placeholder"
    }] : [])); // Placeholder text for search text input.
    this.autocorrect = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)('on', ...(ngDevMode ? [{
      debugName: "autocorrect"
    }] : [])); // Enables/disable Autocorrection on search text input.
    this.spellcheck = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(true, ...(ngDevMode ? [{
      debugName: "spellcheck",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_9__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_9__.toBoolean
    }])); // Enables/disable Spellchecker on search text input.
    this.autoFocus = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(false, ...(ngDevMode ? [{
      debugName: "autoFocus",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_9__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_9__.toBoolean
    }])); // Enables/disable Autofocus when entering view.
    this.lengthCheck = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(3, ...(ngDevMode ? [{
      debugName: "lengthCheck"
    }] : [])); // Check value length before submit. If 0, any string will be submitted.
    this.showClear = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(true, ...(ngDevMode ? [{
      debugName: "showClear",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_9__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_9__.toBoolean
    }])); // Show/hide clear button.
    this.disabled = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(false, ...(ngDevMode ? [{
      debugName: "disabled",
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_9__.toBoolean
    }] : [{
      transform: _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_9__.toBoolean
    }])); // Disables the input text.
    /**
     * @deprecated since 5.1. Use [searchText] instead.
     * Beware changing searchText will change the value of the initialSearch while initialSearch changes didn't affect the value.
     */
    this.initialSearch = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)('', ...(ngDevMode ? [{
      debugName: "initialSearch"
    }] : [])); // Initial search text.
    /**
     * Search text. The change event will be emitted only when the submit or the clear button are pressed.
     */
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    this.searchText = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.model)(this.initialSearch(), ...(ngDevMode ? [{
      debugName: "searchText"
    }] : []));
    /**
     * If provided. It will save and display a history of searches for this particular Id.
     * To use different history lists, place different Id.
     * I.e. AddonMessagesContacts or CoreUserParticipants-6 (using the course Id).
     */
    this.searchArea = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)('', ...(ngDevMode ? [{
      debugName: "searchArea"
    }] : []));
    /**
     * @deprecated since 5.1. Use (searchTextChange) instead.
     */
    this.onSubmit = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Send data when submitting the search form.
    /**
     * @deprecated since 5.1. Use (searchTextChange) instead.
     */
    this.onClear = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Send event when clearing the search form.
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('searchForm', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    /**
     * Value of the input field. The value will be emitted when the form is submitted.
     */
    this.inputValue = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('', ...(ngDevMode ? [{
      debugName: "inputValue"
    }] : []));
    this.history = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)([], ...(ngDevMode ? [{
      debugName: "history"
    }] : []));
    this.historyShown = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "historyShown"
    }] : []));
    this.showLengthAlert = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "showLengthAlert"
    }] : []));
    this.dirty = (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.computed)(() =>
    // If the text input is dirty, it means that the user has changed the text input.
    this.inputValue() !== this.searchText(), ...(ngDevMode ? [{
      debugName: "dirty"
    }] : []));
    // Change the text input value when the searchText from outside of the component changes.
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.effect)(() => {
      const newText = this.searchText();
      this.inputValue.set(newText);
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    if (this.searchArea()) {
      this.loadHistory();
    }
    // Perform an initial search.
    if (this.searchText()) {
      this.inputValue.set(this.searchText());
      this.submitForm();
    }
  }
  /**
   * Form submitted.
   *
   * @param e Event.
   */
  submitForm(e) {
    e?.preventDefault();
    e?.stopPropagation();
    const textInput = this.inputValue();
    if (textInput.length === 0) {
      // Empty search, treat as a clear.
      this.clearForm();
      return;
    }
    if (textInput.length < this.lengthCheck()) {
      this.showLengthAlert.set(true);
      return;
    }
    this.showLengthAlert.set(false);
    if (this.searchArea()) {
      this.saveSearchToHistory(textInput);
    }
    _static_form__WEBPACK_IMPORTED_MODULE_8__.CoreForms.triggerFormSubmittedEvent(this.formElement(), false, _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId());
    this.historyShown.set(false);
    this.searchText.set(textInput);
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    this.onSubmit.emit(textInput);
  }
  /**
   * Saves the search term onto the history.
   *
   * @param text Text to save.
   */
  saveSearchToHistory(text) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _services_search_history_service__WEBPACK_IMPORTED_MODULE_6__.CoreSearchHistory.insertOrUpdateSearchText(_this.searchArea(), text.toLowerCase());
      } finally {
        _this.loadHistory();
      }
    })();
  }
  /**
   * Loads search history.
   */
  loadHistory() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const history = yield _services_search_history_service__WEBPACK_IMPORTED_MODULE_6__.CoreSearchHistory.getSearchHistory(_this2.searchArea());
      _this2.history.set(history);
    })();
  }
  /**
   * Select an item and use it for search text.
   *
   * @param e Event.
   * @param text Selected text.
   */
  historyClicked(e, text) {
    if (this.inputValue() !== text) {
      this.inputValue.set(text);
      this.submitForm(e);
    }
  }
  /**
   * Form submitted.
   */
  clearForm() {
    this.inputValue.set('');
    this.searchText.set('');
    this.showLengthAlert.set(false);
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    this.onClear.emit();
  }
  /**
   * Search input focused.
   */
  focus() {
    this.historyShown.set(true);
  }
  /**
   * Checks if the search box has lost focus.
   */
  checkFocus() {
    // Wait until the new element is focused.
    setTimeout(() => {
      if (document.activeElement?.closest('form') !== this.formElement()?.nativeElement) {
        this.historyShown.set(false);
        this.showLengthAlert.set(false);
      }
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSearchBoxComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSearchBoxComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreSearchBoxComponent,
    selectors: [["core-search-box"]],
    viewQuery: function CoreSearchBoxComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      searchLabel: [1, "searchLabel"],
      placeholder: [1, "placeholder"],
      autocorrect: [1, "autocorrect"],
      spellcheck: [1, "spellcheck"],
      autoFocus: [1, "autoFocus"],
      lengthCheck: [1, "lengthCheck"],
      showClear: [1, "showClear"],
      disabled: [1, "disabled"],
      initialSearch: [1, "initialSearch"],
      searchText: [1, "searchText"],
      searchArea: [1, "searchArea"]
    },
    outputs: {
      searchText: "searchTextChange",
      onSubmit: "onSubmit",
      onClear: "onClear"
    },
    decls: 10,
    vars: 12,
    consts: [["searchForm", ""], ["role", "search", 3, "ngSubmit", "focusout"], ["type", "search", "name", "search", "role", "searchbox", 3, "ngModelChange", "ionFocus", "ariaLabel", "ngModel", "placeholder", "autocorrect", "spellcheck", "core-auto-focus", "disabled"], ["slot", "end", "fill", "clear", "type", "submit", 3, "ariaLabel", "disabled"], ["name", "fas-magnifying-glass", "slot", "icon-only", "aria-hidden", "true"], ["slot", "end", "fill", "clear", 3, "ariaLabel", "disabled"], ["role", "alert", 1, "core-search-alert", "text-danger", "ion-text-wrap"], [1, "core-search-history", 3, "hidden"], ["button", "", 1, "ion-text-wrap", 3, "detail"], ["slot", "end", "fill", "clear", 3, "click", "ariaLabel", "disabled"], ["name", "fas-delete-left", "slot", "icon-only", "aria-hidden", "true", "flip-rtl", ""], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["name", "fas-clock-rotate-left", "slot", "start", "aria-hidden", "true"]],
    template: function CoreSearchBoxComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "form", 1, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngSubmit", function CoreSearchBoxComponent_Template_form_ngSubmit_0_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.submitForm($event));
        })("focusout", function CoreSearchBoxComponent_Template_form_focusout_0_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.checkFocus());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "ion-input", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function CoreSearchBoxComponent_Template_ion_input_ngModelChange_2_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx.inputValue, $event) || (ctx.inputValue = $event);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ionFocus", function CoreSearchBoxComponent_Template_ion_input_ionFocus_2_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.focus());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "ion-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "ion-icon", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](5, CoreSearchBoxComponent_Conditional_5_Template, 3, 4, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](6, CoreSearchBoxComponent_Conditional_6_Template, 4, 8, "ion-item", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "ion-list", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrepeaterCreate"](8, CoreSearchBoxComponent_For_9_Template, 4, 2, "ion-item", 8, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ariaLabel", ctx.placeholder());
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx.inputValue);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("placeholder", ctx.placeholder())("autocorrect", ctx.autocorrect())("spellcheck", ctx.spellcheck())("core-auto-focus", ctx.autoFocus())("disabled", ctx.disabled());
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ariaLabel", ctx.searchLabel())("disabled", ctx.disabled() || !ctx.dirty());
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.showClear() ? 5 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.showLengthAlert() ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hidden", !ctx.historyShown());
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrepeater"](ctx.history());
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_11__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.TextValueAccessor, _directives_auto_focus__WEBPACK_IMPORTED_MODULE_13__.CoreAutoFocusDirective, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__.CoreFaIconDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe],
    styles: ["[_nghost-%COMP%] {\n  --height: var(--a11y-sizing-minTargetSize);\n  --search-height: calc(var(--height) - 2px);\n  min-height: var(--height);\n  display: block;\n  position: relative;\n  margin: 8px;\n}\n[_nghost-%COMP%]   form[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 0;\n  right: 0;\n  z-index: 4;\n  margin: 0;\n  border: 1px solid var(--core-search-box-border-color);\n  border-radius: var(--core-search-box-border-radius);\n  background: var(--core-search-box-background);\n  color: var(--core-search-box-color);\n  --min-height: var(--search-height);\n}\n[_nghost-%COMP%]   form[_ngcontent-%COMP%]   ion-input[_ngcontent-%COMP%] {\n  --padding-start: 16px;\n  --padding-end: 16px;\n  --border-radius: var(--core-search-box-border-radius);\n  min-height: var(--search-height);\n}\n[_nghost-%COMP%]   form[_ngcontent-%COMP%]   ion-button.button[_ngcontent-%COMP%] {\n  margin: 0;\n  --a11y-sizing-minTargetSize: var(--search-height);\n  --padding-start: 0px;\n  --padding-end: 0px;\n  font-size: var(--mdl-typography-body-fontSize-sm);\n}\n[_nghost-%COMP%]   .core-search-history[_ngcontent-%COMP%] {\n  max-height: calc(-120px + 80vh);\n  overflow-y: auto;\n  background: var(--core-search-box-background);\n  border-radius: 0 0 var(--core-search-box-border-radius) var(--core-search-box-border-radius);\n  --ion-item-background: var(--core-search-box-background);\n}\n[_nghost-%COMP%]   .core-search-history[_ngcontent-%COMP%]   .item[_ngcontent-%COMP%]:hover {\n  --background: var(--light);\n  cursor: pointer;\n}\n[_nghost-%COMP%]   .core-search-history[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%] {\n  --min-height: var(--a11y-sizing-minTargetSize);\n  --border-width: 0px;\n  --background: var(--core-search-box-background);\n}\n[_nghost-%COMP%]   .core-search-history[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%]   ion-label[_ngcontent-%COMP%] {\n  margin: 0;\n}\n[_nghost-%COMP%]   .core-search-history[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {\n  pointer-events: none;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NlYXJjaC9jb21wb25lbnRzL3NlYXJjaC1ib3gvc2VhcmNoLWJveC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksMENBQUE7RUFDQSwwQ0FBQTtFQUNBLHlCQUFBO0VBQ0EsY0FBQTtFQUNBLGtCQUFBO0VBQ0EsV0FBQTtBQUNKO0FBQ0k7RUFDSSxrQkFBQTtFQUNBLE9BQUE7RUFDQSxRQUFBO0VBQ0EsVUFBQTtFQUNBLFNBQUE7RUFDQSxxREFBQTtFQUNBLG1EQUFBO0VBQ0EsNkNBQUE7RUFDQSxtQ0FBQTtFQUVBLGtDQUFBO0FBQVI7QUFFUTtFQUNJLHFCQUFBO0VBQ0EsbUJBQUE7RUFDQSxxREFBQTtFQUNBLGdDQUFBO0FBQVo7QUFHUTtFQUNJLFNBQUE7RUFDQSxpREFBQTtFQUNBLG9CQUFBO0VBQ0Esa0JBQUE7RUFDQSxpREFBQTtBQURaO0FBS0k7RUFDSSwrQkFBQTtFQUNBLGdCQUFBO0VBQ0EsNkNBQUE7RUFDQSw0RkFBQTtFQUNBLHdEQUFBO0FBSFI7QUFLUTtFQUNJLDBCQUFBO0VBQ0EsZUFBQTtBQUhaO0FBTVE7RUFDSSw4Q0FBQTtFQUNBLG1CQUFBO0VBQ0EsK0NBQUE7QUFKWjtBQU1ZO0VBQ0ksU0FBQTtBQUpoQjtBQU9ZO0VBRUksb0JBQUE7QUFOaEIiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdCB7XG4gICAgLS1oZWlnaHQ6IHZhcigtLWExMXktc2l6aW5nLW1pblRhcmdldFNpemUpO1xuICAgIC0tc2VhcmNoLWhlaWdodDogY2FsYyh2YXIoLS1oZWlnaHQpIC0gMnB4KTtcbiAgICBtaW4taGVpZ2h0OiB2YXIoLS1oZWlnaHQpO1xuICAgIGRpc3BsYXk6IGJsb2NrO1xuICAgIHBvc2l0aW9uOiByZWxhdGl2ZTtcbiAgICBtYXJnaW46IDhweDtcblxuICAgIGZvcm0ge1xuICAgICAgICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gICAgICAgIGxlZnQ6IDA7XG4gICAgICAgIHJpZ2h0OiAwO1xuICAgICAgICB6LWluZGV4OiA0O1xuICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgIGJvcmRlcjogMXB4IHNvbGlkIHZhcigtLWNvcmUtc2VhcmNoLWJveC1ib3JkZXItY29sb3IpO1xuICAgICAgICBib3JkZXItcmFkaXVzOiB2YXIoLS1jb3JlLXNlYXJjaC1ib3gtYm9yZGVyLXJhZGl1cyk7XG4gICAgICAgIGJhY2tncm91bmQ6IHZhcigtLWNvcmUtc2VhcmNoLWJveC1iYWNrZ3JvdW5kKTtcbiAgICAgICAgY29sb3I6IHZhcigtLWNvcmUtc2VhcmNoLWJveC1jb2xvcik7XG5cbiAgICAgICAgLS1taW4taGVpZ2h0OiB2YXIoLS1zZWFyY2gtaGVpZ2h0KTtcblxuICAgICAgICBpb24taW5wdXQge1xuICAgICAgICAgICAgLS1wYWRkaW5nLXN0YXJ0OiAxNnB4O1xuICAgICAgICAgICAgLS1wYWRkaW5nLWVuZDogMTZweDtcbiAgICAgICAgICAgIC0tYm9yZGVyLXJhZGl1czogdmFyKC0tY29yZS1zZWFyY2gtYm94LWJvcmRlci1yYWRpdXMpO1xuICAgICAgICAgICAgbWluLWhlaWdodDogdmFyKC0tc2VhcmNoLWhlaWdodCk7XG4gICAgICAgIH1cblxuICAgICAgICBpb24tYnV0dG9uLmJ1dHRvbiB7XG4gICAgICAgICAgICBtYXJnaW46IDA7XG4gICAgICAgICAgICAtLWExMXktc2l6aW5nLW1pblRhcmdldFNpemU6IHZhcigtLXNlYXJjaC1oZWlnaHQpO1xuICAgICAgICAgICAgLS1wYWRkaW5nLXN0YXJ0OiAwcHg7XG4gICAgICAgICAgICAtLXBhZGRpbmctZW5kOiAwcHg7XG4gICAgICAgICAgICBmb250LXNpemU6IHZhcigtLW1kbC10eXBvZ3JhcGh5LWJvZHktZm9udFNpemUtc20pO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgLmNvcmUtc2VhcmNoLWhpc3Rvcnkge1xuICAgICAgICBtYXgtaGVpZ2h0OiBjYWxjKC0xMjBweCArIDgwdmgpO1xuICAgICAgICBvdmVyZmxvdy15OiBhdXRvO1xuICAgICAgICBiYWNrZ3JvdW5kOiB2YXIoLS1jb3JlLXNlYXJjaC1ib3gtYmFja2dyb3VuZCk7XG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDAgMCB2YXIoLS1jb3JlLXNlYXJjaC1ib3gtYm9yZGVyLXJhZGl1cykgdmFyKC0tY29yZS1zZWFyY2gtYm94LWJvcmRlci1yYWRpdXMpO1xuICAgICAgICAtLWlvbi1pdGVtLWJhY2tncm91bmQ6IHZhcigtLWNvcmUtc2VhcmNoLWJveC1iYWNrZ3JvdW5kKTtcblxuICAgICAgICAuaXRlbTpob3ZlciB7XG4gICAgICAgICAgICAtLWJhY2tncm91bmQ6IHZhcigtLWxpZ2h0KTtcbiAgICAgICAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgICAgfVxuXG4gICAgICAgIGlvbi1pdGVtIHtcbiAgICAgICAgICAgIC0tbWluLWhlaWdodDogdmFyKC0tYTExeS1zaXppbmctbWluVGFyZ2V0U2l6ZSk7XG4gICAgICAgICAgICAtLWJvcmRlci13aWR0aDogMHB4O1xuICAgICAgICAgICAgLS1iYWNrZ3JvdW5kOiB2YXIoLS1jb3JlLXNlYXJjaC1ib3gtYmFja2dyb3VuZCk7XG5cbiAgICAgICAgICAgIGlvbi1sYWJlbCB7XG4gICAgICAgICAgICAgICAgbWFyZ2luOiAwO1xuICAgICAgICAgICAgfVxuXG4gICAgICAgICAgICAqIHtcbiAgICAgICAgICAgICAgICAvLyBDbGljayB0YXJnZXQgd2lsbCBiZSB0aGUgd2hvbGUgaXRlbS5cbiAgICAgICAgICAgICAgICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbn1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ },

/***/ 64254
/*!*********************************************************************!*\
  !*** ./src/core/features/search/services/search-history.service.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSearchHistory: () => (/* binding */ CoreSearchHistory),
/* harmony export */   CoreSearchHistoryProvider: () => (/* binding */ CoreSearchHistoryProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _search_history_db__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./search-history-db */ 37762);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_utils_lazy_map__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/utils/lazy-map */ 49833);
/* harmony import */ var _core_utils_async_instance__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/utils/async-instance */ 89312);
/* harmony import */ var _classes_database_database_table_proxy__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @classes/database/database-table-proxy */ 9288);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;







/**
 * Service that enables adding a history to a search box.
 */
class CoreSearchHistoryProvider {
  constructor() {
    this.searchHistoryTables = (0,_core_utils_lazy_map__WEBPACK_IMPORTED_MODULE_4__.lazyMap)(siteId => (0,_core_utils_async_instance__WEBPACK_IMPORTED_MODULE_5__.asyncInstance)(() => _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getSiteTable(_search_history_db__WEBPACK_IMPORTED_MODULE_2__.SEARCH_HISTORY_TABLE_NAME, {
      siteId,
      primaryKeyColumns: [..._search_history_db__WEBPACK_IMPORTED_MODULE_2__.SEARCH_HISTORY_TABLE_PRIMARY_KEYS],
      rowIdColumn: null,
      config: {
        cachingStrategy: _classes_database_database_table_proxy__WEBPACK_IMPORTED_MODULE_6__.CoreDatabaseCachingStrategy.None
      },
      onDestroy: () => delete this.searchHistoryTables[siteId]
    })));
  }
  /**
   * Get a search area history sorted by use.
   *
   * @param searchArea Search Area Name.
   * @param siteId Site ID. If not defined, current site.
   * @returns Promise resolved with the list of items when done.
   */
  getSearchHistory(searchArea, siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId ??= _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSiteId();
      const history = yield _this.searchHistoryTables[siteId].getMany({
        searcharea: searchArea
      });
      // Sorting by last used DESC.
      return history.sort((a, b) => (b.lastused || 0) - (a.lastused || 0));
    })();
  }
  /**
   * Controls search limit and removes the last item if overflows.
   *
   * @param searchArea Search area to control
   * @param siteId Site id.
   * @returns Resolved when done.
   */
  controlSearchLimit(searchArea, siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const items = yield _this2.getSearchHistory(searchArea);
      if (items.length > CoreSearchHistoryProvider.HISTORY_LIMIT) {
        // Over the limit. Remove the last.
        const lastItem = items.pop();
        if (!lastItem) {
          return;
        }
        yield _this2.searchHistoryTables[siteId].delete({
          searcharea: lastItem.searcharea,
          searchedtext: lastItem.searchedtext
        });
      }
    })();
  }
  /**
   * Updates the search history item if exists.
   *
   * @param searchArea Area where the search has been performed.
   * @param text Text of the performed text.
   * @param siteId Site id.
   * @returns True if exists, false otherwise.
   */
  updateExistingItem(searchArea, text, siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const searchItem = {
        searcharea: searchArea,
        searchedtext: text
      };
      try {
        const existingItem = yield _this3.searchHistoryTables[siteId].getOne(searchItem);
        // If item exist, update time and number of times searched.
        existingItem.lastused = Date.now();
        existingItem.times++;
        yield _this3.searchHistoryTables[siteId].update(existingItem, searchItem);
        return true;
      } catch {
        return false;
      }
    })();
  }
  /**
   * Inserts a searched term on the history.
   *
   * @param searchArea Area where the search has been performed.
   * @param text Text of the performed text.
   * @param siteId Site ID. If not defined, current site.
   * @returns Resolved when done.
   */
  insertOrUpdateSearchText(searchArea, text, siteId) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      siteId ??= _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSiteId();
      const exists = yield _this4.updateExistingItem(searchArea, text, siteId);
      if (!exists) {
        // If item is new, control the history does not goes over the limit.
        yield _this4.searchHistoryTables[siteId].insert({
          searcharea: searchArea,
          searchedtext: text,
          lastused: Date.now(),
          times: 1
        });
        yield _this4.controlSearchLimit(searchArea, siteId);
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.HISTORY_LIMIT = 10, this.ɵfac = function CoreSearchHistoryProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSearchHistoryProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjectable"]({
    token: CoreSearchHistoryProvider,
    factory: CoreSearchHistoryProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreSearchHistory = (0,_singletons__WEBPACK_IMPORTED_MODULE_3__.makeSingleton)(CoreSearchHistoryProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_search_components_search-box_search-box_ts.js.map