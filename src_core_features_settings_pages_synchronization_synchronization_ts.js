"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_settings_pages_synchronization_synchronization_ts"],{

/***/ 30054
/*!*****************************************************************************!*\
  !*** ./src/core/features/settings/pages/synchronization/synchronization.ts ***!
  \*****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSettingsSynchronizationPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_config__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/config */ 98755);
/* harmony import */ var _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/settings/services/settings-helper */ 87455);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/login/services/login-helper */ 82461);
/* harmony import */ var _services_network__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/network */ 21371);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/overlays/toasts */ 47551);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../components/alert-card/alert-card */ 87322);
/* harmony import */ var _components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../components/button-with-spinner/button-with-spinner */ 76954);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _components_sites_list_sites_list__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../components/sites-list/sites-list */ 69418);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;
























function CoreSettingsSynchronizationPage_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "core-alert-card", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    const online_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵreadContextLet"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("message", online_r2 ? _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.settings.connectwifitosync") : _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 3, "core.settings.connecttosync"));
  }
}
function CoreSettingsSynchronizationPage_Conditional_28_ng_template_6_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 1, "core.settings.logintosync"));
  }
}
function CoreSettingsSynchronizationPage_Conditional_28_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](0, CoreSettingsSynchronizationPage_Conditional_28_ng_template_6_Conditional_0_Template, 3, 3, "p", 13);
  }
  if (rf & 2) {
    const site_r3 = ctx.site;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](site_r3.loggedOut ? 0 : -1);
  }
}
function CoreSettingsSynchronizationPage_Conditional_28_ng_template_8_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "core-button-with-spinner", 14)(1, "ion-button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function CoreSettingsSynchronizationPage_Conditional_28_ng_template_8_Conditional_0_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r4);
      const site_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().site;
      const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r5.synchronize(site_r5.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const site_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().site;
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("loading", ctx_r5.isSynchronizing(site_r5.id));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 2, "core.settings.synchronizenow"));
  }
}
function CoreSettingsSynchronizationPage_Conditional_28_ng_template_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function CoreSettingsSynchronizationPage_Conditional_28_ng_template_8_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r7);
      const site_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().site;
      const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r5.login(site_r5.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.login.login"));
  }
}
function CoreSettingsSynchronizationPage_Conditional_28_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](0, CoreSettingsSynchronizationPage_Conditional_28_ng_template_8_Conditional_0_Template, 4, 4, "core-button-with-spinner", 14)(1, CoreSettingsSynchronizationPage_Conditional_28_ng_template_8_Conditional_1_Template, 3, 3, "ion-button", 15);
  }
  if (rf & 2) {
    const site_r5 = ctx.site;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!site_r5.loggedOut ? 0 : 1);
  }
}
function CoreSettingsSynchronizationPage_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item-divider")(1, "ion-label")(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "core-sites-list", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](6, CoreSettingsSynchronizationPage_Conditional_28_ng_template_6_Template, 1, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplateRefExtractor"])(8, CoreSettingsSynchronizationPage_Conditional_28_ng_template_8_Template, 2, 1, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 2, "core.accounts"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("accountsList", ctx_r5.accountsList);
  }
}
/**
 * Page that displays the synchronization settings.
 */
