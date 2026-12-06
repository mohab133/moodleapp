"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_mainmenu_pages_more_more_ts"],{

/***/ 61465
/*!*******************************************************!*\
  !*** ./src/core/features/mainmenu/pages/more/more.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreMainMenuMorePage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_qrscan__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/qrscan */ 68831);
/* harmony import */ var _services_mainmenu_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/mainmenu-delegate */ 95376);
/* harmony import */ var _services_mainmenu__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/mainmenu */ 42366);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/viewer/services/viewer */ 69534);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../components/user-menu-button/user-menu-button */ 19547);
/* harmony import */ var _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @features/contentlinks/services/contentlinks-helper */ 10883);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../components/dynamic-component/dynamic-component */ 68162);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_mainmenu_services_custommenu__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @features/mainmenu/services/custommenu */ 40416);
/* harmony import */ var _features_mainmenu_components_custom_menu_item_custom_menu_item__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @features/mainmenu/components/custom-menu-item/custom-menu-item */ 37441);
/* harmony import */ var _features_viewer_constants__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @features/viewer/constants */ 66860);
/* harmony import */ var _features_settings_constants__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @features/settings/constants */ 50395);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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


























const _c0 = a0 => ["core-moremenu-handler", a0];
const _c1 = a0 => ({
  $a: a0
});
const _forTrack0 = ($index, $item) => $item.name;
function CoreMainMenuMorePage_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-item", 5)(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](2, "ion-spinner");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](3, 1, "core.loading"));
  }
}
function CoreMainMenuMorePage_For_18_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](0, "core-dynamic-component", 6);
  }
  if (rf & 2) {
    const handler_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("component", handler_r1.component)("data", handler_r1.componentData);
  }
}
function CoreMainMenuMorePage_For_18_Conditional_1_Conditional_7_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const handler_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind2"](2, 1, handler_r1.badgeA11yText, _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpureFunction1"](4, _c1, handler_r1.badge)), " ");
  }
}
function CoreMainMenuMorePage_For_18_Conditional_1_Conditional_7_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](0, "ion-spinner", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](1, 1, "core.loading"));
  }
}
function CoreMainMenuMorePage_For_18_Conditional_1_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-badge", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](2, CoreMainMenuMorePage_For_18_Conditional_1_Conditional_7_Conditional_2_Template, 3, 6, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](3, CoreMainMenuMorePage_For_18_Conditional_1_Conditional_7_Conditional_3_Template, 2, 3, "ion-spinner", 2);
  }
  if (rf & 2) {
    const handler_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("hidden", handler_r1.loading || !handler_r1.badge);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate1"](" ", handler_r1.badge, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](handler_r1.badge && handler_r1.badgeA11yText ? 2 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](handler_r1.loading ? 3 : -1);
  }
}
function CoreMainMenuMorePage_For_18_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function CoreMainMenuMorePage_For_18_Conditional_1_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrestoreView"](_r2);
      const handler_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]().$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵresetView"](ctx_r2.openHandler(handler_r1));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](2, "ion-icon", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](3, "ion-label")(4, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](7, CoreMainMenuMorePage_For_18_Conditional_1_Conditional_7_Template, 4, 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const handler_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵclassMap"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpureFunction1"](11, _c0, handler_r1.class));
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](1, 7, handler_r1.title));
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("name", handler_r1.icon);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](6, 9, handler_r1.title));
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](handler_r1.showBadge ? 7 : -1);
  }
}
function CoreMainMenuMorePage_For_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](0, CoreMainMenuMorePage_For_18_Conditional_0_Template, 1, 2, "core-dynamic-component", 6)(1, CoreMainMenuMorePage_For_18_Conditional_1_Template, 8, 13, "ion-item", 11);
  }
  if (rf & 2) {
    const handler_r1 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"]("component" in handler_r1 ? 0 : 1);
  }
}
function CoreMainMenuMorePage_For_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "core-dynamic-component", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](1, "core-custom-menu-item", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("component", ctx_r2.customMenuOverrideComponent)("data", item_r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("type", item_r4.type)("label", item_r4.label)("icon", item_r4.icon)("url", item_r4.url)("extraData", item_r4.extraData);
  }
}
function CoreMainMenuMorePage_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function CoreMainMenuMorePage_Conditional_21_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_21__["ɵɵresetView"](ctx_r2.scanQR());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](1, "ion-icon", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](2, "ion-label")(3, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](5, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](5, 2, "core.scanqr"));
  }
}
/**
 * Page that displays the more page of the app.
 */
