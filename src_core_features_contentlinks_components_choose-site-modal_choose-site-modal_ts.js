"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_contentlinks_components_choose-site-modal_choose-site-modal_ts"],{

/***/ 26465
/*!******************************************************************************************!*\
  !*** ./src/core/features/contentlinks/components/choose-site-modal/choose-site-modal.ts ***!
  \******************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreContentLinksChooseSiteModalComponent: () => (/* binding */ CoreContentLinksChooseSiteModalComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/contentlinks-helper */ 10883);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_sites_factory__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sites-factory */ 30454);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _features_login_constants__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/login/constants */ 84129);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../components/user-avatar/user-avatar */ 16658);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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

















const _forTrack0 = ($index, $item) => $item.id;
function CoreContentLinksChooseSiteModalComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("text", ctx_r0.siteName())("clean", true)("siteId", ctx_r0.sites()[0].id);
  }
}
function CoreContentLinksChooseSiteModalComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r0.siteUrl());
  }
}
function CoreContentLinksChooseSiteModalComponent_For_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function CoreContentLinksChooseSiteModalComponent_For_10_Template_ion_item_click_0_listener() {
      const site_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2).$implicit;
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r0.siteClicked(site_r3.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "core-user-avatar", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "ion-label")(3, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const site_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("detail", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("user", site_r3.user)("linkProfile", false);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](site_r3.fullname);
  }
}
/**
 * Page to display the list of sites to choose one to perform a content link action.
 */
class CoreContentLinksChooseSiteModalComponent {
  constructor() {
    this.url = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "url"
    }] : []));
    this.sites = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)([], ...(ngDevMode ? [{
      debugName: "sites"
    }] : []));
    this.loaded = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(false, ...(ngDevMode ? [{
      debugName: "loaded"
    }] : []));
    this.siteUrl = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => {
      if (!this.sites().length) {
        return false;
      }
      const displayUrl = _services_sites_factory__WEBPACK_IMPORTED_MODULE_9__.CoreSitesFactory.makeUnauthenticatedSite(this.sites()[0].siteUrl).shouldDisplayInformativeLinks();
      // All sites have the same URL, use the first one.
      return displayUrl ? this.sites()[0].siteUrl.replace(/^https?:\/\//, '').toLowerCase() : false;
    }, ...(ngDevMode ? [{
      debugName: "siteUrl"
    }] : []));
    this.siteName = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => {
      if (!this.sites().length) {
        return false;
      }
      // All sites have the same name, use the first one.
      return this.sites()[0].siteName;
    }, ...(ngDevMode ? [{
      debugName: "siteName"
    }] : []));
    this.isRootURL = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const url = _this.url();
      let siteIds = [];
      try {
        // Check if it's the root URL.
        const data = yield _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.isStoredRootURL(url);
        if (data.site) {
          // It's the root URL.
          _this.isRootURL = true;
          siteIds = data.siteIds;
        } else if (data.siteIds.length) {
          // Not root URL, but the URL belongs to at least 1 site. Check if there is any action to treat the link.
          _this.action = yield _services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_6__.CoreContentLinksHelper.getFirstValidActionFor(url);
          if (!_this.action) {
            throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_7__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.contentlinks.errornoactions'));
          }
          siteIds = _this.action.sites;
        } else {
          // No sites to treat the URL.
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_7__.CoreError(_singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.contentlinks.errornosites'));
        }
        // Get the sites that can perform the action.
        const sites = yield _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.getSites(siteIds);
        const sitesWithUserAvatar = sites.map(site => ({
          ...site,
          user: {
            id: site.userid ?? 0,
            firstname: site.firstname,
            lastname: site.lastname,
            fullname: site.fullname ?? '',
            profileimageurl: site.userpictureurl
          }
        }));
        _this.sites.set(sitesWithUserAvatar);
      } catch (error) {
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_11__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_5__.Translate.instant('core.contentlinks.errornosites')
        });
        _this.closeModal();
      }
      _this.loaded.set(true);
    })();
  }
  /**
   * Perform the action on a certain site.
   *
   * @param siteId Site ID.
   */
  siteClicked(siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss();
      if (_this2.isRootURL) {
        _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.navigateToSiteHome({
          siteId
        });
      } else if (_this2.action) {
        _this2.action.action(siteId);
      }
    })();
  }
  /**
   * Handler for adding a new site.
   */
  addNewSite() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.sites().length) {
        return;
      }
      const siteUrl = _this3.sites()[0].siteUrl;
      const pageParams = {
        siteUrl,
        urlToOpen: _this3.url()
      };
      if (_services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.isLoggedIn()) {
        _this3.closeModal();
        yield _services_sites__WEBPACK_IMPORTED_MODULE_4__.CoreSites.logout({
          siteId: _features_login_constants__WEBPACK_IMPORTED_MODULE_12__.NO_SITE_ID,
          redirectPath: '/login/credentials',
          redirectOptions: {
            params: pageParams
          }
        });
        return;
      }
      _this3.closeModal();
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.navigateToLoginCredentials(pageParams);
    })();
  }
  /**
   * Close the modal.
   */
  closeModal() {
    _singletons__WEBPACK_IMPORTED_MODULE_5__.ModalController.dismiss();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreContentLinksChooseSiteModalComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreContentLinksChooseSiteModalComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
    type: CoreContentLinksChooseSiteModalComponent,
    selectors: [["core-content-links-choose-site-modal"]],
    inputs: {
      url: [1, "url"]
    },
    decls: 15,
    vars: 12,
    consts: [[3, "hideUntil"], [1, "ion-margin"], [1, "ion-text-wrap"], [1, "item-heading"], ["button", "", 3, "detail"], ["expand", "block", 1, "ion-margin", 3, "click", "ariaLabel"], [3, "text", "clean", "siteId"], ["button", "", 3, "click", "detail"], ["slot", "start", 3, "user", "linkProfile"]],
    template: function CoreContentLinksChooseSiteModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "core-loading", 0)(1, "ion-list", 1)(2, "ion-item", 2)(3, "ion-label")(4, "h2", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](6, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](7, CoreContentLinksChooseSiteModalComponent_Conditional_7_Template, 2, 3, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](8, CoreContentLinksChooseSiteModalComponent_Conditional_8_Template, 2, 1, "p");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrepeaterCreate"](9, CoreContentLinksChooseSiteModalComponent_For_10_Template, 5, 4, "ion-item", 4, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "ion-button", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](12, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function CoreContentLinksChooseSiteModalComponent_Template_ion_button_click_11_listener() {
          return ctx.addNewSite();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](13);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](6, 6, "core.contentlinks.chooseaccounttoopenlink"));
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.sites().length && ctx.siteName() ? 7 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.siteUrl() ? 8 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrepeater"](ctx.sites());
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](12, 8, "core.login.add"));
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](14, 10, "core.login.add"), " ");
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonList, _components_loading_loading__WEBPACK_IMPORTED_MODULE_15__.CoreLoadingComponent, _components_user_avatar_user_avatar__WEBPACK_IMPORTED_MODULE_16__.CoreUserAvatarComponent, _directives_format_text__WEBPACK_IMPORTED_MODULE_17__.CoreFormatTextDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_18__.CoreUpdateNonReactiveAttributesDirective, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_19__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_contentlinks_components_choose-site-modal_choose-site-modal_ts.js.map