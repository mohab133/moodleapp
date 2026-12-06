"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["src_core_features_siteplugins_pages_course-option_course-option_ts"],{

/***/ 63876
/*!****************************************************************************!*\
  !*** ./src/core/features/siteplugins/pages/course-option/course-option.ts ***!
  \****************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ CoreSitePluginsCourseOptionPage)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _features_siteplugins_components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/siteplugins/components/plugin-content/plugin-content */ 46526);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 21507);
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










function CoreSitePluginsCourseOptionPage_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](0, "core-site-plugins-plugin-content", 2);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("component", ctx_r0.component)("method", ctx_r0.method)("args", ctx_r0.args)("initResult", ctx_r0.initResult)("contextInstanceId", ctx_r0.courseId);
  }
}
/**
 * Page that displays the index of a course option site plugin.
 */
class CoreSitePluginsCourseOptionPage {
  constructor() {
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_features_siteplugins_components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsPluginContentComponent, ...(ngDevMode ? [{
      debugName: "content"
    }] : []));
    this.ptrEnabled = true;
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    this.courseId = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteNumberParam('courseId');
    this.handlerUniqueName = _services_navigator__WEBPACK_IMPORTED_MODULE_5__.CoreNavigator.getRouteParam('handlerUniqueName');
    if (!this.handlerUniqueName) {
      return;
    }
    const handler = _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_3__.CoreSitePlugins.getSitePluginHandler(this.handlerUniqueName);
    if (!handler) {
      return;
    }
    this.component = handler.plugin.component;
    this.method = handler.handlerSchema.method;
    this.args = {
      courseid: this.courseId
    };
    this.initResult = handler.initResult;
    this.ptrEnabled = !('ptrenabled' in handler.handlerSchema) || !_static_utils__WEBPACK_IMPORTED_MODULE_4__.CoreUtils.isFalseOrZero(handler.handlerSchema.ptrenabled);
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   */
  refreshData(refresher) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this.content()?.refreshContent(false);
      } finally {
        refresher.complete();
      }
    })();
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
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const content = _this2.content();
      if (!content) {
        return true;
      }
      const result = yield content.callComponentFunction('canLeave');
      return result === undefined || result === null ? true : !!result;
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePluginsCourseOptionPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsCourseOptionPage)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CoreSitePluginsCourseOptionPage,
    selectors: [["core-site-plugins-course-option"]],
    viewQuery: function CoreSitePluginsCourseOptionPage_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuerySignal"](ctx.content, _features_siteplugins_components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsPluginContentComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryAdvance"]();
      }
    },
    decls: 5,
    vars: 6,
    consts: [["slot", "fixed", 3, "ionRefresh", "disabled"], [3, "pullingText"], ["contextLevel", "course", 3, "component", "method", "args", "initResult", "contextInstanceId"]],
    template: function CoreSitePluginsCourseOptionPage_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ion-content")(1, "ion-refresher", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("ionRefresh", function CoreSitePluginsCourseOptionPage_Template_ion_refresher_ionRefresh_1_listener($event) {
          return ctx.refreshData($event.target);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](2, "ion-refresher-content", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](3, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditionalCreate"](4, CoreSitePluginsCourseOptionPage_Conditional_4_Template, 1, 5, "core-site-plugins-plugin-content", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        let tmp_0_0;
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", !ctx.ptrEnabled || !ctx.content() || !((tmp_0_0 = ctx.content()) == null ? null : tmp_0_0.dataLoaded));
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("pullingText", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵinterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind1"](3, 4, "core.pulltorefresh")));
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵconditional"](ctx.component && ctx.method ? 4 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_6__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonContent, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonRefresher, _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonRefresherContent, _directives_content__WEBPACK_IMPORTED_MODULE_9__.CoreContentDirective, _features_siteplugins_components_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_2__.CoreSitePluginsPluginContentComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_10__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=src_core_features_siteplugins_pages_course-option_course-option_ts.js.map