class CoreMainMenuMorePage {
  constructor() {
    var _this = this;
    this.dynamicComponents = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChildren)(_components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_15__.CoreDynamicComponent, ...(ngDevMode ? [{
      debugName: "dynamicComponents"
    }] : []));
    this.handlersLoaded = false;
    this.hasComponentHandlers = false;
    this.langSubscription = _singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.onLangChange.subscribe(() => {
      this.loadCustomMenuItems();
    });
    this.updateSiteObserver = _static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.on(_static_events__WEBPACK_IMPORTED_MODULE_6__.CoreEvents.SITE_UPDATED, /*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.customItems = yield _features_mainmenu_services_custommenu__WEBPACK_IMPORTED_MODULE_17__.CoreCustomMenu.getCustomMainMenuItems();
    }), _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteId());
    this.loadCustomMenuItems();
    this.showScanQR = _services_qrscan__WEBPACK_IMPORTED_MODULE_3__.CoreQRScan.canScanQR() && !_services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSite()?.isFeatureDisabled(_features_viewer_constants__WEBPACK_IMPORTED_MODULE_19__.CORE_QRREADER_MENU_FEATURE_NAME);
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.customMenuOverrideComponent = yield _features_mainmenu_services_custommenu__WEBPACK_IMPORTED_MODULE_17__.CoreCustomMenu.getCustomItemComponent();
      // Load the handlers.
      _this2.subscription = _services_mainmenu_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreMainMenuDelegate.getHandlersObservable().subscribe(handlers => {
        _this2.allHandlers = handlers;
        _this2.initHandlers();
      });
      _this2.resizeListener = _static_dom__WEBPACK_IMPORTED_MODULE_9__.CoreDom.onWindowResize(() => {
        _this2.initHandlers();
      });
      _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.loginNavigationFinished();
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.langSubscription.unsubscribe();
    this.updateSiteObserver?.off();
    this.subscription?.unsubscribe();
    this.resizeListener?.off();
  }
  /**
   * Init handlers on change (size or handlers).
   */
  initHandlers() {
    if (!this.allHandlers) {
      return;
    }
    // Calculate the main handlers not to display them in this view.
    const mainHandlers = _services_mainmenu_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreMainMenuDelegate.skipOnlyMoreHandlers(this.allHandlers).slice(0, _services_mainmenu__WEBPACK_IMPORTED_MODULE_5__.CoreMainMenu.getNumItems());
    // Get only the handlers that don't appear in the main view.
    this.handlers = this.allHandlers.filter(handler => !mainHandlers.includes(handler));
    this.hasComponentHandlers = this.handlers.some(handler => 'component' in handler);
    this.handlersLoaded = _services_mainmenu_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreMainMenuDelegate.areHandlersLoaded();
  }
  /**
   * Load custom menu items.
   */
  loadCustomMenuItems() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.customItems = yield _features_mainmenu_services_custommenu__WEBPACK_IMPORTED_MODULE_17__.CoreCustomMenu.getCustomMainMenuItems();
    })();
  }
  /**
   * Open a handler.
   *
   * @param handler Handler to open.
   */
  openHandler(handler) {
    const params = handler.pageParams;
    _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.navigateToSitePath(handler.page, {
      params
    });
  }
  /**
   * Open settings.
   */
  openSettings() {
    _services_navigator__WEBPACK_IMPORTED_MODULE_7__.CoreNavigator.navigateToSitePath(_features_settings_constants__WEBPACK_IMPORTED_MODULE_20__.CORE_SETTINGS_PAGE_NAME);
  }
  /**
   * Scan and treat a QR code.
   */
  scanQR() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Scan for a QR code.
      const text = yield _services_qrscan__WEBPACK_IMPORTED_MODULE_3__.CoreQRScan.scanQRWithUrlHandling();
      if (!text) {
        return;
      }
      // Check if it's a URL.
      if (/^[^:]{2,}:\/\/[^ ]+$/i.test(text)) {
        yield _features_contentlinks_services_contentlinks_helper__WEBPACK_IMPORTED_MODULE_13__.CoreContentLinksHelper.visitLink(_static_url__WEBPACK_IMPORTED_MODULE_14__.CoreUrl.decodeURI(text), {
          checkRoot: true,
          openBrowserRoot: true
        });
      } else {
        // It's not a URL, open it in a modal so the user can see it and copy it.
        _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_10__.CoreViewer.viewText(_singletons__WEBPACK_IMPORTED_MODULE_8__.Translate.instant('core.qrscanner'), text, {
          displayCopyButton: true
        });
      }
    })();
  }
  /**
   * Refresh the data.
   *
   * @param event Event.
   * @returns Promise resolved when done.
   */
  refreshData(event) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_16__.CorePromiseUtils.ignoreErrors(Promise.all([...(_this4.dynamicComponents()?.map(component => Promise.resolve(component.callComponentMethod('invalidateContent'))) || [])]));
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_16__.CorePromiseUtils.allPromisesIgnoringErrors(_this4.dynamicComponents()?.map(component => Promise.resolve(component.callComponentMethod('reloadContent'))));
      event?.complete();
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreMainMenuMorePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreMainMenuMorePage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵdefineComponent"]({
    type: CoreMainMenuMorePage,
    selectors: [["page-core-mainmenu-more"]],
    viewQuery: function CoreMainMenuMorePage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵviewQuerySignal"](ctx.dynamicComponents, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_15__.CoreDynamicComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵqueryAdvance"]();
      }
    },
    decls: 30,
    vars: 20,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [1, "ion-text-center"], [3, "component", "data"], ["button", "", 3, "detail"], ["button", "", 3, "click", "detail"], ["name", "fas-gears", "slot", "start", "aria-hidden", "true"], [1, "item-heading"], ["button", "", 3, "class", "detail"], ["slot", "start", "aria-hidden", "true", 3, "name"], ["slot", "end", "aria-hidden", "true", 3, "hidden"], [1, "sr-only"], [3, "type", "label", "icon", "url", "extraData"], ["name", "fas-qrcode", "slot", "start", "aria-hidden", "true"]],
    template: function CoreMainMenuMorePage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](5, "ion-title")(6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](8, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](9, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](10, "core-user-menu-button");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](11, "ion-content")(12, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("ionRefresh", function CoreMainMenuMorePage_Template_ion_refresher_ionRefresh_12_listener($event) {
          return ctx.refreshData($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](13, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](14, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](15, "ion-list");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](16, CoreMainMenuMorePage_Conditional_16_Template, 4, 3, "ion-item", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrepeaterCreate"](17, CoreMainMenuMorePage_For_18_Template, 2, 1, null, null, _forTrack0);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrepeaterCreate"](19, CoreMainMenuMorePage_For_20_Template, 2, 7, "core-dynamic-component", 6, _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrepeaterTrackByIdentity"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditionalCreate"](21, CoreMainMenuMorePage_Conditional_21_Template, 6, 4, "ion-item", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](22, "ion-footer")(23, "ion-item", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](24, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵlistener"]("click", function CoreMainMenuMorePage_Template_ion_item_click_23_listener() {
          return ctx.openSettings();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelement"](25, "ion-icon", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementStart"](26, "ion-label")(27, "p", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtext"](28);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipe"](29, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](4, 10, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](8, 12, "core.more"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("disabled", !ctx.hasComponentHandlers);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](14, 14, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"]((!ctx.handlers || !ctx.handlers.length) && !ctx.handlersLoaded ? 16 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrepeater"](ctx.handlers);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵrepeater"](ctx.customItems);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵconditional"](ctx.showScanQR ? 21 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵproperty"]("detail", true);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](24, 16, "core.settings.appsettings"));
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_22__["ɵɵpipeBind1"](29, 18, "core.settings.appsettings"));
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_11__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonBadge, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonFooter, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonList, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonSpinner, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_23__.IonBackButton, _components_dynamic_component_dynamic_component__WEBPACK_IMPORTED_MODULE_15__.CoreDynamicComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_24__.CoreFaIconDirective, _directives_content__WEBPACK_IMPORTED_MODULE_25__.CoreContentDirective, _components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_12__.CoreMainMenuUserButtonComponent, _features_mainmenu_components_custom_menu_item_custom_menu_item__WEBPACK_IMPORTED_MODULE_18__.CoreCustomMenuItemComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_26__.TranslatePipe],
    styles: ["ion-content[_ngcontent-%COMP%] {\n  --background: #f7faf9;\n}\n\nion-list[_ngcontent-%COMP%] {\n  width: min(100% - 32px, 720px);\n  margin: 18px auto;\n  padding: 8px;\n  border: 1px solid #e5ecea;\n  border-radius: 22px;\n  background: #ffffff;\n  box-shadow: 0 6px 20px rgba(24, 49, 47, 0.05);\n}\n\nion-item[_ngcontent-%COMP%] {\n  --border-color: #edf2f1;\n  --background: #ffffff;\n  --padding-start: 12px;\n  --padding-end: 12px;\n  --min-height: 58px;\n}\nion-item[_ngcontent-%COMP%]::part(native) {\n  border-radius: 14px;\n}\nion-item[_ngcontent-%COMP%]    > ion-icon[slot][_ngcontent-%COMP%] {\n  color: #087f6a !important;\n  margin-inline-end: 10px;\n}\nion-item[_ngcontent-%COMP%]   .item-heading[_ngcontent-%COMP%] {\n  color: #18312f;\n  font-size: 14px;\n  font-weight: 700;\n}\n\nion-footer[_ngcontent-%COMP%] {\n  padding: 0 16px calc(8px + var(--ion-safe-area-bottom, 0px));\n  background: #f7faf9;\n}\nion-footer[_ngcontent-%COMP%]   ion-item[_ngcontent-%COMP%] {\n  width: min(100%, 720px);\n  margin: 0 auto;\n  border: 1px solid #e5ecea;\n  border-radius: 15px;\n  --background: #ffffff;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL21haW5tZW51L3BhZ2VzL21vcmUvbW9yZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0kscUJBQUE7QUFDSjs7QUFFQTtFQUNJLDhCQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0VBQ0EseUJBQUE7RUFDQSxtQkFBQTtFQUNBLG1CQUFBO0VBQ0EsNkNBQUE7QUFDSjs7QUFFQTtFQUNDLHVCQUFBO0VBQ0cscUJBQUE7RUFDQSxxQkFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7QUFDSjtBQUNJO0VBQ0ksbUJBQUE7QUFDUjtBQUVJO0VBQ0kseUJBQUE7RUFDQSx1QkFBQTtBQUFSO0FBR0k7RUFDSSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0FBRFI7O0FBS0E7RUFDSSw0REFBQTtFQUNBLG1CQUFBO0FBRko7QUFJSTtFQUNJLHVCQUFBO0VBQ0EsY0FBQTtFQUNBLHlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxxQkFBQTtBQUZSIiwic291cmNlc0NvbnRlbnQiOlsiaW9uLWNvbnRlbnQge1xuICAgIC0tYmFja2dyb3VuZDogI2Y3ZmFmOTtcbn1cblxuaW9uLWxpc3Qge1xuICAgIHdpZHRoOiBtaW4oMTAwJSAtIDMycHgsIDcyMHB4KTtcbiAgICBtYXJnaW46IDE4cHggYXV0bztcbiAgICBwYWRkaW5nOiA4cHg7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2U1ZWNlYTtcbiAgICBib3JkZXItcmFkaXVzOiAyMnB4O1xuICAgIGJhY2tncm91bmQ6ICNmZmZmZmY7XG4gICAgYm94LXNoYWRvdzogMCA2cHggMjBweCByZ2JhKDI0LCA0OSwgNDcsIDAuMDUpO1xufVxuXG5pb24taXRlbSB7XG5cdC0tYm9yZGVyLWNvbG9yOiAjZWRmMmYxO1xuICAgIC0tYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgICAtLXBhZGRpbmctc3RhcnQ6IDEycHg7XG4gICAgLS1wYWRkaW5nLWVuZDogMTJweDtcbiAgICAtLW1pbi1oZWlnaHQ6IDU4cHg7XG5cbiAgICAmOjpwYXJ0KG5hdGl2ZSkge1xuICAgICAgICBib3JkZXItcmFkaXVzOiAxNHB4O1xuICAgIH1cblxuICAgID4gaW9uLWljb25bc2xvdF0ge1xuICAgICAgICBjb2xvcjogIzA4N2Y2YSAhaW1wb3J0YW50O1xuICAgICAgICBtYXJnaW4taW5saW5lLWVuZDogMTBweDtcbiAgICB9XG5cbiAgICAuaXRlbS1oZWFkaW5nIHtcbiAgICAgICAgY29sb3I6ICMxODMxMmY7XG4gICAgICAgIGZvbnQtc2l6ZTogMTRweDtcbiAgICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICB9XG59XG5cbmlvbi1mb290ZXIge1xuICAgIHBhZGRpbmc6IDAgMTZweCBjYWxjKDhweCArIHZhcigtLWlvbi1zYWZlLWFyZWEtYm90dG9tLCAwcHgpKTtcbiAgICBiYWNrZ3JvdW5kOiAjZjdmYWY5O1xuXG4gICAgaW9uLWl0ZW0ge1xuICAgICAgICB3aWR0aDogbWluKDEwMCUsIDcyMHB4KTtcbiAgICAgICAgbWFyZ2luOiAwIGF1dG87XG4gICAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNlNWVjZWE7XG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDE1cHg7XG4gICAgICAgIC0tYmFja2dyb3VuZDogI2ZmZmZmZjtcbiAgICB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_mainmenu_pages_more_more_ts.js.map