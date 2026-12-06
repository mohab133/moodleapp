"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_login_pages_sites_sites_ts"],{

/***/ 27268
/*!******************************************************!*\
  !*** ./src/core/features/login/pages/sites/sites.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreLoginSitesPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/login/services/login-helper */ 82461);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _features_filter_services_filter__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/filter/services/filter */ 7310);
/* harmony import */ var _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/overlays/loadings */ 70794);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_sites_list_sites_list__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../components/sites-list/sites-list */ 69418);
/* harmony import */ var _directives_fab__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/fab */ 19858);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _directives_page_title__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../directives/page-title */ 49111);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;


















const _c0 = a0 => ({
  count: a0
});
function CoreLoginSitesPage_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreLoginSitesPage_Conditional_10_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.toggleDelete());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "core.login.toggleremove"));
  }
}
function CoreLoginSitesPage_ng_template_17_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵanimateLeave"]("slide-out-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵanimateEnter"]("slide-in-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreLoginSitesPage_ng_template_17_Conditional_0_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r4);
      const site_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().site;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r2.deleteSite($event, site_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "ion-icon", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](1, 1, "core.login.removeaccount"));
  }
}
function CoreLoginSitesPage_ng_template_17_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-badge", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵanimateLeave"]("slide-out-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵanimateEnter"]("slide-in-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "span", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const site_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().site;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](site_r5.badge);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](5, 2, "core.login.sitebadgedescription", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpureFunction1"](5, _c0, site_r5.badge)));
  }
}
function CoreLoginSitesPage_ng_template_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](0, CoreLoginSitesPage_ng_template_17_Conditional_0_Template, 3, 3, "ion-button", 17)(1, CoreLoginSitesPage_ng_template_17_Conditional_1_Template, 6, 7, "ion-badge", 4);
  }
  if (rf & 2) {
    const site_r5 = ctx.site;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx_r2.showDelete ? 0 : site_r5.badge ? 1 : -1);
  }
}
/**
 * Page that displays the list of sites stored in the device.
 */
class CoreLoginSitesPage {
  constructor() {
    this.accountsList = {
      sameSite: [],
      otherSites: [],
      count: 0
    };
    this.showDelete = false;
    this.loaded = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteBooleanParam('openAddSite')) {
        _this.add();
      }
      _this.accountsList = yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_2__.CoreLoginHelper.getAccountsList();
      _this.loaded = true;
      if (_this.accountsList.count == 0 && !_services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteBooleanParam('openAddSite')) {
        _this.add();
      }
    })();
  }
  /**
   * Go to the page to add a site.
   */
  add() {
    _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_2__.CoreLoginHelper.goToAddSite(false, true);
  }
  /**
   * Delete a site.
   *
   * @param event Click event.
   * @param site Site to delete.
   * @returns Promise resolved when done.
   */
  deleteSite(event, site) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.stopPropagation();
      let siteName = site.siteName || '';
      siteName = yield _features_filter_services_filter__WEBPACK_IMPORTED_MODULE_4__.CoreFilter.formatText(siteName, {
        clean: true,
        singleLine: true,
        filter: false
      }, [], site.id);
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.login.confirmdeletesite', {
          sitename: siteName
        }));
      } catch {
        // User cancelled, stop.
        return;
      }
      try {
        yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_2__.CoreLoginHelper.deleteAccountFromList(_this2.accountsList, site);
        _this2.showDelete = false;
        // If there are no sites left, go to add site.
        if (_this2.accountsList.count === 0) {
          _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_2__.CoreLoginHelper.goToAddSite(true, true);
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_7__.Translate.instant('core.login.errordeletesite')
        });
      }
    })();
  }
  /**
   * Login in a site.
   *
   * @param site The site.
   * @returns Promise resolved when done.
   */
  login(site) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const modal = yield _services_overlays_loadings__WEBPACK_IMPORTED_MODULE_5__.CoreLoadings.show();
      try {
        const loggedIn = yield _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.loadSite(site.id);
        if (loggedIn) {
          yield _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigateToSiteHome();
          return;
        }
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_6__.CoreAlerts.showError(error, {
          default: 'Error loading site.'
        });
      } finally {
        modal.dismiss();
      }
    })();
  }
  /**
   * Toggle delete.
   */
  toggleDelete() {
    this.showDelete = !this.showDelete;
  }
  /**
   * Open settings page.
   */
  openSettings() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigate('/settings');
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreLoginSitesPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreLoginSitesPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: CoreLoginSitesPage,
    selectors: [["page-core-login-sites"]],
    decls: 26,
    vars: 19,
    consts: [["siteItem", ""], ["slot", "start"], [3, "text"], ["core-page-title", ""], ["slot", "end"], ["fill", "clear", 3, "ariaLabel"], [3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-gear", "aria-hidden", "true"], [1, "limited-width"], [3, "hideUntil"], [3, "onSiteClicked", "accountsList", "sitesClickable"], ["slot", "fixed", "core-fab", "", "vertical", "bottom", "horizontal", "end"], [3, "click"], ["name", "fas-plus", "aria-hidden", "true"], [1, "sr-only"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-pen", "aria-hidden", "true"], ["slot", "end", "fill", "clear", "color", "danger", 3, "ariaLabel"], ["slot", "end", "fill", "clear", "color", "danger", 3, "click", "ariaLabel"], ["name", "fas-trash", "slot", "icon-only", "aria-hidden", "true"], ["aria-hidden", "true"]],
    template: function CoreLoginSitesPage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "ion-back-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "ion-title")(6, "h1", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditionalCreate"](10, CoreLoginSitesPage_Conditional_10_Template, 3, 3, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](11, "ion-button", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreLoginSitesPage_Template_ion_button_click_11_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx.openSettings());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](13, "ion-icon", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "ion-content", 8)(15, "core-loading", 9)(16, "core-sites-list", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("onSiteClicked", function CoreLoginSitesPage_Template_core_sites_list_onSiteClicked_16_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx.login($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](17, CoreLoginSitesPage_ng_template_17_Template, 2, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](19, "ion-fab", 11)(20, "ion-fab-button", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](21, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function CoreLoginSitesPage_Template_ion_fab_button_click_20_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx.add());
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](22, "ion-icon", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](23, "span", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](24);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](25, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](8, 11, "core.login.accounts"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵconditional"](ctx.accountsList.count > 0 ? 10 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](12, 13, "core.settings.appsettings"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("accountsList", ctx.accountsList)("sitesClickable", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](21, 15, "core.login.add"));
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind1"](25, 17, "core.login.add"));
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_8__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonFab, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonFabButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_11__.IonBackButton, _components_loading_loading__WEBPACK_IMPORTED_MODULE_12__.CoreLoadingComponent, _components_sites_list_sites_list__WEBPACK_IMPORTED_MODULE_13__.CoreSitesListComponent, _directives_fab__WEBPACK_IMPORTED_MODULE_14__.CoreFabDirective, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_15__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_16__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_17__.CoreUpdateNonReactiveAttributesDirective, _directives_page_title__WEBPACK_IMPORTED_MODULE_18__.CorePageTitleDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_login_pages_sites_sites_ts.js.map