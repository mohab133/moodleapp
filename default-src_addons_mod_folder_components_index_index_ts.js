"use strict";
(self["webpackChunkapp"] = self["webpackChunkapp"] || []).push([["default-src_addons_mod_folder_components_index_index_ts"],{

/***/ 47082
/*!*********************************************************!*\
  !*** ./src/addons/mod/folder/components/index/index.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModFolderIndexComponent: () => (/* binding */ AddonModFolderIndexComponent)
/* harmony export */ });
/* harmony import */ var _home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _features_course_classes_main_resource_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @features/course/classes/main-resource-component */ 23063);
/* harmony import */ var _features_course_services_course__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @features/course/services/course */ 44682);
/* harmony import */ var _services_navigator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @services/navigator */ 15324);
/* harmony import */ var ts_md5__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ts-md5 */ 53265);
/* harmony import */ var _services_folder__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/folder */ 99577);
/* harmony import */ var _services_folder_helper__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/folder-helper */ 80082);
/* harmony import */ var _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @static/promise-utils */ 82530);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../constants */ 91793);
/* harmony import */ var _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @features/course/components/module-navigation/module-navigation */ 30864);
/* harmony import */ var _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @features/course/components/module-info/module-info */ 6736);
/* harmony import */ var _core_shared_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @/core/shared.module */ 3353);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 34205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 12481);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/common */ 93683);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ionic/angular */ 21507);
/* harmony import */ var _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu */ 94822);
/* harmony import */ var _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../../core/components/context-menu/context-menu-item */ 17388);
/* harmony import */ var _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../../core/components/empty-box/empty-box */ 16986);
/* harmony import */ var _core_components_file_file__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../../core/components/file/file */ 6128);
/* harmony import */ var _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../../core/components/loading/loading */ 64422);
/* harmony import */ var _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../../../../core/components/navbar-buttons/navbar-buttons */ 13988);
/* harmony import */ var _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../../../../core/directives/fa-icon */ 86198);
/* harmony import */ var _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../../../../core/directives/collapsible-footer */ 66731);
/* harmony import */ var _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../../../../core/directives/update-non-reactive-attributes */ 43570);
/* harmony import */ var _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @ngx-translate/core */ 48503);

var _staticBlock;
























function AddonModFolderIndexComponent_Conditional_1_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-button", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AddonModFolderIndexComponent_Conditional_1_Conditional_0_Template_ion_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "ion-icon", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ariaLabel", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "core.info"));
  }
}
function AddonModFolderIndexComponent_Conditional_1_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "core-context-menu")(1, "core-context-menu-item", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("action", function AddonModFolderIndexComponent_Conditional_1_Conditional_1_Template_core_context_menu_item_action_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r1.openModuleSummary());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("priority", 5000)("content", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 2, "core.info"));
  }
}
function AddonModFolderIndexComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](0, AddonModFolderIndexComponent_Conditional_1_Conditional_0_Template, 3, 3, "ion-button", 5)(1, AddonModFolderIndexComponent_Conditional_1_Conditional_1_Template, 3, 4, "core-context-menu");
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](!ctx_r1.courseContentsPage ? 0 : 1);
  }
}
function AddonModFolderIndexComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "core-course-module-info", 2);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("module", ctx_r1.module)("description", ctx_r1.description)("component", ctx_r1.component)("componentId", ctx_r1.componentId)("courseId", ctx_r1.courseId);
  }
}
function AddonModFolderIndexComponent_Conditional_4_ion_card_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-card")(1, "ion-item", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AddonModFolderIndexComponent_Conditional_4_ion_card_1_Template_ion_item_click_1_listener() {
      const folder_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r1.openFolder(folder_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "ion-icon", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "translate");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "ion-label")(5, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const folder_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("detail", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 3, "core.folder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](folder_r5.filename);
  }
}
function AddonModFolderIndexComponent_Conditional_4_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "core-file", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const file_r6 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("file", file_r6)("component", ctx_r1.component)("componentId", ctx_r1.componentId);
  }
}
function AddonModFolderIndexComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "ion-list");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AddonModFolderIndexComponent_Conditional_4_ion_card_1_Template, 7, 5, "ion-card", 9)(2, AddonModFolderIndexComponent_Conditional_4_ng_container_2_Template, 2, 3, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r1.contents.folders);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r1.contents.files);
  }
}
function AddonModFolderIndexComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "core-empty-box", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](1, "translate");
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("message", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](1, 1, "addon.mod_folder.emptyfilelist"));
  }
}
function AddonModFolderIndexComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "core-course-module-navigation", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("completionChanged", function AddonModFolderIndexComponent_Conditional_6_Template_core_course_module_navigation_completionChanged_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵrestoreView"](_r7);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵresetView"](ctx_r1.onCompletionChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("hidden", ctx_r1.showLoading)("courseId", ctx_r1.courseId)("currentModuleId", ctx_r1.module.id);
  }
}
/**
 * Component that displays a folder.
 *
 * @todo Adding a new file in a folder updates the revision of all the files, so they're all shown as outdated.
 *       To ignore revision in folders we'll have to modify CoreCourseModulePrefetchDelegate, core-file and CoreFilepoolProvider.
 */
