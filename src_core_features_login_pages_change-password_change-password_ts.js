"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_login_pages_change-password_change-password_ts"],{

/***/ 66568
/*!**************************************************************************!*\
  !*** ./src/core/features/login/pages/change-password/change-password.ts ***!
  \**************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreLoginChangePasswordPage)
/* harmony export */ });
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/login/services/login-helper */ 82461);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _features_user_services_support__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/user/services/support */ 60378);
/* harmony import */ var _static_opener__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/opener */ 70584);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
var _staticBlock;














function CoreLoginChangePasswordPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "core.login.changepassword"));
  }
}
function CoreLoginChangePasswordPage_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, "core.login.reconnecttosite"));
  }
}
function CoreLoginChangePasswordPage_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 6)(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "ion-button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreLoginChangePasswordPage_Conditional_14_Template_ion_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r1.openChangePasswordPage());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](4, 2, "core.login.forcepasswordchangenotice"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](7, 4, "core.login.changepasswordbutton"), " ");
  }
}
function CoreLoginChangePasswordPage_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-item", 6)(1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "ion-button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreLoginChangePasswordPage_Conditional_15_Template_ion_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r1.login());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](7, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](4, 2, "core.login.changepasswordreconnectinstructions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](7, 4, "core.login.reconnect"), " ");
  }
}
/**
 * Page that shows instructions to change the password.
 */
class CoreLoginChangePasswordPage {
  constructor() {
    this.changingPassword = false;
    this.logoutLabel = _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_1__.CoreLoginHelper.getLogoutLabel();
  }
  /**
   * Show help modal.
   */
  showHelp() {
    _features_user_services_support__WEBPACK_IMPORTED_MODULE_5__.CoreUserSupport.showHelp(_singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.login.changepasswordhelp'), _singletons__WEBPACK_IMPORTED_MODULE_2__.Translate.instant('core.login.changepasswordsupportsubject'));
  }
  /**
   * Open the change password page in a browser.
   */
  openChangePasswordPage() {
    _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_1__.CoreLoginHelper.openInAppForEdit(_services_sites__WEBPACK_IMPORTED_MODULE_0__.CoreSites.getCurrentSiteId(), '/login/change_password.php', undefined, true);
    this.changingPassword = true;
    this.detectPasswordChanged();
  }
  /**
   * Login the user.
   */
  login() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigateToSiteHome();
    this.changingPassword = false;
  }
  /**
   * Logout the user.
   */
  logout() {
    _services_sites__WEBPACK_IMPORTED_MODULE_0__.CoreSites.logout();
    this.changingPassword = false;
  }
  /**
   * Try to detect if the user changed password in browser.
   */
  detectPasswordChanged() {
    if (this.urlLoadedObserver) {
      // Already listening (shouldn't happen).
      return;
    }
    this.urlLoadedObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.IAB_LOAD_STOP, event => {
      if (event.url.match(/\/login\/change_password\.php.*return=1/)) {
        // Password has changed, close the IAB now.
        _static_opener__WEBPACK_IMPORTED_MODULE_6__.CoreOpener.closeInAppBrowser();
        this.login();
        return;
      }
      if (!event.url.match(/\/login\/change_password\.php/)) {
        return;
      }
      // Use a script to check if the user changed the password, in some platforms we cannot tell using the URL.
      _static_opener__WEBPACK_IMPORTED_MODULE_6__.CoreOpener.getInAppBrowserInstance()?.executeScript({
        code: `
                    if (
                        document.querySelector('input[type="password"]') === null &&
                        document.querySelector('button[type="submit"]') !== null
                    ) {
                        webkit.messageHandlers.cordova_iab.postMessage(JSON.stringify({ passwordChanged: true }));
                    }
                `
      });
    });
    this.messageObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.IAB_MESSAGE, data => {
      if (data.passwordChanged) {
        _static_opener__WEBPACK_IMPORTED_MODULE_6__.CoreOpener.closeInAppBrowser();
        this.login();
      }
    });
    this.browserClosedObserver = _static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_4__.CoreEvents.IAB_EXIT, () => {
      this.urlLoadedObserver?.off();
      this.messageObserver?.off();
      this.browserClosedObserver?.off();
      delete this.urlLoadedObserver;
      delete this.messageObserver;
      delete this.browserClosedObserver;
    });
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.urlLoadedObserver?.off();
    this.messageObserver?.off();
    this.browserClosedObserver?.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreLoginChangePasswordPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreLoginChangePasswordPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: CoreLoginChangePasswordPage,
    selectors: [["page-core-login-change-password"]],
    decls: 24,
    vars: 14,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "far-circle-question", "aria-hidden", "true"], [1, "list-item-limited-width"], [1, "ion-text-wrap"], ["expand", "block", "fill", "outline", 1, "ion-text-wrap", "ion-margin", 3, "click"], ["expand", "block", 1, "ion-text-wrap", "ion-margin", 3, "click"]],
    template: function CoreLoginChangePasswordPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](6, CoreLoginChangePasswordPage_Conditional_6_Template, 3, 3, "h1")(7, CoreLoginChangePasswordPage_Conditional_7_Template, 3, 3, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "ion-buttons", 2)(9, "ion-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](10, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreLoginChangePasswordPage_Template_ion_button_click_9_listener() {
          return ctx.showHelp();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](11, "ion-icon", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "ion-content")(13, "ion-list", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](14, CoreLoginChangePasswordPage_Conditional_14_Template, 8, 6)(15, CoreLoginChangePasswordPage_Conditional_15_Template, 8, 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "ion-item", 6)(17, "ion-label")(18, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](19);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](20, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](21, "ion-button", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreLoginChangePasswordPage_Template_ion_button_click_21_listener() {
          return ctx.logout();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](22);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](23, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](4, 6, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](!ctx.changingPassword ? 6 : 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](10, 8, "core.help"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](!ctx.changingPassword ? 14 : 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](20, 10, "core.wanttochangesite"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](23, 12, ctx.logoutLabel), " ");
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_7__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonBackButton, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_11__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_12__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_13__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_14__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_login_pages_change-password_change-password_ts.js.map