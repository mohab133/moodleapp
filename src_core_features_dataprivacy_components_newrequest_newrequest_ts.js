"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_dataprivacy_components_newrequest_newrequest_ts"],{

/***/ 35433
/*!***************************************************************************!*\
  !*** ./src/core/features/dataprivacy/components/newrequest/newrequest.ts ***!
  \***************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreDataPrivacyNewRequestComponent: () => (/* binding */ CoreDataPrivacyNewRequestComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/dataprivacy/services/dataprivacy */ 8398);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../components/mark-required/mark-required */ 17778);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
















function CoreDataPrivacyNewRequestComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-radio", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 2, "core.dataprivacy.requesttypeexport"), " ");
  }
}
function CoreDataPrivacyNewRequestComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-radio", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 2, "core.dataprivacy.requesttypedelete"), " ");
  }
}
/**
 * Component that displays the new request page.
 */
class CoreDataPrivacyNewRequestComponent {
  constructor() {
    this.message = '';
    this.fb = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder);
    this.form = new _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroup({});
    // Initialize form variables.
    this.typeControl = this.fb.control(_features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_4__.CoreDataPrivacyDataRequestType.DATAREQUEST_TYPE_EXPORT, {
      validators: _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required,
      nonNullable: true
    });
    this.form.addControl('type', this.typeControl);
    this.form.addControl('message', this.fb.control(''));
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // It should not happen. If there's no access info, close the modal.
      if (!_this.accessInfo) {
        _singletons__WEBPACK_IMPORTED_MODULE_6__.ModalController.dismiss();
        return;
      }
      switch (_this.createType) {
        case _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_4__.CoreDataPrivacyDataRequestType.DATAREQUEST_TYPE_EXPORT:
          if (_this.accessInfo?.cancreatedatadownloadrequest) {
            _this.typeControl.setValue(_this.createType);
          }
          break;
        case _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_4__.CoreDataPrivacyDataRequestType.DATAREQUEST_TYPE_DELETE:
          if (_this.accessInfo?.cancreatedatadeletionrequest) {
            _this.typeControl.setValue(_this.createType);
          }
          break;
        default:
          // Just in case only deleting is allowed, change the default type.
          if (!_this.accessInfo.cancreatedatadownloadrequest && _this.accessInfo.cancreatedatadeletionrequest) {
            _this.typeControl.setValue(_features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_4__.CoreDataPrivacyDataRequestType.DATAREQUEST_TYPE_DELETE);
          }
          break;
      }
    })();
  }
  /**
   * Sends the request.
   *
   * @param event Event.
   */
  send(event) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.preventDefault();
      event.stopPropagation();
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_7__.CoreLoadings.show();
      try {
        // Send the message.
        const requestId = yield _features_dataprivacy_services_dataprivacy__WEBPACK_IMPORTED_MODULE_4__.CoreDataPrivacy.createDataRequest(_this2.typeControl.value, _this2.message);
        if (requestId) {
          _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_5__.CoreToasts.show({
            message: 'core.dataprivacy.requestsubmitted',
            translateMessage: true,
            duration: _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_5__.ToastDuration.LONG
          });
          _singletons__WEBPACK_IMPORTED_MODULE_6__.ModalController.dismiss(true);
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_8__.CoreAlerts.showError(error, {
          default: 'Error sending data privacy request'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Close modal.
   */
  close() {
    _singletons__WEBPACK_IMPORTED_MODULE_6__.ModalController.dismiss();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreDataPrivacyNewRequestComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreDataPrivacyNewRequestComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: CoreDataPrivacyNewRequestComponent,
    selectors: [["core-data-privacy-new-request"]],
    inputs: {
      accessInfo: "accessInfo",
      createType: "createType"
    },
    decls: 34,
    vars: 28,
    consts: [["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-xmark", "aria-hidden", "true"], ["name", "newRequest", 3, "ngSubmit", "formGroup"], [1, "ion-text-wrap"], [1, "item-heading", 3, "core-mark-required"], ["name", "type", "formControlName", "type"], [3, "value"], ["lines", "none"], ["labelPlacement", "stacked", "rows", "5", "name", "text", "formControlName", "message", 3, "ngModelChange", "placeholder", "ngModel"], ["slot", "label"], ["slot", "fixed", 1, "ion-padding"], ["expand", "block", 3, "click", "disabled"]],
    template: function CoreDataPrivacyNewRequestComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-title")(3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](5, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "ion-buttons", 0)(7, "ion-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreDataPrivacyNewRequestComponent_Template_ion_button_click_7_listener() {
          return ctx.close();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](9, "ion-icon", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "ion-content")(11, "form", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngSubmit", function CoreDataPrivacyNewRequestComponent_Template_form_ngSubmit_11_listener($event) {
          return ctx.send($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "ion-item", 4)(13, "ion-label")(14, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "p", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](18);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](19, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](20, "ion-item", 4)(21, "ion-radio-group", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](22, CoreDataPrivacyNewRequestComponent_Conditional_22_Template, 3, 4, "ion-radio", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](23, CoreDataPrivacyNewRequestComponent_Conditional_23_Template, 3, 4, "ion-radio", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "ion-item", 8)(25, "ion-textarea", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](26, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayListener"]("ngModelChange", function CoreDataPrivacyNewRequestComponent_Template_ion_textarea_ngModelChange_25_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayBindingSet"](ctx.message, $event) || (ctx.message = $event);
          return $event;
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](27, "div", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](28);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](29, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "ion-footer", 11)(31, "ion-button", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreDataPrivacyNewRequestComponent_Template_ion_button_click_31_listener($event) {
          return ctx.send($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](32);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](33, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](5, 14, "core.dataprivacy.createnewdatarequest"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](8, 16, "core.close"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("formGroup", ctx.form);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](16, 18, "core.dataprivacy.requesttype_help"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("core-mark-required", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](19, 20, "core.dataprivacy.requesttype"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"]((ctx.accessInfo == null ? null : ctx.accessInfo.cancreatedatadownloadrequest) ? 22 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"]((ctx.accessInfo == null ? null : ctx.accessInfo.cancreatedatadeletionrequest) ? 23 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](26, 22, "core.dataprivacy.requestcomments")));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtwoWayProperty"]("ngModel", ctx.message);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](29, 24, "core.dataprivacy.requestcomments"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", !ctx.form.valid);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](33, 26, "core.dataprivacy.send"), " ");
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_1__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonTextarea, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.TextValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _components_mark_required_mark_required__WEBPACK_IMPORTED_MODULE_11__.CoreMarkRequiredComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_13__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_14__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_15__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_dataprivacy_components_newrequest_newrequest_ts.js.map