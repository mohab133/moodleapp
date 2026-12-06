"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_siteplugins_components_plugin-content_plugin-content_ts"],{

/***/ 46526
/*!***********************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/plugin-content/plugin-content.ts ***!
  \***********************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsPluginContentComponent: () => (/* binding */ CoreSitePluginsPluginContentComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 10819);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/compile/components/compile-html/compile-html */ 74978);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_events__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @static/events */ 16346);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_siteplugins_constants__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/siteplugins/constants */ 57085);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @services/overlays/alerts */ 25572);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _components_loading_loading__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../components/loading/loading */ 64422);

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














const _c0 = ["compile"];
/**
 * Component to render a site plugin content.
 */
class CoreSitePluginsPluginContentComponent {
  constructor() {
    // Get the compile element. Don't set the right type to prevent circular dependencies.
    this.compileComponent = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)('compile', ...(ngDevMode ? [{
      debugName: "compileComponent"
    }] : []));
    this.component = '';
    this.data = {}; // Data to pass to the component.
    this.onContentLoaded = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Emits event when content is loaded.
    this.onLoadingContent = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter(); // Emits an event when starts to load the content.
    this.content = ''; // Content.
    this.javascript = ''; // Javascript to execute.
    this.dataLoaded = false;
    this.invalidateObservable = new rxjs__WEBPACK_IMPORTED_MODULE_4__.Subject(); // An observable to notify observers when to invalidate data.
    const differs = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_1__.KeyValueDiffers);
    this.differ = differs.find([]).create();
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.fetchContent();
  }
  /**
   * Detect and act upon changes that Angular can’t or won’t detect on its own (objects and arrays).
   */
  ngDoCheck() {
    if (!this.data || !this.jsData) {
      return;
    }
    // Check if there's any change in the data object.
    const changes = this.differ.diff(this.data);
    if (changes) {
      this.jsData = Object.assign(this.jsData, this.data);
    }
  }
  /**
   * Fetches the content to render.
   *
   * @param refresh Whether the user is refreshing.
   * @returns Promise resolved when done.
   */
  fetchContent(refresh) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.onLoadingContent.emit(refresh);
      _this.forceCompile = false;
      const preSets = Object.assign({}, _this.preSets);
      preSets.component = preSets.component || _this.component;
      try {
        const result = yield _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_7__.CoreSitePlugins.getContent(_this.component, _this.method, _this.args, preSets);
        _this.content = result.templates.length ? result.templates[0].html : ''; // Load first template.
        _this.javascript = result.javascript;
        _this.otherData = result.otherdata;
        _this.data = _this.data || {};
        _this.forceCompile = true;
        _this.jsData = {
          ..._this.args,
          ..._this.data,
          ..._features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_7__.CoreSitePlugins.createDataForJS(_this.initResult, result)
        };
        // Pass some methods as jsData so they can be called from the template too.
        _this.jsData.fetchContent = refresh => _this.fetchContent(refresh);
        _this.jsData.openContent = (title, args, component, method, jsData, preSets, ptrEnabled) => _this.openContent(title, args, component, method, jsData, preSets, ptrEnabled);
        _this.jsData.refreshContent = showSpinner => _this.refreshContent(showSpinner);
        _this.jsData.updateContent = (args, component, method, jsData, preSets) => _this.updateContent(args, component, method, jsData, preSets);
        _this.jsData.updateModuleCourseContent = (cmId, alreadyFetched) => _this.updateModuleCourseContent(cmId, alreadyFetched);
        _this.jsData.updateCachedContent = () => _this.updateCachedContent();
        _this.onContentLoaded.emit({
          refresh: !!refresh,
          success: true,
          content: _this.content
        });
      } catch (error) {
        // Make it think it's loaded - otherwise it sticks on 'loading' and stops navigation working.
        _this.content = '<div></div>';
        _this.onContentLoaded.emit({
          refresh: !!refresh,
          success: false,
          content: _this.content
        });
        _services_overlays_alerts__WEBPACK_IMPORTED_MODULE_13__.CoreAlerts.showError(error, {
          default: _singletons__WEBPACK_IMPORTED_MODULE_14__.Translate.instant('core.errorloadingcontent')
        });
      } finally {
        _this.dataLoaded = true;
      }
    })();
  }
  /**
   * Open a new page with a new content.
   *
   * @param title The title to display with the new content.
   * @param args New params.
   * @param component New component. If not provided, current component
   * @param method New method. If not provided, current method
   * @param jsData JS variables to pass to the new view so they can be used in the template or JS.
   *               If true is supplied instead of an object, all initial variables from current page will be copied.
   * @param preSets The preSets for the WS call of the new content.
   * @param ptrEnabled Whether PTR should be enabled in the new page. Defaults to true.
   * @param filterOptions Filter options.
   */
  openContent(title, args = {}, component, method, jsData, preSets, ptrEnabled, filterOptions) {
    if (jsData === true) {
      jsData = this.data;
    }
    component = component || this.component;
    method = method || this.method;
    const hash = ts_md5__WEBPACK_IMPORTED_MODULE_5__.Md5.hashAsciiStr(JSON.stringify(args));
    _services_navigator__WEBPACK_IMPORTED_MODULE_8__.CoreNavigator.navigateToSitePath(`siteplugins/content/${component}/${method}/${hash}`, {
      params: {
        title,
        args,
        initResult: this.initResult,
        jsData,
        preSets,
        ptrEnabled,
        contextLevel: filterOptions?.contextLevel || this.contextLevel,
        contextInstanceId: filterOptions?.contextInstanceId || this.contextInstanceId,
        courseId: filterOptions?.courseId || this.courseId
      }
    });
  }
  /**
   * Refresh the data.
   *
   * @param showSpinner Whether to show spinner while refreshing.
   */
  refreshContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (showSpinner = true) {
      if (showSpinner) {
        _this2.dataLoaded = false;
      }
      try {
        yield _this2.invalidateContent();
      } finally {
        yield _this2.fetchContent(true);
      }
    }).apply(this, arguments);
  }
  /**
   * Invalidate the data.
   */
  invalidateContent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.invalidateObservable.next(); // Notify observers.
      yield _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_7__.CoreSitePlugins.invalidateContent(_this3.component, _this3.method, _this3.args);
    })();
  }
  /**
   * Update the content, usually with a different method or params.
   *
   * @param args New params.
   * @param component New component. If not provided, current component
   * @param method New method. If not provided, current method
   * @param jsData JS variables to pass to the new view so they can be used in the template or JS.
   * @param preSets New preSets to use. If not provided, use current preSets.
   */
  updateContent(args, component, method, jsData, preSets) {
    this.component = component || this.component;
    this.method = method || this.method;
    this.args = args;
    this.dataLoaded = false;
    this.preSets = preSets || this.preSets;
    if (this.data && jsData) {
      Object.assign(this.data, jsData);
    }
    this.fetchContent();
  }
  /**
   * Call a certain function on the component instance.
   *
   * @param name Name of the function to call.
   * @param params List of params to send to the function.
   * @returns Result of the call. Undefined if no component instance or the function doesn't exist.
   */
  callComponentFunction(name, params) {
    return this.compileComponent()?.callComponentFunction(name, params);
  }
  /**
   * Function only for module plugins using coursepagemethod. Update module data in course page content.
   *
   * @param cmId Module ID.
   * @param alreadyFetched Whether course data has already been fetched (no need to fetch it again).
   */
  updateModuleCourseContent(cmId, alreadyFetched) {
    _static_events__WEBPACK_IMPORTED_MODULE_9__.CoreEvents.trigger(_features_siteplugins_constants__WEBPACK_IMPORTED_MODULE_11__.CORE_SITE_PLUGINS_UPDATE_COURSE_CONTENT, {
      cmId,
      alreadyFetched
    });
  }
  /**
   * Update this content stored in the app's cache. This function will not reload the view, it will only update the data stored
   * in the device so it's updated for the next usage. If you want to update the view, please use refreshContent.
   */
  updateCachedContent() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_7__.CoreSitePlugins.getContent(_this4.component, _this4.method, _this4.args, _services_sites__WEBPACK_IMPORTED_MODULE_10__.CoreSites.getReadingStrategyPreSets(2 /* CoreSitesReadingStrategy.ONLY_NETWORK */));
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePluginsPluginContentComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsPluginContentComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: CoreSitePluginsPluginContentComponent,
    selectors: [["core-site-plugins-plugin-content"]],
    viewQuery: function CoreSitePluginsPluginContentComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuerySignal"](ctx.compileComponent, _c0, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryAdvance"]();
      }
    },
    hostVars: 2,
    hostBindings: function CoreSitePluginsPluginContentComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassMap"](ctx.component);
      }
    },
    inputs: {
      component: "component",
      method: "method",
      args: "args",
      initResult: "initResult",
      data: "data",
      preSets: "preSets",
      pageTitle: "pageTitle",
      contextLevel: "contextLevel",
      contextInstanceId: "contextInstanceId",
      courseId: "courseId"
    },
    outputs: {
      onContentLoaded: "onContentLoaded",
      onLoadingContent: "onLoadingContent"
    },
    decls: 3,
    vars: 6,
    consts: [["compile", ""], [3, "hideUntil", "fullscreen"], [3, "text", "javascript", "jsData", "forceCompile"]],
    template: function CoreSitePluginsPluginContentComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "core-compile-html", 2, 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("hideUntil", ctx.dataLoaded)("fullscreen", false);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx.content)("javascript", ctx.javascript)("jsData", ctx.jsData)("forceCompile", ctx.forceCompile);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _components_loading_loading__WEBPACK_IMPORTED_MODULE_15__.CoreLoadingComponent, _features_compile_components_compile_html_compile_html__WEBPACK_IMPORTED_MODULE_6__.CoreCompileHtmlComponent],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvcGx1Z2luLWNvbnRlbnQvcGx1Z2luLWNvbnRlbnQudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsUUFBUSxpQkFBaUIsRUFBRSIsInNvdXJjZXNDb250ZW50IjpbIjpob3N0IHsgZGlzcGxheTogY29udGVudHM7IH0iXSwic291cmNlUm9vdCI6IiJ9 */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_siteplugins_components_plugin-content_plugin-content_ts.js.map