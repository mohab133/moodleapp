"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_core_features_siteplugins_components_module-index_module-index_ts"],{

/***/ 71930
/*!*******************************************************************************!*\
  !*** ./src/core/features/siteplugins/components/module-index/module-index.ts ***!
  \*******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CoreSitePluginsModuleIndexComponent: () => (/* binding */ CoreSitePluginsModuleIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _features_course_pages_contents_contents__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/pages/contents/contents */ 28643);
/* harmony import */ var _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @features/course/services/course-module-helper */ 95384);
/* harmony import */ var _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @features/course/services/module-delegate */ 37315);
/* harmony import */ var _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @features/siteplugins/services/siteplugins */ 32832);
/* harmony import */ var _services_overlays_modals__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @services/overlays/modals */ 19781);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../plugin-content/plugin-content */ 46526);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../course/components/module-info/module-info */ 6736);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../components/context-menu/context-menu */ 94822);
/* harmony import */ var _components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../directives/fa-icon */ 86198);
/* harmony import */ var _directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../directives/collapsible-footer */ 66731);
/* harmony import */ var _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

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




















function CoreSitePluginsModuleIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function CoreSitePluginsModuleIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "ion-icon", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function CoreSitePluginsModuleIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("action", function CoreSitePluginsModuleIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function CoreSitePluginsModuleIndexComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "core-course-module-info", 2);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("module", ctx_r1.module)("courseId", ctx_r1.courseId)("component", ctx_r1.component)("componentId", ctx_r1.module.id);
  }
}
function CoreSitePluginsModuleIndexComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "core-site-plugins-plugin-content", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("onContentLoaded", function CoreSitePluginsModuleIndexComponent_Conditional_4_Template_core_site_plugins_plugin_content_onContentLoaded_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.contentLoaded($event));
    })("onLoadingContent", function CoreSitePluginsModuleIndexComponent_Conditional_4_Template_core_site_plugins_plugin_content_onLoadingContent_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.contentLoading());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("component", ctx_r1.component)("method", ctx_r1.method)("args", ctx_r1.args)("initResult", ctx_r1.initResult)("data", ctx_r1.jsData)("pageTitle", ctx_r1.pageTitle)("preSets", ctx_r1.preSets)("contextInstanceId", ctx_r1.module == null ? null : ctx_r1.module.id)("courseId", ctx_r1.courseId);
  }
}
function CoreSitePluginsModuleIndexComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "core-course-module-navigation", 4);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("appearOnBottom", ctx_r1.collapsibleFooterAppearOnBottom)("courseId", ctx_r1.courseId)("currentModuleId", ctx_r1.module.id);
  }
}
/**
 * Component that displays the index of a module site plugin.
 */
