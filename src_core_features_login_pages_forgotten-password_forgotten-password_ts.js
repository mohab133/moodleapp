"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_login_pages_forgotten-password_forgotten-password_ts"],{

/***/ 2950
/*!***********************************************************************************!*\
  !*** ./src/core/features/login/components/exceeded-attempts/exceeded-attempts.ts ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreLoginExceededAttemptsComponent: () => (/* binding */ CoreLoginExceededAttemptsComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _features_user_services_support__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/user/services/support */ 60378);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../components/alert-card/alert-card */ 87322);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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








const _c0 = ["*"];
function CoreLoginExceededAttemptsComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 1)(1, "ion-button", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function CoreLoginExceededAttemptsComponent_Conditional_3_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r1.contactSupport());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](3, 1, "core.contactsupport"), " ");
  }
}
class CoreLoginExceededAttemptsComponent {
  constructor() {
    this.supportConfig = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "supportConfig"
    }] : []));
    this.supportSubject = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "supportSubject"
    }] : []));
    this.canContactSupport = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.computed)(() => this.supportConfig().canContactSupport(), ...(ngDevMode ? [{
      debugName: "canContactSupport"
    }] : []));
  }
  /**
   * Contact site support.
   */
  contactSupport() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _features_user_services_support__WEBPACK_IMPORTED_MODULE_3__.CoreUserSupport.contact({
        supportConfig: _this.supportConfig(),
        subject: _this.supportSubject()
      });
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreLoginExceededAttemptsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreLoginExceededAttemptsComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: CoreLoginExceededAttemptsComponent,
    selectors: [["core-login-exceeded-attempts"]],
    inputs: {
      supportConfig: [1, "supportConfig"],
      supportSubject: [1, "supportSubject"]
    },
    ngContentSelectors: _c0,
    decls: 4,
    vars: 1,
    consts: [["type", "danger"], ["buttons", ""], ["fill", "outline", "color", "medium", 3, "click"]],
    template: function CoreLoginExceededAttemptsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵprojectionDef"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "core-alert-card", 0)(1, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵprojection"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditionalCreate"](3, CoreLoginExceededAttemptsComponent_Conditional_3_Template, 4, 3, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditional"](ctx.canContactSupport() ? 3 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonButton, _components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_8__.CoreAlertCardComponent, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_9__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 55166
/*!********************************************************************************!*\
  !*** ./src/core/features/login/pages/forgotten-password/forgotten-password.ts ***!
  \********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreLoginForgottenPasswordPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/login/services/login-helper */ 82461);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_form__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/form */ 67921);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _features_user_classes_support_guest_support_config__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/user/classes/support/guest-support-config */ 83804);
/* harmony import */ var _services_sites_factory__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/sites-factory */ 30454);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _components_exceeded_attempts_exceeded_attempts__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../components/exceeded-attempts/exceeded-attempts */ 2950);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_auto_focus__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../directives/auto-focus */ 69901);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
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





















const _c0 = ["resetPasswordForm"];
function CoreLoginForgottenPasswordPage_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "core-login-exceeded-attempts", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("supportConfig", ctx_r1.supportConfig)("supportSubject", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](1, 3, "core.login.exceededpasswordresetattemptssupportsubject"));
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](3, 5, "core.login.exceededpasswordresetattempts"), " ");
  }
}
/**
 * Page to recover a forgotten password.
 */
