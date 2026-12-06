"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_pages_plugin_plugin_ts"],{

/***/ 19888
/*!**************************************************************!*\
  !*** ./src/core/features/siteplugins/pages/plugin/plugin.ts ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSitePluginsPluginPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../components/plugin-content/plugin-content */ 46526);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _directives_format_text__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../directives/format-text */ 50302);
/* harmony import */ var _directives_content__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../directives/content */ 88246);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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










function CoreSitePluginsPluginPage_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](1, "core-format-text", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](2, 4, ctx_r0.title))("contextLevel", ctx_r0.contextLevel)("contextInstanceId", ctx_r0.contextInstanceId)("courseId", ctx_r0.courseId);
  }
}
/**
 * Page to render a site plugin page.
 */
class CoreSitePluginsPluginPage {
  constructor() {
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent, ...(ngDevMode ? [{
      debugName: "content"
    }] : []));
    this.ptrEnabled = false;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.title = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('title');
    this.component = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('component');
    this.method = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('method');
    this.args = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('args');
    this.initResult = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('initResult');
    this.jsData = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('jsData');
    this.preSets = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('preSets');
    this.ptrEnabled = !_static_utils__WEBPACK_IMPORTED_MODULE_3__.CoreUtils.isFalseOrZero(_services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteBooleanParam('ptrEnabled'));
    this.contextLevel = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteParam('contextLevel');
    this.contextInstanceId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteNumberParam('contextInstanceId');
    this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_2__.CoreNavigator.getRouteNumberParam('courseId');
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   */
  refreshData(refresher) {
    this.content()?.refreshContent(false).finally(() => {
      refresher.complete();
    });
  }
  /**
   * The page is about to enter and become the active page.
   */
  ionViewWillEnter() {
    this.content()?.callComponentFunction('ionViewWillEnter');
  }
  /**
   * The page has fully entered and is now the active page. This event will fire, whether it was the first load or a cached page.
   */
  ionViewDidEnter() {
    this.content()?.callComponentFunction('ionViewDidEnter');
  }
  /**
   * The page is about to leave and no longer be the active page.
   */
  ionViewWillLeave() {
    this.content()?.callComponentFunction('ionViewWillLeave');
  }
  /**
   * The page has finished leaving and is no longer the active page.
   */
  ionViewDidLeave() {
    this.content()?.callComponentFunction('ionViewDidLeave');
  }
  /**
   * The page is about to be destroyed and have its elements removed.
   */
  ionViewWillUnload() {
    this.content()?.callComponentFunction('ionViewWillUnload');
  }
  /**
   * Check if we can leave the page or not.
   *
   * @returns Resolved if we can leave it, rejected if not.
   */
  canLeave() {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const content = _this.content();
      if (!content) {
        return true;
      }
      const result = yield content.callComponentFunction('canLeave');
      return result === undefined || result === null ? true : !!result;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePluginsPluginPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsPluginPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: CoreSitePluginsPluginPage,
    selectors: [["page-core-site-plugins-plugin"]],
    viewQuery: function CoreSitePluginsPluginPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵviewQuerySignal"](ctx.content, _components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵqueryAdvance"]();
      }
    },
    hostVars: 2,
    hostBindings: function CoreSitePluginsPluginPage_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassMap"](ctx.component);
      }
    },
    decls: 13,
    vars: 19,
    consts: [["slot", "start"], [3, "text"], ["slot", "end"], ["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], [3, "component", "method", "args", "preSets", "initResult", "data", "pageTitle", "contextLevel", "contextInstanceId", "courseId"], [3, "text", "contextLevel", "contextInstanceId", "courseId"]],
    template: function CoreSitePluginsPluginPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "ion-header")(1, "ion-toolbar")(2, "ion-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "ion-back-button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](4, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "ion-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditionalCreate"](6, CoreSitePluginsPluginPage_Conditional_6_Template, 3, 6, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](7, "ion-buttons", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "ion-content")(9, "ion-refresher", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ionRefresh", function CoreSitePluginsPluginPage_Template_ion_refresher_ionRefresh_9_listener($event) {
          return ctx.refreshData($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](10, "ion-refresher-content", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](11, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](12, "core-site-plugins-plugin-content", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        let tmp_2_0;
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("text", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](4, 15, "core.back"));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵconditional"](ctx.title ? 6 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", !ctx.ptrEnabled || !ctx.content() || !((tmp_2_0 = ctx.content()) == null ? null : tmp_2_0.dataLoaded));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind1"](11, 17, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("component", ctx.component)("method", ctx.method)("args", ctx.args)("preSets", ctx.preSets)("initResult", ctx.initResult)("data", ctx.jsData)("pageTitle", ctx.title)("contextLevel", ctx.contextLevel)("contextInstanceId", ctx.contextInstanceId)("courseId", ctx.courseId);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_5__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonButtons, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonHeader, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonRefresherContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonTitle, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonToolbar, _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonBackButton, _directives_format_text__WEBPACK_IMPORTED_MODULE_8__.CoreFormatTextDirective, _directives_content__WEBPACK_IMPORTED_MODULE_9__.CoreContentDirective, _components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_4__.CoreSitePluginsPluginContentComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_pages_plugin_plugin_ts.js.map