"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_mainmenu_pages_home_home_ts"],{

/***/ 15025
/*!*******************************************************!*\
  !*** ./src/core/features/mainmenu/pages/home/home.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreMainMenuHomePage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _components_tabs_outlet_tabs_outlet__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../components/tabs-outlet/tabs-outlet */ 47142);
/* harmony import */ var _services_home_delegate__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/home-delegate */ 17847);
/* harmony import */ var _static_array__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/array */ 16406);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _components_site_logo_site_logo__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../components/site-logo/site-logo */ 43074);
/* harmony import */ var _components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../components/user-menu-button/user-menu-button */ 19547);
/* harmony import */ var _features_mainmenu_constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/mainmenu/constants */ 36684);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../components/empty-box/empty-box */ 16986);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_page_title__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../directives/page-title */ 49111);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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
















function CoreMainMenuHomePage_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "core-empty-box", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 1, "core.courses.nocourses"));
  }
}
function CoreMainMenuHomePage_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "core-tabs-outlet", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ionChange", function CoreMainMenuHomePage_Conditional_13_Template_core_tabs_outlet_ionChange_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.tabSelected());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("hideUntil", ctx_r1.loaded)("tabs", ctx_r1.tabs);
  }
}
/**
 * Page that displays the Home.
 */
class CoreMainMenuHomePage {
  constructor() {
    this.tabsComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_tabs_outlet_tabs_outlet__WEBPACK_IMPORTED_MODULE_3__.CoreTabsOutletComponent, ...(ngDevMode ? [{
      debugName: "tabsComponent"
    }] : []));
    this.siteName = '';
    this.tabs = [];
    this.loaded = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.subscription = _services_home_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreMainMenuHomeDelegate.getHandlersObservable().subscribe(handlers => {
        handlers && _this.initHandlers(handlers);
      });
    })();
  }
  /**
   * Init handlers on change (size or handlers).
   *
   * @param handlers Handlers to display.
   */
  initHandlers(handlers) {
    // Re-build the list of tabs.
    const loaded = _services_home_delegate__WEBPACK_IMPORTED_MODULE_4__.CoreMainMenuHomeDelegate.areHandlersLoaded();
    const handlersMap = _static_array__WEBPACK_IMPORTED_MODULE_5__.CoreArray.toObject(handlers, 'title');
    const newTabs = handlers.map(handler => {
      const tab = this.tabs.find(tab => tab.title === handler.title);
      // If a handler is already in the list, use existing object to prevent re-creating the tab.
      if (tab) {
        return tab;
      }
      return {
        page: `/main/${_features_mainmenu_constants__WEBPACK_IMPORTED_MODULE_9__.MAIN_MENU_HOME_PAGE_NAME}/${handler.page}`,
        pageParams: handler.pageParams,
        title: handler.title,
        class: handler.class,
        icon: handler.icon,
        badge: handler.badge,
        enabled: handler.enabled ?? true
      };
    });
    // Sort them by priority so new handlers are in the right position.
    newTabs.sort((a, b) => (handlersMap[b.title].priority || 0) - (handlersMap[a.title].priority || 0));
    this.tabs = newTabs;
    // Try to prevent empty box displayed for an instant when it shouldn't.
    setTimeout(() => {
      this.loaded = loaded;
    }, 50);
  }
  /**
   * Tab was selected.
   */
  tabSelected() {
    _services_sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.loginNavigationFinished();
  }
  /**
   * User entered the page.
   */
  ionViewDidEnter() {
    this.tabsComponent()?.ionViewDidEnter();
  }
  /**
   * User left the page.
   */
  ionViewDidLeave() {
    this.tabsComponent()?.ionViewDidLeave();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreMainMenuHomePage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreMainMenuHomePage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: CoreMainMenuHomePage,
    selectors: [["page-core-mainmenu-home"]],
    viewQuery: function CoreMainMenuHomePage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuerySignal"](ctx.tabsComponent, _components_tabs_outlet_tabs_outlet__WEBPACK_IMPORTED_MODULE_3__.CoreTabsOutletComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryAdvance"]();
      }
    },
    decls: 14,
    vars: 9,
    consts: [["slot", "start"], [3, "text"], [3, "core-page-title"], ["logoType", "top"], ["slot", "end"], [3, "hideUntil"], ["icon", "fas-house", 3, "message"], [3, "hideUntil", "tabs"], [3, "ionChange", "hideUntil", "tabs"]],
    template: function CoreMainMenuHomePage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "ion-title")(6, "h1", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](7, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](8, "core-site-logo", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "ion-buttons", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](10, "core-user-menu-button");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "core-loading", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](12, CoreMainMenuHomePage_Conditional_12_Template, 2, 3, "core-empty-box", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](13, CoreMainMenuHomePage_Conditional_13_Template, 1, 2, "core-tabs-outlet", 7);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](4, 5, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("core-page-title", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](7, 7, "core.mainmenu.home"));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("hideUntil", ctx.loaded);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.tabs.length === 0 ? 12 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](ctx.tabs.length > 0 ? 13 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.IonBackButton, _components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_13__.CoreEmptyBoxComponent, _components_loading_loading__WEBPACK_IMPORTED_MODULE_14__.CoreLoadingComponent, _components_tabs_outlet_tabs_outlet__WEBPACK_IMPORTED_MODULE_3__.CoreTabsOutletComponent, _directives_page_title__WEBPACK_IMPORTED_MODULE_15__.CorePageTitleDirective, _components_site_logo_site_logo__WEBPACK_IMPORTED_MODULE_7__.CoreSiteLogoComponent, _components_user_menu_button_user_menu_button__WEBPACK_IMPORTED_MODULE_8__.CoreMainMenuUserButtonComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_16__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_mainmenu_pages_home_home_ts.js.map