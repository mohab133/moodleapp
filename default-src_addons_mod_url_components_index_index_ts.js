"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_url_components_index_index_ts"],{

/***/ 14561
/*!******************************************************!*\
  !*** ./src/addons/mod/url/components/index/index.ts ***!
  \******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModUrlIndexComponent: () => (/* binding */ AddonModUrlIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @classes/errors/error */ 75629);
/* harmony import */ var _features_course_classes_main_resource_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/classes/main-resource-component */ 23063);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _static_mimetype__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @static/mimetype */ 28951);
/* harmony import */ var _static_text__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/text */ 82732);
/* harmony import */ var _services_url__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/url */ 73235);
/* harmony import */ var _services_url_helper__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/url-helper */ 16260);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../constants */ 27392);
/* harmony import */ var _services_sites__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @services/sites */ 52749);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_iframe_iframe__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/components/iframe/iframe */ 7476);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;























function AddonModUrlIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-button", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModUrlIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModUrlIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("action", function AddonModUrlIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModUrlIndexComponent_Conditional_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "core-iframe", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("src", ctx_r1.url);
  }
}
function AddonModUrlIndexComponent_Conditional_5_Conditional_1_Conditional_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "img", 12);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("alt", ctx_r1.name)("src", ctx_r1.embeddedUrl, _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵsanitizeUrl"]);
  }
}
function AddonModUrlIndexComponent_Conditional_5_Conditional_1_Conditional_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "video", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "source", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("title", ctx_r1.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("src", ctx_r1.embeddedUrl)("type", ctx_r1.mimetype);
  }
}
function AddonModUrlIndexComponent_Conditional_5_Conditional_1_Conditional_1_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "audio", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](1, "source", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("title", ctx_r1.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("src", ctx_r1.embeddedUrl)("type", ctx_r1.mimetype);
  }
}
function AddonModUrlIndexComponent_Conditional_5_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-item")(1, "ion-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](2, AddonModUrlIndexComponent_Conditional_5_Conditional_1_Conditional_1_Conditional_2_Template, 1, 2, "img", 12)(3, AddonModUrlIndexComponent_Conditional_5_Conditional_1_Conditional_1_Conditional_3_Template, 2, 3, "video", 13)(4, AddonModUrlIndexComponent_Conditional_5_Conditional_1_Conditional_1_Conditional_4_Template, 2, 3, "audio", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r1.isImage ? 2 : ctx_r1.isVideo ? 3 : ctx_r1.isAudio ? 4 : -1);
  }
}
function AddonModUrlIndexComponent_Conditional_5_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, AddonModUrlIndexComponent_Conditional_5_Conditional_1_Conditional_1_Template, 5, 1, "ion-item");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "ion-item", 10)(3, "ion-label")(4, "p", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](6, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r1.shouldEmbed ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](6, 3, "addon.mod_url.pointingtourl"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r1.url);
  }
}
function AddonModUrlIndexComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](0, AddonModUrlIndexComponent_Conditional_5_Conditional_0_Template, 2, 1, "div", 8)(1, AddonModUrlIndexComponent_Conditional_5_Conditional_1_Template, 9, 5, "ion-list");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r1.shouldIframe || ctx_r1.shouldEmbed && ctx_r1.isOther ? 0 : 1);
  }
}
function AddonModUrlIndexComponent_Conditional_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 16)(1, "ion-button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function AddonModUrlIndexComponent_Conditional_6_Conditional_1_Template_ion_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r1.go());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "ion-icon", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](4, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](4, 1, "addon.mod_url.accessurl"), " ");
  }
}
function AddonModUrlIndexComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, AddonModUrlIndexComponent_Conditional_6_Conditional_1_Template, 5, 3, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](2, "core-course-module-navigation", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx_r1.url && !ctx_r1.shouldIframe && (!ctx_r1.shouldEmbed || !ctx_r1.isOther) ? 1 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("courseId", ctx_r1.courseId)("currentModuleId", ctx_r1.module.id);
  }
}
/**
 * Component that displays a url.
 */
