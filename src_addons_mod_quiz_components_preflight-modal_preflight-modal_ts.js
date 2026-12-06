"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_addons_mod_quiz_components_preflight-modal_preflight-modal_ts"],{

/***/ 34021
/*!***************************************************************************!*\
  !*** ./src/addons/mod/quiz/components/preflight-modal/preflight-modal.ts ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModQuizPreflightModalComponent: () => (/* binding */ AddonModQuizPreflightModalComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_access_rules_delegate__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../services/access-rules-delegate */ 15646);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/core/transforms/boolean */ 91416);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_spacer_spacer__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/spacer/spacer */ 4060);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_content__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/directives/content */ 88246);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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





















const _c0 = ["preflightFormEl"];
function AddonModQuizPreflightModalComponent_ng_container_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "core-spacer");
  }
}
function AddonModQuizPreflightModalComponent_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "core-dynamic-component", 10)(2, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Couldn't find the directive to render this access rule.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](4, AddonModQuizPreflightModalComponent_ng_container_15_Conditional_4_Template, 1, 0, "core-spacer");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const data_r2 = ctx.$implicit;
    const last_r3 = ctx.last;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("component", data_r2.component)("data", data_r2.data);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](!last_r3 ? 4 : -1);
  }
}
/**
 * Modal that renders the access rules for a quiz.
 */
class AddonModQuizPreflightModalComponent {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('preflightFormEl', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.prefetch = false;
    this.accessRulesData = []; // Component and data for each access rule.
    this.loaded = false;
    this.element = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_3__.ElementRef).nativeElement;
    const formBuilder = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder);
    // Create an empty form group. The controls will be added by the access rules components.
    this.preflightForm = formBuilder.group({});
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.title = _this.title || _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('addon.mod_quiz.startattempt');
      _this.siteId = _this.siteId || _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getCurrentSiteId();
      _this.rules = _this.rules || [];
      if (!_this.quiz) {
        return;
      }
      try {
        const quiz = _this.quiz;
        yield Promise.all(_this.rules.map(/*#__PURE__*/function () {
          var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (rule) {
            // Check if preflight is required for rule and, if so, get the component to render it.
            const required = yield _services_access_rules_delegate__WEBPACK_IMPORTED_MODULE_8__.AddonModQuizAccessRuleDelegate.isPreflightCheckRequiredForRule(rule, quiz, _this.attempt, _this.prefetch, _this.siteId);
            if (!required) {
              return;
            }
            const component = yield _services_access_rules_delegate__WEBPACK_IMPORTED_MODULE_8__.AddonModQuizAccessRuleDelegate.getPreflightComponent(rule);
            if (!component) {
              return;
            }
            _this.accessRulesData.push({
              component,
              data: {
                rule: rule,
                quiz: _this.quiz,
                attempt: _this.attempt,
                prefetch: _this.prefetch,
                form: _this.preflightForm,
                siteId: _this.siteId
              }
            });
          });
          return function (_x) {
            return _ref.apply(this, arguments);
          };
        }()));
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error, {
          default: 'Error loading rules'
        });
      } finally {
        _this.loaded = true;
      }
    })();
  }
  /**
   * Check that the data is valid and send it back.
   *
   * @param e Event.
   */
  sendData(e) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.preventDefault();
      e.stopPropagation();
      if (!_this2.preflightForm.valid) {
        // Form not valid. Scroll to the first element with errors.
        const hasScrolled = yield _static_dom__WEBPACK_IMPORTED_MODULE_9__.CoreDom.scrollToInputError(_this2.element);
        if (!hasScrolled) {
          // Input not found, show an error modal.
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.errorinvalidform'));
        }
      } else {
        _static_form__WEBPACK_IMPORTED_MODULE_6__.CoreForms.triggerFormSubmittedEvent(_this2.formElement(), false, _this2.siteId);
        _singletons__WEBPACK_IMPORTED_MODULE_7__.ModalController.dismiss(_this2.preflightForm.value);
      }
    })();
  }
  /**
   * Close modal.
   */
  closeModal() {
    _static_form__WEBPACK_IMPORTED_MODULE_6__.CoreForms.triggerFormCancelledEvent(this.formElement(), this.siteId);
    _singletons__WEBPACK_IMPORTED_MODULE_7__.ModalController.dismiss();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModQuizPreflightModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModQuizPreflightModalComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AddonModQuizPreflightModalComponent,
    selectors: [["page-addon-mod-quiz-preflight-modal"]],
    viewQuery: function AddonModQuizPreflightModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
      }
    },
    inputs: {
      title: "title",
      quiz: "quiz",
      attempt: "attempt",
      prefetch: [2, "prefetch", "prefetch", _core_transforms_boolean__WEBPACK_IMPORTED_MODULE_11__.toBoolean],
      siteId: "siteId",
      rules: "rules"
    },
    decls: 20,
    vars: 12,
    consts: [["preflightFormEl", ""], ["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-xmark", "aria-hidden", "true"], [1, "addon-mod_quiz-preflight-modal"], [3, "hideUntil"], [3, "ngSubmit", "formGroup"], [4, "ngFor", "ngForOf"], ["expand", "block", "type", "submit", 1, "ion-margin"], ["type", "submit", 1, "core-submit-hidden-enter"], [3, "component", "data"], [1, "ion-padding"]],
    template: function AddonModQuizPreflightModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "ion-buttons", 1)(7, "ion-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddonModQuizPreflightModalComponent_Template_ion_button_click_7_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.closeModal());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](9, "ion-icon", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "ion-content", 4)(11, "core-loading", 5)(12, "form", 6, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngSubmit", function AddonModQuizPreflightModalComponent_Template_form_ngSubmit_12_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.sendData($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](15, AddonModQuizPreflightModalComponent_ng_container_15_Template, 5, 3, "ng-container", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "ion-button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](18, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](19, "input", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](5, 6, ctx.title));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](8, 8, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx.preflightForm);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.accessRulesData);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](18, 10, ctx.title), " ");
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonToolbar, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _core_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_15__.CoreDynamicComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_16__.CoreLoadingComponent, _core_components_spacer_spacer__WEBPACK_IMPORTED_MODULE_17__.CoreSpacerComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__.CoreFaIconDirective, _core_directives_content__WEBPACK_IMPORTED_MODULE_19__.CoreContentDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_20__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_addons_mod_quiz_components_preflight-modal_preflight-modal_ts.js.map