"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_course_components_overview-item-pix-icon_overview-item-pix-icon_ts"],{

/***/ 96548
/*!**********************************************************************************************!*\
  !*** ./src/core/features/course/components/overview-item-pix-icon/overview-item-pix-icon.ts ***!
  \**********************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreCourseOverviewItemPixIconComponent: () => (/* binding */ CoreCourseOverviewItemPixIconComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 53705);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _static_icons__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/icons */ 35265);
/* harmony import */ var _static_object__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/object */ 69756);
/* harmony import */ var _services_icon_map__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/icon-map */ 1999);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);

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










function CoreCourseOverviewItemPixIconComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "ion-icon", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassMap"](ctx_r0.extras().class);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("name", ctx_r0.icon());
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-label", ctx_r0.extras().alt || null)("title", ctx_r0.extras().title || null);
  }
}
function CoreCourseOverviewItemPixIconComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r0.extras().title ?? "");
  }
}
/**
 * Component to display a pix icon in an overview item.
 */
class CoreCourseOverviewItemPixIconComponent {
  constructor() {
    var _this = this;
    this.courseId = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "courseId"
    }] : []));
    this.activity = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "activity"
    }] : []));
    this.item = _angular_core__WEBPACK_IMPORTED_MODULE_1__.input.required(...(ngDevMode ? [{
      debugName: "item"
    }] : []));
    this.icon = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.signal)(undefined, ...(ngDevMode ? [{
      debugName: "icon"
    }] : [])); // Undefined => not loaded yet, null => loaded but not found.
    this.extras = (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.computed)(() => _static_object__WEBPACK_IMPORTED_MODULE_6__.CoreObject.toKeyValueMap(this.item().parsedData.extras ?? [], 'name', 'value'), ...(ngDevMode ? [{
      debugName: "extras"
    }] : []));
    // Convert this effect to a resource once it's stable.
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.effect)(/*#__PURE__*/(0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const parsedData = _this.item().parsedData;
      if (!parsedData.pix || !parsedData.component) {
        _this.icon.set(null);
        return;
      }
      _this.icon.set(undefined); // Set is as not loaded yet.
      const iconClasses = yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_8__.CorePromiseUtils.ignoreErrors(_services_icon_map__WEBPACK_IMPORTED_MODULE_7__.CoreIconMap.getIconClasses(parsedData.component, parsedData.pix));
      if (!iconClasses) {
        _this.icon.set(null);
        return;
      }
      const iconData = _static_icons__WEBPACK_IMPORTED_MODULE_5__.CoreIcons.getFontAwesomeIconDataFromClasses(iconClasses);
      if (!iconData) {
        _this.icon.set(null);
        return;
      }
      _this.icon.set(_static_icons__WEBPACK_IMPORTED_MODULE_5__.CoreIcons.prefixIconName('font-awesome', iconData.library, iconData.icon));
    }));
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreCourseOverviewItemPixIconComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreCourseOverviewItemPixIconComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
    type: CoreCourseOverviewItemPixIconComponent,
    selectors: [["core-course-overview-item-pix-icon"]],
    inputs: {
      courseId: [1, "courseId"],
      activity: [1, "activity"],
      item: [1, "item"]
    },
    decls: 3,
    vars: 3,
    consts: [[3, "hideUntil", "fullscreen"], [3, "name", "class"], [3, "name"]],
    template: function CoreCourseOverviewItemPixIconComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "core-loading", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditionalCreate"](1, CoreCourseOverviewItemPixIconComponent_Conditional_1_Template, 1, 5, "ion-icon", 1)(2, CoreCourseOverviewItemPixIconComponent_Conditional_2_Template, 2, 1, "span");
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("hideUntil", ctx.icon() !== undefined)("fullscreen", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵconditional"](ctx.icon() ? 1 : 2);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_4__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_10__.IonIcon, _components_loading_loading__WEBPACK_IMPORTED_MODULE_11__.CoreLoadingComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_12__.CoreFaIconDirective],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 1999
/*!***************************************!*\
  !*** ./src/core/services/icon-map.ts ***!
  \***************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreIconMap: () => (/* binding */ CoreIconMap),
/* harmony export */   CoreIconMapService: () => (/* binding */ CoreIconMapService)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _sites__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./sites */ 52749);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../constants */ 65809);
/* harmony import */ var _static_wait__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/wait */ 48610);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;





