"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_components_password-modal_password-modal_ts"],{

/***/ 61686
/*!**************************************************************!*\
  !*** ./src/core/components/password-modal/password-modal.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CorePasswordModalComponent: () => (/* binding */ CorePasswordModalComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _core_base_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/base.module */ 2469);
/* harmony import */ var _directives_auto_focus__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @directives/auto-focus */ 69901);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @directives/content */ 88246);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @directives/fa-icon */ 86198);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @directives/format-text */ 50302);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 21507);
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















const _c0 = ["passwordForm"];
function CorePasswordModalComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "core-format-text", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 1, ctx_r1.error()));
  }
}
/**
 * Modal that asks the password.
 *
 * WARNING: This component is not loaded with components.module.ts.
 */
class CorePasswordModalComponent {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('passwordForm', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.title = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)('core.login.password', ...(ngDevMode ? [{
      debugName: "title"
    }] : [])); // Translatable string shown on modal title.
    this.placeholder = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)('core.login.password', ...(ngDevMode ? [{
      debugName: "placeholder"
    }] : [])); // Translatable placeholder string.
    this.submit = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)('core.submit', ...(ngDevMode ? [{
      debugName: "submit"
    }] : [])); // Translatable string shown on submit button.
    this.validator = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "validator"
    }] : [])); // Function to validate the password.
    this.password = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('', ...(ngDevMode ? [{
      debugName: "password"
    }] : [])); // Previous entered password.
    this.error = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)('', ...(ngDevMode ? [{
      debugName: "error"
    }] : [])); // Error message to be shown.
  }
  /**
   * Send the password back.
   *
   * @param e Event.
   */
  submitPassword(e) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.preventDefault();
      e.stopPropagation();
      _static_form__WEBPACK_IMPORTED_MODULE_4__.CoreForms.triggerFormSubmittedEvent(_this.formElement(), false, _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteId());
      const response = yield _this.validatePassword(_this.password());
      if (response.validated === undefined) {
        _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss(response);
      }
      if (response.validated) {
        _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss(response);
      }
      if (typeof response.error === 'string') {
        _this.error.set(response.error);
      } else if (response.error) {
        _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss(response.error);
      }
    })();
  }
  /**
   * Validates the entered password if validator is available.
   *
   * @param password Entered password.
   * @returns Response of the modal.
   */
  validatePassword(password) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const response = {
        password
      };
      const validator = _this2.validator();
      if (!validator) {
        return response;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_6__.CoreLoadings.show('core.loading', true);
      try {
        return yield validator(password);
      } catch (error) {
        response.validated = false;
        response.error = error;
      } finally {
        modal.dismiss();
      }
      return response;
    })();
  }
  /**
   * Close modal.
   */
  closeModal() {
    _static_form__WEBPACK_IMPORTED_MODULE_4__.CoreForms.triggerFormCancelledEvent(this.formElement(), _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteId());
    _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CorePasswordModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CorePasswordModalComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
    type: CorePasswordModalComponent,
    selectors: [["core-password-modal"]],
    viewQuery: function CorePasswordModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      title: [1, "title"],
      placeholder: [1, "placeholder"],
      submit: [1, "submit"],
      validator: [1, "validator"]
    },
    decls: 24,
    vars: 20,
    consts: [["passwordForm", ""], ["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-xmark", "aria-hidden", "true"], [1, "ion-padding"], [3, "ngSubmit"], ["name", "password", "type", "password", "core-auto-focus", "", 1, "ion-text-wrap", "core-ioninput-password", 3, "ngModelChange", "ariaLabel", "placeholder", "ngModel", "clearOnEdit"], ["slot", "end", "showIcon", "fas-eye", "hideIcon", "fas-eye-slash"], [1, "ion-text-wrap", "ion-padding-top", "text-danger"], ["expand", "block", "type", "submit", 3, "disabled"], ["type", "submit", 1, "core-submit-hidden-enter"], [3, "text"]],
    template: function CorePasswordModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "ion-buttons", 1)(7, "ion-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function CorePasswordModalComponent_Template_ion_button_click_7_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.closeModal());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](9, "ion-icon", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "ion-content", 4)(11, "form", 5, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngSubmit", function CorePasswordModalComponent_Template_form_ngSubmit_11_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.submitPassword($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "div")(14, "ion-item")(15, "ion-input", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](17, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtwoWayListener"]("ngModelChange", function CorePasswordModalComponent_Template_ion_input_ngModelChange_15_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtwoWayBindingSet"](ctx.password, $event) || (ctx.password = $event);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"]($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](18, "ion-input-password-toggle", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](19, CorePasswordModalComponent_Conditional_19_Template, 3, 3, "ion-item", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](20, "ion-button", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](21);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](22, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](23, "input", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](5, 10, ctx.title()));
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](8, 12, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](16, 14, ctx.placeholder())))("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](17, 16, ctx.placeholder()));
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtwoWayProperty"]("ngModel", ctx.password);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("clearOnEdit", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.error() ? 19 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx.password());
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](22, 18, ctx.submit()), " ");
      }
    },
    dependencies: [_core_base_module__WEBPACK_IMPORTED_MODULE_7__.CoreBaseModule, _angular_forms__WEBPACK_IMPORTED_MODULE_14__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgForm, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonInputPasswordToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.TextValueAccessor, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_12__.CoreUpdateNonReactiveAttributesDirective, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_10__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_9__.CoreContentDirective, _directives_auto_focus__WEBPACK_IMPORTED_MODULE_8__.CoreAutoFocusDirective, _directives_format_text__WEBPACK_IMPORTED_MODULE_11__.CoreFormatTextDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_components_password-modal_password-modal_ts.js.map