class AddonModUrlIndexComponent extends _features_course_classes_main_resource_component__WEBPACK_IMPORTED_MODULE_2__.CoreCourseModuleMainResourceComponent {
  constructor() {
    super(...arguments);
    this.component = _constants__WEBPACK_IMPORTED_MODULE_8__.ADDON_MOD_URL_COMPONENT_LEGACY;
    this.pluginName = 'url';
    this.shouldEmbed = false;
    this.shouldIframe = false;
    this.isImage = false;
    this.isAudio = false;
    this.isVideo = false;
    this.isOther = false;
    this.displayDescription = true;
    this.checkCompletionAfterLog = false;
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
      yield _services_url__WEBPACK_IMPORTED_MODULE_6__.AddonModUrl.invalidateContent(_this2.module.id, _this2.courseId);
    })();
  }
  /**
   * Download url contents.
   *
   * @param refresh Whether we're refreshing data.
   * @returns Promise resolved when done.
   */
  fetchContent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false) {
      try {
        // Fetch the module data.
        const url = yield _services_url__WEBPACK_IMPORTED_MODULE_6__.AddonModUrl.getUrl(_this3.courseId, _this3.module.id);
        _this3.name = url.name;
        _this3.description = url.intro;
        _this3.dataRetrieved.emit(url);
        if (url.displayoptions) {
          const unserialized = _static_text__WEBPACK_IMPORTED_MODULE_5__.CoreText.unserialize(url.displayoptions);
          _this3.displayDescription = unserialized.printintro === undefined || !!unserialized.printintro;
        }
        // Try to get module contents, it's needed to get the URL with parameters.
        const contents = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getModuleContents(_this3.module, undefined, undefined, false, refresh, undefined, 'url');
        // Always use the URL from the module because it already includes the parameters.
        _this3.url = contents[0] && contents[0].fileurl ? contents[0].fileurl : undefined;
        yield _this3.calculateDisplayOptions(url);
      } catch {
        // Fallback in case is not prefetched.
        const mod = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_3__.CoreCourse.getModule(_this3.module.id, _this3.courseId, undefined, false, false, undefined, 'url');
        _this3.name = mod.name;
        _this3.description = mod.description;
        _this3.dataRetrieved.emit(mod);
        if (!mod.contents?.length) {
          // If the data was cached maybe we don't have contents. Reject.
          throw new _classes_errors_error__WEBPACK_IMPORTED_MODULE_1__.CoreError('No contents found in module.');
        }
        _this3.url = mod.contents[0].fileurl ? mod.contents[0].fileurl : undefined;
      }
    }).apply(this, arguments);
  }
  /**
   * Calculate the display options to determine how the URL should be rendered.
   *
   * @param url Object with the URL data.
   * @returns Promise resolved when done.
   */
  calculateDisplayOptions(url) {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const displayType = _services_url__WEBPACK_IMPORTED_MODULE_6__.AddonModUrl.getFinalDisplayType(url);
      _this4.shouldEmbed = displayType === 1 /* ModResourceDisplay.EMBED */;
      _this4.shouldIframe = displayType === 2 /* ModResourceDisplay.FRAME */;
      if (!_this4.shouldEmbed) {
        return;
      }
      const extension = _static_mimetype__WEBPACK_IMPORTED_MODULE_4__.CoreMimetype.guessExtensionFromUrl(url.externalurl);
      _this4.mimetype = _static_mimetype__WEBPACK_IMPORTED_MODULE_4__.CoreMimetype.getMimeType(extension);
      _this4.isImage = _static_mimetype__WEBPACK_IMPORTED_MODULE_4__.CoreMimetype.isExtensionInGroup(extension, ['web_image']);
      _this4.isAudio = _static_mimetype__WEBPACK_IMPORTED_MODULE_4__.CoreMimetype.isExtensionInGroup(extension, ['web_audio']);
      _this4.isVideo = _static_mimetype__WEBPACK_IMPORTED_MODULE_4__.CoreMimetype.isExtensionInGroup(extension, ['web_video']);
      _this4.isOther = !_this4.isImage && !_this4.isAudio && !_this4.isVideo;
      // Fix the URL if it uses pluginfile endpoint.
      const currentSite = _services_sites__WEBPACK_IMPORTED_MODULE_9__.CoreSites.getCurrentSite();
      _this4.embeddedUrl = currentSite && _this4.url ? yield currentSite.checkAndFixPluginfileURL(_this4.url) : '';
    })();
  }
  /**
   * Log view into the site and checks module completion.
   *
   * @returns Promise resolved when done.
   */
  logView() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _services_url__WEBPACK_IMPORTED_MODULE_6__.AddonModUrl.logView(_this5.module.instance);
        _this5.checkCompletion();
      } catch {
        // Ignore errors.
      }
      _this5.analyticsLogEvent('mod_url_view_url');
    })();
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this6.shouldIframe || _this6.shouldEmbed && _this6.isOther || !_this6.shouldIframe && (!_this6.shouldEmbed || !_this6.isOther)) {
        _this6.logView();
      }
    })();
  }
  /**
   * Opens a file.
   */
  go() {
    this.logView();
    if (!this.url) {
      return;
    }
    _services_url_helper__WEBPACK_IMPORTED_MODULE_7__.AddonModUrlHelper.open(this.url);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModUrlIndexComponent_BaseFactory;
    return function AddonModUrlIndexComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModUrlIndexComponent_BaseFactory || (ɵAddonModUrlIndexComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetInheritedFactory"](AddonModUrlIndexComponent)))(__ngFactoryType__ || AddonModUrlIndexComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: AddonModUrlIndexComponent,
    selectors: [["addon-mod-url-index"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵInheritDefinitionFeature"]],
    decls: 7,
    vars: 9,
    consts: [["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId"], ["collapsible-footer", "", "appearOnBottom", "", "slot", "fixed"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], [1, "addon-mod_url-embedded-url"], [3, "src"], [1, "ion-text-wrap"], [1, "item-heading"], [3, "alt", "src"], ["controls", "", "controlsList", "nodownload", 3, "title"], ["controls", "", 3, "title"], [3, "src", "type"], [1, "list-item-limited-width"], [3, "courseId", "currentModuleId"], ["expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "click"], ["name", "fas-link", "slot", "start", "aria-hidden", "true"]],
    template: function AddonModUrlIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](1, AddonModUrlIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 1)(2, AddonModUrlIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](3, "core-loading", 2)(4, "core-course-module-info", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("completionChanged", function AddonModUrlIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          return ctx.onCompletionChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](5, AddonModUrlIndexComponent_Conditional_5_Template, 2, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditionalCreate"](6, AddonModUrlIndexComponent_Conditional_6_Template, 3, 3, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("module", ctx.module)("description", ctx.displayDescription && ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](ctx.url ? 5 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵconditional"](!ctx.showLoading ? 6 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_12__.CoreSharedModule, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonList, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_16__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_17__.CoreContextMenuItemComponent, _core_components_iframe_iframe__WEBPACK_IMPORTED_MODULE_18__.CoreIframeComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_19__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_20__.CoreNavBarButtonsComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_21__.CoreFaIconDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_22__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_23__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_11__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_24__.TranslatePipe],
    styles: [".addon-mod_url-embedded-url[_ngcontent-%COMP%] {\n  height: 100%;\n  display: contents;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL3VybC9jb21wb25lbnRzL2luZGV4L2luZGV4LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxZQUFBO0VBQ0EsaUJBQUE7QUFDSiIsInNvdXJjZXNDb250ZW50IjpbIi5hZGRvbi1tb2RfdXJsLWVtYmVkZGVkLXVybCB7XG4gICAgaGVpZ2h0OiAxMDAlO1xuICAgIGRpc3BsYXk6IGNvbnRlbnRzO1xufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_url_components_index_index_ts.js.map