/**
 * Service to provide some features regarding LMS icon map.
 */
class CoreIconMapService {
  constructor() {
    this.iconMaps = {};
  }
  /**
   * Get the default theme name to use.
   *
   * @param siteId Site ID.
   * @returns Default theme name.
   */
  getDefaultThemeName(siteId) {
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const site = yield _sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getSite(siteId);
      return site.getInfo()?.theme || 'boost';
    })();
  }
  /**
   * Get the CSS classes to render an icon in LMS.
   *
   * @param component The component the icon belongs to.
   * @param pix The name of the icon. E.g. i/checkedcircle.
   * @param options Other options.
   * @returns The classes to render the icon in LMS.
   * @since 5.1
   */
  getIconClasses(_x, _x2) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (component, pix, options = {}) {
      if (component === 'moodle') {
        component = 'core';
      }
      const theme = options.theme || (yield _this.getDefaultThemeName(options.siteId));
      let iconMap = yield _this.getIconMapFromMemoryCache(theme, options);
      if (iconMap) {
        return iconMap[component]?.[pix];
      }
      iconMap = yield _this.getIconMapFromWS(theme, options);
      _this.storeIconMapInMemoryCache(options.siteId || _sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteId(), theme, iconMap);
      return iconMap[component]?.[pix];
    }).apply(this, arguments);
  }
  /**
   * Get an icon map from memory cache.
   *
   * @param theme Theme name.
   * @param options Other options.
   * @returns Icon map or undefined if not found.
   */
  getIconMapFromMemoryCache(_x3) {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (theme, options = {}) {
      if (options.readingStrategy === 3 /* CoreSitesReadingStrategy.PREFER_NETWORK */ || options.readingStrategy === 2 /* CoreSitesReadingStrategy.ONLY_NETWORK */) {
        // Not using cache, don't obtain from memory cache.
        return;
      }
      const siteId = options.siteId || _sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getCurrentSiteId();
      return _this2.iconMaps[siteId]?.[theme];
    }).apply(this, arguments);
  }
  /**
   * Get the whole icon map from the site.
   *
   * @param theme Theme name.
   * @param options Other options.
   * @returns Icon map, classified by component and pix.
   */
  getIconMapFromWS(_x4) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (theme, options = {}) {
      const site = yield _sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getSite(options.siteId);
      const params = {
        themename: theme
      };
      const preSets = {
        cacheKey: _this3.getIconMapCacheKey(params.themename),
        updateFrequency: _constants__WEBPACK_IMPORTED_MODULE_3__.CoreCacheUpdateFrequency.RARELY,
        ..._sites__WEBPACK_IMPORTED_MODULE_2__.CoreSites.getReadingStrategyPreSets(options.readingStrategy)
      };
      const icons = yield site.read('core_output_load_fontawesome_icon_system_map', params, preSets);
      const iconMap = {};
      icons.forEach(icon => {
        if (!iconMap[icon.component]) {
          iconMap[icon.component] = {};
        }
        iconMap[icon.component][icon.pix] = icon.to;
      });
      yield _static_wait__WEBPACK_IMPORTED_MODULE_4__.CoreWait.wait(5000);
      return iconMap;
    }).apply(this, arguments);
  }
  /**
   * Get cache key for get icon map WS calls.
   *
   * @param theme Theme name.
   * @returns Cache key.
   */
  getIconMapCacheKey(theme) {
    return `${CoreIconMapService.ROOT_CACHE_KEY}iconmap:${theme}`;
  }
  /**
   * Store an icon map in memory cache.
   *
   * @param siteId Site ID the map belongs to.
   * @param theme Theme name.
   * @param iconMap Icon map to store.
   */
  storeIconMapInMemoryCache(siteId, theme, iconMap) {
    this.iconMaps[siteId] = this.iconMaps[siteId] || {};
    this.iconMaps[siteId][theme] = iconMap;
  }
  static #_ = (() => _staticBlock = () => (this.ROOT_CACHE_KEY = 'CoreIconMap:', this.ɵfac = function CoreIconMapService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreIconMapService)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineInjectable"]({
    token: CoreIconMapService,
    factory: CoreIconMapService.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const CoreIconMap = (0,_singletons__WEBPACK_IMPORTED_MODULE_1__.makeSingleton)(CoreIconMapService);

/***/ }

}]);
//# sourceMappingURL=src_core_features_course_components_overview-item-pix-icon_overview-item-pix-icon_ts.js.map