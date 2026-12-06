"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_mainmenu_components_custom-menu-item_custom-menu-item_ts-src_core_f-e6c457"],{

/***/ 37441
/*!************************************************************************************!*\
  !*** ./src/core/features/mainmenu/components/custom-menu-item/custom-menu-item.ts ***!
  \************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCustomMenuItemComponent: () => (/* binding */ CoreCustomMenuItemComponent)
/* harmony export */ });
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/viewer/services/viewer */ 69534);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_link__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../directives/link */ 23007);
var _staticBlock;







function CoreCustomMenuItemComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-item", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "ion-icon", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "ion-label")(3, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("href", ctx_r0.url())("capture", ctx_r0.type() === "app")("inApp", ctx_r0.type() === "inappbrowser")("detail", true)("detailIcon", ctx_r0.type() === "browser" ? "open-outline" : "chevron-forward");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("aria-label", ctx_r0.label());
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("name", ctx_r0.icon());
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r0.label());
  }
}
function CoreCustomMenuItemComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "ion-item", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function CoreCustomMenuItemComponent_Conditional_1_Template_ion_item_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r0.openItem());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "ion-icon", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "ion-label")(3, "p", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("aria-label", ctx_r0.label());
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("name", ctx_r0.icon());
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r0.label());
  }
}
/**
 * Component to display a custom menu item.
 */
class CoreCustomMenuItemComponent {
  constructor() {
    /**
     * Type of the item: app, inappbrowser, browser or embedded.
     */
    this.type = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "type"
    }] : []));
    /**
     * Url of the item.
     */
    this.url = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "url"
    }] : []));
    /**
     * Label to display for the item.
     */
    this.label = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "label"
    }] : []));
    /**
     * Name of the icon to display for the item.
     */
    this.icon = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "icon"
    }] : []));
    /**
     * Extra data to add additional features.
     */
    this.extraData = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.input)(...(ngDevMode ? [undefined, {
      debugName: "extraData"
    }] : []));
  }
  /**
   * Open an embedded custom item.
   */
  openItem() {
    _features_viewer_services_viewer__WEBPACK_IMPORTED_MODULE_2__.CoreViewer.openIframeViewer(this.label(), this.url());
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCustomMenuItemComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCustomMenuItemComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: CoreCustomMenuItemComponent,
    selectors: [["core-custom-menu-item"]],
    inputs: {
      type: [1, "type"],
      url: [1, "url"],
      label: [1, "label"],
      icon: [1, "icon"],
      extraData: [1, "extraData"]
    },
    decls: 2,
    vars: 1,
    consts: [["button", "", "core-link", "", 1, "core-custom-menu-item", 3, "href", "capture", "inApp", "detail", "detailIcon"], ["button", "", 1, "core-custom-menu-item", 3, "detail"], ["slot", "start", "aria-hidden", "true", 3, "name"], [1, "item-heading"], ["button", "", 1, "core-custom-menu-item", 3, "click", "detail"]],
    template: function CoreCustomMenuItemComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditionalCreate"](0, CoreCustomMenuItemComponent_Conditional_0_Template, 5, 8, "ion-item", 0)(1, CoreCustomMenuItemComponent_Conditional_1_Template, 5, 4, "ion-item", 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵconditional"](ctx.type() !== "embedded" ? 0 : 1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_0__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.IonLabel, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_6__.CoreFaIconDirective, _directives_link__WEBPACK_IMPORTED_MODULE_7__.CoreLinkDirective],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 40416
/*!***********************************************************!*\
  !*** ./src/core/features/mainmenu/services/custommenu.ts ***!
  \***********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCustomMenu: () => (/* binding */ CoreCustomMenu),
/* harmony export */   CoreCustomMenuService: () => (/* binding */ CoreCustomMenuService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _core_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @/core/constants */ 65809);
/* harmony import */ var _services_lang__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/lang */ 72881);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _services_platform__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/platform */ 18022);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;







/**
 * Service that provides some features regarding custom main and user menu.
 */