class CoreLoginForgottenPasswordPage {
  constructor() {
    this.formElement = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('resetPasswordForm', ...(ngDevMode ? [{
      debugName: "formElement"
    }] : []));
    this.wasPasswordResetRequestedRecently = false;
    this.formBuilder = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder);
  }
  /**
   * Initialize the component.
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const siteUrl = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('siteUrl');
      if (!siteUrl) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError('Site URL not supplied.');
        _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
        return;
      }
      const siteConfig = _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('siteConfig');
      _this.site = _services_sites_factory__WEBPACK_IMPORTED_MODULE_10__.CoreSitesFactory.makeUnauthenticatedSite(siteUrl, siteConfig);
      _this.autoFocus = _services_platform__WEBPACK_IMPORTED_MODULE_8__.CorePlatform.is('tablet');
      _this.myForm = _this.formBuilder.group({
        field: ['username', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
        value: [_services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.getRouteParam('username') || '', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required]
      });
      _this.supportConfig = siteConfig && new _features_user_classes_support_guest_support_config__WEBPACK_IMPORTED_MODULE_9__.CoreUserGuestSupportConfig(_this.site, siteConfig);
      _this.canContactSupport = _this.supportConfig?.canContactSupport();
      _this.wasPasswordResetRequestedRecently = yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_4__.CoreLoginHelper.wasPasswordResetRequestedRecently(siteUrl);
    })();
  }
  /**
   * Request to reset the password.
   *
   * @param e Event.
   */
  resetPassword(e) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      e.preventDefault();
      e.stopPropagation();
      const field = _this2.myForm.value.field;
      const value = _this2.myForm.value.value;
      if (!value) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(_singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.login.usernameoremail'));
        return;
      }
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_11__.CoreLoadings.show('core.sending', true);
      const isMail = field === 'email';
      try {
        const response = yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_4__.CoreLoginHelper.requestPasswordReset(_this2.site.getURL(), isMail ? '' : value, isMail ? value : '');
        if (response.status === 'dataerror') {
          // Show an error from the warnings.
          const warning = response.warnings?.find(warning => warning.item === 'email' && isMail || warning.item === 'username' && !isMail);
          if (warning) {
            _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(warning.message);
          }
        } else if (response.status === 'emailpasswordconfirmnotsent' || response.status === 'emailpasswordconfirmnoemail') {
          // Error, not found.
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(response.notice);
        } else {
          // Success.
          _static_form__WEBPACK_IMPORTED_MODULE_7__.CoreForms.triggerFormSubmittedEvent(_this2.formElement(), true);
          yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.show({
            header: _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.success'),
            message: response.notice
          });
          yield _services_navigator__WEBPACK_IMPORTED_MODULE_6__.CoreNavigator.back();
          yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_4__.CoreLoginHelper.passwordResetRequested(_this2.site.getURL());
        }
      } catch (error) {
        if (error.errorcode === 'invalidparameter') {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(new _classes_errors_error__WEBPACK_IMPORTED_MODULE_15__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant(isMail ? 'core.login.invalidemail' : 'core.invalidusername')));
        } else {
          _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_12__.CoreAlerts.showError(error);
        }
      } finally {
        modal.dismiss();
      }
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreLoginForgottenPasswordPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreLoginForgottenPasswordPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵdefineComponent"]({
    type: CoreLoginForgottenPasswordPage,
    selectors: [["page-core-login-forgotten-password"]],
    viewQuery: function CoreLoginForgottenPasswordPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵviewQuerySignal"](ctx.formElement, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵqueryAdvance"]();
      }
    },
    decls: 41,
    vars: 32,
    consts: [["resetPasswordForm", ""], ["slot", "start"], [3, "text"], [1, "list-item-limited-width"], [3, "supportConfig", "supportSubject"], [1, "ion-text-wrap"], [3, "ngSubmit", "formGroup"], [1, "item-heading"], ["formControlName", "field"], ["value", "username"], ["value", "email"], ["lines", "full"], ["type", "text", "name", "value", "formControlName", "value", "autocapitalize", "none", "autocorrect", "off", 3, "placeholder", "core-auto-focus", "ariaLabel"], ["type", "submit", "expand", "block", 1, "ion-margin", 3, "disabled"]],
    template: function CoreLoginForgottenPasswordPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](9, "ion-content")(10, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditionalCreate"](11, CoreLoginForgottenPasswordPage_Conditional_11_Template, 4, 7, "core-login-exceeded-attempts", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](12, "ion-list")(13, "ion-item", 5)(14, "ion-label");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](16, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](17, "ion-card")(18, "form", 6, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵlistener"]("ngSubmit", function CoreLoginForgottenPasswordPage_Template_form_ngSubmit_18_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx.resetPassword($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](20, "ion-item-divider", 5)(21, "ion-label")(22, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](23);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](24, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](25, "ion-radio-group", 8)(26, "ion-item")(27, "ion-radio", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](28);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](29, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](30, "ion-item")(31, "ion-radio", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](32);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](33, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](34, "ion-item", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelement"](35, "ion-input", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](36, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](37, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementStart"](38, "ion-button", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtext"](39);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipe"](40, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵelementEnd"]()()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](4, 14, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](8, 16, "core.login.passwordforgotten"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵconditional"](ctx.canContactSupport && ctx.wasPasswordResetRequestedRecently ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](16, 18, "core.login.passwordforgotteninstructions2"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("formGroup", ctx.myForm);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](24, 20, "core.login.searchby"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](29, 22, "core.login.username"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](33, 24, "core.user.email"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](36, 26, "core.login.usernameoremail")))("core-auto-focus", ctx.autoFocus)("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](37, 28, "core.login.usernameoremail"));
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵproperty"]("disabled", !ctx.myForm.valid);
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_16__["ɵɵpipeBind1"](40, 30, "core.courses.search"), " ");
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_13__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonInput, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonRadio, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonRadioGroup, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.SelectValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.TextValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonBackButton, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _directives_auto_focus__WEBPACK_IMPORTED_MODULE_18__.CoreAutoFocusDirective, _directives_content__WEBPACK_IMPORTED_MODULE_19__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_20__.CoreUpdateNonReactiveAttributesDirective, _components_exceeded_attempts_exceeded_attempts__WEBPACK_IMPORTED_MODULE_14__.CoreLoginExceededAttemptsComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_login_pages_forgotten-password_forgotten-password_ts.js.map