class CoreSitePluginsModuleIndexComponent {
  constructor() {
    this.content = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.viewChild)(_plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_9__.CoreSitePluginsPluginContentComponent, ...(ngDevMode ? [{
      debugName: "content"
    }] : []));
    this.collapsibleFooterAppearOnBottom = true;
    this.addDefaultModuleInfo = false;
    this.displayOpenInBrowser = true;
    this.displayDescription = true;
    this.displayRefresh = true;
    this.displayPrefetch = true;
    this.displaySize = true;
    this.displayGrades = false;
    // @todo  // Currently display blogs is not an option since it may change soon adding new summary handlers.
    this.displayBlog = false;
    this.ptrEnabled = true;
    this.isDestroyed = false;
    this.courseContentsPage = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_features_course_pages_contents_contents__WEBPACK_IMPORTED_MODULE_3__["default"], {
      optional: true
    });
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    if (!this.module) {
      return;
    }
    const handlerName = _features_course_services_module_delegate__WEBPACK_IMPORTED_MODULE_5__.CoreCourseModuleDelegate.getHandlerName(this.module.modname);
    const handler = _features_siteplugins_services_siteplugins__WEBPACK_IMPORTED_MODULE_6__.CoreSitePlugins.getSitePluginHandler(handlerName);
    if (handler) {
      this.component = handler.plugin.component;
      this.preSets = {
        componentId: this.module.id
      };
      this.method = handler.handlerSchema.method;
      this.args = {
        courseid: this.courseId,
        cmid: this.module.id
      };
      this.initResult = handler.initResult;
      this.jsData = {
        module: this.module,
        courseId: this.courseId
      };
      const handlerSchema = handler.handlerSchema;
      this.displayOpenInBrowser = !_static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.isFalseOrZero(handlerSchema.displayopeninbrowser);
      this.displayDescription = !_static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.isFalseOrZero(handlerSchema.displaydescription);
      this.displayRefresh = !_static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.isFalseOrZero(handlerSchema.displayrefresh);
      this.displayPrefetch = !_static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.isFalseOrZero(handlerSchema.displayprefetch);
      this.displaySize = !_static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.isFalseOrZero(handlerSchema.displaysize);
      this.displayGrades = _static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.isTrueOrOne(handlerSchema.displaygrades); // False by default.
      this.ptrEnabled = !_static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.isFalseOrZero(handlerSchema.ptrenabled);
      this.collapsibleFooterAppearOnBottom = !_static_utils__WEBPACK_IMPORTED_MODULE_8__.CoreUtils.isFalseOrZero(handlerSchema.isresource);
    }
    // Get the data for the context menu.
    this.description = this.module.description;
  }
  /**
   * Refresh the data.
   *
   * @param refresher Refresher.
   * @returns Promise resolved when done.
   */
  doRefresh(refresher) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this.content()?.refreshContent(false);
      } finally {
        refresher?.complete();
      }
    })();
  }
  /**
   * Function called when the data of the site plugin content is loaded.
   *
   * @param data Data loaded. It contains the content and whether it was loaded successfully.
   */
  contentLoaded(data) {
    this.addDefaultModuleInfo = !data.content.includes('<core-course-module-info');
    if (data.success) {
      _features_course_services_course_module_helper__WEBPACK_IMPORTED_MODULE_4__.CoreCourseModuleHelper.storeModuleViewed(this.courseId, this.module.id, {
        sectionId: this.module.section
      });
    }
  }
  /**
   * Function called when starting to load the data of the site plugin content.
   */
  contentLoading() {
    return;
  }
  /**
   * Opens a module summary page.
   */
  openModuleSummary() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.module) {
        return;
      }
      const {
        CoreCourseModuleSummaryComponent
      } = yield __webpack_require__.e(/*! import() */ "src_core_features_course_components_module-summary_module-summary_ts").then(__webpack_require__.bind(__webpack_require__, /*! @features/course/components/module-summary/module-summary */ 68536));
      const data = yield _services_overlays_modals__WEBPACK_IMPORTED_MODULE_7__.CoreModals.openSideModal({
        component: CoreCourseModuleSummaryComponent,
        componentProps: {
          moduleId: _this2.module.id,
          module: _this2.module,
          description: _this2.description,
          component: _this2.component,
          courseId: _this2.courseId,
          displayOptions: {
            displayOpenInBrowser: _this2.displayOpenInBrowser,
            displayDescription: _this2.displayDescription,
            displayRefresh: _this2.displayRefresh,
            displayPrefetch: _this2.displayPrefetch,
            displaySize: _this2.displaySize,
            displayBlog: _this2.displayBlog,
            displayGrades: _this2.displayGrades
          }
        }
      });
      const content = _this2.content();
      if (data && data.action === 'refresh' && content?.dataLoaded) {
        content?.refreshContent(true);
      }
    })();
  }
  /**
   * @inheritdoc
   */
  ngOnDestroy() {
    this.isDestroyed = true;
  }
  /**
   * Call a certain function on the component instance.
   *
   * @param name Name of the function to call.
   * @param params List of params to send to the function.
   * @returns Result of the call. Undefined if no component instance or the function doesn't exist.
   */
  callComponentFunction(name, params) {
    return this.content()?.callComponentFunction(name, params);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function CoreSitePluginsModuleIndexComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CoreSitePluginsModuleIndexComponent)();
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
    type: CoreSitePluginsModuleIndexComponent,
    selectors: [["core-site-plugins-module-index"]],
    viewQuery: function CoreSitePluginsModuleIndexComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuerySignal"](ctx.content, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_9__.CoreSitePluginsPluginContentComponent, 5);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryAdvance"]();
      }
    },
    hostVars: 2,
    hostBindings: function CoreSitePluginsModuleIndexComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassMap"](ctx.component);
      }
    },
    inputs: {
      module: "module",
      courseId: "courseId",
      pageTitle: "pageTitle"
    },
    decls: 6,
    vars: 4,
    consts: [["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "module", "courseId", "component", "componentId"], ["contextLevel", "module", 3, "component", "method", "args", "initResult", "data", "pageTitle", "preSets", "contextInstanceId", "courseId"], ["collapsible-footer", "", 3, "appearOnBottom", "courseId", "currentModuleId"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], ["contextLevel", "module", 3, "onContentLoaded", "onLoadingContent", "component", "method", "args", "initResult", "data", "pageTitle", "preSets", "contextInstanceId", "courseId"]],
    template: function CoreSitePluginsModuleIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](1, CoreSitePluginsModuleIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 1)(2, CoreSitePluginsModuleIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](3, CoreSitePluginsModuleIndexComponent_Conditional_3_Template, 1, 4, "core-course-module-info", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](4, CoreSitePluginsModuleIndexComponent_Conditional_4_Template, 1, 9, "core-site-plugins-plugin-content", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](5, CoreSitePluginsModuleIndexComponent_Conditional_5_Template, 1, 3, "core-course-module-navigation", 4);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.addDefaultModuleInfo ? 3 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.component && ctx.method ? 4 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.module ? 5 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_14__.IonIcon, _components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_15__.CoreContextMenuComponent, _components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_16__.CoreContextMenuItemComponent, _components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_17__.CoreNavBarButtonsComponent, _directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__.CoreFaIconDirective, _directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_19__.CoreCollapsibleFooterDirective, _directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_20__.CoreUpdateNonReactiveAttributesDirective, _plugin_content_plugin_content__WEBPACK_IMPORTED_MODULE_9__.CoreSitePluginsPluginContentComponent, _course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_11__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_12__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe],
    styles: ["[_nghost-%COMP%] { display: contents; }\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9jb3JlL2ZlYXR1cmVzL3NpdGVwbHVnaW5zL2NvbXBvbmVudHMvbW9kdWxlLWluZGV4L21vZHVsZS1pbmRleC50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQSxRQUFRLGlCQUFpQixFQUFFIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3QgeyBkaXNwbGF5OiBjb250ZW50czsgfSJdLCJzb3VyY2VSb290IjoiIn0= */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_core_features_siteplugins_components_module-index_module-index_ts.js.map