class AddonModFolderIndexComponent extends _features_course_classes_main_resource_component__WEBPACK_IMPORTED_MODULE_1__.CoreCourseModuleMainResourceComponent {
  constructor() {
    super(...arguments);
    this.component = _constants__WEBPACK_IMPORTED_MODULE_8__.ADDON_MOD_FOLDER_COMPONENT_LEGACY;
    this.pluginName = 'folder';
  }
  /**
   * @inheritdoc
   */
  ngOnInit() {
    var _superprop_getNgOnInit = () => super.ngOnInit,
      _this = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _superprop_getNgOnInit().call(_this);
      if (_this.subfolder) {
        _this.description = _this.folderInstance ? _this.folderInstance.intro : _this.module.description;
        _this.contents = _this.subfolder;
        _this.sortFilesAndFolders();
        _this.showLoading = false;
        return;
      }
      try {
        yield _this.loadContent();
      } finally {
        _this.showLoading = false;
      }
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
      yield _services_folder__WEBPACK_IMPORTED_MODULE_5__.AddonModFolder.invalidateContent(_this2.module.id, _this2.courseId);
    })();
  }
  /**
   * @inheritdoc
   */
  fetchContent() {
    var _this3 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (refresh = false) {
      _this3.folderInstance = yield _services_folder__WEBPACK_IMPORTED_MODULE_5__.AddonModFolder.getFolder(_this3.courseId, _this3.module.id);
      const contents = yield _features_course_services_course__WEBPACK_IMPORTED_MODULE_2__.CoreCourse.getModuleContents(_this3.module, undefined, undefined, false, refresh);
      _this3.dataRetrieved.emit(_this3.folderInstance || _this3.module);
      _this3.description = _this3.folderInstance ? _this3.folderInstance.intro : _this3.module.description;
      _this3.contents = _services_folder_helper__WEBPACK_IMPORTED_MODULE_6__.AddonModFolderHelper.formatContents(contents);
      _this3.sortFilesAndFolders();
    }).apply(this, arguments);
  }
  /**
   * Sort files and folders alphabetically.
   */
  sortFilesAndFolders() {
    if (!this.contents) {
      return;
    }
    this.contents.folders.sort((a, b) => {
      const compareA = a.filename.toLowerCase();
      const compareB = b.filename.toLowerCase();
      return compareA.localeCompare(compareB);
    });
    this.contents.files.sort((a, b) => {
      const compareA = a.filename.toLowerCase();
      const compareB = b.filename.toLowerCase();
      return compareA.localeCompare(compareB);
    });
  }
  /**
   * @inheritdoc
   */
  logActivity() {
    var _this4 = this;
    return (0,_home_ubuntu_moodleapp_source_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      yield _static_promise_utils__WEBPACK_IMPORTED_MODULE_7__.CorePromiseUtils.ignoreErrors(_services_folder__WEBPACK_IMPORTED_MODULE_5__.AddonModFolder.logView(_this4.module.instance));
      _this4.analyticsLogEvent('mod_folder_view_folder');
    })();
  }
  /**
   * Navigate to a subfolder.
   *
   * @param folder Folder data.
   */
  openFolder(folder) {
    const params = {
      module: this.module,
      folderInstance: this.folderInstance,
      subfolder: folder
    };
    const hash = ts_md5__WEBPACK_IMPORTED_MODULE_4__.Md5.hashAsciiStr(folder.filepath);
    _services_navigator__WEBPACK_IMPORTED_MODULE_3__.CoreNavigator.navigateToSitePath(`${_constants__WEBPACK_IMPORTED_MODULE_8__.ADDON_MOD_FOLDER_PAGE_NAME}/${this.courseId}/${this.module.id}/${hash}`, {
      params
    });
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = /*@__PURE__*/(() => {
    let ɵAddonModFolderIndexComponent_BaseFactory;
    return function AddonModFolderIndexComponent_Factory(__ngFactoryType__) {
      return (ɵAddonModFolderIndexComponent_BaseFactory || (ɵAddonModFolderIndexComponent_BaseFactory = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetInheritedFactory"](AddonModFolderIndexComponent)))(__ngFactoryType__ || AddonModFolderIndexComponent);
    };
  })(), this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
    type: AddonModFolderIndexComponent,
    selectors: [["addon-mod-folder-index"]],
    inputs: {
      folderInstance: "folderInstance",
      subfolder: "subfolder"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵInheritDefinitionFeature"]],
    decls: 7,
    vars: 5,
    consts: [["slot", "end"], [3, "hideUntil"], [3, "module", "description", "component", "componentId", "courseId"], ["icon", "far-folder-open", 3, "message"], ["collapsible-footer", "", "appearOnBottom", "", 3, "hidden", "courseId", "currentModuleId"], ["fill", "clear", "aria-haspopup", "true", 3, "ariaLabel"], ["fill", "clear", "aria-haspopup", "true", 3, "click", "ariaLabel"], ["name", "fas-circle-info", "slot", "icon-only", "aria-hidden", "true"], ["iconAction", "fas-circle-info", 3, "action", "priority", "content"], [4, "ngFor", "ngForOf"], ["button", "", 1, "ion-text-wrap", "item-file", "item-directory", 3, "click", "detail"], ["name", "fas-folder", "slot", "start"], [1, "item-heading"], [3, "file", "component", "componentId"], ["collapsible-footer", "", "appearOnBottom", "", 3, "completionChanged", "hidden", "courseId", "currentModuleId"]],
    template: function AddonModFolderIndexComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "core-navbar-buttons", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](1, AddonModFolderIndexComponent_Conditional_1_Template, 2, 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "core-loading", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](3, AddonModFolderIndexComponent_Conditional_3_Template, 1, 5, "core-course-module-info", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](4, AddonModFolderIndexComponent_Conditional_4_Template, 3, 2, "ion-list")(5, AddonModFolderIndexComponent_Conditional_5_Template, 2, 3, "core-empty-box", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditionalCreate"](6, AddonModFolderIndexComponent_Conditional_6_Template, 1, 3, "core-course-module-navigation", 4);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](!ctx.subfolder ? 1 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("hideUntil", !ctx.showLoading);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](!ctx.subfolder ? 3 : -1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](ctx.contents && ctx.contents.files.length + ctx.contents.folders.length > 0 ? 4 : 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵconditional"](!ctx.subfolder ? 6 : -1);
      }
    },
    dependencies: [_core_shared_module__WEBPACK_IMPORTED_MODULE_11__.CoreSharedModule, _angular_common__WEBPACK_IMPORTED_MODULE_14__.NgForOf, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonButton, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonCard, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonIcon, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonItem, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonLabel, _ionic_angular__WEBPACK_IMPORTED_MODULE_15__.IonList, _core_components_context_menu_context_menu__WEBPACK_IMPORTED_MODULE_16__.CoreContextMenuComponent, _core_components_context_menu_context_menu_item__WEBPACK_IMPORTED_MODULE_17__.CoreContextMenuItemComponent, _core_components_empty_box_empty_box__WEBPACK_IMPORTED_MODULE_18__.CoreEmptyBoxComponent, _core_components_file_file__WEBPACK_IMPORTED_MODULE_19__.CoreFileComponent, _core_components_loading_loading__WEBPACK_IMPORTED_MODULE_20__.CoreLoadingComponent, _core_components_navbar_buttons_navbar_buttons__WEBPACK_IMPORTED_MODULE_21__.CoreNavBarButtonsComponent, _core_directives_fa_icon__WEBPACK_IMPORTED_MODULE_22__.CoreFaIconDirective, _core_directives_collapsible_footer__WEBPACK_IMPORTED_MODULE_23__.CoreCollapsibleFooterDirective, _core_directives_update_non_reactive_attributes__WEBPACK_IMPORTED_MODULE_24__.CoreUpdateNonReactiveAttributesDirective, _features_course_components_module_info_module_info__WEBPACK_IMPORTED_MODULE_10__.CoreCourseModuleInfoComponent, _features_course_components_module_navigation_module_navigation__WEBPACK_IMPORTED_MODULE_9__.CoreCourseModuleNavigationComponent, _ngx_translate_core__WEBPACK_IMPORTED_MODULE_25__.TranslatePipe],
    encapsulation: 2
  })))();
}
_staticBlock();

