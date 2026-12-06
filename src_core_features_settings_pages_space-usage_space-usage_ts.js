"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_settings_pages_space-usage_space-usage_ts"],{

/***/ 83890
/*!*********************************************************************!*\
  !*** ./src/core/features/settings/pages/space-usage/space-usage.ts ***!
  \*********************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSettingsSpaceUsagePage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_settings_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/settings-helper */ 87455);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _components_sites_list_sites_list__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../components/sites-list/sites-list */ 69418);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _pipes_bytes_to_size__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../pipes/bytes-to-size */ 78913);

var _staticBlock;
















const _c0 = a0 => ({
  name: a0
});
function CoreSettingsSpaceUsagePage_ng_template_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-badge", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](2, "coreBytesToSize");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const site_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().site;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](2, 1, site_r2.spaceUsage));
  }
}
function CoreSettingsSpaceUsagePage_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditionalCreate"](0, CoreSettingsSpaceUsagePage_ng_template_18_Conditional_0_Template, 3, 3, "ion-badge", 12);
  }
  if (rf & 2) {
    const site_r2 = ctx.site;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵconditional"](site_r2.spaceUsage !== undefined ? 0 : -1);
  }
}
function CoreSettingsSpaceUsagePage_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function CoreSettingsSpaceUsagePage_ng_template_20_Template_ion_button_click_0_listener() {
      const site_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r3).site;
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx_r4.deleteSiteStorage(site_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "ion-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const site_r4 = ctx.site;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("hidden", site_r4.spaceUsage <= 0 && !site_r4.hasCacheEntries);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind2"](2, 2, "addon.storagemanager.deletedatafrom", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpureFunction1"](5, _c0, site_r4.siteName)));
  }
}
/**
 * Page that displays the space usage settings.
 */
