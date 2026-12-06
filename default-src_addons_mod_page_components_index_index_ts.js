"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_page_components_index_index_ts"],{

/***/ 31215
/*!*******************************************************!*\
  !*** ./src/addons/mod/page/components/index/index.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModPageIndexComponent: () => (/* binding */ AddonModPageIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_classes_main_resource_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/classes/main-resource-component */ 23063);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _static_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @static/utils */ 21242);
/* harmony import */ var _services_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/page */ 91921);
/* harmony import */ var _services_page_helper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/page-helper */ 77674);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../constants */ 35794);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_format_text__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/directives/format-text */ 50302);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _core_directives_reading_mode__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/directives/reading-mode */ 61307);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @ngx-translate/core */ 48503);
/* harmony import */ var _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/pipes/format-date */ 59528);

var _staticBlock;























function AddonModPageIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "ion-button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("click", function AddonModPageIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](2, "ion-icon", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModPageIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("action", function AddonModPageIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModPageIndexComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipe"](3, "coreFormatDate");
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](2, 2, "core.lastmodified"), ": ", _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵpipeBind1"](3, 4, ctx_r1.timemodified * 1000), " ");
  }
}
/**
 * Component that displays a page.
 */
class AddonModPageIndexComponent extends _features_course_classes_main_resource_component__WEBPACK_IMPORTED_MODULE_1__.CoreCourseModuleMainResourceComponent {
  constructor() {
    super(...arguments);
    this.component = _constants__WEBPACK_IMPORTED_MODULE_6__.ADDON_MOD_PAGE_COMPONENT_LEGACY;
    this.pluginName = 'page';
    this.displayDescription = false;
    this.displayTimemodified = true;
    this.fetchContentDefaultError = 'addon.mod_page.errorwhileloadingthepage';
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this);
      yield _this.loadContent();
    })();
  }
  /**
   * Perform the invalidate content function.
   *
   * @returns Resolved when done.
   */
  invalidateContent() {
    var _this2 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _services_page__WEBPACK_IMPORTED_MODULE_4__.AddonModPage.invalidateContent(_this2.module.id, _this2.courseId);
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent(refresh) {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const [contents] = yield Promise.all([_this3.getModuleContents(refresh), _this3.loadPageData()]);
      _this3.contents = yield _services_page_helper__WEBPACK_IMPORTED_MODULE_5__.AddonModPageHelper.getPageHtml(contents, _this3.module.id);
    })();
  }
  /**
   * Load page data from WS.
   *
   * @returns Promise resolved when done.
   */
  loadPageData() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get latest title, description and some extra data. Data should've been updated in download.
      _this4.page = yield _services_page__WEBPACK_IMPORTED_MODULE_4__.AddonModPage.getPageData(_this4.courseId, _this4.module.id);
      _this4.description = _this4.page.intro;
      _this4.dataRetrieved.emit(_this4.page);
      // Check if description and timemodified should be displayed.
      if (_this4.page.displayoptions) {
        const options = _static_text__WEBPACK_IMPORTED_MODULE_2__.CoreText.unserialize(_this4.page.displayoptions) || {};
        _this4.displayDescription = options.printintro === undefined || _static_utils__WEBPACK_IMPORTED_MODULE_3__.CoreUtils.isTrueOrOne(options.printintro);
        _this4.displayTimemodified = options.printlastmodified === undefined || _static_utils__WEBPACK_IMPORTED_MODULE_3__.CoreUtils.isTrueOrOne(options.printlastmodified);
      } else {
        _this4.displayDescription = true;
        _this4.displayTimemodified = true;
      }
      _this4.timemodified = 'timemodified' in _this4.page ? _this4.page.timemodified : undefined;
    })();
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_services_page__WEBPACK_IMPORTED_MODULE_4__.AddonModPage.logView(_this5.module.instance));
      _this5.analyticsLogEvent('mod_page_view_page');
    })();
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModPageIndexComponent_BaseFactory;
    return function AddonModPageIndexComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModPageIndexComponent_BaseFactory || (ɵAddonModPageIndexComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵgetInheritedFactory"](AddonModPageIndexComponent)))(__ngFactoryType__ || AddonModPageIndexComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineComponent"]({
    type: AddonModPageIndexComponent,
    selectors: [["addon-mod-page-index"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵInheritDefinitionFeature"]],
    decls: 9,
    vars: 16,
    consts: [["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId"], ["core-reading-mode", "", 1, "ion-padding"], ["contextLevel", "module", 3, "component", "componentId", "text", "contextInstanceId", "courseId"], [1, "ion-padding-bottom", "addon-mod_page-timemodified"], ["collapsible-footer", "", "appearOnBottom", "", 3, "hidden", "courseId", "currentModuleId"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"]],
    template: function AddonModPageIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](1, AddonModPageIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 1)(2, AddonModPageIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](3, "core-loading", 2)(4, "core-course-module-info", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵlistener"]("completionChanged", function AddonModPageIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          return ctx.onCompletionChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementStart"](5, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](6, "core-format-text", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditionalCreate"](7, AddonModPageIndexComponent_Conditional_7_Template, 4, 6, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵelement"](8, "core-course-module-navigation", 7);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("module", ctx.module)("description", ctx.displayDescription && ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("component", ctx.component)("componentId", ctx.componentId)("text", ctx.contents)("contextInstanceId", ctx.module.id)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵconditional"](ctx.displayTimemodified && ctx.timemodified ? 7 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵproperty"]("hidden", ctx.showLoading)("courseId", ctx.courseId)("currentModuleId", ctx.module.id);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_10__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonIcon, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_14__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_15__.CoreContextMenuItemComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_16__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_17__.CoreNavBarButtonsComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__.CoreFaIconDirective, _core_directives_format_text__WEBPACK_IMPORTED_MODULE_19__.CoreFormatTextDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_20__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_21__.CoreUpdateNonReactiveAttributesDirective, _core_directives_reading_mode__WEBPACK_IMPORTED_MODULE_22__.CoreReadingModeDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_9__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_8__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_23__.TranslatePipe, _core_pipes_format_date__WEBPACK_IMPORTED_MODULE_24__.CoreFormatDatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 77674
/*!*****************************************************!*\
  !*** ./src/addons/mod/page/services/page-helper.ts ***!
  \*****************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModPageHelper: () => (/* binding */ AddonModPageHelper),
/* harmony export */   AddonModPageHelperProvider: () => (/* binding */ AddonModPageHelperProvider)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _static_url__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @static/url */ 13198);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _services_filepool__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @services/filepool */ 88793);
/* harmony import */ var _services_ws__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @services/ws */ 98271);
/* harmony import */ var _static_dom__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @static/dom */ 46171);
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../constants */ 35794);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 34205);