/***/ },

/***/ 80082
/*!*********************************************************!*\
  !*** ./src/addons/mod/folder/services/folder-helper.ts ***!
  \*********************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddonModFolderHelper: () => (/* binding */ AddonModFolderHelper),
/* harmony export */   AddonModFolderHelperProvider: () => (/* binding */ AddonModFolderHelperProvider)
/* harmony export */ });
/* harmony import */ var _singletons__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @singletons */ 79555);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34205);
var _staticBlock;


/**
 * Service that provides some features for folder.
 */
class AddonModFolderHelperProvider {
  /**
   * Format folder contents, creating directory structure.
   * Folders found in filepaths are added to the array. Each folder has the properties: name, fileicon,
   * type (folder), filepath and contents (array with files and subfolders).
   *
   * @param fileEntries Folder contents.
   * @returns Formatted contents.
   */
  formatContents(fileEntries) {
    const rootFolder = {
      type: 'root',
      filename: '',
      filepath: '',
      folders: [],
      files: []
    };
    fileEntries.forEach(fileEntry => {
      // Root level. Just add.
      if (fileEntry.filepath === '/') {
        rootFolder.files.push(fileEntry);
        return;
      }
      // It's a file in a subfolder. Lets treat the path to add the subfolders to the array.
      let currentFolder = rootFolder; // Start at root level.
      let path = fileEntry.filepath;
      let completePath = '';
      // Remove first and last slash if needed.
      if (path.charAt(0) === '/') {
        path = path.substring(1);
      }
      if (path.substring(path.length - 1) === '/') {
        path = path.slice(0, -1);
      }
      const directories = path.split('/');
      directories.forEach(directory => {
        completePath = `${completePath}/${directory}`;
        // Search if the directory is already stored in folders array.
        let subFolder = currentFolder.folders.find(list => list.filename === directory);
        if (!subFolder) {
          // Directory not found. Add it to the array.
          subFolder = {
            type: 'folder',
            filename: directory,
            filepath: completePath,
            folders: [],
            files: []
          };
          currentFolder.folders.push(subFolder);
        }
        currentFolder = subFolder;
      });
      currentFolder.files.push(fileEntry);
    });
    return rootFolder;
  }
  static #_ = (() => _staticBlock = () => (this.ɵfac = function AddonModFolderHelperProvider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || AddonModFolderHelperProvider)();
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
    token: AddonModFolderHelperProvider,
    factory: AddonModFolderHelperProvider.ɵfac,
    providedIn: 'root'
  })))();
}
_staticBlock();
const AddonModFolderHelper = (0,_singletons__WEBPACK_IMPORTED_MODULE_0__.makeSingleton)(AddonModFolderHelperProvider);

/***/ }

}]);
//# sourceMappingURL=default-src_addons_mod_folder_components_index_index_ts.js.map