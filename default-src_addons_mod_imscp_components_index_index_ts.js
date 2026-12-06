"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_imscp_components_index_index_ts"],{

/***/ 14110
/*!********************************************************!*\
  !*** ./src/addons/mod/imscp/components/index/index.ts ***!
  \********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModImscpIndexComponent: () => (/* binding */ AddonModImscpIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_classes_main_resource_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/classes/main-resource-component */ 23063);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var _services_imscp__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/imscp */ 99201);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../constants */ 62925);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;




















function AddonModImscpIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModImscpIndexComponent_Conditional_1_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](2, "ion-icon", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModImscpIndexComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("action", function AddonModImscpIndexComponent_Conditional_2_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModImscpIndexComponent_ion_item_11_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "span", 11);
  }
}
function AddonModImscpIndexComponent_ion_item_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "ion-item", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModImscpIndexComponent_ion_item_11_Template_ion_item_click_0_listener() {
      const item_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.openImscp(item_r5.href));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "ion-label")(2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](3, AddonModImscpIndexComponent_ion_item_11_span_3_Template, 1, 0, "span", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("core-bold", !item_r5.href);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx_r1.getNumberForPadding(item_r5.level));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", item_r5.title, " ");
  }
}
function AddonModImscpIndexComponent_Conditional_12_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.start"));
  }
}
function AddonModImscpIndexComponent_Conditional_12_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](2, 1, "core.resume"));
  }
}
function AddonModImscpIndexComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 5)(1, "div", 12)(2, "ion-button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function AddonModImscpIndexComponent_Conditional_12_Template_ion_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.openImscp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](3, AddonModImscpIndexComponent_Conditional_12_Conditional_3_Template, 3, 3, "span")(4, AddonModImscpIndexComponent_Conditional_12_Conditional_4_Template, 3, 3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](5, "core-course-module-navigation", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](!ctx_r1.hasStarted ? 3 : 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("courseId", ctx_r1.courseId)("currentModuleId", ctx_r1.module.id);
  }
}
/**
 * Component that displays a IMSCP.
 */