var _staticBlock;









/**
 * Service that provides some features for page.
 */
class AddonModPageHelperProvider {
  /**
   * Gets the page HTML.
   *
   * @param contents The module contents.
   * @param moduleId The module ID.
   * @returns The HTML of the page.
   */
  getPageHtml(contents, moduleId) {
    var _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      let indexFile;
      const paths = {};
      // Extract the information about paths from the module contents.
      contents.forEach(content => {
        if (_this.isMainPage(content)) {
          // This seems to be the most reliable way to spot the index page.
          indexFile = content;
        } else {
          let key = content.filename;
          if (content.filepath !== '/') {
            // Add the folders without the leading slash.
            key = content.filepath.substring(1) + key;
          }
          paths[_static_url__WEBPACK_IMPORTED_MODULE_2__.CoreUrl.decodeURIComponent(key)] = content.fileurl;
        }
      });
      // Promise handling when we are in a browser.
      if (!indexFile) {
        // If ever that happens.
        throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('Could not locate the index page');
      }
      const url = yield _services_filepool__WEBPACK_IMPORTED_MODULE_4__.CoreFilepool.downloadUrl(_services_sites__WEBPACK_IMPORTED_MODULE_3__.CoreSites.getCurrentSiteId(), indexFile.fileurl, false, _constants__WEBPACK_IMPORTED_MODULE_8__.ADDON_MOD_PAGE_COMPONENT_LEGACY, moduleId, indexFile.timemodified);
      const content = yield _services_ws__WEBPACK_IMPORTED_MODULE_5__.CoreWS.getText(url);
      // Now that we have the content, we update the SRC to point back to the external resource.
      // That will be caught by core-format-text.
      return _static_dom__WEBPACK_IMPORTED_MODULE_6__.CoreDom.restoreSourcesInHtml(content, paths);
    })();
  }
  /**
   * Returns whether the file is the main page of the module.
   *
   * @param file An object returned from WS containing file info.
   * @returns Whether the file is the main page or not.
   */
  isMainPage(file) {
    const filename = file.filename || '';
    const fileurl = file.fileurl || '';
    const url = '/mod_page/content/index.html';
    const encodedUrl = encodeURIComponent(url);
    return filename === 'index.html' && (fileurl.indexOf(url) > 0 || fileurl.indexOf(encodedUrl) > 0);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModPageHelperProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModPageHelperProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjectable"]({
    token: AddonModPageHelperProvider,
    factory: AddonModPageHelperProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModPageHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_7__.makeSingleton)(AddonModPageHelperProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_page_components_index_index_ts.js.map