class CoreSettingsSynchronizationPage {
  constructor() {
    var _this = this;
    this.accountsList = {
      sameSite: [],
      otherSites: [],
      count: 0
    };
    this.sitesLoaded = false;
    this.dataSaver = false;
    this.limitedConnection = _services_network__WEBPACK_IMPORTED_MODULE_8__.CoreNetwork.isCellularSignal;
    this.isOnline = _services_network__WEBPACK_IMPORTED_MODULE_8__.CoreNetwork.onlineSignal;
    this.isDestroyed = false;
    this.sitesObserver = _static_events__WEBPACK_IMPORTED_MODULE_2__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_2__.CoreEvents.SITE_UPDATED, /*#__PURE__*/function () {
      var _ref = (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (data) {
        const siteId = data.siteId;
        let siteEntry = siteId === _this.accountsList.currentSite?.id ? _this.accountsList.currentSite : undefined;
        if (!siteEntry) {
          siteEntry = _this.accountsList.sameSite.find(siteEntry => siteEntry.id === siteId);
        }
        if (!siteEntry) {
          _this.accountsList.otherSites.some(sites => {
            siteEntry = sites.find(siteEntry => siteEntry.id === siteId);
            return siteEntry;
          });
        }
        if (!siteEntry) {
          return;
        }
        const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getSite(siteId);
        const siteInfo = site.getInfo();
        siteEntry.siteName = yield site.getSiteName();
        if (siteInfo) {
          siteEntry.siteUrl = siteInfo.siteurl;
          siteEntry.fullname = siteInfo.fullname;
        }
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        _this2.accountsList = yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_7__.CoreLoginHelper.getAccountsList();
      } catch {
        // Ignore errors.
      }
      _this2.sitesLoaded = true;
      _this2.dataSaver = yield _services_config__WEBPACK_IMPORTED_MODULE_4__.CoreConfig.get(_core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConfigSettingKey.SYNC_ONLY_ON_WIFI, true);
    })();
  }
  /**
   * Called when sync only on wifi setting is enabled or disabled.
   */
  syncOnlyOnWifiChanged() {
    _services_config__WEBPACK_IMPORTED_MODULE_4__.CoreConfig.set(_core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConfigSettingKey.SYNC_ONLY_ON_WIFI, this.dataSaver ? 1 : 0);
  }
  /**
   * Synchronizes a site.
   *
   * @param siteId Site ID.
   */
  synchronize(siteId) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Using syncOnlyOnWifi false to force manual sync.
      try {
        yield _features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.synchronizeSite(false, siteId);
        _services_overlays_toasts__WEBPACK_IMPORTED_MODULE_10__.CoreToasts.show({
          message: 'core.settings.sitesynccompleted',
          translateMessage: true
        });
      } catch (error) {
        if (_this3.isDestroyed) {
          return;
        }
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_6__.Translate.instant('core.settings.sitesyncfailed')
        });
      }
    })();
  }
  /**
   * Changes site.
   *
   * @param siteId Site ID.
   */
  login(siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // This navigation will logout and navigate to the site home.
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_9__.CoreNavigator.navigateToSiteHome({
        preferCurrentTab: false,
        siteId
      });
    })();
  }
  /**
   * Returns true if site is beeing synchronized.
   *
   * @param siteId Site ID.
   * @returns True if site is beeing synchronized, false otherwise.
   */
  isSynchronizing(siteId) {
    return !!_features_settings_services_settings_helper__WEBPACK_IMPORTED_MODULE_5__.CoreSettingsHelper.getSiteSyncPromise(siteId);
  }
  /**
   * Show information about sync actions.
   */
  showInfo() {
    _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.show({
      header: _singletons__WEBPACK_IMPORTED_MODULE_6__.Translate.instant('core.help'),
      message: _singletons__WEBPACK_IMPORTED_MODULE_6__.Translate.instant('core.settings.synchronizenowhelp')
    });
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
    this.sitesObserver.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSettingsSynchronizationPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSettingsSynchronizationPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: CoreSettingsSynchronizationPage,
    selectors: [["page-core-app-settings-synchronization"]],
    decls: 29,
    vars: 20,
    consts: [["siteLabel", ""], ["siteItem", ""], ["slot", "start"], [3, "text"], ["slot", "end"], ["fill", "clear", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], [1, "limited-width"], ["placeholderType", "column", "placeholderHeight", "128px", 3, "hideUntil", "placeholderLimit"], [1, "ion-text-wrap"], [3, "ngModelChange", "ngModel"], ["type", "warning", 3, "message"], [3, "accountsList"], [1, "text-danger"], ["slot", "end", 3, "loading"], ["fill", "clear", "slot", "end", 3, "ariaLabel"], ["name", "fas-rotate", "slot", "icon-only", "aria-hidden", "true"], ["fill", "clear", "slot", "end", 3, "click", "ariaLabel"], ["name", "fas-right-to-bracket", "slot", "icon-only", "aria-hidden", "true"]],
    template: function CoreSettingsSynchronizationPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "ion-buttons", 4)(10, "core-navbar-buttons")(11, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function CoreSettingsSynchronizationPage_Template_ion_button_click_11_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx.showInfo());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](13, "ion-icon", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](14, "ion-content", 7)(15, "core-loading", 8)(16, "ion-list", 7)(17, "ion-item-divider")(18, "ion-label")(19, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](20);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](21, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](22, "ion-item", 9)(23, "ion-toggle", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayListener"]("ngModelChange", function CoreSettingsSynchronizationPage_Template_ion_toggle_ngModelChange_23_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
          _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayBindingSet"](ctx.dataSaver, $event) || (ctx.dataSaver = $event);
          return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"]($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ngModelChange", function CoreSettingsSynchronizationPage_Template_ion_toggle_ngModelChange_23_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx.syncOnlyOnWifiChanged());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](24);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](25, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdeclareLet"](26);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](27, CoreSettingsSynchronizationPage_Conditional_27_Template, 3, 5, "core-alert-card", 11)(28, CoreSettingsSynchronizationPage_Conditional_28_Template, 10, 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](8, 11, "core.settings.synchronization"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](12, 13, "core.info"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", ctx.sitesLoaded)("placeholderLimit", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](21, 15, "core.settings.syncsettings"));
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtwoWayProperty"]("ngModel", ctx.dataSaver);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](25, 17, "core.settings.syncdatasaver"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        const online_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵstoreLet"](ctx.isOnline());
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!online_r8 || ctx.dataSaver && ctx.limitedConnection() ? 27 : 28);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_15__.NgModel, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonToggle, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.BooleanValueAccessor, _ionic_angular__WEBPACK_IMPORTED_MODULE_16__.IonBackButton, _components_alert_card_alert_card__WEBPACK_IMPORTED_MODULE_17__.CoreAlertCardComponent, _components_button_with_spinner_button_with_spinner__WEBPACK_IMPORTED_MODULE_18__.CoreButtonWithSpinnerComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_19__.CoreLoadingComponent, _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_20__.CoreNavBarButtonsComponent, _components_sites_list_sites_list__WEBPACK_IMPORTED_MODULE_21__.CoreSitesListComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_22__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_23__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_24__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_settings_pages_synchronization_synchronization_ts.js.map