class AddonModImscpIndexComponent extends _features_course_classes_main_resource_component__WEBPACK_IMPORTED_MODULE_1__.CoreCourseModuleMainResourceComponent {
  constructor() {
    super(...arguments);
    this.component = _constants__WEBPACK_IMPORTED_MODULE_6__.ADDON_MOD_IMSCP_COMPONENT_LEGACY;
    this.pluginName = 'imscp';
    this.items = [];
    this.hasStarted = false;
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
      yield _services_imscp__WEBPACK_IMPORTED_MODULE_4__.AddonModImscp.invalidateContent(_this2.module.id, _this2.courseId);
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield Promise.all([_this3.loadImscp(), _this3.loadTOC()]);
    })();
  }
  /**
   * Load IMSCP data.
   *
   * @returns Promise resolved when done.
   */
  loadImscp() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const imscp = yield _services_imscp__WEBPACK_IMPORTED_MODULE_4__.AddonModImscp.getImscp(_this4.courseId, _this4.module.id);
      _this4.dataRetrieved.emit(imscp);
      _this4.dataRetrieved.emit(imscp);
      _this4.description = imscp.intro;
      const lastViewed = yield _services_imscp__WEBPACK_IMPORTED_MODULE_4__.AddonModImscp.getLastItemViewed(imscp.id);
      _this4.hasStarted = lastViewed !== undefined;
    })();
  }
  /**
   * Load book TOC.
   *
   * @returns Promise resolved when done.
   */
  loadTOC() {
    var _this5 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      // Get contents. No need to refresh, it has been done in downloadResourceIfNeeded.
      const contents = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_2__.CoreCourse.getModuleContents(_this5.module, _this5.courseId);
      _this5.items = _services_imscp__WEBPACK_IMPORTED_MODULE_4__.AddonModImscp.createItemList(contents);
    })();
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this6 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_5__.CorePromiseUtils.ignoreErrors(_services_imscp__WEBPACK_IMPORTED_MODULE_4__.AddonModImscp.logView(_this6.module.instance));
      _this6.analyticsLogEvent('mod_imscp_view_imscp');
    })();
  }
  /**
   * Open IMSCP book with a certain item.
   *
   * @param href Item href to open, undefined for last item seen.
   */
  openImscp(href) {
    var _this7 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_6__.ADDON_MOD_IMSCP_PAGE_NAME}/${_this7.courseId}/${_this7.module.id}/view`, {
        params: {
          cmId: _this7.module.id,
          courseId: _this7.courseId,
          initialHref: href
        }
      });
      _this7.hasStarted = true;
    })();
  }
  /**
   * Get dummy array for padding.
   *
   * @param n Array length.
   * @returns Dummy array with n elements.
   */
  getNumberForPadding(n) {
    return new Array(n);
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModImscpIndexComponent_BaseFactory;
    return function AddonModImscpIndexComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModImscpIndexComponent_BaseFactory || (ɵAddonModImscpIndexComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetInheritedFactory"](AddonModImscpIndexComponent)))(__ngFactoryType__ || AddonModImscpIndexComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: AddonModImscpIndexComponent,
    selectors: [["addon-mod-imscp-index"]],
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵInheritDefinitionFeature"]],
    decls: 13,
    vars: 12,
    consts: [["slot", "end"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], [3, "hideUntil"], [3, "completionChanged", "module", "description", "component", "componentId", "courseId"], ["class", "ion-text-wrap", "button", "", 3, "detail", "click", 4, "ngFor", "ngForOf"], ["collapsible-footer", "", "appearOnBottom", "", "slot", "fixed"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], ["button", "", 1, "ion-text-wrap", 3, "click", "detail"], ["class", "ion-padding-start", 4, "ngFor", "ngForOf"], [1, "ion-padding-start"], [1, "list-item-limited-width"], ["expand", "block", 1, "ion-margin", "ion-text-wrap", 3, "click"], [3, "courseId", "currentModuleId"]],
    template: function AddonModImscpIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](1, AddonModImscpIndexComponent_Conditional_1_Template, 3, 3, "ion-button", 1)(2, AddonModImscpIndexComponent_Conditional_2_Template, 3, 4, "core-context-menu");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "core-loading", 2)(4, "core-course-module-info", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("completionChanged", function AddonModImscpIndexComponent_Template_core_course_module_info_completionChanged_4_listener() {
          return ctx.onCompletionChange();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "ion-list")(6, "ion-item")(7, "ion-label")(8, "h2");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](10, "translate");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](11, AddonModImscpIndexComponent_ion_item_11_Template, 5, 5, "ion-item", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditionalCreate"](12, AddonModImscpIndexComponent_Conditional_12_Template, 6, 3, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](!ctx.courseContentsPage ? 1 : 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("module", ctx.module)("description", ctx.description)("component", ctx.component)("componentId", ctx.componentId)("courseId", ctx.courseId);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](10, 10, "addon.mod_imscp.toc"));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", ctx.items);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵconditional"](!ctx.showLoading ? 12 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_9__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_13__.IonList, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_14__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_15__.CoreContextMenuItemComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_16__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_17__.CoreNavBarButtonsComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_18__.CoreFaIconDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_19__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_20__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_8__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_7__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_21__.TranslatePipe],
    styles: [".addon-mod-imscp-container[_ngcontent-%COMP%] {\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n}\n\ncore-iframe[_ngcontent-%COMP%] {\n  flex-basis: 100%;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hZGRvbnMvbW9kL2ltc2NwL2NvbXBvbmVudHMvaW5kZXgvaW5kZXguc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLFlBQUE7RUFDQSxhQUFBO0VBQ0Esc0JBQUE7QUFDSjs7QUFDQTtFQUNJLGdCQUFBO0FBRUoiLCJzb3VyY2VzQ29udGVudCI6WyIuYWRkb24tbW9kLWltc2NwLWNvbnRhaW5lciB7XG4gICAgaGVpZ2h0OiAxMDAlO1xuICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbn1cbmNvcmUtaWZyYW1lIHtcbiAgICBmbGV4LWJhc2lzOiAxMDAlO1xufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  })))();
}
_staticBlock();

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_imscp_components_index_index_ts.js.map