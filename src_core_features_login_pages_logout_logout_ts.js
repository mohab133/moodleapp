"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_login_pages_logout_logout_ts"],{

/***/ 9978
/*!********************************************************!*\
  !*** ./src/core/features/login/pages/logout/logout.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreLoginLogoutPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _static_redirects__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/redirects */ 1570);
/* harmony import */ var _features_login_constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/login/constants */ 84129);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../directives/content */ 88246);

var _staticBlock;











/**
 * Page that logs the user out.
 */
class CoreLoginLogoutPage {
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const siteId = _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteParam('siteId') ?? _features_login_constants__WEBPACK_IMPORTED_MODULE_7__.NO_SITE_ID;
      const logoutOptions = {
        forceLogout: _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteBooleanParam('forceLogout'),
        removeAccount: _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteBooleanParam('removeAccount') ?? !!_core_constants__WEBPACK_IMPORTED_MODULE_2__.CoreConstants.CONFIG.removeaccountonlogout
      };
      const redirectData = {
        redirectPath: _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteParam('redirectPath'),
        redirectOptions: _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteParam('redirectOptions'),
        urlToOpen: _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.getRouteParam('urlToOpen')
      };
      if (!_services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSite()) {
        // This page shouldn't open if user isn't logged in, but if that happens just navigate to the right page.
        yield _this.navigateAfterLogout(siteId, redirectData);
        return;
      }
      const shouldReload = _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_5__.CoreSitePlugins.hasSitePluginsLoaded;
      if (shouldReload && (siteId !== _features_login_constants__WEBPACK_IMPORTED_MODULE_7__.NO_SITE_ID || redirectData.redirectPath || redirectData.urlToOpen)) {
        // The app will reload and we need to open a page that isn't the default page. Store the redirect first.
        _static_redirects__WEBPACK_IMPORTED_MODULE_6__.CoreRedirects.storeRedirect(siteId, redirectData);
      }
      yield _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.internalLogout(logoutOptions);
      if (shouldReload) {
        // We need to reload the app to unload all the plugins. Leave the logout page first.
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigate('/login', {
          reset: true
        });
        // The ionViewWillLeave callback will also be called in this case because of the navigation, but we call
        // finishLogoutProcess before the reload just in case, to make sure the promise is resolved before reloading.
        _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.finishLogoutProcess();
        window.location.reload();
        return;
      }
      yield _this.navigateAfterLogout(siteId, redirectData);
    })();
  }
  /**
   * Navigate to the right page after logout is done.
   *
   * @param siteId Site ID to load.
   * @param redirectData Redirect data.
   */
  navigateAfterLogout(siteId, redirectData) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (siteId === _features_login_constants__WEBPACK_IMPORTED_MODULE_7__.NO_SITE_ID) {
        // No site to load now, just navigate.
        yield _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigate(redirectData.redirectPath ?? '/login/sites', {
          ...redirectData.redirectOptions,
          reset: true
        });
        return;
      }
      // Load the site and navigate.
      const loggedIn = yield _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.loadSite(siteId, redirectData);
      if (!loggedIn) {
        return; // Session expired.
      }
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigateToSiteHome({
        params: redirectData,
        preferCurrentTab: false,
        siteId
      });
    })();
  }
  /**
   * The page is about to leave and no longer be the active page.
   */
  ionViewWillLeave() {
    _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.finishLogoutProcess();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreLoginLogoutPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreLoginLogoutPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
    type: CoreLoginLogoutPage,
    selectors: [["page-core-login-logout"]],
    decls: 2,
    vars: 0,
    template: function CoreLoginLogoutPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-content");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "core-loading");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonContent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_10__.CoreLoadingComponent, _directives_content__WEBPACK_IMPORTED_MODULE_11__.CoreContentDirective],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_login_pages_logout_logout_ts.js.map