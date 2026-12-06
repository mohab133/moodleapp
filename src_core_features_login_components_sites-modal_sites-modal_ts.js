"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_login_components_sites-modal_sites-modal_ts"],{

/***/ 70554
/*!***********************************************************************!*\
  !*** ./src/core/features/login/components/sites-modal/sites-modal.ts ***!
  \***********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreLoginSitesModalComponent: () => (/* binding */ CoreLoginSitesModalComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/login/services/login-helper */ 82461);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _features_filter_services_filter__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/filter/services/filter */ 7310);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_sites_list_sites_list__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../components/sites-list/sites-list */ 69418);
/* harmony import */ var _directives_fab__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../directives/fab */ 19858);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;
















const _c0 = a0 => ({
  count: a0
});
function CoreLoginSitesModalComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreLoginSitesModalComponent_Conditional_11_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.toggleDelete());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "ion-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](1, 1, "core.login.toggleremove"));
  }
}
function CoreLoginSitesModalComponent_ng_template_15_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "ion-icon", 14);
  }
}
function CoreLoginSitesModalComponent_ng_template_15_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵanimateLeave"]("slide-out-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵanimateEnter"]("slide-in-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreLoginSitesModalComponent_ng_template_15_Conditional_1_Template_ion_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r4);
      const site_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().site;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r2.deleteSite($event, site_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "ion-icon", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](1, 1, "core.login.removeaccount"));
  }
}
function CoreLoginSitesModalComponent_ng_template_15_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-badge", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵanimateLeave"]("slide-out-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵanimateEnter"]("slide-in-right-animation");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const site_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().site;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](site_r5.badge);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](5, 2, "core.login.sitebadgedescription", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction1"](5, _c0, site_r5.badge)));
  }
}
function CoreLoginSitesModalComponent_ng_template_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](0, CoreLoginSitesModalComponent_ng_template_15_Conditional_0_Template, 1, 0, "ion-icon", 14)(1, CoreLoginSitesModalComponent_ng_template_15_Conditional_1_Template, 3, 3, "ion-button", 15)(2, CoreLoginSitesModalComponent_ng_template_15_Conditional_2_Template, 6, 7, "ion-badge", 4);
  }
  if (rf & 2) {
    const site_r5 = ctx.site;
    const isCurrentSite_r6 = ctx.isCurrentSite;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](isCurrentSite_r6 ? 0 : ctx_r2.showDelete ? 1 : site_r5.badge ? 2 : -1);
  }
}
/**
 * Modal that displays a list of sites to be able to enter or delete a site.
 */
class CoreLoginSitesModalComponent {
  constructor() {
    this.accountsList = {
      sameSite: [],
      otherSites: [],
      count: 0
    };
    this.showDelete = false;
    this.loaded = false;
    this.currentSiteId = _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getRequiredCurrentSite().getId();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.accountsList = yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_2__.CoreLoginHelper.getAccountsList();
      _this.loaded = true;
    })();
  }
  /**
   * Go to the page to add a site.
   *
   * @param event Click event.
   */
  add(event) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this2.close(event, true);
      yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_2__.CoreLoginHelper.goToAddSite(true, true);
    })();
  }
  /**
   * Delete a site.
   *
   * @param event Click event.
   * @param site Site to delete.
   */
  deleteSite(event, site) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.stopPropagation();
      let siteName = site.siteName || '';
      siteName = yield _features_filter_services_filter__WEBPACK_IMPORTED_MODULE_4__.CoreFilter.formatText(siteName, {
        clean: true,
        singleLine: true,
        filter: false
      }, [], site.id);
      try {
        yield _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__.CoreAlerts.confirmDelete(_singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.login.confirmdeletesite', {
          sitename: siteName
        }));
      } catch {
        // User cancelled, stop.
        return;
      }
      try {
        yield _features_login_services_login_helper__WEBPACK_IMPORTED_MODULE_2__.CoreLoginHelper.deleteAccountFromList(_this3.accountsList, site);
        _this3.showDelete = false;
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_7__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.login.errordeletesite')
        });
      }
    })();
  }
  /**
   * Login in a site.
   *
   * @param site The site.
   */
  login(site) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _this4.close(undefined, true);
      // This navigation will logout and navigate to the site home.
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigateToSiteHome({
        preferCurrentTab: false,
        siteId: site.id
      });
    })();
  }
  /**
   * Toggle delete.
   */
  toggleDelete() {
    this.showDelete = !this.showDelete;
  }
  /**
   * Close modal.
   *
   * @param event Click event.
   * @param closeAll Whether to close all modals or just the current one.
   */
  close(_x) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (event, closeAll = false) {
      event?.preventDefault();
      event?.stopPropagation();
      yield _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss(closeAll);
    }).apply(this, arguments);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreLoginSitesModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreLoginSitesModalComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: CoreLoginSitesModalComponent,
    selectors: [["core-login-sites-modal"]],
    decls: 24,
    vars: 17,
    consts: [["siteItem", ""], ["slot", "start"], ["fill", "clear", 1, "ion-back-button", 3, "click", "ariaLabel"], ["ios", "chevron-back", "md", "arrow-back-sharp", "slot", "icon-only", "aria-hidden", "true"], ["slot", "end"], ["fill", "clear", 3, "ariaLabel"], [3, "hideUntil"], [3, "onSiteClicked", "accountsList", "sitesClickable", "currentSiteClickable"], ["slot", "fixed", "core-fab", "", "vertical", "bottom", "horizontal", "end"], [3, "click"], ["name", "fas-plus", "aria-hidden", "true"], [1, "sr-only"], ["fill", "clear", 3, "click", "ariaLabel"], ["slot", "icon-only", "name", "fas-pen", "aria-hidden", "true"], ["color", "success", "name", "fas-check", "aria-hidden", "true"], ["slot", "end", "fill", "clear", "color", "danger", 3, "ariaLabel"], ["slot", "end", "fill", "clear", "color", "danger", 3, "click", "ariaLabel"], ["name", "fas-trash", "slot", "icon-only", "aria-hidden", "true"], ["aria-hidden", "true"]],
    template: function CoreLoginSitesModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 1)(3, "ion-button", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreLoginSitesModalComponent_Template_ion_button_click_3_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx.close($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](5, "ion-icon", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "ion-title")(7, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](9, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](11, CoreLoginSitesModalComponent_Conditional_11_Template, 3, 3, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "ion-content")(13, "core-loading", 6)(14, "core-sites-list", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("onSiteClicked", function CoreLoginSitesModalComponent_Template_core_sites_list_onSiteClicked_14_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx.login($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](15, CoreLoginSitesModalComponent_ng_template_15_Template, 3, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "ion-fab", 8)(18, "ion-fab-button", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](19, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CoreLoginSitesModalComponent_Template_ion_fab_button_click_18_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx.add($event));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](20, "ion-icon", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](21, "span", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](22);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](23, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](4, 9, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](9, 11, "core.mainmenu.switchaccount"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.accountsList.count > 1 ? 11 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("accountsList", ctx.accountsList)("sitesClickable", true)("currentSiteClickable", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](19, 13, "core.login.add"));
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](23, 15, "core.login.add"));
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonFab, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonFabButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonToolbar, _components_loading_loading__WEBPACK_IMPORTED_MODULE_11__.CoreLoadingComponent, _components_sites_list_sites_list__WEBPACK_IMPORTED_MODULE_12__.CoreSitesListComponent, _directives_fab__WEBPACK_IMPORTED_MODULE_13__.CoreFabDirective, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_14__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_15__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_16__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_17__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_login_components_sites-modal_sites-modal_ts.js.map