class CoreSettingsSpaceUsagePage {
  constructor() {
    var _this = this;
    this.loaded = false;
    this.totalSpaceUsage = 0;
    this.accountsList = {
      sameSite: [],
      otherSites: [],
      count: 0
    };
    this.sitesObserver = _static_events__WEBPACK_IMPORTED_MODULE_3__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_3__.CoreEvents.SITE_UPDATED, /*#__PURE__*/function () {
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
        const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getSite(siteId);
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
    this.loadSiteData().finally(() => {
      this.loaded = true;
    });
  }
  /**
   * Convenience function to load site data/usage and calculate the totals.
   *
   * @returns Resolved when done.
   */
  loadSiteData() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Calculate total usage.
      let totalSize = 0;
      const sites = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getSortedSites(), []);
      const sitesWithUsage = yield Promise.all(sites.map(site => _this2.getSiteWithUsage(site)));
      let siteUrl = '';
      const currentSiteId = _services_sites__WEBPACK_IMPORTED_MODULE_1__.CoreSites.getCurrentSiteId();
      if (currentSiteId) {
        const index = sitesWithUsage.findIndex(site => site.id === currentSiteId);
        const siteWithUsage = sitesWithUsage.splice(index, 1)[0];
        _this2.accountsList.currentSite = siteWithUsage;
        totalSize += siteWithUsage.spaceUsage || 0;
        siteUrl = _this2.accountsList.currentSite.siteUrlWithoutProtocol;
      }
      const otherSites = {};
      // Get space usage.
      sitesWithUsage.forEach(siteWithUsage => {
        totalSize += siteWithUsage.spaceUsage || 0;
        if (siteWithUsage.siteUrlWithoutProtocol === siteUrl) {
          _this2.accountsList.sameSite.push(siteWithUsage);
        } else {
          if (otherSites[siteWithUsage.siteUrlWithoutProtocol] === undefined) {
            otherSites[siteWithUsage.siteUrlWithoutProtocol] = [];
          }
          otherSites[siteWithUsage.siteUrlWithoutProtocol].push(siteWithUsage);
        }
      });
      _this2.accountsList.otherSites = _static_object__WEBPACK_IMPORTED_MODULE_2__.CoreObject.toArray(otherSites);
      _this2.accountsList.count = sites.length;
      _this2.totalSpaceUsage = totalSize;
    })();
  }
  /**
   * Get site with space usage.
   *
   * @param site Site to check.
   * @returns Site with usage.
   */
  getSiteWithUsage(site) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const siteInfo = yield _services_settings_helper__WEBPACK_IMPORTED_MODULE_4__.CoreSettingsHelper.getSiteSpaceUsage(site.id);
      return Object.assign(site, {
        hasCacheEntries: siteInfo.cacheEntries > 0,
        spaceUsage: siteInfo.spaceUsage
      });
    })();
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher event.
   */
  refreshData(refresher) {
    this.loadSiteData().finally(() => {
      refresher?.complete();
    });
  }
  /**
   * Deletes files of a site and the tables that can be cleared.
   *
   * @param siteData Site object with space usage.
   */
  deleteSiteStorage(siteData) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const newInfo = yield _services_settings_helper__WEBPACK_IMPORTED_MODULE_4__.CoreSettingsHelper.deleteSiteStorage(siteData.siteName || '', siteData.id);
        _this3.totalSpaceUsage -= siteData.spaceUsage - newInfo.spaceUsage;
        siteData.spaceUsage = newInfo.spaceUsage;
        siteData.hasCacheEntries = newInfo.cacheEntries > 0;
      } catch {
        // Ignore cancelled confirmation modal.
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.sitesObserver.off();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSettingsSpaceUsagePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSettingsSpaceUsagePage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
    type: CoreSettingsSpaceUsagePage,
    selectors: [["page-core-app-settings-space-usage"]],
    decls: 30,
    vars: 20,
    consts: [["siteLabel", ""], ["siteItem", ""], ["slot", "start"], [3, "text"], ["slot", "end"], [1, "limited-width"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["placeholderType", "column", "placeholderHeight", "128px", 3, "hideUntil", "placeholderLimit"], [3, "accountsList"], [1, "item-heading"], ["slot", "end", 1, "ion-margin-end"], ["color", "light"], ["fill", "clear", "color", "danger", "slot", "end", 3, "click", "hidden"], ["name", "fas-trash", "slot", "icon-only"]],
    template: function CoreSettingsSpaceUsagePage_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](3, "ion-back-button", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](10, "core-navbar-buttons");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "ion-content", 5)(12, "ion-refresher", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ionRefresh", function CoreSettingsSpaceUsagePage_Template_ion_refresher_ionRefresh_12_listener($event) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx.refreshData($event.target));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](13, "ion-refresher-content", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "core-loading", 8)(16, "ion-list", 5)(17, "core-sites-list", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, CoreSettingsSpaceUsagePage_ng_template_18_Template, 1, 1, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"])(20, CoreSettingsSpaceUsagePage_ng_template_20_Template, 3, 7, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "ion-item-divider")(23, "ion-label")(24, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](25);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](26, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "p", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](28);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](29, "coreBytesToSize");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](8, 12, "core.settings.spaceusage"));
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](14, 14, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("hideUntil", ctx.loaded)("placeholderLimit", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("accountsList", ctx.accountsList);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](26, 16, "core.settings.total"));
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind1"](29, 18, ctx.totalSpaceUsage), " ");
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonItemDivider, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.IonBackButton, _components_loading_loading__WEBPACK_IMPORTED_MODULE_10__.CoreLoadingComponent, _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_11__.CoreNavBarButtonsComponent, _components_sites_list_sites_list__WEBPACK_IMPORTED_MODULE_12__.CoreSitesListComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_13__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_14__.CoreContentDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_15__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe, _pipes_bytes_to_size__WEBPACK_IMPORTED_MODULE_17__.CoreBytesToSizePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_settings_pages_space-usage_space-usage_ts.js.map