class CoreCustomMenuService {
  /**
   * Get a list of custom main menu items.
   *
   * @param siteId Site to get custom items from.
   * @returns List of custom menu items.
   */
  getCustomMainMenuItems(siteId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const customItems = yield Promise.all([_this.getCustomMenuItemsFromSite(CoreCustomMenuService.CUSTOM_MAIN_MENU_ITEMS_CONFIG, siteId), _this.getCustomItemsFromConfig(_core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConstants.CONFIG.customMainMenuItems)]);
      return customItems.flat();
    })();
  }
  /**
   * Get a list of custom user menu items.
   *
   * @param siteId Site to get custom items from.
   * @returns List of custom menu items.
   */
  getUserCustomMenuItems(siteId) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const customItems = yield Promise.all([_this2.getCustomMenuItemsFromSite(CoreCustomMenuService.CUSTOM_USER_MENU_ITEMS_CONFIG, siteId), _this2.getCustomItemsFromConfig(_core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConstants.CONFIG.customUserMenuItems)]);
      return customItems.flat();
    })();
  }
  /**
   * Get a list of custom menu items for a certain site.
   *
   * @param config Config key to get items from.
   * @param siteId Site ID. If not defined, current site.
   * @returns List of custom menu items.
   */
  getCustomMenuItemsFromSite(config, siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _services_sites__WEBPACK_IMPORTED_MODULE_5__.CoreSites.getSite(siteId);
      const itemsString = site.getStoredConfig(config);
      if (!itemsString || typeof itemsString !== 'string') {
        // Setting not valid.
        return [];
      }
      const map = {};
      const result = [];
      let position = 0; // Position of each item, to keep the same order as it's configured.
      // Add items to the map.
      const items = itemsString.split(/(?:\r\n|\r|\n)/);
      items.forEach(item => {
        const values = item.split('|');
        const label = values[0] ? values[0].trim() : values[0];
        const url = values[1] ? values[1].trim() : values[1];
        const type = values[2] ? values[2].trim() : values[2];
        const lang = (values[3] ? values[3].trim() : values[3]) || 'none';
        let icon = values[4] ? values[4].trim() : values[4];
        if (!label || !url || !type) {
          // Invalid item, ignore it.
          return;
        }
        const id = `${url}#${type}`;
        if (!icon) {
          // Icon not defined, use default one.
          icon = type === _core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreLinkOpenMethod.EMBEDDED ? 'fas-expand' // @todo Find a better icon for embedded.
          : 'fas-link';
        }
        if (!map[id]) {
          // New entry, add it to the map.
          map[id] = {
            url,
            type: type,
            position,
            labels: {}
          };
          position++;
        }
        map[id].labels[lang.toLowerCase()] = {
          label: label,
          icon: icon
        };
      });
      if (!position) {
        // No valid items found, stop.
        return result;
      }
      const currentLangApp = yield _services_lang__WEBPACK_IMPORTED_MODULE_2__.CoreLang.getCurrentLanguage();
      const currentLangLMS = _services_lang__WEBPACK_IMPORTED_MODULE_2__.CoreLang.formatLanguage(currentLangApp, "lms" /* CoreLangFormat.LMS */);
      const fallbackLang = _core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConstants.CONFIG.default_lang || 'en';
      const onlySuffix = '_only';
      // Get the right label for each entry and add it to the result.
      for (const id in map) {
        const entry = map[id];
        let data = entry.labels[currentLangApp] ?? entry.labels[currentLangLMS] ?? entry.labels[`${currentLangApp}${onlySuffix}`] ?? entry.labels[`${currentLangLMS}${onlySuffix}`] ?? entry.labels.none ?? entry.labels[fallbackLang];
        if (!data) {
          // No valid label found, get the first one that is not "_only".
          for (const lang in entry.labels) {
            if (!lang.endsWith(onlySuffix)) {
              data = entry.labels[lang];
              break;
            }
          }
          if (!data) {
            // No valid label, ignore this entry.
            continue;
          }
        }
        result[entry.position] = {
          url: entry.url,
          type: entry.type,
          label: data.label,
          icon: data.icon
        };
      }
      // Remove undefined values.
      return result.filter(entry => entry !== undefined);
    })();
  }
  /**
   * Get a list of custom menu items from config.
   *
   * @param items Items from config.
   * @returns List of custom menu items.
   */
  getCustomItemsFromConfig(items) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!items) {
        return [];
      }
      const currentLang = yield _services_lang__WEBPACK_IMPORTED_MODULE_2__.CoreLang.getCurrentLanguage();
      const fallbackLang = _core_constants__WEBPACK_IMPORTED_MODULE_1__.CoreConstants.CONFIG.default_lang || 'en';
      const replacements = {
        devicetype: '',
        osversion: _singletons__WEBPACK_IMPORTED_MODULE_3__.Device.version
      };
      if (_services_platform__WEBPACK_IMPORTED_MODULE_4__.CorePlatform.isAndroid()) {
        replacements.devicetype = 'Android';
      } else if (_services_platform__WEBPACK_IMPORTED_MODULE_4__.CorePlatform.isIOS()) {
        replacements.devicetype = 'iPhone or iPad';
      } else {
        replacements.devicetype = 'Other';
      }
      return items.filter(item => typeof item.label === 'string' || currentLang in item.label || fallbackLang in item.label).map(item => ({
        ...item,
        url: _static_text__WEBPACK_IMPORTED_MODULE_6__.CoreText.replaceArguments(item.url, replacements, 'uri'),
        label: typeof item.label === 'string' ? item.label : item.label[currentLang] ?? item.label[fallbackLang]
      }));
    })();
  }
  /**
   * Get the class of the component to render for custom menu items. If not defined, the default component will be used.
   * This method can be overridden in subclasses to provide a custom component to render the custom menu items.
   *
   * @returns The class of the component to render for custom menu items, or `undefined` to use the default component.
   */
  getCustomItemComponent() {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return undefined;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.CUSTOM_MAIN_MENU_ITEMS_CONFIG = 'tool_mobile_custommenuitems', this.CUSTOM_USER_MENU_ITEMS_CONFIG = 'tool_mobile_customusermenuitems', this.ɵfac = function CoreCustomMenuService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCustomMenuService)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineInjectable"]({
    token: CoreCustomMenuService,
    factory: CoreCustomMenuService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreCustomMenu = (0,_singletons__WEBPACK_IMPORTED_MODULE_3__.makeSingleton)(CoreCustomMenuService);

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_mainmenu_components_custom-menu-item_custom-menu-item_ts-src_core_f-e6c457.js.map